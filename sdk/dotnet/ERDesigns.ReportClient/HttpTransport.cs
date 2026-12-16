using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient;

/// <summary>The Cloud and container transports: one POST per render, the answer beside the body.</summary>
internal sealed class HttpTransport
{
    private readonly HttpClient _client;
    private readonly string _baseUrl;
    private readonly string? _apiKey;
    private readonly bool _cloud;

    internal HttpTransport(string baseUrl, string? apiKey, bool cloud, HttpMessageHandler? handler)
    {
        _baseUrl = baseUrl.TrimEnd('/');
        _apiKey = string.IsNullOrEmpty(apiKey) ? null : apiKey;
        _cloud = cloud;
        _client = handler is null
            ? new HttpClient()
            : new HttpClient(handler, disposeHandler: true);
        _client.Timeout = Timeout.InfiniteTimeSpan;
    }

    internal string Mode => _cloud ? "cloud" : "container";

    /// <summary>The Cloud-shaped render body: the members Cloud and a JSON-capable container share.</summary>
    internal JsonObject RenderBody(RenderRequest request)
    {
        var values = request.Values;
        var body = new JsonObject
        {
            ["format"] = request.Format,
            ["data"] = request.Data?.DeepClone() ?? new JsonObject(),
        };
        var options = new JsonObject();
        foreach (var member in new[] { "page", "locale", "timeZone", "password", "encryptionType" })
        {
            if (values[member] is JsonNode value)
            {
                options[member] = value.DeepClone();
            }
        }
        if (request.Options is JsonObject raster)
        {
            foreach (var entry in raster)
            {
                if (entry.Key is "dpi" or "quality")
                {
                    options[entry.Key] = entry.Value?.DeepClone();
                }
            }
        }
        if (request.ExportOptions is JsonObject export)
        {
            foreach (var block in new[] { "pdf", "docx" })
            {
                if (export[block] is not null)
                {
                    throw new UnsupportedCapabilityException(
                        $"exportOptions.{block}",
                        $"the Cloud API takes only xlsx, html, facturX and tabular export options; {block} goes into the template",
                        Mode);
                }
            }
            foreach (var (block, member) in new[] { ("xlsx", "xlsx"), ("html", "html"), ("facturX", "facturx"), ("tabular", "tabular") })
            {
                if (export[block] is JsonNode value)
                {
                    options[member] = value.DeepClone();
                }
            }
        }
        if (options.Count > 0)
        {
            body["options"] = options;
        }
        foreach (var member in new[] { "styleSheet", "reports", "parameters", "now", "signingProfile" })
        {
            if (values[member] is JsonNode value)
            {
                body[member] = value.DeepClone();
            }
        }
        return body;
    }

