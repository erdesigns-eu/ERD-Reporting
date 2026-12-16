namespace ERDesigns.ReportClient.Builder;

/// <summary>Proposes identifiers for nodes whose author wrote none, in document order.</summary>
public sealed class IdentifierScope
{
    private readonly HashSet<string> _used;
    private readonly Dictionary<string, int> _counters = new();

    /// <summary>Starts a scope.</summary>
    /// <param name="used">Identifiers the author wrote; they are never proposed.</param>
    public IdentifierScope(IEnumerable<string> used)
    {
        _used = new HashSet<string>(used);
    }

    /// <summary>The next free <c>&lt;prefix&gt;-&lt;n&gt;</c>.</summary>
    /// <param name="prefix">A prefix that starts with a letter.</param>
    /// <returns>An identifier no node of the scope uses.</returns>
    public string Next(string prefix)
    {
        var count = _counters.GetValueOrDefault(prefix);
        string id;
        do
        {
            count++;
            id = $"{prefix}-{count}";
        }
        while (_used.Contains(id));

        _counters[prefix] = count;
        _used.Add(id);

        return id;
    }
}
