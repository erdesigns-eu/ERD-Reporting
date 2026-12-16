using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient;

/// <summary>Host-side configuration; a request can never name these, least of all PEM paths.</summary>
public sealed class ProtocolHost
{
    /// <summary>Binary only: the font directory handed to the renderer (<c>fonts</c> in the manifest).</summary>
    public string? FontsPath { get; init; }

    /// <summary>Binary only: the host resources directory (<c>resources</c> in the manifest).</summary>
    public string? ResourcesPath { get; init; }

    /// <summary>Binary only: the profiles this machine may sign with, by name.</summary>
    public IReadOnlyDictionary<string, JsonObject>? SigningProfiles { get; init; }

    /// <summary>Container only: whether the server's health advertises <c>signingProfile</c> support.</summary>
    public bool SigningProfilesSupported { get; init; }
}

/// <summary>
/// Protocol version 2: the request the binary reads on standard input and the result line it
/// answers, implemented once so no caller counts sections by hand.
/// <code>
///   request  = manifest "\n" template data {reports} [password] EOF
///   response = result-line "\n" document
/// </code>
/// </summary>
public static class Protocol
{
    public const int Version = 2;

    /// <summary>Every output format the engine renders.</summary>
    public static readonly IReadOnlyList<string> Formats = new[]
    {
        "pdf", "docx", "xlsx", "html", "peppol", "facturx", "iso20022", "csv", "tsv", "json", "png", "jpeg", "webp",
        "zpl", "tspl", "epl2", "cpcl", "dymo", "escpos",
    };

    private static readonly HashSet<string> ImageFormats = new() { "png", "jpeg", "webp" };

    private static readonly string[] ManifestMembers =
    {
        "protocol", "sections", "format", "page", "options", "resources", "fonts", "locale",
        "timeZone", "styleSheet", "exportOptions", "parameters", "now", "signing",
        "signingProfile", "encryptionType",
    };