    /// <summary>The request one render makes: path, headers and JSON body, identical per attempt.</summary>
    internal HttpRequestMessage Plan(RenderRequest request)
    {
        var body = RenderBody(request);
        var path = "/v1/render";
        if (_cloud)
        {
            if (request.TemplateId is not null)
            {
                path = $"/v1/render/template/{Uri.EscapeDataString(request.TemplateId)}";
            }
            else
            {
                body["template"] = request.Template?.DeepClone();
            }
        }
        else
        {
            if (request.Template is null)
            {
                throw new ClientConfigException("a template is required; templateId exists only on Cloud");
            }
            body["template"] = request.Template.DeepClone();
        }

        var message = new HttpRequestMessage(HttpMethod.Post, _baseUrl + path)
        {
            Content = new StringContent(EcmaJson.Serialize(body, Protocol.JsonOptions), Encoding.UTF8, "application/json"),
        };
        if (_cloud)
        {
            message.Headers.Accept.ParseAdd("application/pdf");
            if (_apiKey is not null)
            {
                message.Headers.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _apiKey);
            }
        }
        if (request.IdempotencyKey is not null)
        {
            message.Headers.TryAddWithoutValidation("Idempotency-Key", request.IdempotencyKey);
        }
        return message;
    }

    internal async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage message,
        int timeoutMs,
        bool stream,
        CancellationToken cancellationToken)
    {
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeout.CancelAfter(timeoutMs);
        try
        {
            return await _client.SendAsync(
                message,
                stream ? HttpCompletionOption.ResponseHeadersRead : HttpCompletionOption.ResponseContentRead,
                timeout.Token);
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            throw new ConnectionException($"the service did not answer within {timeoutMs} ms");
        }
        catch (HttpRequestException error)
        {
            throw new ConnectionException($"cannot reach {message.RequestUri}: {error.Message}");
        }
    }

    internal async Task<(JsonObject Line, byte[] Document)> RenderAsync(
        RenderRequest request,
        int timeoutMs,
        CancellationToken cancellationToken)
    {
        using var message = Plan(request);
        using var response = await SendAsync(message, timeoutMs, stream: false, cancellationToken);
        var document = await response.Content.ReadAsByteArrayAsync(cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            throw Error(response, document);
        }
        return _cloud
            ? (CloudLine(request.Format, response, document), document)
            : (ContainerLine(response), document);
    }

    /// <summary>Starts a render and returns the response head; the body is still unread.</summary>
    internal async Task<(HttpResponseMessage Response, RenderStreamMetadata Metadata, JsonObject? Line)> StartStreamAsync(
        RenderRequest request,
        int timeoutMs,
        CancellationToken cancellationToken)
    {
        var message = Plan(request);
        var response = await SendAsync(message, timeoutMs, stream: true, cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            var body = await response.Content.ReadAsByteArrayAsync(cancellationToken);
            var error = Error(response, body);
            response.Dispose();
            throw error;
        }
        var line = _cloud ? null : ContainerLine(response);
        var metadata = new RenderStreamMetadata
        {
            Format = request.Format,
            ContentType = ContentTypes(request.Format),
            Mode = Mode,
            Pages = _cloud
                ? HeaderInt(response, "X-Page-Count")
                : Protocol.Int(line, "page_count"),
            DurationMs = _cloud
                ? HeaderInt(response, "X-Render-Duration-Ms")
                : Protocol.Int(line, "duration_ms"),
            RequestId = Header(response, "X-Request-Id"),
            Target = Header(response, "X-Erd-Target") ?? Header(response, "X-Render-Target"),
        };
        return (response, metadata, line);
    }

    internal JsonObject CloudLine(string format, HttpResponseMessage response, byte[] document) => new()
    {
        ["format"] = format,
        ["page_count"] = HeaderInt(response, "X-Page-Count") ?? 0,
        ["duration_ms"] = HeaderInt(response, "X-Render-Duration-Ms") ?? 0,
        ["outputBytes"] = document.Length,
        ["target"] = Header(response, "X-Render-Target"),
        ["request_id"] = Header(response, "X-Request-Id"),
    };

    internal JsonObject ContainerLine(HttpResponseMessage response)
    {
        var declared = Header(response, "X-Erd-Result");
        JsonObject? line = null;
        if (declared is not null)
        {
            try
            {
                line = JsonNode.Parse(declared) as JsonObject;
            }
            catch (JsonException)
            {
                line = null;
            }
        }
        if (line is null)
        {
            throw new ClientConfigException("the container's X-Erd-Result is missing or not JSON");
        }
        if (Header(response, "X-Erd-Target") is { } target)
        {
            line["target"] = target;
        }
        if (Header(response, "X-Request-Id") is { } requestId)
        {
            line["request_id"] = requestId;
        }
        return line;
    }

    private ReportException Error(HttpResponseMessage response, byte[] body)
    {
        var status = (int)response.StatusCode;
        var text = body.Length == 0 ? string.Empty : Encoding.UTF8.GetString(body);
        var parsed = ParseObject(text);

        // The byte route answers the flat diagnostic; the JSON route answers the Cloud
        // envelope. Both keep the same code, pointer and detail.
        if (parsed?["error"] is JsonObject envelope)
        {
            var details = envelope["details"] as JsonObject;
            var code = Protocol.String(envelope, "code");
            var message = Protocol.String(envelope, "message");
            return new ReportException(
                string.IsNullOrEmpty(code) ? $"EHTTP_{status}" : code,
                string.IsNullOrEmpty(message)
                    ? (_cloud ? $"the service answered {status}" : $"the container answered {status}")
                    : message,
                status,
                HeaderInt(response, "X-Erd-Exit"),
                Protocol.String(details, "pointer"),
                Protocol.String(details, "detail"),
                Protocol.String(envelope, "request_id") ?? Header(response, "X-Request-Id"),
                Retryable(status));
        }

        if (_cloud)
        {
            return new ReportException(
                $"EHTTP_{status}", $"the service answered {status}", status,
                HeaderInt(response, "X-Erd-Exit"), null,
                parsed is null && text.Length > 0 ? text[..Math.Min(text.Length, 500)] : null,
                Header(response, "X-Request-Id"), Retryable(status));
        }

        var diagnostic = Protocol.ParseDiagnostic(text) ?? new JsonObject();
        return new ReportException(
            Protocol.String(diagnostic, "code") ?? $"EHTTP_{status}",
            Protocol.String(diagnostic, "detail") ?? $"the container answered {status}",
            status,
            HeaderInt(response, "X-Erd-Exit"),
            Protocol.String(diagnostic, "pointer"),
            Protocol.String(diagnostic, "detail"),
            Header(response, "X-Request-Id"),
            Retryable(status));
    }

    private static JsonObject? ParseObject(string text)
    {
        if (text.Length == 0)
        {
            return null;
        }
        try
        {
            return JsonNode.Parse(text) as JsonObject;
        }
        catch (JsonException)
        {
            return null;
        }
    }

    internal static bool Retryable(int status) => status is 429 or 503 or 504;

    internal async Task<JsonObject> GetJsonAsync(string url, int timeoutMs, CancellationToken cancellationToken)
    {
        using var message = new HttpRequestMessage(HttpMethod.Get, _baseUrl + url);
        if (_cloud && _apiKey is not null)
        {
            message.Headers.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _apiKey);
        }
        using var response = await SendAsync(message, timeoutMs, stream: false, cancellationToken);
        var body = await response.Content.ReadAsStringAsync(cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            throw new ReportException(
                $"EHTTP_{(int)response.StatusCode}",
                $"the route answered {(int)response.StatusCode}",
                (int)response.StatusCode,
                retryable: Retryable((int)response.StatusCode));
        }
        try
        {
            return JsonNode.Parse(body) as JsonObject
                   ?? throw new ReportException("EHTTP_HEALTH", "the answer is not an object");
        }
        catch (JsonException)
        {
            throw new ReportException("EHTTP_HEALTH", "the answer is not JSON");
        }
    }

    internal async Task<(HttpResponseMessage Response, byte[] Body)> GetAsync(
        string path,
        int timeoutMs,
        CancellationToken cancellationToken)
    {
        using var message = new HttpRequestMessage(HttpMethod.Get, _baseUrl + path);
        if (_cloud && _apiKey is not null)
        {
            message.Headers.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _apiKey);
        }
        var response = await SendAsync(message, timeoutMs, stream: false, cancellationToken);
        var body = await response.Content.ReadAsByteArrayAsync(cancellationToken);
        return (response, body);
    }

    internal async Task<(HttpResponseMessage Response, byte[] Body)> SendBytesAsync(
        HttpMethod method,
        string url,
        byte[]? payload,
        int timeoutMs,
        CancellationToken cancellationToken)
    {
        using var message = new HttpRequestMessage(method, _baseUrl + url);
        if (payload is not null)
        {
            message.Content = new ByteArrayContent(payload);
            message.Content.Headers.ContentType = new System.Net.Http.Headers.MediaTypeHeaderValue("application/octet-stream");
        }
        var response = await SendAsync(message, timeoutMs, stream: false, cancellationToken);
        var body = await response.Content.ReadAsByteArrayAsync(cancellationToken);
        return (response, body);
    }

    private static string ContentTypes(string format) => RenderResult.ContentTypeFor(format);

    internal static string? Header(HttpResponseMessage response, string name) =>
        response.Headers.TryGetValues(name, out var values)
            ? values.FirstOrDefault()
            : response.Content.Headers.TryGetValues(name, out var content) ? content.FirstOrDefault() : null;

    internal static int? HeaderInt(HttpResponseMessage response, string name) =>
        int.TryParse(Header(response, name), out var value) ? value : null;
}
