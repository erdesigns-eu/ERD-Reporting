// Demo server for the .NET SDK.
//
// It serves three pages, one per target (reports, labels, receipts). Each page
// embeds the report designer from /designer, so a visitor edits a template in
// the browser and renders it with the .NET SDK in sdk/dotnet. The SDK talks to
// the report-server container named by ERD_REPORT_URL.
//
// It uses ASP.NET Core (part of .NET, no NuGet packages) and the SDK, so it
// runs in mcr.microsoft.com/dotnet/sdk:10.0 without extra dependencies.
//
// Routes:
//   GET  /, /reports, /labels, /receipts   the demo pages
//   GET  /assets/*                          demo stylesheet and page script
//   GET  /designer/*                        vendored designer v2.9.5 and fonts
//   GET  /api/examples/:kind                example templates with sample data
//   POST /api/render                        { template, data, format } -> bytes

using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Nodes;
using ERDesigns.ReportClient;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace ErdReportingDemo;

public static class Program
{
    public static async Task<int> Main()
    {
        try
        {
            var root = FindRepoRoot();
            var reportUrl = EnvOr("ERD_REPORT_URL", DemoServer.DefaultReportUrl);
            var client = CreateClient(reportUrl);
            var demo = new DemoServer(root, client);
            var host = EnvOr("HOST", "127.0.0.1");
            var port = ParsePort(EnvOr("PORT", "3000"));

            var builder = WebApplication.CreateBuilder();
            builder.Logging.ClearProviders();
            builder.WebHost.UseUrls($"http://{host}:{port}");
            builder.WebHost.ConfigureKestrel(options => options.Limits.MaxRequestBodySize = null);
            var app = builder.Build();
            app.Run(demo.HandleAsync);

            await app.StartAsync();
            var server = app.Services.GetRequiredService<IServer>();
            var address = server.Features.Get<IServerAddressesFeature>()?.Addresses.FirstOrDefault();
            var boundPort = address is not null && Uri.TryCreate(address, UriKind.Absolute, out var uri)
                ? uri.Port
                : port;
            var shownHost = host == "0.0.0.0" ? "127.0.0.1" : host;
            Console.WriteLine($"ERD Reporting C# demo: http://{shownHost}:{boundPort}");
            Console.WriteLine($"report-server: {reportUrl} (client mode: {client.Mode})");
            Console.Out.Flush();
            await app.WaitForShutdownAsync();
            return 0;
        }
        catch (Exception error)
        {
            Console.Error.WriteLine(error.Message);
            return 1;
        }
    }

    private static string FindRepoRoot()
    {
        for (var directory = new DirectoryInfo(Directory.GetCurrentDirectory());
             directory is not null;
             directory = directory.Parent)
        {
            if (File.Exists(Path.Combine(directory.FullName, "designer", "PROVENANCE")))
            {
                return directory.FullName;
            }
        }
        throw new InvalidOperationException("cannot find the repo root: designer/PROVENANCE is missing");
    }

    private static ReportClient CreateClient(string reportUrl)
    {
        var environment = new Dictionary<string, string?>();
        foreach (System.Collections.DictionaryEntry entry in Environment.GetEnvironmentVariables())
        {
            environment[(string)entry.Key] = entry.Value as string;
        }
        environment["ERD_REPORT_URL"] = reportUrl;
        return ReportClient.FromEnv(environment);
    }

    private static string EnvOr(string name, string fallback)
    {
        var value = Environment.GetEnvironmentVariable(name);
        return string.IsNullOrEmpty(value) ? fallback : value;
    }

    private static int ParsePort(string raw)
    {
        if (raw.Length == 0 ||
            !raw.All(char.IsAsciiDigit) ||
            !int.TryParse(raw, NumberStyles.None, CultureInfo.InvariantCulture, out var port) ||
            port > 65535)
        {
            throw new ArgumentException($"PORT must be a whole number between 0 and 65535, got \"{raw}\"");
        }
        return port;
    }
}

/// <summary>The demo HTTP server: pages, static files, examples and render.</summary>
internal sealed class DemoServer
{
    internal const int MaxBodyBytes = 32 * 1024 * 1024;
    internal const string DefaultReportUrl = "http://127.0.0.1:8080";

