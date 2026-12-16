using System.Diagnostics;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient;

/// <summary>Constructor options: pass what the deployment has, the client picks the transport.</summary>
public sealed class ReportClientOptions
{
    /// <summary><c>https://api.erd.example</c> for Cloud, <c>http://192.168.1.20:8080</c> for a container.</summary>
    public string? BaseUrl { get; init; }

    /// <summary>Cloud API key. Never needed for a container, and never sent to a binary.</summary>
    public string? ApiKey { get; init; }

    /// <summary><c>erd-report-render</c>. Defaults to <c>ERD_REPORT_RENDERER</c>, then <c>PATH</c>.</summary>
    public string? RendererPath { get; init; }

    /// <summary>Force a transport instead of inferring it from what was passed.</summary>
    public string? Mode { get; init; }

    /// <summary>Request timeout (HTTP) or process timeout (binary). Default 120000 ms.</summary>
    public int TimeoutMs { get; init; } = 120_000;

    /// <summary>How many renders run at once; the transport's health decides unless pinned.</summary>
    public int? MaxConcurrency { get; init; }

    /// <summary>Binary transport: the signing profiles this machine may use, by name.</summary>
    public IReadOnlyDictionary<string, JsonObject>? SigningProfiles { get; init; }

    /// <summary>Binary transport: the font directory handed to the renderer.</summary>
    public string? FontsPath { get; init; }

    /// <summary>Binary transport: the host resources directory.</summary>
    public string? ResourcesPath { get; init; }

    /// <summary>How often a retryable failure is retried. Default 0.</summary>
    public int Retries { get; init; }

    /// <summary>Base delay between retries; the n-th wait is <c>RetryDelayMs * n</c>. Default 250.</summary>
    public int RetryDelayMs { get; init; } = 250;

    /// <summary>Test seam: the handler the HTTP transports use.</summary>
    public HttpMessageHandler? Handler { get; init; }
}

/// <summary>What the chosen transport can actually do.</summary>
public sealed class Capabilities
{
    public string Mode { get; init; } = "binary";
    public int Protocol { get; init; } = ERDesigns.ReportClient.Protocol.Version;
    public IReadOnlyList<string> Formats { get; init; } = ERDesigns.ReportClient.Protocol.Formats;
    public bool TemplatesById { get; init; }
    public bool Idempotency { get; init; }
    public bool JsonRender { get; init; }
    public bool Streaming { get; init; }
    public bool Usage { get; init; }
    public string Signing { get; init; } = "none";
    public bool SigningProfiles { get; init; }
    public int MaxConcurrency { get; init; } = 1;
    public string? Version { get; init; }
    public bool? Licensed { get; init; }
}

/// <summary>A normalised answer to <c>client.HealthAsync()</c>.</summary>
public sealed class HealthResult
{
    public string Mode { get; init; } = "binary";
    public string Status { get; init; } = "unknown";
    public int Protocol { get; init; } = ERDesigns.ReportClient.Protocol.Version;
    public IReadOnlyList<string> Formats { get; init; } = ERDesigns.ReportClient.Protocol.Formats;
    public string? Version { get; init; }
    public bool? Licensed { get; init; }

    /// <summary>How many renders the server runs at once, and how many wait.</summary>
    public ConcurrencyInfo? Concurrency { get; init; }

    public bool? SigningProfiles { get; init; }
    public bool? JsonRender { get; init; }
    public bool? Idempotency { get; init; }
}

/// <summary>How many renders the server runs at once, and how many wait.</summary>
public sealed class ConcurrencyInfo
{
    public int Max { get; init; }
    public int? InFlight { get; init; }
    public int? Queued { get; init; }
}

/// <summary>A job's state: still running, or its result once it finished.</summary>
public sealed class JobState
{
    internal JobState(bool running, RenderResult? result)
    {
        Running = running;
        Result = result;
    }

    public bool Running { get; }
    public RenderResult? Result { get; }
}

/// <summary>
/// One client, three transports. The constructor decides which one from what it was given; the
/// request, the result and the errors are the same whichever it is.
/// </summary>
public sealed class ReportClient
{
    private const int DefaultTimeoutMs = 120_000;

    private readonly HttpTransport? _http;
    private readonly ProtocolHost _host;
    private readonly string _rendererPath = string.Empty;
    private readonly int _retries;
    private readonly int _retryDelayMs;
    private readonly int? _maxConcurrencyOption;
    private SemaphoreSlim? _slots;
    private Capabilities? _capabilities;
    private int _limit = 1;
    private bool _limitResolved;