    // The corpus is written by a PHP encoder with unescaped slashes and unicode: the same bytes
    // matter, so HTML-sensitive characters stay as they are rather than becoming \u003C.
    internal static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = false,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
    };

    internal static byte[] JsonBytes(JsonNode? value, string what)
    {
        try
        {
            return Encoding.UTF8.GetBytes(EcmaJson.Serialize(value, JsonOptions));
        }
        catch (Exception error)
        {
            throw new ClientConfigException($"{what} is not serialisable as JSON: {error.Message}");
        }
    }

    /// <summary>Builds the whole protocol-2 request: the manifest line and its sections.</summary>
    public static byte[] Encode(RenderRequest request, ProtocolHost? host = null, string mode = "binary")
    {
        host ??= new ProtocolHost();
        var format = request.Format;

        if (request.Template is null)
        {
            throw new ClientConfigException(
                "a template is required; templateId exists only on the Cloud transport");
        }
        if (request.Page is not null && !ImageFormats.Contains(format))
        {
            throw new ClientConfigException(
                $"page belongs to png, jpeg and webp; a {format} render carries every page");
        }
        if (request.Options is not null && !ImageFormats.Contains(format))
        {
            throw new ClientConfigException(
                $"options belongs to png, jpeg and webp; a {format} render takes none");
        }
        if (request.Password is not null)
        {
            if (format != "xlsx")
            {
                throw new ClientConfigException(
                    $"a password belongs to xlsx; a {format} render takes none");
            }
            if (request.Password.Length == 0)
            {
                throw new ClientConfigException("a password must not be empty");
            }
        }
        if (request.EncryptionType is not null && request.Password is null)
        {
            throw new ClientConfigException("encryptionType needs a password");
        }

        JsonObject? signingMember = null;
        if (request.SigningProfile is not null)
        {
            if (format != "pdf")
            {
                throw new ClientConfigException(
                    $"a signing profile belongs to pdf; a {format} render cannot be signed");
            }
            if (mode == "binary")
            {
                if (host.SigningProfiles is null ||
                    !host.SigningProfiles.TryGetValue(request.SigningProfile, out var profile))
                {
                    throw new ClientConfigException(
                        $"no signing profile \"{request.SigningProfile}\" is configured for the binary");
                }
                signingMember = (JsonObject)profile.DeepClone();
            }
            else if (!host.SigningProfilesSupported)
            {
                throw new UnsupportedCapabilityException(
                    "signingProfile", "the installed server does not advertise signing profiles", mode);
            }
        }

        var templateBytes = JsonBytes(request.Template, "the template");
        var dataBytes = JsonBytes(request.Data ?? new JsonObject(), "data");

        var sections = new JsonObject
        {
            ["template"] = templateBytes.Length,
            ["data"] = dataBytes.Length,
        };

        var reportBytes = new List<byte[]>();
        var reports = request.Reports;
        if (reports is not null && reports.Count > 0)
        {
            var sizes = new JsonObject();
            foreach (var entry in reports)
            {
                if (entry.Value is not JsonObject report)
                {
                    throw new ClientConfigException($"the subreport \"{entry.Key}\" is not an object");
                }
                if (report.Count == 1 && report["templateId"] is not null)
                {
                    throw new UnsupportedCapabilityException(
                        "reports.templateId",
                        "a subreport by template id is a Cloud feature; send the template itself",
                        mode);
                }
                var bytes = JsonBytes(report, $"the subreport \"{entry.Key}\"");
                reportBytes.Add(bytes);
                sizes[entry.Key] = bytes.Length;
            }
            sections["reports"] = sizes;
        }

        var passwordBytes = request.Password is null ? null : Encoding.UTF8.GetBytes(request.Password);
        if (passwordBytes is not null)
        {
            sections["password"] = passwordBytes.Length;
        }

        var manifest = new JsonObject
        {
            ["protocol"] = Version,
            ["sections"] = sections,
            ["format"] = format,
        };
        if (request.Page is not null)
        {
            manifest["page"] = request.Page;
        }
        if (request.Options is not null)
        {
            // Passed through as given: a value range (dpi, quality) is the engine's decision, and
            // a member the caller added travels so the engine can refuse it by name.
            manifest["options"] = request.Options.DeepClone();
        }
        if (host.ResourcesPath is not null)
        {
            manifest["resources"] = host.ResourcesPath;
        }
        if (host.FontsPath is not null)
        {
            manifest["fonts"] = host.FontsPath;
        }
        foreach (var (member, key) in new[]
                 {
                     ("locale", "locale"), ("timeZone", "timeZone"), ("styleSheet", "styleSheet"),
                     ("exportOptions", "exportOptions"), ("parameters", "parameters"), ("now", "now"),
                 })
        {
            if (request.Values[key] is JsonNode value)
            {
                manifest[member] = value.DeepClone();
            }
        }
        if (signingMember is not null)
        {
            manifest["signing"] = signingMember;
        }
        else if (request.SigningProfile is not null)
        {
            manifest["signingProfile"] = request.SigningProfile;
        }
        if (request.EncryptionType is not null)
        {
            manifest["encryptionType"] = request.EncryptionType;
        }

        foreach (var member in manifest.Select(pair => pair.Key))
        {
            if (!ManifestMembers.Contains(member))
            {
                throw new ClientConfigException($"unknown manifest member \"{member}\"");
            }
        }

        var manifestBytes = JsonBytes(manifest, "the manifest");
        var total = manifestBytes.Length + 1 + templateBytes.Length + dataBytes.Length +
                    reportBytes.Sum(bytes => bytes.Length) + (passwordBytes?.Length ?? 0);
        var requestBytes = new byte[total];
        var offset = 0;

        void Append(byte[] bytes)
        {
            Buffer.BlockCopy(bytes, 0, requestBytes, offset, bytes.Length);
            offset += bytes.Length;
        }

        Append(manifestBytes);
        requestBytes[offset++] = 0x0a;
        Append(templateBytes);
        Append(dataBytes);
        foreach (var bytes in reportBytes)
        {
            Append(bytes);
        }
        if (passwordBytes is not null)
        {
            Append(passwordBytes);
        }

        return requestBytes;
    }

    /// <summary>
    /// Splits the binary's standard output into its result line and the document. The engine
    /// writes the line, a newline, and exactly <c>outputBytes</c> bytes.
    /// </summary>
    public static (JsonObject Line, byte[] Document) DecodeStdout(byte[] stdout)
    {
        var newline = Array.IndexOf(stdout, (byte)0x0a);
        if (newline < 0)
        {
            throw new ClientConfigException("the renderer wrote no result line");
        }
        var text = Encoding.UTF8.GetString(stdout, 0, newline);
        JsonObject line;
        try
        {
            line = JsonNode.Parse(text) as JsonObject
                   ?? throw new ClientConfigException($"the renderer's result line is not an object: {text}");
        }
        catch (JsonException)
        {
            throw new ClientConfigException($"the renderer's result line is not JSON: {text[..Math.Min(text.Length, 200)]}");
        }
        var start = newline + 1;
        var outputBytes = line["outputBytes"] is JsonNode node ? node.GetValue<int>() : 0;
        var end = start + outputBytes;
        if (stdout.Length < end)
        {
            throw new ClientConfigException(
                $"the renderer promised {outputBytes} bytes but wrote {stdout.Length - start}");
        }
        var document = new byte[outputBytes];
        Buffer.BlockCopy(stdout, start, document, 0, outputBytes);
        return (line, document);
    }

    /// <summary>A refusal line, from the binary's standard error or a container's body.</summary>
    public static JsonObject? ParseDiagnostic(string text)
    {
        var trimmed = text.Trim();
        if (trimmed.Length == 0)
        {
            return null;
        }
        var firstLine = trimmed.Split('\n')[0].Trim();
        var candidate = firstLine.StartsWith('{') ? firstLine : trimmed;
        try
        {
            return JsonNode.Parse(candidate) as JsonObject;
        }
        catch (JsonException)
        {
            // Not JSON: the text is the detail.
        }
        return new JsonObject { ["detail"] = trimmed[..Math.Min(trimmed.Length, 500)] };
    }

    /// <summary>The HTTP status a protocol exit code answers.</summary>
    public static int StatusForExit(int exitCode) => exitCode switch
    {
        0 => 200,
        2 => 400,
        3 or 4 or 5 => 422,
        _ => 500,
    };

    internal static string? String(JsonObject? line, string member) =>
        line?[member] is JsonNode node ? node.ToString() : null;

    // A raster label or receipt reports a fractional dpi (203.2 for a label at 8 dots/mm), so a
    // number is truncated to whole dpi, as the Python and Go clients do. Line keeps the raw value.
    internal static int? Int(JsonObject? line, string member)
    {
        if (line?[member] is not JsonValue value)
        {
            return null;
        }
        if (value.TryGetValue<int>(out var whole))
        {
            return whole;
        }
        if (value.TryGetValue<double>(out var real))
        {
            return (int)Math.Truncate(real);
        }
        return value.GetValue<int>();
    }

    internal static double? Double(JsonObject? line, string member) =>
        line?[member] is JsonNode node ? node.GetValue<double>() : null;
}
