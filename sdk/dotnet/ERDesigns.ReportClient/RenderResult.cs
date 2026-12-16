using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient;

/// <summary>What a successful render answers, whichever transport produced it.</summary>
public sealed class RenderResult
{
    private static readonly Dictionary<string, string> ContentTypes = new()
    {
        ["pdf"] = "application/pdf",
        ["docx"] = "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ["xlsx"] = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ["html"] = "text/html; charset=utf-8",
        ["peppol"] = "application/xml",
        ["facturx"] = "application/pdf",
        ["iso20022"] = "application/xml",
        ["csv"] = "text/csv; charset=utf-8",
        ["tsv"] = "text/tab-separated-values; charset=utf-8",
        ["json"] = "application/json",
        ["png"] = "image/png",
        ["jpeg"] = "image/jpeg",
        ["webp"] = "image/webp",
        ["zpl"] = "application/vnd.erdesigns.zpl",
        ["tspl"] = "application/vnd.erdesigns.tspl",
        ["epl2"] = "application/vnd.erdesigns.epl2",
        ["cpcl"] = "application/vnd.erdesigns.cpcl",
        ["dymo"] = "application/vnd.erdesigns.dymo",
        ["escpos"] = "application/vnd.erdesigns.escpos",
    };

    internal RenderResult(JsonObject line, byte[] document, string mode)
    {
        Line = line;
        Bytes = document;
        Mode = mode;
        Format = Protocol.String(line, "format") ?? "pdf";
        Pages = Protocol.Int(line, "page_count");
        DurationMs = Protocol.Int(line, "duration_ms");
        PageWidthPt = Protocol.Double(line, "page_width_pt");
        PageHeightPt = Protocol.Double(line, "page_height_pt");
        Dpi = Protocol.Int(line, "dpi");
        PixelWidth = Protocol.Int(line, "pixel_width");
        PixelHeight = Protocol.Int(line, "pixel_height");
        StyleSha256 = Protocol.String(line, "style_sha256");
        ContentWidth = Protocol.Double(line, "content_width");
        ContentHeight = Protocol.Double(line, "content_height");
        Target = Protocol.String(line, "target");
        RequestId = Protocol.String(line, "request_id");
    }

    /// <summary>The document bytes, exactly as the engine wrote them.</summary>
    public byte[] Bytes { get; }

    public string Format { get; }

    /// <summary>Which transport produced this result: <c>cloud</c>, <c>container</c> or <c>binary</c>.</summary>
    public string Mode { get; }

    public string ContentType => ContentTypeFor(Format);

    /// <summary>The Content-Type a document of <paramref name="format"/> has.</summary>
    public static string ContentTypeFor(string format) =>
        ContentTypes.TryGetValue(format, out var type) ? type : "application/octet-stream";

    public int OutputBytes => Bytes.Length;

    /// <summary>Pages in the document; for a label job, the number of labels.</summary>
    public int? Pages { get; }

    public int? DurationMs { get; }
    public double? PageWidthPt { get; }
    public double? PageHeightPt { get; }
    public int? Dpi { get; }
    public int? PixelWidth { get; }
    public int? PixelHeight { get; }

    /// <summary><c>html</c> only: base64 SHA-256 of the file's style element.</summary>
    public string? StyleSha256 { get; }

    /// <summary><c>html</c> flat mode only: content size in points.</summary>
    public double? ContentWidth { get; }
    public double? ContentHeight { get; }

    /// <summary>Label and receipt renders: the printer target the engine resolved.</summary>
    public string? Target { get; }

    /// <summary>The server's correlation id, when the transport has one.</summary>
    public string? RequestId { get; }

    /// <summary>The raw result line, for a member this client does not name yet.</summary>
    public JsonObject Line { get; }

    /// <summary>Writes the document to <paramref name="path"/>.</summary>
    public void Save(string path) => File.WriteAllBytes(path, Bytes);
}