    public ReportClient(ReportClientOptions? options = null)
    {
        options ??= new ReportClientOptions();
        if (options.TimeoutMs <= 0)
        {
            throw new ClientConfigException("TimeoutMs must be a positive number of milliseconds");
        }
        if (options.Retries < 0)
        {
            throw new ClientConfigException("Retries must be a non-negative whole number");
        }
        if (options.RetryDelayMs < 0)
        {
            throw new ClientConfigException("RetryDelayMs must be zero or a positive number");
        }
        TimeoutMs = options.TimeoutMs;
        _retries = options.Retries;
        _retryDelayMs = options.RetryDelayMs;
        _maxConcurrencyOption = options.MaxConcurrency is null
            ? null
            : Math.Max(1, options.MaxConcurrency.Value);

        var baseUrl = string.IsNullOrEmpty(options.BaseUrl) ? null : options.BaseUrl!.TrimEnd('/');
        var apiKey = string.IsNullOrEmpty(options.ApiKey) ? null : options.ApiKey;
        var rendererPath = string.IsNullOrEmpty(options.RendererPath) ? null : options.RendererPath;
        Mode = (options.Mode ?? InferMode(baseUrl, apiKey, rendererPath)).ToLowerInvariant();

        _host = new ProtocolHost
        {
            FontsPath = options.FontsPath,
            ResourcesPath = options.ResourcesPath,
            SigningProfiles = options.SigningProfiles,
        };

        switch (Mode)
        {
            case "cloud":
                if (baseUrl is null)
                {
                    throw new ClientConfigException("the cloud transport needs BaseUrl");
                }
                if (apiKey is null)
                {
                    throw new ClientConfigException("the cloud transport needs ApiKey");
                }
                _http = new HttpTransport(baseUrl, apiKey, cloud: true, options.Handler);
                break;
            case "container":
                if (baseUrl is null)
                {
                    throw new ClientConfigException("the container transport needs BaseUrl");
                }
                _http = new HttpTransport(baseUrl, apiKey, cloud: false, options.Handler);
                break;
            case "binary":
                _rendererPath = rendererPath
                                ?? Environment.GetEnvironmentVariable("ERD_REPORT_RENDERER")
                                ?? "erd-report-render";
                break;
            default:
                throw new ClientConfigException($"unknown mode \"{Mode}\"");
        }
    }

    public string Mode { get; }
    public int TimeoutMs { get; }
    public int Retries => _retries;
    public int RetryDelayMs => _retryDelayMs;
    public string? RendererPath => Mode == "binary" ? _rendererPath : null;

    /// <summary>How many renders run at once; the transport's health decides unless it was pinned.</summary>
    public int MaxConcurrency => _limit;

    /// <summary>Builds a client from <c>ERD_REPORT_URL</c>, <c>ERD_REPORT_API_KEY</c> and <c>ERD_REPORT_RENDERER</c>.</summary>
    public static ReportClient FromEnv(IReadOnlyDictionary<string, string?>? env = null)
    {
        env ??= Environment.GetEnvironmentVariables()
            .Cast<System.Collections.DictionaryEntry>()
            .ToDictionary(entry => (string)entry.Key, entry => (string?)entry.Value);

        string? Get(string name) =>
            env.TryGetValue(name, out var value) && !string.IsNullOrEmpty(value) ? value : null;

        var mode = Get("ERD_REPORT_MODE");
        return new ReportClient(new ReportClientOptions
        {
            BaseUrl = Get("ERD_REPORT_URL"),
            ApiKey = Get("ERD_REPORT_API_KEY"),
            RendererPath = Get("ERD_REPORT_RENDERER"),
            Mode = mode is "cloud" or "container" or "binary" ? mode : null,
            TimeoutMs = int.TryParse(Get("ERD_REPORT_TIMEOUT_MS"), out var timeout) && timeout > 0
                ? timeout
                : DefaultTimeoutMs,
        });
    }

    private static string InferMode(string? baseUrl, string? apiKey, string? rendererPath)
    {
        if (baseUrl is not null && rendererPath is not null)
        {
            throw new ClientConfigException(
                "both BaseUrl and RendererPath were given; pass Mode \"cloud\", \"container\" or \"binary\"");
        }
        if (baseUrl is not null)
        {
            return apiKey is not null ? "cloud" : "container";
        }
        return "binary";
    }