    // Language name shown on the demo pages.
    private const string Language = "C#";
    private const string VersionSlot = "<span class=\"demo-badge\" data-demo-versions></span>";
    private const string LanguageSlot = "<span data-demo-language></span>";
    private static readonly TimeSpan VersionTtl = TimeSpan.FromSeconds(10);

    private static readonly IReadOnlyDictionary<string, string> Pages = new Dictionary<string, string>
    {
        ["/"] = "index.html",
        ["/index.html"] = "index.html",
        ["/reports"] = "reports.html",
        ["/reports.html"] = "reports.html",
        ["/labels"] = "labels.html",
        ["/labels.html"] = "labels.html",
        ["/receipts"] = "receipts.html",
        ["/receipts.html"] = "receipts.html",
    };

    private static readonly IReadOnlyDictionary<string, string> MimeTypes = new Dictionary<string, string>
    {
        ["html"] = "text/html; charset=utf-8",
        ["js"] = "text/javascript; charset=utf-8",
        ["mjs"] = "text/javascript; charset=utf-8",
        ["css"] = "text/css; charset=utf-8",
        ["json"] = "application/json; charset=utf-8",
        ["txt"] = "text/plain; charset=utf-8",
        ["png"] = "image/png",
        ["jpg"] = "image/jpeg",
        ["jpeg"] = "image/jpeg",
        ["gif"] = "image/gif",
        ["svg"] = "image/svg+xml",
        ["webp"] = "image/webp",
        ["ico"] = "image/x-icon",
        ["woff"] = "font/woff",
        ["woff2"] = "font/woff2",
        ["ttf"] = "font/ttf",
        ["otf"] = "font/otf",
    };

