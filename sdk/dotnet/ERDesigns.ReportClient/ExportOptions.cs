using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient;

/// <summary>
/// <c>exportOptions.facturX</c>: the Factur-X (CII) profile and the BT-11 project name. A null
/// member is not sent, so the engine's default stays in force.
/// </summary>
/// <param name="CiiProfile"><c>"facturx"</c> (the default) or <c>"cend16b"</c>.</param>
/// <param name="ProjectName">A literal, not an expression; non-empty.</param>
public sealed record FacturXOptions(string? CiiProfile = null, string? ProjectName = null)
{
    internal JsonObject ToJson()
    {
        var block = new JsonObject();
        if (CiiProfile is not null) block["ciiProfile"] = CiiProfile;
        if (ProjectName is not null) block["projectName"] = ProjectName;
        return block;
    }
}

/// <summary>
/// <c>exportOptions.tabular</c>: the table to export and how csv, tsv and json write it. A null
/// member is not sent; which members apply to which format is the service's rule.
/// </summary>
/// <param name="Table">Element id of the <c>table</c> to export.</param>
/// <param name="LineEnding"><c>"crlf"</c> or <c>"lf"</c>.</param>
/// <param name="Quote"><c>"minimal"</c> or <c>"all"</c>.</param>
public sealed record TabularOptions(
    string? Table = null,
    bool? Header = null,
    bool? Totals = null,
    string? NullText = null,
    string? LineEnding = null,
    string? Quote = null,
    bool? Bom = null,
    bool? FormulaGuard = null,
    bool? TypedValues = null,
    bool? Pretty = null)
{
    internal JsonObject ToJson()
    {
        var block = new JsonObject();
        if (Table is not null) block["table"] = Table;
        if (Header is not null) block["header"] = Header;
        if (Totals is not null) block["totals"] = Totals;
        if (NullText is not null) block["nullText"] = NullText;
        if (LineEnding is not null) block["lineEnding"] = LineEnding;
        if (Quote is not null) block["quote"] = Quote;
        if (Bom is not null) block["bom"] = Bom;
        if (FormulaGuard is not null) block["formulaGuard"] = FormulaGuard;
        if (TypedValues is not null) block["typedValues"] = TypedValues;
        if (Pretty is not null) block["pretty"] = Pretty;
        return block;
    }
}
