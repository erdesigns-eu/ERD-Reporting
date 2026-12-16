namespace ERDesigns.ReportClient.Builder;

/// <summary>
/// A receipt page, whose width the report's target fixes. The engine refuses a receipt page that is not
/// the printable strip of its roll, so the author states no <c>width</c>: <see cref="Report.Define"/> derives
/// it from the target's paper width and density and refuses a width the author states. The height is the
/// design height in points, which the engine leaves free. <c>paperKind</c> and <c>landscape</c> are for
/// paper and are refused.
/// </summary>
public static class ReceiptPage
{
    /// <summary>Starts a receipt page draft.</summary>
    /// <param name="height">The design height in points; the strip grows to the length of its data when the receipt renders.</param>
    /// <param name="elements">The elements placed directly on the page.</param>
    /// <returns>The draft; set the other members with its <c>With</c> methods.</returns>
    public static PageDraft Of(double height, IReadOnlyList<IElementNode> elements) =>
        Page.Of(elements).WithHeight(height).AsSized(PageSizing.Receipt);
}