    private static readonly HashSet<string> ExampleKinds = new(StringComparer.Ordinal)
    {
        "reports",
        "labels",
        "receipts",
    };

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = false,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
    };

    private static readonly UTF8Encoding StrictUtf8 = new(encoderShouldEmitUTF8Identifier: false, throwOnInvalidBytes: true);

    private readonly string _root;
    private readonly string _publicDir;
    private readonly string _designerDir;
    private readonly string _examplesDir;
    private readonly ReportClient _client;
    private readonly ServerVersionReader _versions;

    public DemoServer(string root, ReportClient client)
    {
        _root = root;
        _publicDir = Path.Combine(root, "examples", "shared", "public");
        _designerDir = Path.Combine(root, "designer");
        _examplesDir = Path.Combine(root, "shared", "examples");
        _client = client;
        _versions = new ServerVersionReader(client);
    }

    /// <summary>A request that fails before the demo server calls the SDK.</summary>
    private sealed class HttpError : Exception
    {
        public HttpError(int status, string message) : base(message)
        {
            Status = status;
        }

        public int Status { get; }
    }

    public async Task HandleAsync(HttpContext context)
    {
        var method = context.Request.Method.ToUpperInvariant();
        try
        {
            var rawTarget = context.Features.Get<IHttpRequestFeature>()?.RawTarget;
            if (string.IsNullOrEmpty(rawTarget))
            {
                rawTarget = context.Request.Path.Value ?? "/";
            }
            var query = rawTarget.IndexOf('?');
            var path = query >= 0 ? rawTarget[..query] : rawTarget;
            if (path.Length == 0)
            {
                path = "/";
            }
            await RouteAsync(context, method, path);
        }
        catch (HttpError error)
        {
            await SendJsonMessageAsync(context, method, error.Status, error.Message);
        }
        catch (ConnectionException error)
        {
            await SendJsonMessageAsync(context, method, 502,
                "The report server could not be reached: " + error.Message);
        }
        catch (ReportException error)
        {
            await SendJsonMessageAsync(context, method, 422, error.Message);
        }
        catch (Exception error)
        {
            Console.Error.WriteLine(error);
            try
            {
                await SendJsonMessageAsync(context, method, 500, "Internal error");
            }
            catch
            {
                // The client may already be gone.
            }
        }
    }

    private async Task RouteAsync(HttpContext context, string method, string path)
    {
        var readMethod = method == "GET" || method == "HEAD";
        if (readMethod)
        {
            if (Pages.TryGetValue(path, out var page))
            {
                await ServePageAsync(context, method, page);
                return;
            }
            if (path.StartsWith("/assets/", StringComparison.Ordinal))
            {
                var relative = "assets/" + DecodePath(path["/assets/".Length..]);
                await ServeStaticAsync(context, method, _publicDir, relative, "no-cache");
                return;
            }
            if (path.StartsWith("/designer/", StringComparison.Ordinal))
            {
                var relative = DecodePath(path["/designer/".Length..]);
                var cache = relative.Contains('/') ? "public, max-age=86400" : "public, max-age=3600";
                await ServeStaticAsync(context, method, _designerDir, relative, cache);
                return;
            }
            if (path.StartsWith("/api/examples/", StringComparison.Ordinal))
            {
                var kind = path["/api/examples/".Length..];
                if (!ExampleKinds.Contains(kind))
                {
                    throw new HttpError(404, "unknown example kind");
                }
                await SendJsonValueAsync(context, method, 200, LoadExamples(kind));
                return;
            }
        }

        if (path == "/api/render")
        {
            if (method != "POST")
            {
                throw new HttpError(405, "use POST for /api/render");
            }
            await ServeRenderAsync(context);
            return;
        }

        if (path.StartsWith("/api/examples/", StringComparison.Ordinal) && !readMethod)
        {
            throw new HttpError(405, "use GET for /api/examples");
        }

        throw new HttpError(404, "not found");
    }

    private async Task ServePageAsync(HttpContext context, string method, string page)
    {
        string document;
        try
        {
            document = await File.ReadAllTextAsync(Path.Combine(_publicDir, page), Encoding.UTF8);
        }
        catch (IOException)
        {
            throw new HttpError(404, "not found");
        }
        catch (UnauthorizedAccessException)
        {
            throw new HttpError(404, "not found");
        }
        if (!document.Contains(VersionSlot, StringComparison.Ordinal))
        {
            throw new HttpError(500, page + " has no version badge slot");
        }
        if (!document.Contains(LanguageSlot, StringComparison.Ordinal))
        {
            throw new HttpError(500, page + " has no language slot");
        }
        var badge = FormatVersionBadge(ReadDesignerVersion(), ReadSdkVersion(), await _versions.ReadAsync());
        var slot = document.IndexOf(VersionSlot, StringComparison.Ordinal);
        var badgeHtml = "<span class=\"demo-badge\">" + EscapeHtml(badge) + "</span>";
        var body = string.Concat(
            document.AsSpan(0, slot),
            badgeHtml,
            document.AsSpan(slot + VersionSlot.Length));
        body = body.Replace(LanguageSlot, EscapeHtml(Language), StringComparison.Ordinal);
        var headers = new Dictionary<string, string>
        {
            ["Content-Type"] = "text/html; charset=utf-8",
            ["Cache-Control"] = "no-store",
        };
        await SendBytesAsync(context, method, 200, headers, Encoding.UTF8.GetBytes(body));
    }

    private async Task ServeStaticAsync(
        HttpContext context, string method, string rootDir, string relative, string cacheControl)
    {
        if (relative.Contains('\0'))
        {
            throw new HttpError(400, "invalid path");
        }
        string rootReal;
        try
        {
            rootReal = Path.GetFullPath(rootDir);
            if (!Directory.Exists(rootReal))
            {
                throw new HttpError(404, "not found");
            }
        }
        catch (IOException)
        {
            throw new HttpError(404, "not found");
        }
        var normalized = relative.Replace('\\', '/');
        if (normalized.Split('/').Any(segment => segment == ".."))
        {
            throw new HttpError(403, "path is outside the served folder");
        }
        var rootPrefix = rootReal.EndsWith(Path.DirectorySeparatorChar)
            ? rootReal
            : rootReal + Path.DirectorySeparatorChar;
        string target;
        try
        {
            target = Path.GetFullPath(Path.Combine(rootReal, normalized));
        }
        catch (Exception error) when (error is ArgumentException or NotSupportedException or PathTooLongException)
        {
            throw new HttpError(400, "invalid path");
        }
        if (target != rootReal && !target.StartsWith(rootPrefix, StringComparison.Ordinal))
        {
            throw new HttpError(403, "path is outside the served folder");
        }
        if (!File.Exists(target))
        {
            throw new HttpError(404, "not found");
        }
        byte[] data;
        try
        {
            data = await File.ReadAllBytesAsync(target);
        }
        catch (IOException)
        {
            throw new HttpError(404, "not found");
        }
        catch (UnauthorizedAccessException)
        {
            throw new HttpError(404, "not found");
        }
        var extension = Path.GetExtension(target).TrimStart('.').ToLowerInvariant();
        var contentType = MimeTypes.GetValueOrDefault(extension, "application/octet-stream");
        var headers = new Dictionary<string, string>
        {
            ["Content-Type"] = contentType,
            ["Cache-Control"] = cacheControl,
        };
        await SendBytesAsync(context, method, 200, headers, data);
    }

    private async Task ServeRenderAsync(HttpContext context)
    {
        var body = await ReadBodyAsync(context);
        JsonNode? parsed;
        try
        {
            parsed = JsonNode.Parse(Encoding.UTF8.GetString(body));
        }
        catch (JsonException)
        {
            throw new HttpError(400, "request body is not valid JSON");
        }
        catch (ArgumentException)
        {
            throw new HttpError(400, "request body is not valid JSON");
        }
        if (parsed is not JsonObject raw)
        {
            throw new HttpError(400, "request body must be a JSON object");
        }
        if (!raw.TryGetPropertyValue("template", out var templateNode) || templateNode is not JsonObject template)
        {
            throw new HttpError(400, "`template` must be the parsed template object");
        }
        var data = new JsonObject();
        if (raw.TryGetPropertyValue("data", out var dataNode))
        {
            if (dataNode is not JsonObject given)
            {
                throw new HttpError(400, "`data` must be a JSON object");
            }
            data = given;
        }
        string? format = raw.TryGetPropertyValue("format", out var formatNode) &&
                         formatNode is JsonValue formatValue &&
                         formatValue.TryGetValue<string>(out var formatText)
            ? formatText
            : null;
        if (format is null || !Protocol.Formats.Contains(format))
        {
            throw new HttpError(400, "`format` must be one of: " + string.Join(", ", Protocol.Formats));
        }

        var result = await _client.RenderAsync(RenderRequest.InFormat(format, template).WithData(data));
        var headers = new Dictionary<string, string>
        {
            ["Content-Type"] = result.ContentType,
            ["Content-Disposition"] = $"inline; filename=\"render.{result.Format}\"",
            ["Cache-Control"] = "no-store",
            ["X-Erd-Format"] = result.Format,
            ["X-Erd-Mode"] = _client.Mode,
            ["X-Erd-Output-Bytes"] = result.OutputBytes.ToString(CultureInfo.InvariantCulture),
        };
        if (result.Pages is not null)
        {
            headers["X-Erd-Pages"] = result.Pages.Value.ToString(CultureInfo.InvariantCulture);
        }
        if (result.DurationMs is not null)
        {
            headers["X-Erd-Duration-Ms"] = result.DurationMs.Value.ToString(CultureInfo.InvariantCulture);
        }
        await SendBytesAsync(context, "POST", 200, headers, result.Bytes);
    }

    private async Task<byte[]> ReadBodyAsync(HttpContext context)
    {
        if (context.Request.ContentLength is > MaxBodyBytes)
        {
            throw new HttpError(413, $"request body is larger than {MaxBodyBytes} bytes");
        }
        using var body = new MemoryStream();
        var buffer = new byte[65_536];
        while (true)
        {
            var read = await context.Request.Body.ReadAsync(buffer.AsMemory(0, buffer.Length), context.RequestAborted);
            if (read == 0)
            {
                break;
            }
            if (body.Length + read > MaxBodyBytes)
            {
                throw new HttpError(413, $"request body is larger than {MaxBodyBytes} bytes");
            }
            body.Write(buffer, 0, read);
        }
        return body.ToArray();
    }

    private async Task SendJsonMessageAsync(HttpContext context, string method, int status, string message)
    {
        var payload = new JsonObject { ["error"] = message };
        await SendJsonValueAsync(context, method, status, payload);
    }

    private async Task SendJsonValueAsync(HttpContext context, string method, int status, JsonNode value)
    {
        var body = Encoding.UTF8.GetBytes(value.ToJsonString(JsonOptions));
        var headers = new Dictionary<string, string>
        {
            ["Content-Type"] = "application/json; charset=utf-8",
            ["Cache-Control"] = "no-store",
        };
        await SendBytesAsync(context, method, status, headers, body);
    }

    private async Task SendBytesAsync(
        HttpContext context, string method, int status, IDictionary<string, string> headers, byte[] body)
    {
        if (context.Response.HasStarted)
        {
            return;
        }
        context.Response.StatusCode = status;
        foreach (var (name, value) in headers)
        {
            context.Response.Headers[name] = value;
        }
        context.Response.ContentLength = body.Length;
        if (method == "HEAD" || body.Length == 0)
        {
            return;
        }
        try
        {
            await context.Response.Body.WriteAsync(body, context.RequestAborted);
        }
        catch (IOException)
        {
            // The client may already be gone.
        }
        catch (OperationCanceledException)
        {
            // The client may already be gone.
        }
    }

    private JsonNode? ReadJsonFile(string path)
    {
        string text;
        try
        {
            text = File.ReadAllText(path, Encoding.UTF8);
        }
        catch (IOException)
        {
            throw new HttpError(500, "example file is missing: " + ShowPath(path));
        }
        catch (UnauthorizedAccessException)
        {
            throw new HttpError(500, "example file is missing: " + ShowPath(path));
        }
        try
        {
            return JsonNode.Parse(text);
        }
        catch (JsonException)
        {
            throw new HttpError(500, "example file is not valid JSON: " + ShowPath(path));
        }
        catch (ArgumentException)
        {
            throw new HttpError(500, "example file is not valid JSON: " + ShowPath(path));
        }
    }

    /// <summary>Reads one example folder and returns its entries with template and data inlined.</summary>
    private JsonArray LoadExamples(string kind)
    {
        var directory = Path.Combine(_examplesDir, kind);
        var indexValue = ReadJsonFile(Path.Combine(directory, "index.json"));
        if (indexValue is not JsonArray index)
        {
            throw new HttpError(500, $"example index for {kind} is not an array");
        }
        var examples = new JsonArray();
        foreach (var item in index)
        {
            var slug = item is JsonObject entryObject &&
                       entryObject.TryGetPropertyValue("slug", out var slugNode) &&
                       slugNode is JsonValue slugValue &&
                       slugValue.TryGetValue<string>(out var slugText)
                ? slugText
                : null;
            if (slug is null || !IsValidSlug(slug))
            {
                throw new HttpError(500, $"example index for {kind} has an entry without a valid slug");
            }
            var merged = (JsonObject)((JsonObject)item!).DeepClone();
            merged["template"] = ReadJsonFile(Path.Combine(directory, slug + ".json"));
            merged["data"] = ReadJsonFile(Path.Combine(directory, slug + ".data.json"));
            examples.Add(merged);
        }
        return examples;
    }

    private static bool IsValidSlug(string slug)
    {
        if (slug.Length == 0)
        {
            return false;
        }
        foreach (var c in slug)
        {
            if (!((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '-'))
            {
                return false;
            }
        }
        return true;
    }

    private string ShowPath(string path)
    {
        return Path.GetRelativePath(_root, path).Replace('\\', '/');
    }

    /// <summary>Reads the designer version from designer/PROVENANCE (`release=designer-v2.9.5`).</summary>
    private string ReadDesignerVersion()
    {
        string[] lines;
        try
        {
            lines = File.ReadAllLines(Path.Combine(_designerDir, "PROVENANCE"), Encoding.UTF8);
        }
        catch (IOException)
        {
            throw new HttpError(500, "designer/PROVENANCE is missing");
        }
        catch (UnauthorizedAccessException)
        {
            throw new HttpError(500, "designer/PROVENANCE is missing");
        }
        const string prefix = "release=designer-v";
        foreach (var line in lines)
        {
            if (line.StartsWith(prefix, StringComparison.Ordinal))
            {
                var version = line[prefix.Length..].Trim();
                if (version.Length > 0)
                {
                    return version;
                }
            }
        }
        throw new HttpError(500, "designer/PROVENANCE has no designer release line");
    }

    /// <summary>Reads the SDK version from sdk/dotnet/VERSION.</summary>
    private string ReadSdkVersion()
    {
        string text;
        try
        {
            text = File.ReadAllText(Path.Combine(_root, "sdk", "dotnet", "VERSION"), Encoding.UTF8);
        }
        catch (IOException)
        {
            throw new HttpError(500, "sdk/dotnet/VERSION is missing");
        }
        catch (UnauthorizedAccessException)
        {
            throw new HttpError(500, "sdk/dotnet/VERSION is missing");
        }
        var version = text.Trim();
        if (version.Length == 0)
        {
            throw new HttpError(500, "sdk/dotnet/VERSION has no version");
        }
        return version;
    }

    /// <summary>Reads the report server version from its health answer, with a short cache.</summary>
    private sealed class ServerVersionReader
    {
        private readonly ReportClient _client;
        private readonly object _gate = new();
        private bool _cached;
        private string _value = "";
        private long _readAt;

        public ServerVersionReader(ReportClient client)
        {
            _client = client;
        }

        public async Task<string> ReadAsync()
        {
            lock (_gate)
            {
                if (_cached && Stopwatch.GetElapsedTime(_readAt) < VersionTtl)
                {
                    return _value;
                }
            }
            var next = "";
            try
            {
                var health = await _client.HealthAsync();
                if (!string.IsNullOrEmpty(health.Version))
                {
                    next = health.Version!;
                }
            }
            catch (Exception)
            {
                // A down report server shows "?" in the badge.
            }
            lock (_gate)
            {
                _value = next;
                _readAt = Stopwatch.GetTimestamp();
                _cached = true;
            }
            return next;
        }
    }

    /// <summary>Builds the badge text, e.g. `Designer v2.9.5 · SDK 1.3.0 · ERD-Report Server 1.3.0`.</summary>
    private static string FormatVersionBadge(string designer, string sdk, string server)
    {
        var serverPart = string.IsNullOrEmpty(server) ? "ERD-Report Server ?" : "ERD-Report Server " + server;
        return $"Designer v{designer} · SDK {sdk} · {serverPart}";
    }

    private static string EscapeHtml(string value)
    {
        var output = new StringBuilder(value.Length);
        foreach (var c in value)
        {
            switch (c)
            {
                case '&':
                    output.Append("&amp;");
                    break;
                case '<':
                    output.Append("&lt;");
                    break;
                case '>':
                    output.Append("&gt;");
                    break;
                case '"':
                    output.Append("&quot;");
                    break;
                case '\'':
                    output.Append("&#x27;");
                    break;
                default:
                    output.Append(c);
                    break;
            }
        }
        return output.ToString();
    }

    private static string DecodePath(string value)
    {
        var bytes = new List<byte>(value.Length);
        var index = 0;
        while (index < value.Length)
        {
            var c = value[index];
            if (c == '%')
            {
                if (index + 2 >= value.Length)
                {
                    throw new HttpError(400, "invalid percent-encoding in the path");
                }
                var high = HexDigit(value[index + 1]);
                var low = HexDigit(value[index + 2]);
                if (high < 0 || low < 0)
                {
                    throw new HttpError(400, "invalid percent-encoding in the path");
                }
                bytes.Add((byte)((high << 4) | low));
                index += 3;
            }
            else if (char.IsHighSurrogate(c) && index + 1 < value.Length && char.IsLowSurrogate(value[index + 1]))
            {
                bytes.AddRange(Encoding.UTF8.GetBytes(value.Substring(index, 2)));
                index += 2;
            }
            else
            {
                bytes.AddRange(Encoding.UTF8.GetBytes(c.ToString()));
                index++;
            }
        }
        try
        {
            return StrictUtf8.GetString(bytes.ToArray());
        }
        catch (DecoderFallbackException)
        {
            throw new HttpError(400, "invalid percent-encoding in the path");
        }
    }

    private static int HexDigit(char c)
    {
        if (c >= '0' && c <= '9')
        {
            return c - '0';
        }
        if (c >= 'a' && c <= 'f')
        {
            return c - 'a' + 10;
        }
        if (c >= 'A' && c <= 'F')
        {
            return c - 'A' + 10;
        }
        return -1;
    }
}
