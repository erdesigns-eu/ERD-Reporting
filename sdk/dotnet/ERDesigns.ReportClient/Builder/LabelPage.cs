namespace ERDesigns.ReportClient.Builder;

/// <summary>
/// A label page, whose size the report's target fixes. The engine refuses a label page that is not its
/// media's size, so the author states no <c>width</c> or <c>height</c>: <see cref="Report.Define"/> derives
/// them from the target (the media's millimetres, or the DYMO roll's printable rectangle by <c>Media.Sku</c>)
/// and refuses a size the author states anyway, since two sources for one number can only disagree.
/// <c>paperKind</c> and <c>landscape</c> are for paper and are refused too.
/// </summary>
public static class LabelPage
{
    /// <summary>Starts a label page draft.</summary>
    /// <param name="elements">The elements placed directly on the page.</param>
    /// <returns>The draft; set the other members with its <c>With</c> methods.</returns>
    public static PageDraft Of(IReadOnlyList<IElementNode> elements) => Page.Of(elements).AsSized(PageSizing.Label);
}