    /// <summary>Renders one document. The same call works on every transport.</summary>
    public async Task<RenderResult> RenderAsync(RenderRequest request, CancellationToken cancellationToken = default)
    {
        var prepared = await PrepareAsync(request, cancellationToken);
        await EnsureLimitAsync(cancellationToken);
        return await WithRetriesAsync(prepared, () => WithSlotAsync(
            () => ExecuteAsync(prepared.Request, prepared.TimeoutMs, cancellationToken), cancellationToken), cancellationToken);
    }

    /// <summary>Renders one document and waits for it.</summary>
    public RenderResult Render(RenderRequest request) => RenderAsync(request).GetAwaiter().GetResult();

    /// <summary>
    /// Renders every request and answers the results in request order. The pool is the
    /// transport's own limit, or <paramref name="concurrency"/> — never more than the transport
    /// allows, except on the binary where the default of one process is a default, not a
    /// capacity. The first failure stops new renders; the ones already running finish and the
    /// first failure is then thrown.
    /// </summary>
    public async Task<IReadOnlyList<RenderResult>> RenderManyAsync(
        IReadOnlyList<RenderRequest> requests,
        int? concurrency = null,
        CancellationToken cancellationToken = default)
    {
        if (requests.Count == 0)
        {
            return Array.Empty<RenderResult>();
        }
        await EnsureLimitAsync(cancellationToken);
        var requested = concurrency is null ? null : (int?)Math.Max(1, concurrency.Value);
        var limit = requested is null
            ? _limit
            : Mode == "binary" ? requested.Value : Math.Min(_limit, requested.Value);

        var results = new RenderResult[requests.Count];
        var gate = new object();
        var next = 0;
        Exception? failure = null;

        async Task WorkerAsync()
        {
            while (true)
            {
                int index;
                lock (gate)
                {
                    if (failure is not null)
                    {
                        return;
                    }
                    index = next;
                    next++;
                }
                if (index >= requests.Count)
                {
                    return;
                }
                try
                {
                    var prepared = await PrepareAsync(requests[index], cancellationToken);
                    results[index] = await WithRetriesAsync(
                        prepared,
                        () => ExecuteAsync(prepared.Request, prepared.TimeoutMs, cancellationToken),
                        cancellationToken);
                }
                catch (Exception error) when (error is not OperationCanceledException)
                {
                    lock (gate)
                    {
                        failure ??= error;
                    }
                    return;
                }
            }
        }

        var workers = Math.Min(limit, requests.Count);
        await Task.WhenAll(Enumerable.Range(0, workers).Select(_ => WorkerAsync()));
        if (failure is not null)
        {
            throw failure;
        }
        return results;
    }

    /// <summary>
    /// Streams one document: metadata from the response head, then the body as chunks. The HTTP
    /// transports stream; the binary writes one buffered document and refuses.
    /// </summary>
    public async Task<ReportStream> RenderStreamAsync(
        RenderRequest request,
        CancellationToken cancellationToken = default)
    {
        if (Mode == "binary")
        {
            throw new UnsupportedCapabilityException(
                "streaming", "the binary transport produces one buffered document; use Render", Mode);
        }
        if (request.Template is null && request.TemplateId is null)
        {
            throw new ClientConfigException("a template or a templateId is required");
        }
        if (request.TemplateId is not null && Mode != "cloud")
        {
            throw new UnsupportedCapabilityException(
                "templatesById",
                "rendering a stored template by id is a Cloud feature; send the template itself",
                Mode);
        }
        var timeoutMs = request.TimeoutMs ?? TimeoutMs;
        var (response, metadata, line) = await _http!.StartStreamAsync(request, timeoutMs, cancellationToken);
        return new ReportStream(response, metadata, line, request.Format);
    }

    /// <summary>Renders and writes the document to <paramref name="path"/>; same result as <c>Render</c>.</summary>
    public async Task<RenderResult> RenderToFileAsync(
        string path,
        RenderRequest request,
        CancellationToken cancellationToken = default)
    {
        var result = await RenderAsync(request, cancellationToken);
        result.Save(path);
        return result;
    }

