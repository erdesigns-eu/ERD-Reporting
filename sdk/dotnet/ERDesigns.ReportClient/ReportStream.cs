using System.Runtime.CompilerServices;
using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient;

/// <summary>Metadata the transport knows before the document's first byte.</summary>
public sealed class RenderStreamMetadata
{
    public string Format { get; init; } = "pdf";
    public string ContentType { get; init; } = "application/octet-stream";
    public string Mode { get; init; } = "container";
    public int? Pages { get; init; }
    public int? DurationMs { get; init; }
    public string? RequestId { get; init; }
    public string? Target { get; init; }
}

/// <summary>
/// A document as it arrives: metadata from the response head, the body as chunks, and one call
/// that buffers the remaining chunks into the same <see cref="RenderResult"/> <c>Render</c>
/// answers. It is consumed once: either iterate <see cref="Chunks"/> or call
/// <see cref="ToResultAsync"/>.
/// </summary>
public sealed class ReportStream : IAsyncDisposable
{
    private readonly HttpResponseMessage _response;
    private readonly JsonObject? _line;
    private readonly string _format;
    private bool _consumed;

    internal ReportStream(HttpResponseMessage response, RenderStreamMetadata metadata, JsonObject? line, string format)
    {
        _response = response;
        Metadata = metadata;
        _line = line;
        _format = format;
    }

    public RenderStreamMetadata Metadata { get; }

    /// <summary>The body as it arrives. Consuming the chunks makes <see cref="ToResultAsync"/> refuse.</summary>
    public async IAsyncEnumerable<byte[]> Chunks([EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        if (_consumed)
        {
            throw new ClientConfigException("a stream is consumed once");
        }
        _consumed = true;
        await using var stream = await _response.Content.ReadAsStreamAsync(cancellationToken);
        var buffer = new byte[64 * 1024];
        while (true)
        {
            int read;
            try
            {
                read = await stream.ReadAsync(buffer, cancellationToken);
            }
            catch (HttpRequestException error)
            {
                throw new ConnectionException($"the response broke off: {error.Message}");
            }
            if (read == 0)
            {
                yield break;
            }
            var chunk = new byte[read];
            Buffer.BlockCopy(buffer, 0, chunk, 0, read);
            yield return chunk;
        }
    }

    /// <summary>Buffers the document into the result shape <c>Render</c> answers.</summary>
    public async Task<RenderResult> ToResultAsync(CancellationToken cancellationToken = default)
    {
        if (_consumed)
        {
            throw new ClientConfigException("a stream is consumed once; call ToResultAsync before iterating its chunks");
        }
        _consumed = true;
        var document = await _response.Content.ReadAsByteArrayAsync(cancellationToken);
        JsonObject line;
        if (_line is not null)
        {
            line = _line;
        }
        else
        {
            line = new JsonObject
            {
                ["format"] = _format,
                ["page_count"] = Metadata.Pages ?? 0,
                ["duration_ms"] = Metadata.DurationMs ?? 0,
                ["outputBytes"] = document.Length,
            };
            if (Metadata.Target is not null)
            {
                line["target"] = Metadata.Target;
            }
            if (Metadata.RequestId is not null)
            {
                line["request_id"] = Metadata.RequestId;
            }
        }
        return new RenderResult(line, document, Metadata.Mode);
    }

    public ValueTask DisposeAsync()
    {
        _response.Dispose();
        return ValueTask.CompletedTask;
    }
}
