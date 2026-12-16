using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient;

/// <summary>
/// One render request, immutable and built fluently. The members mirror the protocol-2 manifest:
/// a field the engine accepts has a name here, and a format-dependent combination is refused
/// before anything is sent.
/// </summary>
public sealed class RenderRequest
{
    private readonly JsonObject _values;

    private RenderRequest(JsonObject values)
    {
        _values = values;
    }

    /// <summary>A paper (pdf) render of <paramref name="template"/>.</summary>
    public static RenderRequest Pdf(JsonObject template) => InFormat("pdf", template);

    /// <summary>A render of <paramref name="template"/> in any of the nineteen formats.</summary>
    public static RenderRequest InFormat(string format, JsonObject template) =>
        new(new JsonObject
        {
            ["format"] = format,
            ["template"] = template.DeepClone(),
        });

    /// <summary>A stored template by id (Cloud only).</summary>
    public static RenderRequest TemplateById(string templateId) => new(new JsonObject
    {
        ["format"] = "pdf",
        ["templateId"] = templateId,
    });

    internal JsonObject Values => _values;

    internal string Format => _values["format"]?.GetValue<string>() ?? "pdf";

    internal JsonObject? Template => _values["template"] as JsonObject;

    internal JsonObject? Data => _values["data"] as JsonObject;

    internal string? TemplateId => _values["templateId"]?.GetValue<string>();

    internal int? Page => _values["page"] is JsonNode node ? node.GetValue<int>() : null;

    internal JsonObject? Options => _values["options"] as JsonObject;

    internal string? Password => _values["password"]?.GetValue<string>();

    internal string? EncryptionType => _values["encryptionType"]?.GetValue<string>();

    internal JsonObject? ExportOptions => _values["exportOptions"] as JsonObject;

    internal JsonObject? Reports => _values["reports"] as JsonObject;

    internal string? SigningProfile => _values["signingProfile"]?.GetValue<string>();

    internal string? IdempotencyKey => _values["idempotencyKey"]?.GetValue<string>();

    internal int? TimeoutMs => _values["timeoutMs"] is JsonNode node ? node.GetValue<int>() : null;

    internal int? MaxRetries => _values["maxRetries"] is JsonNode node ? node.GetValue<int>() : null;

    private RenderRequest With(string member, JsonNode? value)
    {
        var copy = (JsonObject)_values.DeepClone();
        copy[member] = value;
        return new RenderRequest(copy);
    }

    public RenderRequest WithData(JsonObject data) => With("data", data.DeepClone());

    public RenderRequest WithLocale(string locale) => With("locale", locale);

    public RenderRequest WithTimeZone(string timeZone) => With("timeZone", timeZone);

    public RenderRequest WithStyleSheet(JsonArray styles) => With("styleSheet", styles.DeepClone());

    public RenderRequest WithExportOptions(JsonObject options) => With("exportOptions", options.DeepClone());

    /// <summary>Sets <c>exportOptions.facturX</c>, keeping any other export block already set.</summary>
    public RenderRequest WithFacturX(FacturXOptions options) => WithExportBlock("facturX", options.ToJson());

    /// <summary>Sets <c>exportOptions.tabular</c>, keeping any other export block already set.</summary>
    public RenderRequest WithTabular(TabularOptions options) => WithExportBlock("tabular", options.ToJson());

    private RenderRequest WithExportBlock(string name, JsonObject block)
    {
        var export = _values["exportOptions"] is JsonObject existing ? (JsonObject)existing.DeepClone() : new JsonObject();
        export[name] = block;
        return With("exportOptions", export);
    }

    public RenderRequest WithParameters(JsonObject parameters) => With("parameters", parameters.DeepClone());

    /// <summary>The one instant <c>now()</c> answers: epoch milliseconds or ISO-8601 with offset.</summary>
    public RenderRequest WithNow(JsonNode now) => With("now", now.DeepClone());

    public RenderRequest WithReports(JsonObject reports) => With("reports", reports.DeepClone());

    /// <summary>A profile the host configured; a request never names PEM paths.</summary>
    public RenderRequest WithSigningProfile(string profile) => With("signingProfile", profile);

    public RenderRequest WithPassword(string password, string encryptionType = "strong")
    {
        var copy = (JsonObject)_values.DeepClone();
        copy["password"] = password;
        copy["encryptionType"] = encryptionType;
        return new RenderRequest(copy);
    }

    public RenderRequest WithPage(int page) => With("page", page);

    public RenderRequest WithDpi(int dpi)
    {
        var options = (JsonObject)(Options?.DeepClone() ?? new JsonObject());
        options["dpi"] = dpi;
        return With("options", options);
    }

    /// <summary>Passed through as given: a value range is the engine's decision.</summary>
    public RenderRequest WithOptions(JsonObject options) => With("options", options.DeepClone());

    public RenderRequest WithIdempotencyKey(string key) => With("idempotencyKey", key);

    public RenderRequest WithTimeoutMs(int timeoutMs) => With("timeoutMs", timeoutMs);

    /// <summary>Per-call override of the client's automatic retry count.</summary>
    public RenderRequest WithMaxRetries(int maxRetries) => With("maxRetries", maxRetries);
}