    /// <summary>Submits a render to the container's job route; the id is polled with <see cref="JobAsync"/>.</summary>
    public async Task<string> RenderJobAsync(RenderRequest request, CancellationToken cancellationToken = default)
    {
        if (Mode != "container")
        {
            throw new UnsupportedCapabilityException(
                "asyncJobs", "async jobs are served by the container transport", Mode);
        }
        if (request.IdempotencyKey is not null)
        {
            throw new UnsupportedCapabilityException(
                "idempotency",
                "an async job is addressed by its own id; Idempotency-Key belongs to Render",
                Mode);
        }
        if (request.TemplateId is not null)
        {
            throw new UnsupportedCapabilityException(
                "templatesById", "the container has no template store; send the template itself", "container");
        }
        if (request.Template is null)
        {
            throw new ClientConfigException("a template is required; templateId exists only on Cloud");
        }
        var capabilities = await CapabilitiesAsync(cancellationToken);
        var host = new ProtocolHost { SigningProfilesSupported = capabilities.SigningProfiles };
        var payload = Protocol.Encode(request, host, "container");
        var (response, body) = await _http!.SendBytesAsync(
            HttpMethod.Post, "/v1/jobs", payload, TimeoutMs, cancellationToken);
        using (response)
        {
            var text = Encoding.UTF8.GetString(body);
            if (!response.IsSuccessStatusCode)
            {
                var diagnostic = Protocol.ParseDiagnostic(text);
                throw new ReportException(
                    Protocol.String(diagnostic, "code") ?? $"EHTTP_{(int)response.StatusCode}",
                    Protocol.String(diagnostic, "detail") ?? "the container refused the job",
                    (int)response.StatusCode,
                    HttpTransport.HeaderInt(response, "X-Erd-Exit"),
                    Protocol.String(diagnostic, "pointer"),
                    Protocol.String(diagnostic, "detail"),
                    HttpTransport.Header(response, "X-Request-Id"),
                    HttpTransport.Retryable((int)response.StatusCode));
            }
            JsonObject? parsed = null;
            try
            {
                parsed = JsonNode.Parse(text) as JsonObject;
            }
            catch (JsonException)
            {
                parsed = null;
            }
            var id = Protocol.String(parsed, "id");
            if (string.IsNullOrEmpty(id))
            {
                throw new ReportException("EHTTP_JOB", "the container accepted a job without an id");
            }
            return id;
        }
    }

    /// <summary>A job's state: still running, or its result (or its refusal) once it finished.</summary>
    public async Task<JobState> JobAsync(string id, CancellationToken cancellationToken = default)
    {
        if (Mode != "container")
        {
            throw new UnsupportedCapabilityException(
                "asyncJobs", "async jobs are served by the container transport", Mode);
        }
        var (response, document) = await _http!.GetAsync(
            $"/v1/jobs/{Uri.EscapeDataString(id)}", TimeoutMs, cancellationToken);
        using (response)
        {
            return JobFromResponse(response, document);
        }
    }

    private JobState JobFromResponse(HttpResponseMessage response, byte[] document)
    {
        if ((int)response.StatusCode == 202)
        {
            return new JobState(running: true, result: null);
        }
        if (!response.IsSuccessStatusCode)
        {
            var diagnostic = Protocol.ParseDiagnostic(Encoding.UTF8.GetString(document));
            throw new ReportException(
                Protocol.String(diagnostic, "code") ?? $"EHTTP_{(int)response.StatusCode}",
                Protocol.String(diagnostic, "detail") ?? "the job route answered an error",
                (int)response.StatusCode,
                HttpTransport.HeaderInt(response, "X-Erd-Exit"),
                Protocol.String(diagnostic, "pointer"),
                Protocol.String(diagnostic, "detail"),
                HttpTransport.Header(response, "X-Request-Id"),
                HttpTransport.Retryable((int)response.StatusCode));
        }
        return new JobState(running: false, new RenderResult(_http!.ContainerLine(response), document, "container"));
    }

    /// <summary>Health of the chosen transport, in one shape.</summary>
    public async Task<HealthResult> HealthAsync(CancellationToken cancellationToken = default)
    {
        if (Mode == "binary")
        {
            if (!File.Exists(_rendererPath))
            {
                throw new ConnectionException($"no executable renderer at {_rendererPath}");
            }
            return new HealthResult { Mode = "binary", Status = "ok" };
        }

        var answer = await _http!.GetJsonAsync(
            Mode == "cloud" ? "/v1/health" : "/", TimeoutMs, cancellationToken);
        return NormaliseHealth(answer);
    }

