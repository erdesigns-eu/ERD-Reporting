namespace ERDesigns.ReportClient.Builder;

/// <summary>How a page's size is decided: by the author, or by the report's target.</summary>
public enum PageSizing
{
    /// <summary>The author states the size, or the page needs none (a paper page).</summary>
    Stated,

    /// <summary>A label page: <see cref="Report.Define"/> derives its width and height from the target.</summary>
    Label,

    /// <summary>A receipt page: <see cref="Report.Define"/> derives its width from the target; the author states its height.</summary>
    Receipt,
}

/// <summary>A draft that remembers how its size is decided; read by <see cref="Report.Define"/>.</summary>
internal interface ISizedDraft
{
    /// <summary>How this draft's size is decided.</summary>
    PageSizing Sizing { get; }
}