    /// <summary>What this transport can do; a container or Cloud answers from its health route.</summary>
    public async Task<Capabilities> CapabilitiesAsync(CancellationToken cancellationToken = default)
    {
        if (_capabilities is not null)
        {
            return _capabilities;
        }
        if (Mode == "binary")
        {
            _capabilities = new Capabilities
            {
                Mode = "binary",
                TemplatesById = false,
                Idempotency = false,
                JsonRender = false,
                Streaming = false,
                Usage = false,
                Signing = "paths",
                SigningProfiles = true,
                MaxConcurrency = _maxConcurrencyOption ?? 1,
            };
            return _capabilities;
        }

        var health = await HealthAsync(cancellationToken);
        _capabilities = new Capabilities
        {
            Mode = Mode,
            Protocol = health.Protocol,
            Formats = health.Formats,
            TemplatesById = Mode == "cloud",
            Idempotency = Mode == "cloud" || health.Idempotency == true,
            JsonRender = Mode == "container" && health.JsonRender == true,
            Streaming = true,
            Usage = Mode == "cloud",
            Signing = "profile",
            SigningProfiles = health.SigningProfiles ?? Mode != "container",
            MaxConcurrency = health.Concurrency?.Max ?? (Mode == "cloud" ? 8 : 1),
            Version = health.Version,
            Licensed = health.Licensed,
        };
        return _capabilities;
    }

    private HealthResult NormaliseHealth(JsonObject parsed)
    {
        if (Mode == "cloud")
        {
            return new HealthResult
            {
                Mode = "cloud",
                Status = Protocol.String(parsed, "status") == "ok" ? "ok" : "unavailable",
            };
        }

        ConcurrencyInfo? concurrency = parsed["concurrency"] switch
        {
            JsonValue value when value.TryGetValue<int>(out var max) => new ConcurrencyInfo { Max = max },
            JsonObject block when Protocol.Int(block, "max") is int max => new ConcurrencyInfo
            {
                Max = max,
                InFlight = Protocol.Int(block, "inFlight"),
                Queued = Protocol.Int(block, "queued"),
            },
            _ => null,
        };
        bool? flag(string member) => parsed[member] is JsonValue value && value.TryGetValue<bool>(out var b) ? b : null;

        return new HealthResult
        {
            Mode = "container",
            Status = Protocol.String(parsed, "status") == "ok" ? "ok" : "unavailable",
            Protocol = Protocol.Int(parsed, "protocol") ?? Protocol.Version,
            Formats = parsed["formats"] is JsonArray formats
                ? formats.Select(format => format?.ToString() ?? string.Empty).ToArray()
                : Protocol.Formats,
            Version = Protocol.String(parsed, "version"),
            Licensed = flag("licensed"),
            Concurrency = concurrency,
            SigningProfiles = flag("signingProfiles"),
            JsonRender = flag("jsonRender"),
            Idempotency = flag("idempotency"),
        };
    }

    private sealed record Prepared(RenderRequest Request, int TimeoutMs, int Retries);

    /// <summary>
    /// What Render and RenderMany share: capability refusals, the retry policy and the generated
    /// idempotency key (one key for every attempt of the same request).
    /// </summary>
    private async Task<Prepared> PrepareAsync(RenderRequest request, CancellationToken cancellationToken)
    {
        if (request.IdempotencyKey is not null && Mode == "binary")
        {
            throw new UnsupportedCapabilityException(
                "idempotency",
                "a local renderer has no HTTP retry to make idempotent; the key is a Cloud and container feature",
                Mode);
        }
        if (request.Template is null && request.TemplateId is null)
        {
            throw new ClientConfigException("a template or a templateId is required");
        }
        if (request.TemplateId is not null && Mode != "cloud")
        {
            throw new UnsupportedCapabilityException(
                "templatesById",
                "rendering a stored template by id is a Cloud feature; send the template itself",
                Mode);
        }
        if (request.SigningProfile is not null && Mode == "container")
        {
            var capabilities = await CapabilitiesAsync(cancellationToken);
            if (!capabilities.SigningProfiles)
            {
                throw new UnsupportedCapabilityException(
                    "signingProfile", "the server does not advertise signing profiles", Mode);
            }
        }

        var retries = Math.Max(0, request.MaxRetries ?? _retries);
        if (retries > 0 && Mode != "binary" && request.IdempotencyKey is null)
        {
            request = request.WithIdempotencyKey($"erd-retry-{Guid.NewGuid():N}");
        }
        var timeoutMs = request.TimeoutMs ?? TimeoutMs;
        if (timeoutMs <= 0)
        {
            throw new ClientConfigException("timeoutMs must be a positive number of milliseconds");
        }
        return new Prepared(request, timeoutMs, retries);
    }

    private async Task<T> WithRetriesAsync<T>(Prepared prepared, Func<Task<T>> action, CancellationToken cancellationToken)
    {
        for (var attempt = 0; ; attempt++)
        {
            try
            {
                return await action();
            }
            catch (ReportException error)
            {
                if (attempt >= prepared.Retries || !error.Retryable)
                {
                    throw;
                }
                await Task.Delay(_retryDelayMs * (attempt + 1), cancellationToken);
            }
        }
    }

    private async Task<T> WithSlotAsync<T>(Func<Task<T>> action, CancellationToken cancellationToken)
    {
        var slots = _slots ?? throw new InvalidOperationException("limit was not resolved");
        await slots.WaitAsync(cancellationToken);
        try
        {
            return await action();
        }
        finally
        {
            slots.Release();
        }
    }

    private async Task EnsureLimitAsync(CancellationToken cancellationToken)
    {
        if (_limitResolved)
        {
            return;
        }
        if (_maxConcurrencyOption is not null)
        {
            _limit = _maxConcurrencyOption.Value;
        }
        else if (Mode == "binary")
        {
            _limit = 1;
        }
        else
        {
            var capabilities = await CapabilitiesAsync(cancellationToken);
            _limit = Math.Max(1, capabilities.MaxConcurrency);
        }
        _slots = new SemaphoreSlim(_limit, _limit);
        _limitResolved = true;
    }

    private async Task<RenderResult> ExecuteAsync(RenderRequest request, int timeoutMs, CancellationToken cancellationToken)
    {
        if (Mode == "binary")
        {
            return await BinaryRenderAsync(request, timeoutMs, cancellationToken);
        }
        var (line, document) = await _http!.RenderAsync(request, timeoutMs, cancellationToken);
        return new RenderResult(line, document, Mode);
    }

    /// <summary>The local renderer: the request on stdin, the result line and the document on stdout.</summary>
    private async Task<RenderResult> BinaryRenderAsync(
        RenderRequest request,
        int timeoutMs,
        CancellationToken cancellationToken)
    {
        var payload = Protocol.Encode(request, _host, "binary");
        var start = new ProcessStartInfo(_rendererPath)
        {
            RedirectStandardInput = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
        };

        Process process;
        try
        {
            process = Process.Start(start)
                      ?? throw new ConnectionException($"cannot start {_rendererPath}");
        }
        catch (Exception error) when (error is System.ComponentModel.Win32Exception or InvalidOperationException)
        {
            throw new ConnectionException($"cannot start {_rendererPath}: {error.Message}");
        }

        using (process)
        {
            var stdout = new MemoryStream();
            var stderr = new MemoryStream();
            var readOut = process.StandardOutput.BaseStream.CopyToAsync(stdout, cancellationToken);
            var readErr = process.StandardError.BaseStream.CopyToAsync(stderr, cancellationToken);

            try
            {
                await process.StandardInput.BaseStream.WriteAsync(payload, cancellationToken);
                await process.StandardInput.BaseStream.FlushAsync(cancellationToken);
                process.StandardInput.Close();
            }
            catch (IOException)
            {
                // The renderer refused before reading everything; its diagnostic explains why.
            }

            using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            timeout.CancelAfter(timeoutMs);
            try
            {
                await process.WaitForExitAsync(timeout.Token);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                try
                {
                    process.Kill(entireProcessTree: true);
                }
                catch (InvalidOperationException)
                {
                    // Already gone.
                }
                throw new ConnectionException("the renderer did not finish in time and was stopped");
            }

            await readOut;
            await readErr;
            var exitCode = process.ExitCode;
            if (exitCode != 0)
            {
                var diagnostic = Protocol.ParseDiagnostic(Encoding.UTF8.GetString(stderr.ToArray())) ?? new JsonObject();
                throw new ReportException(
                    Protocol.String(diagnostic, "code") ?? $"EPROTOCOL_EXIT_{exitCode}",
                    Protocol.String(diagnostic, "detail") ?? $"the renderer exited {exitCode}",
                    Protocol.StatusForExit(exitCode),
                    exitCode,
                    Protocol.String(diagnostic, "pointer"),
                    Protocol.String(diagnostic, "detail"));
            }

            var (line, document) = Protocol.DecodeStdout(stdout.ToArray());
            if (Protocol.String(line, "format") != request.Format)
            {
                throw new ClientConfigException(
                    $"the renderer answered \"{Protocol.String(line, "format")}\" for a {request.Format} request");
            }
            return new RenderResult(line, document, "binary");
        }
    }
}
