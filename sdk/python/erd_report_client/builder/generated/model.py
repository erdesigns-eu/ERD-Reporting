# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: python), output model.py.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

"""The objects of the report template as typed dictionaries, keyed by the wire names."""

from __future__ import annotations

from typing import Any, Literal, TypedDict, Union

from .vocabularies import (
    AccessibleRoleValue,
    BarcodeKindValue,
    BindablePropertyValue,
    BitmapInkValue,
    BorderStyleValue,
    ChartDockValue,
    ChartKindValue,
    ChartPaletteNameValue,
    ChartTitleAlignmentValue,
    CheckDigitValue,
    CheckStateValue,
    ColumnLayoutValue,
    CombSizeModeValue,
    CompositeKindValue,
    CrossTabAutoWidthValue,
    CrossTabCornerHeaderValue,
    CrossTabDataFieldLayoutValue,
    CrossTabGroupIntervalValue,
    CrossTabPrintLayoutValue,
    CrossTabSummaryDisplayValue,
    CrossTabSummaryTypeValue,
    CrossTabTotalHeaderPositionValue,
    CrossTabTotalsPositionValue,
    FacturXCiiProfileValue,
    FacturXProfileValue,
    FacturXSourceValue,
    FillRuleValue,
    GlyphAlignmentValue,
    GlyphStyleValue,
    Gs1PrimaryKeyValue,
    GuideOrientationValue,
    HorizontalAnchorValue,
    HtmlExportModeValue,
    ImageAnchorValue,
    ImageFitValue,
    Iso20022MessageValue,
    LabelLanguageValue,
    LegendAlignValue,
    LegendOverflowValue,
    LegendPositionValue,
    LineDirectionValue,
    MediaTrackingValue,
    MultiColumnModeValue,
    OverflowBehaviorValue,
    PaperKindValue,
    ParameterTypeValue,
    PaymentQrKindValue,
    PdfACompatibilityValue,
    PdfAttachmentRelationshipValue,
    PdfJpegImageQualityValue,
    PdfSignatureImageValue,
    PdfTransparencyHandlingValue,
    PdfUACompatibilityValue,
    PeppolCustomizationValue,
    PeppolSourceValue,
    PrintOnPagesValue,
    ProcessDuplicatesModeValue,
    ProcessDuplicatesTargetValue,
    PublicationKindValue,
    PznKindValue,
    QrErrorCorrectionValue,
    ReceiptCodePageValue,
    ReceiptCutCommandValue,
    ReceiptCutValue,
    ReceiptLanguageValue,
    ReceiptPaperWidthValue,
    SeriesTypeValue,
    ShapeKindValue,
    SortOrderValue,
    SortingSummaryFunctionValue,
    StrokeStyleValue,
    SummaryRunningValue,
    SwissQrReferenceTypeValue,
    TabularLineEndingValue,
    TabularQuoteValue,
    TextAlignValue,
    TextDirectionValue,
    TextFitValue,
    TextTrimmingValue,
    VerticalAlignValue,
    VerticalAnchorValue,
    VerticalBandLayoutValue,
    WatermarkPositionValue,
    XlsxExportModeValue,
    XlsxTextExportModeValue,
)

class _ReportTemplateRequired(TypedDict):
    """The members of ReportTemplate that are always present."""

    # The kind of file this is. Fixed.
    format: Literal['erd-report-template']

    # The template format version this file follows. Fixed. A mismatch reports TemplateMigration, not TemplateSchema: a future version is a migration concern a host may offer to resolve, never a malformed document. Flags: MIGRATION_CODE.
    templateVersion: Literal[1]

    # Name and identity of the report.
    metadata: ReportMetadata

    # What the report is rendered for: paper, a label on a thermal printer, or a receipt on a roll printer. A label has no bands, prints no colour, and its pages are the media's size. A receipt keeps the bands, prints no colour, and is one strip as wide as its roll.
    target: ReportTarget

    # The pages of the report, in print order. At least 1 item(s).
    pages: list[ReportPage]


class ReportTemplate(_ReportTemplateRequired, total=False):
    """The document root: format/version discriminators, identity, target profile, optional data shape and locale defaults, declared assets, and the pages that carry every band and element."""

    # The shape of the data the report binds to, as a JSON schema.
    dataSchema: dict[str, Any]

    # Locale and time zone the report formats numbers and dates in.
    defaults: ReportDefaults

    # How the designer shows this design: the grid and its snapping. Saved with the template, so everyone who opens it lays out on the same grid. Nothing here reaches the printer.
    designer: ReportDesigner

    # Images the report embeds, each with an id the image elements refer to.
    assets: list[ReportAsset]

    # Font resources the report declares, each an ordered fallback face list an element or span's own font may reference by id (owner decision, 2026-09-27).
    fonts: list[ReportFont]

    # Watermarks drawn on the pages each one's range names, behind or in front of the page content, in the order given: a later watermark paints over an earlier one on the same side (Q36, phase1-recs.md). A label target refuses them.
    watermarks: list[ReportWatermark]

    # Named styles that elements, bands, tables and columns apply by name (DevExpress XtraReport.StyleSheet). At most MAX_REPORT_STYLES items.
    styleSheet: list[ReportStyle]

    # Named formatting rules: a condition and the appearance applied while it is true. Elements, bands, tables, columns and the report apply them by id (DevExpress XtraReport.FormattingRuleSheet). At most MAX_REPORT_FORMATTING_RULES items.
    formattingRuleSheet: list[ReportFormattingRule]

    # Rules applied to the report itself: their appearance reaches every band and element like a band's does (DevExpress: each control, band or the report itself has FormattingRules). At most MAX_REPORT_FORMATTING_RULES_PER_NODE items.
    formattingRules: list[ReportFormattingRuleRef]

    # Values the render request supplies, read by expressions as parameters.<name> (DevExpress report Parameters). At most MAX_REPORT_PARAMETERS items.
    parameters: list[ReportParameter]

    # Fields computed per record, readable as row.<name> before filtering, sorting and grouping (DevExpress CalculatedField). At most MAX_REPORT_CALCULATED_FIELDS items.
    calculatedFields: list[ReportCalculatedField]

    # The text of the root bookmark; absent uses the report's name (DevExpress XtraReport.Bookmark).
    bookmark: str

    # Leave out a bookmark that repeats one already listed; on by default (DevExpress XtraReport.BookmarkDuplicateSuppress). Default: true.
    bookmarkDuplicateSuppress: bool

    # How this report is exported: the PDF, DOCX, XLSX, HTML and Peppol settings. A render request's own settings replace these member by member (DevExpress XtraReport.ExportOptions).
    exportOptions: ReportExportOptions


class _ReportMetadataRequired(TypedDict):
    """The members of ReportMetadata that are always present."""

    # Identifier of this report template, stable across edits so a saved reference to it keeps working. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # Display name of the report.
    name: str


class ReportMetadata(_ReportMetadataRequired, total=False):
    """The report's identity: an id stable across edits, a display name, and an optional description for a library of designs. Flattened onto ReportTemplate rather than kept as a nested struct (readMetadata() writes report.id/name/description directly)."""

    # A short description of the report, for people browsing a library of designs.
    description: str


class ReportPaperTarget(TypedDict):
    """A report for paper: pages of any size, rendered to PDF or a raster."""

    # Discriminant: this is a paper target.
    kind: Literal['paper']


class _ReportLabelTargetRequired(TypedDict):
    """The members of ReportLabelTarget that are always present."""

    # Discriminant: this is a label target.
    kind: Literal['label']

    # The printer language a label job is written in: zpl (Zebra), tspl (TSC), epl2 (Eltron/Zebra), cpcl (Zebra mobile/desktop) or dymo (LabelWriter). One template, one language.
    language: LabelLanguageValue

    # The label stock: width and height in millimetres with a gap or black mark for ZPL, TSPL and EPL2, or the roll's SKU for DYMO.
    media: ReportLabelMedia


class ReportLabelTarget(_ReportLabelTargetRequired, total=False):
    """A label for a thermal printer: every page is one label of the target media's size, rendered to the printer's language or to a proof."""

    # Print-head density in dots per millimetre for ZPL, TSPL, EPL2 and a receipt. Zebra heads are 6, 8, 12 or 24 dots/mm (152, 203, 304 or 600 dpi); a 203 dpi receipt head is 8; another number is accepted but check it against the printer. Greater than zero when language=zpl|tspl|epl2|cpcl. Greater than zero when kind=receipt.
    density: float

    # Print darkness in percent, sent at the start of every job. Leave it unset to keep the printer's own setting. Range 0 to 100. Flags: PRESENCE.
    darkness: float

    # TSPL only: which bit value prints a dot in a picture sent to the printer. Leave it at "clear" unless this printer prints pictures inverted, which a few TSC models do. Default: "clear".
    bitmapInk: BitmapInkValue

    # Whether the job tells the printer how this roll is tracked, or leaves it to the printer's own setting. "printer" is safest: on a Zebra printer, stating it rewrites a setting that stays put for every later job, and the gap length itself cannot be sent at all -- the printer calibrates that. TSPL and EPL2 printers are told the gap either way. Default: "printer".
    mediaTracking: MediaTrackingValue


class _ReportReceiptTargetRequired(TypedDict):
    """The members of ReportReceiptTarget that are always present."""

    # Discriminant: this is a receipt target.
    kind: Literal['receipt']

    # Print-head density in dots per millimetre for ZPL, TSPL, EPL2 and a receipt. Zebra heads are 6, 8, 12 or 24 dots/mm (152, 203, 304 or 600 dpi); a 203 dpi receipt head is 8; another number is accepted but check it against the printer. Greater than zero when language=zpl|tspl|epl2|cpcl. Greater than zero when kind=receipt.
    density: float

    # The printer language a receipt job is written in: escpos (Epson ESC/POS). Named apart from a label's language because a receipt language is a different vocabulary.
    receiptLanguage: ReceiptLanguageValue

    # The roll the receipt prints on: 58mm or 80mm. The page is the printable strip of that roll (384 or 576 dots at 8 dots/mm), so a design cannot be wider than the head can print.
    paperWidth: ReceiptPaperWidthValue


class ReportReceiptTarget(_ReportReceiptTargetRequired, total=False):
    """A receipt for a roll printer: a fixed width and a height that grows with the data, one continuous strip ending in an optional cut (RECEIPT_OUTPUT.md)."""

    # What the cutter does after the last line: none, partial or full. Default: "partial".
    cut: ReceiptCutValue

    # Paper fed, in millimetres, beyond the point where the cutter reaches the paper, before the cut. Zero cuts as soon as the last line is under the cutter. Default: 0. Range 0 to inf when kind=receipt.
    feedBeforeCut: float

    # Which GS V function the cut is sent as: functionB feeds to the cutting position by itself, functionA cuts where the paper stands. Leave it at functionB unless this printer does not implement it. Default: "functionB".
    cutCommand: ReceiptCutCommandValue

    # The longest strip a receipt may be, in millimetres. A receipt that grows past it is refused (ERECEIPT_LENGTH) instead of printing a runaway roll. Default: 1000. Greater than zero when kind=receipt.
    maxLengthMm: float

    # Whether a barcode the printer can generate is sent as the printer's own command. Switch it off for a printer whose barcode or QR firmware is broken: every symbol is then drawn as dots, which is correct on any printer. Default: true.
    nativeBarcode: bool

    # Dot rows in one raster block. A tall picture is sent as several blocks of this many rows, because some printers overflow their buffer on one tall block. Default: 256. Range 1 to 65535 when kind=receipt.
    rasterBlockRows: int

    # The code page the printer is told to print its own fonts in (ESC t), used only by text whose font is printer:A or printer:B; all other text is drawn as dots in any character set. A character the page cannot encode refuses the render (ERECEIPT_CHARSET). PC858 has the euro sign and the Western European accents; use PC437 for a printer that lacks it. Default: "PC858".
    codePage: ReceiptCodePageValue


ReportTarget = Union[ReportPaperTarget, ReportLabelTarget, ReportReceiptTarget]
"""What the report is rendered for: paper of any size, a label on a named thermal-printer language, or a receipt on a roll printer, narrowing the template to what that printer can realise. A union over TargetKind."""


class ReportLabelMedia(TypedDict, total=False):
    """The label stock a target prints on: a vendor SKU for a host-rendered language (DYMO), or a millimetre size sensed by a gap or a black mark for a language the printer draws its own dots for (ZPL, TSPL)."""

    # The DYMO roll's vendor SKU, such as S0904980 for the 4 x 6 inch shipping label. The printer reads the label length from the roll itself.
    sku: str

    # Label width across the print head, in millimetres. Every page becomes exactly this wide. Greater than zero when /target/language=zpl|tspl|epl2|cpcl.
    width: float

    # Label height along the feed, in millimetres. Every page becomes exactly this tall. Greater than zero when /target/language=zpl|tspl|epl2|cpcl.
    height: float

    # Gap between labels in millimetres, for gap-sensed stock. Use gap or blackMark, not both. Range 0 to inf. Flags: PRESENCE.
    gap: float

    # Length of the black mark in millimetres, for mark-sensed stock. Use blackMark or gap, not both. Range 0 to inf. Flags: PRESENCE.
    blackMark: float


class ReportDefaults(TypedDict, total=False):
    """Locale and time zone the report formats numbers and dates in when an expression does not state its own."""

    # BCP 47 locale the report formats numbers and dates in, such as nl-NL.
    locale: str

    # IANA time zone dates are shown in, such as Europe/Amsterdam.
    timeZone: str

    # ISO 4217 code the C format specifier prints, such as EUR.
    currency: str


class ReportDesigner(TypedDict, total=False):
    """Design-only view state (the grid and its snapping) saved with the template so every author who opens it lays out on the same grid. Parsed, validated against its own closed shape, and stored on ReportTemplate::designer (owner decision O6) so report.template.validate can describe it back — but it stays design-only DATA (owner decision O2): the renderer never reads a grid setting."""

    # Whether the designer draws the grid over the page.
    showGrid: bool

    # Whether a drag lands on the nearest grid intersection. Independent of showGrid: an author can snap to a grid they cannot see, and look at one they do not snap to.
    snapToGrid: bool

    # The grid's pitch in POINTS, the unit every other measurement in this document uses; the designer shows it in whatever unit the rulers are set to. At least one point, because a zero pitch is a grid with no lines and a negative one has no meaning. On a label the designer rounds it to a whole number of printer dots, so that no drag can land between two. Range 1 to inf.
    gridSize: float


class _ReportAssetRequired(TypedDict):
    """The members of ReportAsset that are always present."""

    # Identifier of this asset, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # Where the asset's bytes come from: a data: URI, or a path the renderer can read.
    source: str


class ReportAsset(_ReportAssetRequired, total=False):
    """One embedded image the template's image elements may refer to by id."""

    # The MIME type of the asset, such as image/png.
    mediaType: str

    # Checksum of the asset's bytes, for the renderer to verify.
    checksum: str


class _ReportPageRequired(TypedDict):
    """The members of ReportPage that are always present."""

    # Identifier of this page, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # The elements placed directly on this node.
    elements: list[ReportElement]


class ReportPage(_ReportPageRequired, total=False):
    """One page of the report: its own size, an optional printable-area inset, the elements and bands stacked on it, and the designer's guide lines."""

    # Page width in points (A4 is 595). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom.
    width: float

    # Page height in points (A4 is 842). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom.
    height: float

    # A named paper size; custom, the default, takes the width and height the page states (DevExpress XtraReport.PaperKind). Default: "custom".
    paperKind: PaperKindValue

    # Turn a named paper size on its side: its width and height swap (DevExpress XtraReport.Landscape). A custom page states the extent it means, so it takes no landscape. Default: false.
    landscape: bool

    # The unprinted margin on each side of the page, in points. Open the row to edit each side.
    margins: ReportMargins

    # The bands of the page, stacked from the top in the order given.
    bands: list[ReportBand]

    # The guide lines the author placed, saved with the design.
    guides: list[ReportGuide]

    # Colour the whole page is filled with before anything else is drawn. Absent means no fill.
    background: str


class ReportMargins(TypedDict, total=False):
    """Insets of a page's printable area on its four edges. The validator holds every band element inside the printable width (ElementInPrintableWidth); the layout does not flow the bands inside the margins: a band element's frame and the elements of the page itself are both in page coordinates, the bands share the page's whole height and the page footer sits on its bottom edge. 0 (or the whole group absent) means no margin on that edge."""

    # Margin at the top of the page, in points: drawn grey on the ruler and dotted on the sheet, and kept free of bands when rendering (a page's own elements may stand in it). Range 0 to inf. Range 0 to inf.
    top: float

    # Margin at the right of the page, in points: drawn grey on the ruler and dotted on the sheet, and kept free of bands when rendering (a page's own elements may stand in it). Range 0 to inf. Range 0 to inf.
    right: float

    # Margin at the bottom of the page, in points: drawn grey on the ruler and dotted on the sheet, and kept free of bands when rendering (a page's own elements may stand in it). Range 0 to inf. Range 0 to inf.
    bottom: float

    # Margin at the left of the page, in points: drawn grey on the ruler and dotted on the sheet, and kept free of bands when rendering (a page's own elements may stand in it). Range 0 to inf. Range 0 to inf.
    left: float


class _ReportElementBaseRequired(TypedDict):
    """The members of ReportElementBase that are always present."""

    # Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # Position and size inside the band or page, in points. Open the row to edit each side.
    frame: ReportFrame


class ReportElementBase(_ReportElementBaseRequired, total=False):
    """Members every Element carries, whatever its kind."""

    # Expression over the report data; the element prints only when it is true. Empty means always. Flags: EXPRESSION.
    visibleWhen: str

    # Stacking order among the elements of the same container: a higher value paints on top. Range 0 to 4294967295.
    zIndex: int

    # A locked element cannot be moved, resized or rotated on the canvas until it is unlocked.
    locked: bool

    # What happens to content that does not fit the frame: refuse the render, or clip it at the frame. Default: "refuse".
    overflow: OverflowBehaviorValue

    # The border drawn around the frame. Open the row to set its style, colour, width and visibility.
    border: ReportBorder

    # Overrides border on the top edge only; a declared member here replaces border's on this side, and visible: false hides just this side.
    borderTop: ReportBorder

    # Overrides border on the right edge only; a declared member here replaces border's on this side, and visible: false hides just this side.
    borderRight: ReportBorder

    # Overrides border on the bottom edge only; a declared member here replaces border's on this side, and visible: false hides just this side.
    borderBottom: ReportBorder

    # Overrides border on the left edge only; a declared member here replaces border's on this side, and visible: false hides just this side.
    borderLeft: ReportBorder

    # The style of the style sheet this element applies. Flags: REF.
    styleName: str

    # Which properties the style wins over this element's own values.
    stylePriority: ReportStylePriority

    # Appearance properties set by expression.
    expressionBindings: list[ReportExpressionBinding]

    # Formatting rules this element applies, in order: the last rule that is true wins (DevExpress XRControl.FormattingRules). On a table the rules are evaluated per record and style that record's cells. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items.
    formattingRules: list[ReportFormattingRuleRef]

    # The name a bookmark parent refers to, unique across the whole template (DevExpress XRControl.Name). An element that prints once per record is reached at its first print.
    name: str

    # The text of this element's entry in the table of contents (DevExpress XRControl.Bookmark). Data-driven through expressionBindings.
    bookmark: str

    # The name of the element whose bookmark is this bookmark's parent; absent attaches it to the root (DevExpress XRControl.BookmarkParent). Flags: REF.
    bookmarkParent: str

    # Where a click goes (DevExpress NavigateUrl): an http, https or mailto URL, or with target _self the name of an element of this report. Data-driven through expressionBindings.
    navigateUrl: str

    # The window or frame the link opens in (DevExpress Target): _self links to an element of this report, so navigateUrl is that element's name; absent, _blank, _parent, _search, _top or a frame name link to an address outside the report. A document has no frames, so only _self changes what is written.
    target: str

    # What a screen reader reads for the element: the alternative text of a figure (DevExpress AccessibleDescription). Data-driven through expressionBindings.
    accessibleDescription: str

    # The meaning of the element in a tagged PDF (DevExpress AccessibleRole); decorative leaves it out of the document structure. Default: "default".
    accessibleRole: AccessibleRoleValue


class _ReportTextElementRequired(ReportElementBase):
    """The members of ReportTextElement that are always present."""

    # Discriminant: this is a text element.
    kind: Literal['text']

    # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
    text: str


class ReportTextElement(_ReportTextElementRequired, total=False):
    """Plain or data-bound text element."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Underlined text.
    underline: bool

    # Struck-through text.
    strikethrough: bool

    # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
    textDirection: TextDirectionValue

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount.
    lineSpacing: float

    # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
    verticalAlign: VerticalAlignValue

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
    align: TextAlignValue

    # Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true.
    wrap: bool

    # The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount.
    maxLines: int

    # What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none".
    trimming: TextTrimmingValue

    # Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none".
    textFit: TextFitValue

    # The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount.
    minSize: float

    # Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING.
    format: str

    # The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format.
    xlsxFormat: str

    # Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText).
    nullValueText: str

    # Region and null handling for the summary.* calls in this element's expression (DevExpress XRSummary).
    summary: ReportSummary

    # How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave".
    processDuplicates: ProcessDuplicatesModeValue

    # What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value".
    processDuplicatesTarget: ProcessDuplicatesTargetValue

    # Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION.
    tag: str

    # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
    canGrow: bool

    # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
    canShrink: bool

    # Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true.
    keepTogether: bool

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move.
    autoWidth: bool


class _ReportRichTextElementRequired(ReportElementBase):
    """The members of ReportRichTextElement that are always present."""

    # Discriminant: this is a richText element.
    kind: Literal['richText']

    # The styled runs of a rich-text element, in print order. At least 1 item(s) when kind=richText.
    spans: list[ReportSpan]


class ReportRichTextElement(_ReportRichTextElementRequired, total=False):
    """Structured rich-text span element."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
    textDirection: TextDirectionValue

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount.
    lineSpacing: float

    # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
    verticalAlign: VerticalAlignValue

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
    align: TextAlignValue

    # Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true.
    wrap: bool

    # The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount.
    maxLines: int

    # What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none".
    trimming: TextTrimmingValue

    # Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none".
    textFit: TextFitValue

    # The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount.
    minSize: float

    # How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave".
    processDuplicates: ProcessDuplicatesModeValue

    # What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value".
    processDuplicatesTarget: ProcessDuplicatesTargetValue

    # Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION.
    tag: str

    # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
    canGrow: bool

    # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
    canShrink: bool

    # Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true.
    keepTogether: bool

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue


class _ReportImageElementRequired(ReportElementBase):
    """The members of ReportImageElement that are always present."""

    # Discriminant: this is a image element.
    kind: Literal['image']


class ReportImageElement(_ReportImageElementRequired, total=False):
    """Image asset element."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # The asset this image shows, by the id declared under the template's assets. Flags: REF.
    assetId: str

    # How the image is scaled into its frame. Default: "fill".
    fit: ImageFitValue

    # Where the image sits inside its frame when it does not fill it. Default: "center".
    anchor: ImageAnchorValue

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave".
    processDuplicates: ProcessDuplicatesModeValue

    # What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value".
    processDuplicatesTarget: ProcessDuplicatesTargetValue

    # Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION.
    tag: str

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue


class _ReportShapeElementRequired(ReportElementBase):
    """The members of ReportShapeElement that are always present."""

    # Discriminant: this is a shape element.
    kind: Literal['shape']

    # The shape drawn in the frame.
    shape: ShapeKindValue


class ReportShapeElement(_ReportShapeElementRequired, total=False):
    """Shape element."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
    thickness: float

    # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
    style: StrokeStyleValue

    # Colour the inside of a shape or path is filled with. Absent means no fill.
    fill: str

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Number of sides of a polygon. Default: 6. Range 3 to 64 when kind=shape.
    sides: int

    # Height of the arrow head as a percentage of the frame height, 0 to 100. Default: 50. Range 0 to 100 when kind=shape.
    arrowHeight: float

    # Width of the arrow shaft as a percentage of the frame width, 0 to 100. Default: 50. Range 0 to 100 when kind=shape.
    arrowWidth: float

    # Length of a brace's tip, or of both tips of a bracket, as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape.
    tipLength: float

    # Length of both tails of a brace as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape.
    tailLength: float

    # Thickness of the horizontal bar of a cross as a percentage of the frame height, 0 to 100. Default: 33. Range 0 to 100 when kind=shape.
    horizontalLineWidth: float

    # Thickness of the vertical bar of a cross as a percentage of the frame width, 0 to 100. Default: 33. Range 0 to 100 when kind=shape.
    verticalLineWidth: float

    # Number of points of a star. Default: 5. Range 3 to 64 when kind=shape.
    starPoints: int

    # How deep the notch between two star points goes, as a percentage of the outer radius, 0 to 100. Default: 60. Range 0 to 100 when kind=shape.
    concavity: float

    # Roundness of the corners of an arrow, brace, cross, polygon or star, 0 (sharp) to 100. Default: 0. Range 0 to 100 when kind=shape.
    fillet: float


class _ReportLineElementRequired(ReportElementBase):
    """The members of ReportLineElement that are always present."""

    # Discriminant: this is a line element.
    kind: Literal['line']


class ReportLineElement(_ReportLineElementRequired, total=False):
    """Straight line element."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Which line is drawn inside the frame: horizontal or vertical through its middle, or one of the two corner-to-corner slants. Default: "horizontal".
    direction: LineDirectionValue

    # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
    thickness: float

    # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
    style: StrokeStyleValue

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue


class _ReportPathElementRequired(ReportElementBase):
    """The members of ReportPathElement that are always present."""

    # Discriminant: this is a path element.
    kind: Literal['path']

    # The path to draw, in SVG path syntax, in the frame's own coordinates.
    pathData: str


class ReportPathElement(_ReportPathElementRequired, total=False):
    """SVG path element."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
    thickness: float

    # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
    style: StrokeStyleValue

    # Colour the inside of a shape or path is filled with. Absent means no fill.
    fill: str

    # Which winding rule decides what is inside a path's fill: nonzero (the default) or evenodd. Default: "nonzero".
    fillRule: FillRuleValue

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue


class _ReportGroupElementRequired(ReportElementBase):
    """The members of ReportGroupElement that are always present."""

    # Discriminant: this is a group element.
    kind: Literal['group']

    # The elements grouped inside this group; their frames are relative to the group. At least 1 item(s) when kind=group. Nesting depth limited by MAX_REPORT_TEMPLATE_GROUP_DEPTH when kind=group.
    children: list[ReportElement]


class ReportGroupElement(_ReportGroupElementRequired, total=False):
    """Child-element group."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
    canGrow: bool

    # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
    canShrink: bool

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue


class _ReportTableElementRequired(ReportElementBase):
    """The members of ReportTableElement that are always present."""

    # Discriminant: this is a table element.
    kind: Literal['table']

    # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
    dataSource: str

    # The columns of the table, in print order. At least 1 item(s) when kind=table.
    columns: list[ReportTableColumn]


class ReportTableElement(_ReportTableElementRequired, total=False):
    """Data-bound table element."""

    # Table: style of the odd rows (DevExpress OddStyleName; the first row is EVEN, decision 2.4). Flags: REF.
    oddStyleName: str

    # Table: style of the even rows. Flags: REF.
    evenStyleName: str

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab.
    cellPadding: float

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
    filter: str

    # Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
    sortFields: list[ReportSortField]

    # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
    canGrow: bool

    # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
    canShrink: bool

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab.
    rowHeight: float

    # Whether the header row prints again at the top of every page the table continues onto. Default: true.
    repeatHeader: bool

    # Static rows printed above the data, repeating with repeatHeader. Absent: one header row from the columns' header members, as before. At most MAX_REPORT_TABLE_STATIC_ROWS items.
    headerRows: list[ReportTableRow]

    # Static rows printed once, after the last data row. Their cells' summary.* calls total the table's rows. At most MAX_REPORT_TABLE_STATIC_ROWS items.
    totalRows: list[ReportTableRow]


class _ReportChartElementRequired(ReportElementBase):
    """The members of ReportChartElement that are always present."""

    # Discriminant: this is a chart element.
    kind: Literal['chart']

    # The chart drawn from the series.
    chartKind: ChartKindValue


class ReportChartElement(_ReportChartElementRequired, total=False):
    """Declarative chart element."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
    dataSource: str

    # The data series the chart draws, each with an expression per row. At least 1 item(s) when kind=chart.
    series: list[ReportChartSeries]

    # Where the legend sits relative to the plot. Default: "bottom".
    legendPosition: LegendPositionValue

    # How the legend is aligned along its side. Default: "left".
    legendAlign: LegendAlignValue

    # The border drawn around the legend.
    legendBorder: ReportBorder

    # Space between the plot and the legend, in points. Default: 6. Range 0 to inf when kind=chart.
    legendGap: float

    # Space inside the legend's border, in points. Default: 5. Range 0 to inf when kind=chart.
    legendPadding: float

    # What happens when the legend does not fit its side. Default: "ellipsis".
    legendOverflow: LegendOverflowValue

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
    filter: str

    # Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
    sortFields: list[ReportSortField]

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Titles docked to the chart's edges, in order (DevExpress Titles). At most MAX_REPORT_CHART_TITLES items.
    titles: list[ReportChartTitle]

    # Title, range and grid lines of the category axis (DevExpress AxisX).
    categoryAxis: ReportChartAxis

    # Title, range and grid lines of the value axis (DevExpress AxisY).
    valueAxis: ReportChartAxis

    # Colours handed to series and slices in order, replacing the engine's six; a series or slice past the last takes the muted ink as before (DevExpress custom palette). At most MAX_REPORT_CHART_PALETTE items.
    palette: list[ReportPaletteEntry]

    # Expression over each row whose value names the series the row belongs to: one series is generated per distinct value (DevExpress SeriesDataMember). Flags: EXPRESSION.
    seriesBy: str

    # How each generated series is drawn and named.
    seriesTemplate: ReportSeriesTemplate

    # Order of the generated series by name; none keeps the order of first appearance (DevExpress SeriesSorting). Default: "none".
    seriesSorting: SortOrderValue

    # A named palette whose colours go to the series and slices in order (DevExpress PaletteName). Absent: the engine's own six, which is the palette named default. A custom palette and a named one are alternatives. Default: "default".
    paletteName: ChartPaletteNameValue


class _ReportBarcodeElementRequired(ReportElementBase):
    """The members of ReportBarcodeElement that are always present."""

    # Discriminant: this is a barcode element.
    kind: Literal['barcode']

    # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
    text: str

    # The symbology the value is encoded in.
    barcodeKind: BarcodeKindValue


class ReportBarcodeElement(_ReportBarcodeElementRequired, total=False):
    """Barcode element."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Where the image sits inside its frame when it does not fill it. Default: "center".
    anchor: ImageAnchorValue

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
    verticalAlign: VerticalAlignValue

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
    align: TextAlignValue

    # How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave".
    processDuplicates: ProcessDuplicatesModeValue

    # What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value".
    processDuplicatesTarget: ProcessDuplicatesTargetValue

    # Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION.
    tag: str

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Print the value under the symbol, in the barcode's font (DevExpress ShowText). Default: true.
    showText: bool

    # Width in points of the narrowest bar or space (DevExpress Module). Absent: the symbol is sized to fill the frame. Greater than zero when kind=barcode.
    moduleWidth: float

    # Error-correction level of a QR symbol. Default: "auto".
    qrErrorCorrection: QrErrorCorrectionValue

    # Check-digit scheme appended to the payload of a symbology that defines one. Default: "none".
    checkDigit: CheckDigitValue

    # Encode the text as Code 39 Extended or Code 93 Extended: every ASCII character becomes one or two symbols through the base symbology's published shift table, and the caption stays the text as written. Meaningful only on a Code 39 or Code 93 symbol.
    fullAscii: bool

    # Makes this QR symbol a payment code: its payload is built from these fields (EPC069-12, error-correction level M) instead of from text or expression.
    payment: ReportPayment

    # Makes this GS1 Composite symbol carry a 2D component: the component type and the GS1 element string it encodes. The element's own text or expression is the GS1-128 linear component.
    composite: ReportComposite

    # Makes this Code 39 symbol a Pharmazentralnummer: its payload is built from the number and the chosen PZN form instead of from text or expression, with the leading minus sign and the modulo-11 check digit added.
    pzn: ReportPzn

    # Makes this Code 39 symbol a Vehicle Identification Number: the number is validated against ISO 3779 instead of being taken as free text, and its position-9 check character can be verified.
    vin: ReportVin

    # Makes this EAN-13 symbol a publication number: its payload is built from the number and its form instead of from text or expression, and its caption is printed with the hyphens the official ranges place.
    publication: ReportPublication

    # Makes this Interleaved 2 of 5 symbol a Deutsche Post Identcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added.
    identcode: ReportIdentcode

    # Makes this Interleaved 2 of 5 symbol a Deutsche Post Leitcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added.
    leitcode: ReportLeitcode

    # Makes this GS1-128 symbol a Serial Shipping Container Code: its payload is built from the number instead of from text or expression, as AI (00) and the eighteen digits with the GS1 modulo-10 check digit added.
    sscc: ReportSscc

    # Makes this POSTNET symbol a CEPNet: its payload is the eight-digit CEP instead of text or expression, and Correios' modulo-10 check digit is added by the POSTNET encoder.
    cepnet: ReportCepnet

    # Makes this symbol an HIBC Primary Data Structure: its payload is built from the LIC, PCN and U/M instead of from text or expression, with the modulo-43 check character added.
    hibc: ReportHibc

    # Makes this QR Code or Data Matrix a GS1 Digital Link: its payload is the URI built from the base URL and the GS1 element string, not from text or expression.
    gs1DigitalLink: ReportGs1DigitalLink

    # Makes this Code 128 symbol a Swiss Post PostPac item barcode: its payload is 99, the franking licence and the item number instead of text or expression, drawn in character set C with the encoder's modulo-103 check digit.
    postpac: ReportPostPac

    # Makes this Swiss QR Code a Swiss QR-bill: its payload is the 31-element Swiss Payments Code built from these fields instead of text or expression.
    swissQrBill: ReportSwissQrBill


class _ReportPageNumberElementRequired(ReportElementBase):
    """The members of ReportPageNumberElement that are always present."""

    # Discriminant: this is a pageNumber element.
    kind: Literal['pageNumber']

    # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
    text: str


class ReportPageNumberElement(_ReportPageNumberElementRequired, total=False):
    """Current page number."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Underlined text.
    underline: bool

    # Struck-through text.
    strikethrough: bool

    # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
    textDirection: TextDirectionValue

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount.
    lineSpacing: float

    # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
    verticalAlign: VerticalAlignValue

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
    align: TextAlignValue

    # Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true.
    wrap: bool

    # The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount.
    maxLines: int

    # What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none".
    trimming: TextTrimmingValue

    # Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none".
    textFit: TextFitValue

    # The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount.
    minSize: float

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move.
    autoWidth: bool

    # The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295.
    startPageNumber: int

    # A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF.
    runningBand: str


class _ReportPageCountElementRequired(ReportElementBase):
    """The members of ReportPageCountElement that are always present."""

    # Discriminant: this is a pageCount element.
    kind: Literal['pageCount']

    # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
    text: str


class ReportPageCountElement(_ReportPageCountElementRequired, total=False):
    """Total page count."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Underlined text.
    underline: bool

    # Struck-through text.
    strikethrough: bool

    # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
    textDirection: TextDirectionValue

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount.
    lineSpacing: float

    # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
    verticalAlign: VerticalAlignValue

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
    align: TextAlignValue

    # Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true.
    wrap: bool

    # The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount.
    maxLines: int

    # What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none".
    trimming: TextTrimmingValue

    # Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none".
    textFit: TextFitValue

    # The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount.
    minSize: float

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move.
    autoWidth: bool

    # The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295.
    startPageNumber: int

    # A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF.
    runningBand: str


class ReportNoteElement(ReportElementBase):
    """Design-time note: shown in the designer, never rendered."""

    # Discriminant: this is a note element.
    kind: Literal['note']

    # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
    text: str


class _ReportSubreportElementRequired(ReportElementBase):
    """The members of ReportSubreportElement that are always present."""

    # Discriminant: this is a subreport element.
    kind: Literal['subreport']

    # Name of the report this element prints, resolved by the host when the report is rendered. It is not embedded in this template.
    reportRef: str


class ReportSubreportElement(_ReportSubreportElementRequired, total=False):
    """Another report printed in place of this element: its bands flow through the pages of this report."""

    # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
    canGrow: bool

    # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
    canShrink: bool

    # The values handed to the subreport: each name becomes a root identifier of the subreport's data, evaluated in the scope of the band that holds this element.
    parameters: list[ReportParameterBinding]

    # Whether the subreport prints on pages of its own, with its own page size, instead of flowing into this report's pages.
    generateOwnPages: bool


class _ReportCrossBandLineElementRequired(ReportElementBase):
    """The members of ReportCrossBandLineElement that are always present."""

    # Discriminant: this is a crossBandLine element.
    kind: Literal['crossBandLine']

    # The band the line or box starts in, by id. Flags: REF.
    startBand: str

    # The band the line or box ends in, by id. Flags: REF.
    endBand: str


class ReportCrossBandLineElement(_ReportCrossBandLineElementRequired, total=False):
    """A vertical line drawn through several bands of the page."""

    # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
    thickness: float

    # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
    style: StrokeStyleValue

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE.
    startOffset: float

    # Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE.
    endOffset: float


class _ReportCrossBandBoxElementRequired(ReportElementBase):
    """The members of ReportCrossBandBoxElement that are always present."""

    # Discriminant: this is a crossBandBox element.
    kind: Literal['crossBandBox']

    # The band the line or box starts in, by id. Flags: REF.
    startBand: str

    # The band the line or box ends in, by id. Flags: REF.
    endBand: str


class ReportCrossBandBoxElement(_ReportCrossBandBoxElementRequired, total=False):
    """A rectangle drawn through several bands of the page."""

    # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
    thickness: float

    # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
    style: StrokeStyleValue

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE.
    startOffset: float

    # Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE.
    endOffset: float


class _ReportCheckboxElementRequired(ReportElementBase):
    """The members of ReportCheckboxElement that are always present."""

    # Discriminant: this is a checkbox element.
    kind: Literal['checkbox']


class ReportCheckboxElement(_ReportCheckboxElementRequired, total=False):
    """A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox)."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
    text: str

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Underlined text.
    underline: bool

    # Struck-through text.
    strikethrough: bool

    # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
    textDirection: TextDirectionValue

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
    verticalAlign: VerticalAlignValue

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
    align: TextAlignValue

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # The state the check box shows when it has no expression: unchecked, checked or indeterminate. Default: "unchecked".
    checkState: CheckStateValue

    # Expression over the report data whose result is the caption instead of text (DevExpress binds Text beside CheckBoxState). Flags: EXPRESSION.
    captionExpression: str

    # The predefined glyph the states are drawn with. Default: "standardBox1".
    glyphStyle: GlyphStyleValue

    # Where the glyph sits in the frame; the caption takes the rest. Default: "start".
    glyphAlignment: GlyphAlignmentValue

    # Width and height of the glyph in points. Absent: a square the height of one line of the caption's font.
    glyphSize: ReportSize

    # A glyph image for each state, replacing glyphStyle for the states it names.
    customGlyphs: ReportCheckboxGlyphs


class ReportPageBreakElement(ReportElementBase):
    """A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak)."""

    # Discriminant: this is a pageBreak element.
    kind: Literal['pageBreak']


class _ReportTableOfContentsElementRequired(ReportElementBase):
    """The members of ReportTableOfContentsElement that are always present."""

    # Discriminant: this is a tableOfContents element.
    kind: Literal['tableOfContents']


class ReportTableOfContentsElement(_ReportTableOfContentsElementRequired, total=False):
    """A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents)."""

    # The title printed above the entries. Absent: no title.
    tocTitle: ReportTocTitle

    # How entries print that have no level of their own (DevExpress LevelDefault).
    levelDefault: ReportTocLevel

    # How the entries of nesting level 1, 2, ... print, in order; a level the list does not reach uses levelDefault. At most MAX_REPORT_TOC_LEVELS items.
    levels: list[ReportTocLevel]

    # The deepest nesting level listed. Absent: no limit (DevExpress 0). Range 1 to 4294967295.
    maxNestingLevel: int


class _ReportCrossTabElementRequired(ReportElementBase):
    """The members of ReportCrossTabElement that are always present."""

    # Discriminant: this is a crossTab element.
    kind: Literal['crossTab']

    # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
    dataSource: str

    # The fields summarised where a row and a column meet. At least 1 item(s) when kind=crossTab. At most MAX_REPORT_CROSSTAB_FIELDS items.
    dataFields: list[ReportCrossTabDataField]


class ReportCrossTabElement(_ReportCrossTabElementRequired, total=False):
    """A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab)."""

    # Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab.
    cellPadding: float

    # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
    filter: str

    # Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab.
    rowHeight: float

    # The fields whose values become row headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items.
    rowFields: list[ReportCrossTabField]

    # The fields whose values become column headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items.
    columnFields: list[ReportCrossTabField]

    # Where totals and headers sit.
    crossTabLayout: ReportCrossTabLayout

    # How a cross-tab wider or taller than the page is cut.
    crossTabPrint: ReportCrossTabPrint

    # Print a total row for each outer row field value. Default: true.
    showRowTotals: bool

    # Print a total column for each outer column field value. Default: true.
    showColumnTotals: bool

    # Print the grand total row. Default: true.
    showRowGrandTotals: bool

    # Print the grand total column. Default: true.
    showColumnGrandTotals: bool

    # The text of a total header (the header of the total of one value of an outer field). Absent: Total (CROSSTAB_TOTAL_TEXT); empty prints an empty header. Default: "Total". Flags: EMPTY_OK.
    totalText: str

    # The text of a grand total header. Absent: Grand Total (CROSSTAB_GRAND_TOTAL_TEXT); empty prints an empty header. Default: "Grand Total". Flags: EMPTY_OK.
    grandTotalText: str

    # Width in points of each row-header column. Default: 80. Greater than zero when kind=crossTab.
    rowHeaderWidth: float

    # Width in points of each data column. Default: 60. Greater than zero when kind=crossTab.
    columnWidth: float

    # Whether a data column follows the width of its content (DevExpress ColumnAutoWidthMode). Default: "none".
    columnAutoWidth: CrossTabAutoWidthValue

    # Style of the header cells; absent: the element's styleName (DevExpress HeaderAreaStyle). Flags: REF.
    headerAreaStyleName: str

    # Style of the data cells; absent: the element's styleName. Flags: REF.
    dataAreaStyleName: str

    # Style of the total and grand total cells; absent: the element's styleName. Flags: REF.
    totalAreaStyleName: str


class _ReportSparklineElementRequired(ReportElementBase):
    """The members of ReportSparklineElement that are always present."""

    # Discriminant: this is a sparkline element.
    kind: Literal['sparkline']

    # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
    dataSource: str

    # How the sparkline draws its values.
    sparkline: ReportSparkline

    # Expression over each row of dataSource whose result is one point (DevExpress ValueMember). Required on a sparkline. Flags: EXPRESSION.
    valueExpression: str


class ReportSparklineElement(_ReportSparklineElementRequired, total=False):
    """A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline)."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
    filter: str

    # Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
    sortFields: list[ReportSortField]

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue


class _ReportCharacterCombElementRequired(ReportElementBase):
    """The members of ReportCharacterCombElement that are always present."""

    # Discriminant: this is a characterComb element.
    kind: Literal['characterComb']


class ReportCharacterCombElement(_ReportCharacterCombElementRequired, total=False):
    """Text printed one character to a cell (DevExpress XRCharacterComb)."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
    text: str

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Underlined text.
    underline: bool

    # Struck-through text.
    strikethrough: bool

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
    verticalAlign: VerticalAlignValue

    # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
    align: TextAlignValue

    # Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING.
    format: str

    # The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format.
    xlsxFormat: str

    # Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText).
    nullValueText: str

    # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
    canGrow: bool

    # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
    canShrink: bool

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move.
    autoWidth: bool

    # Whether the cell size follows the font. Default: "custom".
    cellSizeMode: CombSizeModeValue

    # Cell width in points; read when cellSizeMode is custom or autoHeight. Default: 14. Greater than zero when kind=characterComb.
    cellWidth: float

    # Cell height in points; read when cellSizeMode is custom or autoWidth. Default: 18. Greater than zero when kind=characterComb.
    cellHeight: float

    # Space between two cells of a row, in points. Default: 0. Range 0 to inf when kind=characterComb.
    cellHorizontalSpacing: float

    # Space between two rows of cells, in points. Default: 0. Range 0 to inf when kind=characterComb.
    cellVerticalSpacing: float


class _ReportZipCodeElementRequired(ReportElementBase):
    """The members of ReportZipCodeElement that are always present."""

    # Discriminant: this is a zipCode element.
    kind: Literal['zipCode']


class ReportZipCodeElement(_ReportZipCodeElementRequired, total=False):
    """A numeric postal code drawn as segmented digits (DevExpress XRZipCode)."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
    text: str

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
    color: str

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # Stroke width in points of the segments the digits are drawn with. Default: 1. Greater than zero when kind=zipCode.
    segmentWidth: float


class _ReportPdfContentElementRequired(ReportElementBase):
    """The members of ReportPdfContentElement that are always present."""

    # Discriminant: this is a pdfContent element.
    kind: Literal['pdfContent']


class ReportPdfContentElement(_ReportPdfContentElementRequired, total=False):
    """The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent)."""

    # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
    expression: str

    # The asset this image shows, by the id declared under the template's assets. Flags: REF.
    assetId: str

    # Where the image sits inside its frame when it does not fill it. Default: "center".
    anchor: ImageAnchorValue

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # The pages of the PDF to print, as 1,3-5,8- ; absent: every page (DevExpress PageRange). Flags: PAGE_RANGE.
    pageRange: str

    # Embed the one selected page in the frame. Absent: print each selected page as a page of this report (DevExpress GenerateOwnPages, true by default, inverted so that absent is the default).
    embed: bool


class _ReportPdfSignatureElementRequired(ReportElementBase):
    """The members of ReportPdfSignatureElement that are always present."""

    # Discriminant: this is a pdfSignature element.
    kind: Literal['pdfSignature']


class ReportPdfSignatureElement(_ReportPdfSignatureElementRequired, total=False):
    """A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature)."""

    # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
    cornerRadius: float

    # Colour the frame is filled with, behind the content and the border. Absent means no fill.
    background: str

    # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
    opacity: float

    # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
    padding: ReportPadding

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue

    # What the signature field shows.
    signatureOptions: ReportSignatureOptions


class _ReportModel3dElementRequired(ReportElementBase):
    """The members of ReportModel3dElement that are always present."""

    # Discriminant: this is a model3d element.
    kind: Literal['model3d']

    # The asset this image shows, by the id declared under the template's assets. Flags: REF.
    assetId: str

    # The image a model3d element shows in every output that cannot carry a 3D annotation, and under the annotation (drawn as page content) until it is activated, by the id declared under the template's assets. Flags: REF.
    posterAssetId: str


class ReportModel3dElement(_ReportModel3dElementRequired, total=False):
    """A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B)."""

    # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
    anchorVertical: VerticalAnchorValue

    # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
    anchorHorizontal: HorizontalAnchorValue


ReportElement = Union[ReportTextElement, ReportRichTextElement, ReportImageElement, ReportShapeElement, ReportLineElement, ReportPathElement, ReportGroupElement, ReportTableElement, ReportChartElement, ReportBarcodeElement, ReportPageNumberElement, ReportPageCountElement, ReportNoteElement, ReportSubreportElement, ReportCrossBandLineElement, ReportCrossBandBoxElement, ReportCheckboxElement, ReportPageBreakElement, ReportTableOfContentsElement, ReportCrossTabElement, ReportSparklineElement, ReportCharacterCombElement, ReportZipCodeElement, ReportPdfContentElement, ReportPdfSignatureElement, ReportModel3dElement]
"""One item placed on a page or inside a band: a discriminated union over ElementKind, where only the members its own kind gives meaning to may be present. A union over ElementKind."""


class _ReportFrameRequired(TypedDict):
    """The members of ReportFrame that are always present."""

    # Left edge inside the band or page, in points from its left edge. Finite. Finite.
    x: float

    # Top edge inside the band or page, in points from the top of its content. Finite. Finite.
    y: float

    # Width of the element, in points. Must be greater than 0. Finite. Greater than zero.
    width: float

    # Height of the element, in points. Must be greater than 0. Finite. Greater than zero.
    height: float


class ReportFrame(_ReportFrameRequired, total=False):
    """An element's position, size and rotation, in points, relative to its owning band or page."""

    # Clockwise rotation about the centre of the frame, in degrees. Finite. Finite.
    rotation: float


class ReportBorder(TypedDict, total=False):
    """An optional stroke drawn around a frame: a group entirely absent draws nothing, a group present with no members draws every default (hence the `declared` presence flag). Also carries a `has<Member>` presence flag per member (`hasStyle`, `hasColor`, `hasWidth`, `hasVisible`), used by a per-side border (`borderTop`/`borderRight`/`borderBottom`/`borderLeft`) to merge PER MEMBER over `border` rather than as a whole object (Q30, phase1-recs.md): a side's declared members replace border's on that side, and any member the side did not declare still falls back to border's own value."""

    # How the border is stroked: solid, dashed, dotted or double. Default: "solid".
    style: BorderStyleValue

    # Colour of the border, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa.
    color: str

    # Stroke width of the border, in points. Must be greater than 0. Default: 1. Greater than zero. Flags: UNSET_SENTINEL.
    width: float

    # Whether the border is drawn; off hides it without losing its settings. Default: true.
    visible: bool


class _ReportSpanRequired(TypedDict):
    """The members of ReportSpan that are always present."""

    # The literal text of this span. Flags: EMPTY_OK.
    text: str


class ReportSpan(_ReportSpanRequired, total=False):
    """One styled run inside a rich-text element: its own literal text or bound expression, face, size, decoration flags and colour."""

    # Expression whose value the span prints instead of its text. Flags: EXPRESSION.
    expression: str

    # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Underlined text.
    underline: bool

    # Struck-through text.
    strikethrough: bool

    # Ink colour, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa.
    color: str

    # A link on this run (DevExpress: the href markup of a label): an http, https or mailto URL, or with target _self the name of an element of this report.
    navigateUrl: str

    # The window or frame the link opens in, as on an element.
    target: str


class _ReportTableColumnRequired(TypedDict):
    """The members of ReportTableColumn that are always present."""

    # Identifier of this column, unique among the columns of this table. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # Expression evaluated per row for this column's cell. Flags: EXPRESSION.
    value: str


class ReportTableColumn(_ReportTableColumnRequired, total=False):
    """One column of a table element: the expression each row's cell evaluates, an optional heading, width and alignment."""

    # The column heading printed above the cells.
    header: str

    # Width of the column in points. Greater than zero.
    width: float

    # Horizontal alignment of the text inside the frame. Default: "start". Flags: PRESENCE.
    align: TextAlignValue

    # Style of this column's cells. Flags: REF.
    styleName: str

    # Which properties the column's style wins over the column's own values and the row's.
    stylePriority: ReportStylePriority

    # Appearance properties of this column's cells, set by expression with `row` bound to the table row.
    expressionBindings: list[ReportExpressionBinding]

    # Formatting rules this column's cells apply, evaluated per record with `row` bound to the table row, in order: the last rule that is true wins. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items.
    formattingRules: list[ReportFormattingRuleRef]

    # Output format of this column's cells: a .NET composite format string such as {0:#,##0.00} (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING.
    format: str

    # The Excel number format of this column's cells, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format.
    xlsxFormat: str

    # Text this column's cells print when the bound value is null. Absent means a blank.
    nullValueText: str

    # Region and null handling for the summary.* calls in this column's value.
    summary: ReportSummary

    # How consecutive identical cell values of this column are printed. Default: "leave".
    processDuplicates: ProcessDuplicatesModeValue

    # What is compared to find duplicates in this column. Default: "value".
    processDuplicatesTarget: ProcessDuplicatesTargetValue

    # Expression compared for duplicates when processDuplicatesTarget is tag. Flags: EXPRESSION.
    tag: str

    # Where a click on one of this column's cells goes (DevExpress XRTableCell.NavigateUrl). Data-driven through the column's expressionBindings, with `row` bound.
    navigateUrl: str

    # The window or frame the link opens in, as on an element.
    target: str

    # The text of the bookmark each cell of this column adds to the document map (DevExpress XRTableCell.Bookmark). Data-driven through the column's expressionBindings.
    bookmark: str

    # The name of the element whose bookmark is the parent of this column's bookmarks; absent attaches them to the root. Flags: REF.
    bookmarkParent: str

    # What a screen reader reads for one of this column's cells (DevExpress XRTableCell.AccessibleDescription). Data-driven through the column's expressionBindings.
    accessibleDescription: str


class _ReportChartSeriesRequired(TypedDict):
    """The members of ReportChartSeries that are always present."""

    # Identifier of this series, unique among the series of this chart. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # Expression yielding the value of each row. Flags: EXPRESSION.
    value: str


class ReportChartSeries(_ReportChartSeriesRequired, total=False):
    """One data series of a chart element: the expression yielding its values, an optional category/name/colour, and — on a combo chart only — its own drawn form."""

    # How this series is drawn: bars, a line or an area. A combo chart needs it on every series.
    type: SeriesTypeValue

    # The series name, as the legend prints it.
    name: str

    # Expression yielding the category of each row. Flags: EXPRESSION.
    category: str

    # Colour of this series' marks, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa.
    color: str


class _ReportBandBaseRequired(TypedDict):
    """The members of ReportBandBase that are always present."""

    # Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # Height of the band's content in points; the header bar on the canvas is not part of it. Finite. Greater than zero.
    height: float

    # The elements placed directly on this node.
    elements: list[ReportElement]


class ReportBandBase(_ReportBandBaseRequired, total=False):
    """Members every Band carries, whatever its kind."""

    # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
    dataSource: str

    # Expression whose value starts a new group when it changes between rows. Flags: EXPRESSION.
    groupExpression: str

    # Expression over the report data; the band prints only when it is true. Empty means always. May not read report.pageNumber or report.pageCount: they depend on the pagination this expression decides. Flags: EXPRESSION.
    visibleWhen: str

    # Style the band's elements inherit: a band paints nothing itself, and every member of its style (colour, background, the font group, padding, alignment and borders) passes to the elements directly in it, under each element's own members and style (DevExpress: a band's appearance propagates to its child controls; owner decision D-083). Flags: REF.
    styleName: str

    # Which properties the band's style wins over values inherited from above it.
    stylePriority: ReportStylePriority

    # Appearance properties set by expression (colour, the font group, align, verticalAlign and styleName); they propagate to the band's elements like the band's style.
    expressionBindings: list[ReportExpressionBinding]

    # Formatting rules this band applies, in order: the last rule that is true wins. A rule's text-ish members propagate to the band's elements like the band's style; its visible hides or shows the whole band occurrence. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items.
    formattingRules: list[ReportFormattingRuleRef]

    # A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark).
    accessibleDescription: str


class _ReportReportHeaderBandRequired(ReportBandBase):
    """The members of ReportReportHeaderBand that are always present."""

    # Discriminant: this is a reportHeader band.
    kind: Literal['reportHeader']


class ReportReportHeaderBand(_ReportReportHeaderBandRequired, total=False):
    """Report header band."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]


class _ReportReportFooterBandRequired(ReportBandBase):
    """The members of ReportReportFooterBand that are always present."""

    # Discriminant: this is a reportFooter band.
    kind: Literal['reportFooter']


class ReportReportFooterBand(_ReportReportFooterBandRequired, total=False):
    """Report footer band."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom.
    printAtBottom: bool

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]


class _ReportPageHeaderBandRequired(ReportBandBase):
    """The members of ReportPageHeaderBand that are always present."""

    # Discriminant: this is a pageHeader band.
    kind: Literal['pageHeader']


class ReportPageHeaderBand(_ReportPageHeaderBandRequired, total=False):
    """Page header band."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages".
    printOn: PrintOnPagesValue

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]

    # Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)
    printAcrossBands: bool


class _ReportPageFooterBandRequired(ReportBandBase):
    """The members of ReportPageFooterBand that are always present."""

    # Discriminant: this is a pageFooter band.
    kind: Literal['pageFooter']


class ReportPageFooterBand(_ReportPageFooterBandRequired, total=False):
    """Page footer band."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages".
    printOn: PrintOnPagesValue

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]


class _ReportGroupHeaderBandRequired(ReportBandBase):
    """The members of ReportGroupHeaderBand that are always present."""

    # Discriminant: this is a groupHeader band.
    kind: Literal['groupHeader']


class ReportGroupHeaderBand(_ReportGroupHeaderBandRequired, total=False):
    """Group header band."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # How the groups this header opens are ordered by their key (DevExpress GroupField.SortOrder). Default: "ascending".
    groupSortOrder: SortOrderValue

    # Orders the groups by a summary result instead of by their key (DevExpress GroupHeaderBand.SortingSummary).
    groupSortingSummary: ReportGroupSortingSummary

    # Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)
    repeatEveryPage: bool

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]

    # Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)
    printAcrossBands: bool


class _ReportGroupFooterBandRequired(ReportBandBase):
    """The members of ReportGroupFooterBand that are always present."""

    # Discriminant: this is a groupFooter band.
    kind: Literal['groupFooter']


class ReportGroupFooterBand(_ReportGroupFooterBandRequired, total=False):
    """Group footer band."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)
    repeatEveryPage: bool

    # Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom.
    printAtBottom: bool

    # Group footer only: never print this footer alone on a page. When no row of the group is above it on the page, the last row of the group moves to the next page with it. (DevExpress GroupFooterUnion.WithLastDetail.)
    keepWithPrevious: bool

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]


class _ReportDetailBandRequired(ReportBandBase):
    """The members of ReportDetailBand that are always present."""

    # Discriminant: this is a detail band.
    kind: Literal['detail']


class ReportDetailBand(_ReportDetailBandRequired, total=False):
    """Repeating detail band."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF.
    oddStyleName: str

    # Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF.
    evenStyleName: str

    # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
    filter: str

    # Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
    sortFields: list[ReportSortField]

    # Print the rows of this detail band in several columns. Open the row to edit the mode, the column count or width, the spacing and the fill order.
    multiColumn: ReportMultiColumn

    # After the last row of this detail band, fill the gap down to the next band or the page bottom with copies of the band that print no data: an element shows its literal text and evaluates no expression.
    fillEmptySpace: bool

    # Print this detail band and the detail report below it on one page when they fit; start both on the next page when they do not fit the rest of this one.
    keepTogetherWithDetailReports: bool

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]


class _ReportDetailReportBandRequired(ReportBandBase):
    """The members of ReportDetailReportBand that are always present."""

    # Discriminant: this is a detailReport band.
    kind: Literal['detailReport']

    # The bands a detail report prints for each row of the band above it: report header, group header, detail, group footer, report footer, or a further detail report. At least 1 item(s) when kind=detailReport. Nesting depth limited by MAX_REPORT_DETAIL_REPORT_DEPTH when kind=detailReport.
    bands: list[ReportBand]


class ReportDetailReportBand(_ReportDetailReportBandRequired, total=False):
    """Master-detail: a nested set of bands printed once for each row of the band above it."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # Whether a detail report prints its report header and report footer when its dataSource yields no rows. Default: true.
    printOnEmptyDataSource: bool

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]


class _ReportSubBandBandRequired(ReportBandBase):
    """The members of ReportSubBandBand that are always present."""

    # Discriminant: this is a subBand band.
    kind: Literal['subBand']


class ReportSubBandBand(_ReportSubBandBandRequired, total=False):
    """A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility."""

    # Start a new page before this band prints.
    pageBreakBefore: bool

    # Start a new page after this band prints.
    pageBreakAfter: bool

    # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
    keepTogether: bool

    # Keep this band on the same page as the band after it.
    keepWithNext: bool

    # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
    pageBreakBeforeExceptFirst: bool

    # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
    pageBreakAfterExceptLast: bool

    # Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)
    printAcrossBands: bool


class _ReportVerticalHeaderBandRequired(ReportBandBase):
    """The members of ReportVerticalHeaderBand that are always present."""

    # Discriminant: this is a verticalHeader band.
    kind: Literal['verticalHeader']

    # Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero.
    width: float


class ReportVerticalHeaderBand(_ReportVerticalHeaderBandRequired, total=False):
    """Vertical report: the column before the records, such as the field names."""

    # Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)
    repeatEveryPage: bool

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]


class _ReportVerticalDetailBandRequired(ReportBandBase):
    """The members of ReportVerticalDetailBand that are always present."""

    # Discriminant: this is a verticalDetail band.
    kind: Literal['verticalDetail']

    # Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero.
    width: float


class ReportVerticalDetailBand(_ReportVerticalDetailBandRequired, total=False):
    """Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right."""

    # Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF.
    oddStyleName: str

    # Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF.
    evenStyleName: str

    # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
    filter: str

    # Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
    sortFields: list[ReportSortField]

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]

    # Vertical detail band: whether records that do not fit across the page continue on the next page or in a strip below on the same page. Default: "acrossOnly".
    bandLayout: VerticalBandLayoutValue

    # Vertical detail band: print the records from right to left; the vertical header band then sits at the right end and the vertical total band at the left end. (DevExpress follows the report's right-to-left setting.)
    rightToLeft: bool


class _ReportVerticalTotalBandRequired(ReportBandBase):
    """The members of ReportVerticalTotalBand that are always present."""

    # Discriminant: this is a verticalTotal band.
    kind: Literal['verticalTotal']

    # Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero.
    width: float


class ReportVerticalTotalBand(_ReportVerticalTotalBandRequired, total=False):
    """Vertical report: the column after the records, such as the totals."""

    # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
    subBands: list[ReportBand]


ReportBand = Union[ReportReportHeaderBand, ReportReportFooterBand, ReportPageHeaderBand, ReportPageFooterBand, ReportGroupHeaderBand, ReportGroupFooterBand, ReportDetailBand, ReportDetailReportBand, ReportSubBandBand, ReportVerticalHeaderBand, ReportVerticalDetailBand, ReportVerticalTotalBand]
"""One report band: what it prints as (BandKind), its content height, optional data/group-expression bindings, page-break and keep-together flags, and the elements placed on it. A union over BandKind."""


class _ReportGuideRequired(TypedDict):
    """The members of ReportGuide that are always present."""

    # Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # Whether the guide runs across the page or down it.
    orientation: GuideOrientationValue

    # Where the guide sits, in points from the page edge or the band's content top. Finite.
    offset: float


class ReportGuide(_ReportGuideRequired, total=False):
    """One designer-placed guide line: an orientation, an offset from the page or band edge, and — for a horizontal guide — the band it is anchored to."""

    # The band this guide belongs to, by id; empty for a page guide. Flags: REF.
    band: str


class ReportFont(TypedDict):
    """One font resource the template declares: an id an element or span's own font may reference, and the ordered comma-separated family fallback list per-cluster shaping tries in order (owner decision, 2026-09-27)."""

    # Identifier of this font resource, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter.
    id: str

    # An ordered, comma-separated CSS font-family fallback list -- the same shorthand syntax an element's own font member already accepts. Per-cluster shaping tries each declared face in order; the first that covers a cluster wins. A cluster no declared face covers refuses the whole draw, naming the codepoint, rather than silently substituting a system font.
    families: str


class ReportPadding(TypedDict, total=False):
    """Space inside a frame's four edges the content is inset by, in points (Q11/Q12/Q13, phase1-recs.md): text, richText, pageNumber, pageCount, image and barcode wrap, align, fit and place their content inside the resulting CONTENT box, while the overflow verdict and an overflow: clip clip stay measured against the frame itself."""

    # Space inset from the top of the frame before the content starts, in points. Range 0 to inf. Range 0 to inf.
    top: float

    # Space inset from the right of the frame before the content starts, in points. Range 0 to inf. Range 0 to inf.
    right: float

    # Space inset from the bottom of the frame before the content starts, in points. Range 0 to inf. Range 0 to inf.
    bottom: float

    # Space inset from the left of the frame before the content starts, in points. Range 0 to inf. Range 0 to inf.
    left: float


class _ReportWatermarkBaseRequired(TypedDict):
    """The members of ReportWatermarkBase that are always present."""

    # Identifier of this watermark, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter.
    id: str


class ReportWatermarkBase(_ReportWatermarkBaseRequired, total=False):
    """Members every Watermark carries, whatever its kind."""

    # The pages the watermark appears on, as a page-range string such as 1,3-5,8- : comma-separated page numbers, closed ranges and open-ended ranges (8- is page 8 to the last), counted from 1 over the whole rendered document. Absent means every page. Flags: PAGE_RANGE.
    pages: str

    # Whether the watermark is drawn behind the page content or in front of it. Default: "behind".
    position: WatermarkPositionValue

    # How opaque the watermark is, from 0 (invisible) to 1 (solid). Default: 0.5. Range 0 to 1. Range 0 to 1.
    opacity: float


class _ReportTextWatermarkRequired(ReportWatermarkBase):
    """The members of ReportTextWatermark that are always present."""

    # Discriminant: this is a text watermark.
    kind: Literal['text']

    # What the watermark prints, written as itself -- no quotes, and no expression unless you set one. Drawn in a page-sized box centred on the page. Required on a text watermark.
    text: str


class ReportTextWatermark(_ReportTextWatermarkRequired, total=False):
    """A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre."""

    # Expression over the report data whose result the watermark prints instead of its text. Leave it empty to print the text. It is evaluated once per page, after pagination, so it may read the page number and the page count. Flags: EXPRESSION.
    expression: str

    # A font family the service resolves, or the id of a font resource declared under the template's fonts, as an element's own font. A `printer:` resident font is refused: a watermark is a paper-target overlay, and the printer's own fonts exist only on a ZPL label. Flags: FONT_REF.
    font: str

    # Font size in points. Fixed: the text is never shrunk to fit, and text that leaves the page is refused (Q39). Default: 72. Greater than zero. Greater than zero.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Colour of the text, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa. Absent means the default watermark ink; the colour's own alpha multiplies with opacity.
    color: str

    # Clockwise rotation of the text about the centre of the page, in degrees; the default rises to the right. Default: -45. Finite. Finite.
    angle: float

    # Base direction the text resolves under: ltr, rtl, or auto, as an element's own textDirection. Default: "ltr".
    textDirection: TextDirectionValue


class _ReportImageWatermarkRequired(ReportWatermarkBase):
    """The members of ReportImageWatermark that are always present."""

    # Discriminant: this is a image watermark.
    kind: Literal['image']

    # The asset this image watermark shows, by the id declared under the template's assets. Flags: REF.
    assetId: str


class ReportImageWatermark(_ReportImageWatermarkRequired, total=False):
    """An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page."""

    # Whether the image repeats at its natural size across the whole page instead of being placed once. Natural size is one point per pixel (72 dpi, the resolution a page rasterises at when the request names none): a 100 x 50 pixel asset tiles at 100 x 50 points, from the page's top-left corner, clipped at the page's right and bottom edges. fit and anchor have no effect on a tiled image. Absent means false (DevExpress's ImageTiling default).
    tiling: bool

    # How the image is scaled into the page: the whole page is its frame. Ignored when tiling is true. Default: "contain".
    fit: ImageFitValue

    # Where the image sits on the page when it does not fill it. Ignored when tiling is true. Default: "center".
    anchor: ImageAnchorValue


ReportWatermark = Union[ReportTextWatermark, ReportImageWatermark]
"""One watermark: a text or an image layer drawn behind or in front of the page content on the pages its range names (Q36-Q40, phase1-recs.md). Watermarks are page furniture: they never feed back into pagination, and a label target refuses them. A union over WatermarkKind."""


class _ReportStyleRequired(TypedDict):
    """The members of ReportStyle that are always present."""

    # Name of the style, unique across the template's style sheet.
    id: str


class ReportStyle(_ReportStyleRequired, total=False):
    """One named style of the template's style sheet: appearance members an element, band, table or column applies by name. An absent member means this style does not set it (decision 2.2), hence the per-member presence flags."""

    # Ink colour. DevExpress ForeColor.
    color: str

    # Frame fill colour. DevExpress BackColor.
    background: str

    # Font family or font-resource id. Flags: FONT_REF.
    font: str

    # Font size in points. Greater than zero.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Underline.
    underline: bool

    # Strike-through.
    strikethrough: bool

    # Space inside the frame. DevExpress Padding.
    padding: ReportPadding

    # Horizontal alignment. DevExpress TextAlignment (horizontal half).
    align: TextAlignValue

    # Vertical alignment. DevExpress TextAlignment (vertical half).
    verticalAlign: VerticalAlignValue

    # Border on every side: style, colour, width, visibility. DevExpress BorderDashStyle/BorderColor/BorderWidth/Borders.
    border: ReportBorder

    # Overrides border on the top edge.
    borderTop: ReportBorder

    # Overrides border on the right edge.
    borderRight: ReportBorder

    # Overrides border on the bottom edge.
    borderBottom: ReportBorder

    # Overrides border on the left edge.
    borderLeft: ReportBorder


class ReportStylePriority(TypedDict, total=False):
    """Per property group: whether the assigned style (true) or the node's own value (false) wins (DevExpress StylePriority)."""

    # Style colour wins over the node's own color. DevExpress UseForeColor. Default: true.
    useColor: bool

    # Style background wins over the node's own background. DevExpress UseBackColor. Default: true.
    useBackground: bool

    # One flag for font, size, bold, italic, underline and strikethrough (DevExpress's Font is one property; decision 2.3). Default: true.
    useFont: bool

    # Style padding wins over the node's own padding. DevExpress UsePadding. Default: true.
    usePadding: bool

    # align and verticalAlign. DevExpress UseTextAlignment; false unless stated, as DevExpress. Default: false.
    useAlign: bool

    # The style's border*.visible wins. DevExpress UseBorders. Default: true.
    useBorders: bool

    # The style's border*.color wins. DevExpress UseBorderColor. Default: true.
    useBorderColor: bool

    # The style's border*.width wins. DevExpress UseBorderWidth. Default: true.
    useBorderWidth: bool

    # The style's border*.style wins. DevExpress UseBorderDashStyle. Default: true.
    useBorderStyle: bool


class ReportExpressionBinding(TypedDict):
    """One appearance property whose value is an expression evaluated per print (DevExpress ExpressionBinding)."""

    # The appearance property the expression sets.
    property: BindablePropertyValue

    # EREL expression whose result becomes the property's value; null leaves the value the cascade produced. Flags: EXPRESSION.
    expression: str


class ReportFormattingRule(TypedDict):
    """One formatting rule of the template's rule sheet: a condition and the appearance applied while it is true (DevExpress FormattingRule)."""

    # Name of the rule, unique across the template's formatting rule sheet. DevExpress FormattingRule.Name.
    id: str

    # EREL expression evaluated for each node that applies the rule, in that node's scope: the rule applies while it is true. It must yield a boolean or null; null counts as false. DevExpress FormattingRule.Condition. Flags: EXPRESSION.
    condition: str

    # What the rule applies while its condition is true. A member it does not declare is left as it was. DevExpress FormattingRule.Formatting.
    formatting: ReportFormatting


class ReportFormatting(TypedDict, total=False):
    """What a formatting rule applies while its condition is true: the appearance members of a style, plus visible (DevExpress Formatting inherits XRControlStyle and adds Visible). An absent member is left as it was."""

    # Ink colour. DevExpress ForeColor.
    color: str

    # Frame fill colour. DevExpress BackColor.
    background: str

    # Font family or font-resource id. Flags: FONT_REF.
    font: str

    # Font size in points. Greater than zero.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Underline.
    underline: bool

    # Strike-through.
    strikethrough: bool

    # Space inside the frame. DevExpress Padding.
    padding: ReportPadding

    # Horizontal alignment. DevExpress TextAlignment (horizontal half).
    align: TextAlignValue

    # Vertical alignment. DevExpress TextAlignment (vertical half).
    verticalAlign: VerticalAlignValue

    # Border on every side: style, colour, width, visibility. DevExpress BorderDashStyle/BorderColor/BorderWidth/Borders.
    border: ReportBorder

    # Overrides border on the top edge.
    borderTop: ReportBorder

    # Overrides border on the right edge.
    borderRight: ReportBorder

    # Overrides border on the bottom edge.
    borderBottom: ReportBorder

    # Overrides border on the left edge.
    borderLeft: ReportBorder

    # true shows and false hides the node while the rule applies; absent leaves its visibility as it was (DevExpress DefaultBoolean: Default is the absent state).
    visible: bool


class ReportFormattingRuleRef(TypedDict):
    """One use of a formatting rule by a node: the id of a rule in the template's formatting rule sheet. An array holds objects only, so the list of rules a node applies is an array of one-member objects."""

    # The id of the rule of the formatting rule sheet that is applied. Flags: REF.
    rule: str


class _ReportSortFieldRequired(TypedDict):
    """The members of ReportSortField that are always present."""

    # Expression over the row whose value orders the rows. Flags: EXPRESSION.
    expression: str


class ReportSortField(_ReportSortFieldRequired, total=False):
    """One sort key of a repeating scope: an expression over the row and the direction to sort it in (DevExpress GroupField / DetailBand.SortFields)."""

    # Direction to sort in. none leaves the key out of the ordering. Default: "ascending".
    sortOrder: SortOrderValue


class _ReportGroupSortingSummaryRequired(TypedDict):
    """The members of ReportGroupSortingSummary that are always present."""

    # Expression over each row whose values the function summarises per group (DevExpress FieldName). Flags: EXPRESSION.
    expression: str

    # The summary function whose result orders the groups.
    function: SortingSummaryFunctionValue


class ReportGroupSortingSummary(_ReportGroupSortingSummaryRequired, total=False):
    """Sorts a group's instances by the result of a summary over their rows instead of by their key (DevExpress GroupHeaderBand.SortingSummary). A group header that writes it declares it."""

    # Skip null values. Absent means nulls count as zero.
    ignoreNullValues: bool

    # Direction the groups are ordered in by the summary result. Default: "ascending".
    sortOrder: SortOrderValue


class _ReportSummaryRequired(TypedDict):
    """The members of ReportSummary that are always present."""

    # Where the summary is calculated: the current group, the current page, or the whole report (DevExpress XRSummary.Running).
    running: SummaryRunningValue


class ReportSummary(_ReportSummaryRequired, total=False):
    """The region a summary.* call in this element or column covers, and whether nulls are skipped (DevExpress XRSummary). An element or column that writes it declares a summary."""

    # Skip null values. Absent means nulls count as zero (DevExpress XRSummary.IgnoreNullValues).
    ignoreNullValues: bool


class _ReportParameterRequired(TypedDict):
    """The members of ReportParameter that are always present."""

    # Name the parameter is read by: parameters.<name>.
    name: str

    # The kind of value the parameter accepts.
    type: ParameterTypeValue


class ReportParameter(_ReportParameterRequired, total=False):
    """One report parameter: a name, a type, and an optional default expression; the render request supplies the value (DevExpress Parameter)."""

    # Expression giving the value used when the render request supplies none. It reads no row, and may read now() and the parameters declared before it. Flags: EXPRESSION.
    defaultValue: str

    # A null value is accepted. Without it, a parameter with no default must be supplied.
    allowNull: bool

    # What the parameter is for; shown by the designer.
    description: str


class ReportCalculatedField(TypedDict):
    """A field computed per record of one collection and readable as row.<name> wherever that collection's rows are bound (DevExpress CalculatedField)."""

    # Name the field is read by: row.<name>.
    name: str

    # The collection expression whose rows carry the field: the same expression a band's or element's dataSource states. Flags: EXPRESSION.
    dataSource: str

    # Expression evaluated once per row; it may read row.*, parameters.* and calculated fields declared on the same dataSource. Flags: EXPRESSION.
    expression: str


class ReportParameterBinding(TypedDict):
    """One value a subreport receives: a name and the expression that supplies it."""

    # The identifier the subreport reads the value by.
    name: str

    # Expression over the report data whose result is the value. Flags: EXPRESSION.
    expression: str


class _ReportMultiColumnRequired(TypedDict):
    """The members of ReportMultiColumn that are always present."""

    # Whether the band prints in columns, and which of columnCount and columnWidth decides the layout.
    mode: MultiColumnModeValue


class ReportMultiColumn(_ReportMultiColumnRequired, total=False):
    """How a detail band prints in several columns across the page."""

    # Number of columns; the width of one is the page width less the spacing, shared out equally. Range 2 to 4294967295.
    columnCount: int

    # Width of one column in points; as many columns as fit the page width are printed. Greater than zero.
    columnWidth: float

    # Space between two columns, in points. Default: 0. Range 0 to inf.
    columnSpacing: float

    # Whether rows fill a column top to bottom before the next column (downThenAcross) or fill a line across the columns before the next line (acrossThenDown). Default: "downThenAcross".
    layout: ColumnLayoutValue


class ReportSize(TypedDict):
    """A width and a height in points."""

    # Width in points. Greater than zero.
    width: float

    # Height in points. Greater than zero.
    height: float


class ReportCheckboxGlyphs(TypedDict, total=False):
    """A custom glyph image for each check box state, by asset id (DevExpress GlyphOptions.CustomGlyphs)."""

    # Asset drawn for the checked state. Flags: REF.
    checked: str

    # Asset drawn for the unchecked state. Flags: REF.
    unchecked: str

    # Asset drawn for the indeterminate state. Flags: REF.
    indeterminate: str


class ReportTocLevel(TypedDict, total=False):
    """How the entries of one nesting level of a table of contents print (DevExpress XRTableOfContentsLevel)."""

    # Font family or font-resource id of the entries. Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Ink colour.
    color: str

    # Fill colour of the entry's row.
    background: str

    # Space inside the entry's row.
    padding: ReportPadding

    # Height of one entry's row in points. Absent: one line of the level's font plus its padding. Greater than zero.
    height: float

    # Space in points the entry is indented by, per nesting level. Default: 12. Finite.
    indent: float

    # One character repeated to fill the space between the entry's text and its page number. Absent: a full stop (DevExpress default '.').
    leaderSymbol: str


class _ReportTocTitleRequired(TypedDict):
    """The members of ReportTocTitle that are always present."""

    # The title. Flags: EMPTY_OK.
    text: str


class ReportTocTitle(_ReportTocTitleRequired, total=False):
    """The title of a table of contents (DevExpress XRTableOfContentsTitle)."""

    # Font family or font-resource id of the title. Flags: FONT_REF.
    font: str

    # Font size in points. Default: 10. Greater than zero. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Ink colour.
    color: str

    # Fill colour of the title's row.
    background: str

    # Space inside the title's row.
    padding: ReportPadding

    # Height of the title's row in points. Absent: one line of the title's font plus its padding. Greater than zero.
    height: float


class _ReportCrossTabFieldRequired(TypedDict):
    """The members of ReportCrossTabField that are always present."""

    # Identifier of the field, unique among the fields of this cross-tab.
    id: str

    # Expression over the row whose value is grouped (DevExpress FieldName). Flags: EXPRESSION.
    expression: str


class ReportCrossTabField(_ReportCrossTabFieldRequired, total=False):
    """A row or column field of a cross-tab: the expression whose values become headers, how they are grouped and ordered (DevExpress CrossTabRowField, CrossTabColumnField)."""

    # The heading shown for the field. Absent: its id. Flags: EMPTY_OK.
    header: str

    # Order of the values; none keeps the order of the data (Phase 3 vocabulary). Default: "ascending".
    sortOrder: SortOrderValue

    # How values are combined into groups. Default: "default".
    groupInterval: CrossTabGroupIntervalValue

    # The length of a group for numeric and age intervals. Greater than zero.
    groupIntervalRange: float

    # Order the values by a data field's summary instead of by the values.
    sortBySummary: ReportCrossTabSortBySummary

    # Style of this field's header cells. Flags: REF.
    styleName: str


class _ReportCrossTabDataFieldRequired(TypedDict):
    """The members of ReportCrossTabDataField that are always present."""

    # Identifier of the field, unique among the fields of this cross-tab.
    id: str

    # Expression over the row whose values are summarised. Flags: EXPRESSION.
    expression: str


class ReportCrossTabDataField(_ReportCrossTabDataFieldRequired, total=False):
    """A data field of a cross-tab: the expression summarised at each row and column intersection (DevExpress CrossTabDataField)."""

    # The heading shown when there are several data fields. Absent: its id. Flags: EMPTY_OK.
    header: str

    # The summary function. Default: "sum".
    summaryType: CrossTabSummaryTypeValue

    # Whether the summary is shown as calculated or in relation to other cells. Default: "default".
    summaryDisplay: CrossTabSummaryDisplayValue

    # Output format of the cell value (Phase 3 format dialect). Flags: FORMAT_STRING.
    format: str

    # Text printed when the value is null.
    nullValueText: str

    # Style of this field's data cells. Flags: REF.
    styleName: str

    # Formatting rules this field's cells apply (Phase 2); the condition reads row.value, row.rowIndex, row.columnIndex, row.isTotal and row.isGrandTotal. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items.
    formattingRules: list[ReportFormattingRuleRef]


class _ReportCrossTabSortBySummaryRequired(TypedDict):
    """The members of ReportCrossTabSortBySummary that are always present."""

    # The id of the data field whose summary orders the values.
    dataField: str


class ReportCrossTabSortBySummary(_ReportCrossTabSortBySummaryRequired, total=False):
    """Orders the values of a field by a data field's summary instead of by the values (DevExpress SortBySummaryInfo)."""

    # Direction of the summary order. Default: "ascending".
    sortOrder: SortOrderValue


class ReportCrossTabLayout(TypedDict, total=False):
    """Where totals and headers sit in a cross-tab (DevExpress LayoutOptions)."""

    # Where column total headers sit. Default: "inner".
    columnTotalHeaderPosition: CrossTabTotalHeaderPositionValue

    # Where row total headers sit. Default: "inner".
    rowTotalHeaderPosition: CrossTabTotalHeaderPositionValue

    # Whether column totals and the grand total come after or before the field values. Default: "afterData".
    columnTotalsPosition: CrossTabTotalsPositionValue

    # Whether row totals and the grand total come after or before the field values. Default: "afterData".
    rowTotalsPosition: CrossTabTotalsPositionValue

    # What the top left corner shows. Default: "rowFieldNames".
    cornerHeaderDisplayMode: CrossTabCornerHeaderValue

    # How several data fields are arranged. Default: "inColumn".
    dataFieldLayout: CrossTabDataFieldLayoutValue

    # Row headers as a tree, one below the other (true) or in one line (false). Default: true.
    hierarchicalRowLayout: bool


class ReportCrossTabPrint(TypedDict, total=False):
    """How a cross-tab that does not fit one page is cut and repeated (DevExpress PrintOptions)."""

    # Where content wider than the frame continues. Default: "acrossOnly".
    printLayout: CrossTabPrintLayoutValue

    # Vertical distance in points between the parts in the acrossThenDown layout. Default: 0. Range 0 to inf.
    acrossThenDownOffset: float

    # Print a total for a field value that has only one nested value. Default: true.
    printTotalsForSingleValues: bool

    # Repeat the row headers when the content is split horizontally. Default: true.
    repeatRowHeaders: bool

    # Repeat the column headers when the content is split vertically. Default: true.
    repeatColumnHeaders: bool


class ReportSparklineBase(TypedDict, total=False):
    """Members every Sparkline carries, whatever its kind."""

    # Colour of the line, area or bars.
    color: str

    # Mark the first point.
    highlightStartPoint: bool

    # Mark the last point.
    highlightEndPoint: bool

    # Mark the lowest point.
    highlightMinPoint: bool

    # Mark the highest point.
    highlightMaxPoint: bool

    # Mark every point below zero.
    highlightNegativePoints: bool

    # Colour of the marked first point.
    startPointColor: str

    # Colour of the marked last point.
    endPointColor: str

    # Colour of the marked lowest point.
    minPointColor: str

    # Colour of the marked highest point.
    maxPointColor: str

    # Colour of points below zero when they are marked, and of losing bars.
    negativePointColor: str

    # Lowest value of the value axis. Absent: the lowest value (DevExpress ValueRange). Finite. Flags: PRESENCE.
    rangeMin: float

    # Highest value of the value axis. Absent: the highest value. Finite. Flags: PRESENCE.
    rangeMax: float


class _ReportLineSparklineRequired(ReportSparklineBase):
    """The members of ReportLineSparkline that are always present."""

    # Discriminant: this is a line sparkline.
    kind: Literal['line']


class ReportLineSparkline(_ReportLineSparklineRequired, total=False):
    """A line through the points."""

    # Stroke width of a line or area sparkline in points. Default: 1. Greater than zero.
    lineWidth: float

    # Diameter in points of the dot drawn on a marked point of a line or area sparkline. Default: 4. Greater than zero.
    markerSize: float


class _ReportAreaSparklineRequired(ReportSparklineBase):
    """The members of ReportAreaSparkline that are always present."""

    # Discriminant: this is a area sparkline.
    kind: Literal['area']


class ReportAreaSparkline(_ReportAreaSparklineRequired, total=False):
    """A line with the area under it filled."""

    # Stroke width of a line or area sparkline in points. Default: 1. Greater than zero.
    lineWidth: float

    # Diameter in points of the dot drawn on a marked point of a line or area sparkline. Default: 4. Greater than zero.
    markerSize: float

    # Opacity of the area under an area sparkline, 0 to 1 (DevExpress counts 0 to 255). Default: 0.4. Range 0 to 1.
    areaOpacity: float


class _ReportBarSparklineRequired(ReportSparklineBase):
    """The members of ReportBarSparkline that are always present."""

    # Discriminant: this is a bar sparkline.
    kind: Literal['bar']


class ReportBarSparkline(_ReportBarSparklineRequired, total=False):
    """One bar per point."""

    # Space in points between two bars. Default: 1. Range 0 to inf.
    barDistance: float


class _ReportWinLossSparklineRequired(ReportSparklineBase):
    """The members of ReportWinLossSparkline that are always present."""

    # Discriminant: this is a winLoss sparkline.
    kind: Literal['winLoss']


class ReportWinLossSparkline(_ReportWinLossSparklineRequired, total=False):
    """One equal bar per point, up for a positive value and down for a negative one."""

    # Space in points between two bars. Default: 1. Range 0 to inf.
    barDistance: float


ReportSparkline = Union[ReportLineSparkline, ReportAreaSparkline, ReportBarSparkline, ReportWinLossSparkline]
"""How a sparkline draws its values (DevExpress sparkline view and ValueRange). A union over SparklineKind."""


class _ReportTableRowRequired(TypedDict):
    """The members of ReportTableRow that are always present."""

    # The cells, left to right; each covers columnSpan columns. At least 1 item(s).
    cells: list[ReportTableCell]


class ReportTableRow(_ReportTableRowRequired, total=False):
    """One static row of a table's header or total block."""

    # Height of the row in points. Absent: the table's rowHeight, else an equal share of the frame. Greater than zero.
    height: float

    # Style of the row's cells; a cell's own styleName wins. Flags: REF.
    styleName: str


class ReportTableCell(TypedDict, total=False):
    """One cell of a static table row: its content and how many columns and rows it spans."""

    # The literal content. Absent with no expression: an empty cell.
    text: str

    # Expression whose result is the content instead of text. Flags: EXPRESSION.
    expression: str

    # Columns the cell covers. Absent: 1. Range 1 to 4294967295.
    columnSpan: int

    # Rows of this block the cell covers. Absent: 1 (DevExpress RowSpan). Range 1 to 4294967295.
    rowSpan: int

    # Horizontal alignment of the text in the cell. Default: "start".
    align: TextAlignValue

    # Output format of the content (Phase 3). Flags: FORMAT_STRING.
    format: str

    # Style of this cell. Flags: REF.
    styleName: str


class _ReportChartTitleRequired(TypedDict):
    """The members of ReportChartTitle that are always present."""

    # The title text, or its design-time preview when an expression is set. Flags: EMPTY_OK.
    text: str


class ReportChartTitle(_ReportChartTitleRequired, total=False):
    """A title docked to an edge of a chart (DevExpress ChartTitle)."""

    # Expression whose result is the title instead of text. Flags: EXPRESSION.
    expression: str

    # The edge the title is docked to. Default: "top".
    dock: ChartDockValue

    # Where along the edge the title sits. Default: "center".
    alignment: ChartTitleAlignmentValue

    # Font family or font-resource id. Flags: FONT_REF.
    font: str

    # Font size in points. Default: 14. Greater than zero. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Ink colour; absent: the chart's primary ink.
    color: str

    # Space in points between the title and the edge it is docked to. Default: 4. Range 0 to inf.
    indent: float

    # Most lines the title wraps to. Absent: one. Range 1 to 4294967295.
    maxLines: int

    # false hides the title without deleting it (DevExpress Visibility). Default: true.
    visible: bool


class ReportChartAxis(TypedDict, total=False):
    """The title, range and grid lines of one chart axis (DevExpress AxisBase)."""

    # The axis title.
    title: ReportAxisTitle

    # The displayed range.
    range: ReportAxisRange

    # Grid line settings.
    gridLines: ReportGridLines


class _ReportAxisTitleRequired(TypedDict):
    """The members of ReportAxisTitle that are always present."""

    # The title text, or its design-time preview when an expression is set. Flags: EMPTY_OK.
    text: str


class ReportAxisTitle(_ReportAxisTitleRequired, total=False):
    """The title of a chart axis (DevExpress AxisTitle)."""

    # Expression whose result is the title instead of text. Flags: EXPRESSION.
    expression: str

    # Where along the axis the title sits. Default: "center".
    alignment: ChartTitleAlignmentValue

    # Font family or font-resource id. Flags: FONT_REF.
    font: str

    # Font size in points. Default: 9. Greater than zero. Flags: UNSET_SENTINEL.
    size: float

    # Bold weight.
    bold: bool

    # Italic style.
    italic: bool

    # Ink colour; absent: the muted axis ink.
    color: str

    # Most lines the title wraps to. Absent: one. Range 1 to 4294967295.
    maxLines: int

    # false hides the title without deleting it. Default: true.
    visible: bool


class ReportAxisRange(TypedDict, total=False):
    """The displayed range of a chart axis (DevExpress VisualRange)."""

    # Lowest value shown. Absent: calculated from the data. Finite. Flags: PRESENCE.
    min: float

    # Highest value shown. Absent: calculated from the data. Finite. Flags: PRESENCE.
    max: float


class ReportGridLines(TypedDict, total=False):
    """The major and minor grid lines of a chart axis (DevExpress GridLines)."""

    # Draw the major grid lines. Default: true.
    visible: bool

    # Colour of the major grid lines. Absent: the engine's grid ink.
    color: str

    # Stroke pattern of the major grid lines. Default: "solid".
    style: StrokeStyleValue

    # Draw the minor grid lines.
    minorVisible: bool

    # Colour of the minor grid lines. Absent: the major colour.
    minorColor: str

    # Stroke pattern of the minor grid lines. Default: "dotted".
    minorStyle: StrokeStyleValue

    # Number of minor grid lines between two major ones (DevExpress MinorCount). Default: 4. Range 1 to 9.
    minorCount: int


class ReportPaletteEntry(TypedDict):
    """One colour of a chart palette (DevExpress PaletteEntry)."""

    # The colour.
    color: str


class _ReportSeriesTemplateRequired(TypedDict):
    """The members of ReportSeriesTemplate that are always present."""

    # Expression yielding the value of each row (DevExpress ValueDataMembers). Flags: EXPRESSION.
    value: str


class ReportSeriesTemplate(_ReportSeriesTemplateRequired, total=False):
    """The template of series generated from data: one series per distinct value of seriesBy (DevExpress SeriesTemplate and SeriesNameTemplate)."""

    # How each generated series is drawn; required on a combo chart, refused elsewhere, as a series type is.
    type: SeriesTypeValue

    # Expression yielding the category of each row (DevExpress ArgumentDataMember). Flags: EXPRESSION.
    category: str

    # Text put before the series name (DevExpress SeriesNameTemplate.BeginText). Flags: EMPTY_OK.
    namePrefix: str

    # Text put after the series name (DevExpress SeriesNameTemplate.EndText). Flags: EMPTY_OK.
    namePostfix: str


class ReportSignatureOptions(TypedDict, total=False):
    """What a signature field shows (DevExpress SignatureOptions)."""

    # Show the signature of the document. Absent: the field is a placeholder that becomes a signature form field.
    displayDocumentSignature: bool

    # Whether the field shows a sample signature image, nothing, or the certificate name. Default: "show".
    imageDisplayMode: PdfSignatureImageValue

    # Print a caption before each line. Default: true.
    showCaptions: bool

    # Show the certificate name. Default: true.
    showCertificateName: bool

    # Show the distinguished name. Default: true.
    showDistinguishedName: bool

    # Show the location. Default: true.
    showLocation: bool

    # Show the signature date. Default: true.
    showSignatureDate: bool

    # Show the reason. Default: true.
    showSignatureReason: bool


class ReportExportOptions(TypedDict, total=False):
    """How this report is exported: the PDF, DOCX, XLSX, HTML and Peppol settings. A render request's own settings replace these member by member (DevExpress XtraReport.ExportOptions)."""

    # PDF export settings.
    pdf: ReportPdfExportOptions

    # DOCX export settings.
    docx: ReportDocxExportOptions

    # XLSX export settings.
    xlsx: ReportXlsxExportOptions

    # HTML export settings.
    html: ReportHtmlExportOptions

    # Peppol BIS Billing 3.0 export settings; an absent block means a request for this format is refused.
    peppol: ReportPeppolExportOptions

    # Factur-X / ZUGFeRD EN 16931 export settings; an absent block means a request for this format is refused.
    facturX: ReportFacturXExportOptions

    # ISO 20022 payment-message export settings; an absent block means a request for this format is refused.
    iso20022: ReportIso20022ExportOptions

    # The table and options of a CSV, TSV or JSON export; an absent block means a request for one of those formats is refused.
    tabular: ReportTabularExportOptions


class ReportPdfExportOptions(TypedDict, total=False):
    """PDF export settings: document properties, the document map as an outline, PDF/A and PDF/UA, image handling and the page range (DevExpress PdfExportOptions)."""

    # Document title (DevExpress PdfDocumentOptions.Title); absent uses the report's name.
    title: str

    # Document author (Author).
    author: str

    # Document subject (Subject).
    subject: str

    # Document keywords (Keywords).
    keywords: str

    # The application the document was made with (Application).
    application: str

    # The product that wrote the PDF (Producer); absent uses the engine's own product name.
    producer: str

    # Write the document map as the PDF outline (DevExpress ExportBookmarks). Default: true.
    exportBookmarks: bool

    # The PDF/A level the document conforms to (DevExpress PdfACompatibility). Default: "none".
    pdfACompatibility: PdfACompatibilityValue

    # The PDF/UA version the document conforms to (DevExpress PdfUACompatibility). Default: "none".
    pdfUACompatibility: PdfUACompatibilityValue

    # How a PDF/A-1 export handles transparency: refuse the render or flatten each transparent paint range to an opaque image. Meaningful only with pdfACompatibility pdfA1a or pdfA1b; any other profile refuses a non-default value. Default: "preserve".
    pdfTransparencyHandling: PdfTransparencyHandlingValue

    # The embedded files the PDF carries, each a slot that declares the file's identity and names the request resource that supplies its bytes. Allowed with PDF/A-3a, 3b, 3u, PDF/A-4, 4f and 4e only; the request cannot add or remove a slot. At most MAX_REPORT_ATTACHMENTS items.
    pdfAttachments: list[ReportPdfAttachment]

    # The quality of the images the PDF carries (DevExpress ImageQuality). Default: "highest".
    imageQuality: PdfJpegImageQualityValue

    # Convert the bitmap images of the document to JPEG during the export (DevExpress ConvertImagesToJpeg). Default: true.
    convertImagesToJpeg: bool

    # The resolution in dots per inch used to rasterize vector images that have to be rasterized (DevExpress RasterizationResolution). Default: 96. Range 1 to 4294967295.
    rasterizationResolution: int

    # The pages to export, as comma-separated numbers and ranges such as 1,3,5-12 (DevExpress PageRange); absent exports every page. Pages keep their numbers. Flags: PAGE_RANGE.
    pageRange: str


class ReportDocxExportOptions(TypedDict, total=False):
    """DOCX export settings: the document properties (DevExpress DocxExportOptions.DocumentOptions)."""

    # Document title (DevExpress DocxDocumentOptions.Title); absent uses the report's name.
    title: str

    # Document author (Author).
    author: str

    # Document subject (Subject).
    subject: str

    # Document keywords (Keywords).
    keywords: str

    # Document category (Category).
    category: str

    # Document comments (Comments).
    comments: str


class ReportXlsxExportOptions(TypedDict, total=False):
    """XLSX export settings: the sheet mode, typed or text cells, raw data, the sheet name, grid lines, the page range, hyperlinks, the sheet direction and the document properties (DevExpress XlsxExportOptions)."""

    # One sheet for the whole document, or one sheet per page (DevExpress XlsxExportOptions.ExportMode). Default: "singleFile".
    exportMode: XlsxExportModeValue

    # Whether a cell holds the typed value or the printed text (DevExpress TextExportMode). Default: "value".
    textExportMode: XlsxTextExportModeValue

    # Write the values only: no fonts, fills, borders, pictures or charts (DevExpress RawDataMode). Default: false.
    rawDataMode: bool

    # The name of the sheet (DevExpress SheetName); absent uses the report's name. In singleFilePageByPage it is the stem every page's sheet name is made from.
    sheetName: str

    # Show the worksheet grid lines (DevExpress ShowGridLines). Default: false.
    showGridLines: bool

    # The pages to export, as comma-separated numbers and ranges such as 1,3,5-12 (DevExpress PageRange); absent exports every page. Flags: PAGE_RANGE.
    pageRange: str

    # Write an element's navigateUrl as a cell hyperlink (DevExpress ExportHyperlinks). Default: true.
    exportHyperlinks: bool

    # Lay the sheet out right to left, column A at the right (DevExpress RightToLeftDocument). Default: false.
    rightToLeftDocument: bool

    # Document title (DevExpress XlDocumentOptions.Title); absent uses the report's name.
    title: str

    # Document author (Author).
    author: str

    # Document subject (Subject).
    subject: str

    # Document keywords (Tags).
    keywords: str

    # Document category (Category).
    category: str

    # Document comments (Comments).
    comments: str


class ReportHtmlExportOptions(TypedDict, total=False):
    """HTML export settings: the presentation mode, the page range, hyperlinks, bookmarks, the page border of the paged presentation, the class prefix and the document properties (DevExpress HtmlExportOptions)."""

    # The presentation: paged draws each page as a page, flat leaves the page frame out (DevExpress HtmlExportOptions.ExportMode). Default: "paged".
    mode: HtmlExportModeValue

    # The pages to export, as comma-separated numbers and ranges such as 1,3,5-12 (DevExpress PageRange); absent exports every page. Pages keep their numbers. Flags: PAGE_RANGE.
    pageRange: str

    # Write an element's navigateUrl as a link. Default: true.
    exportHyperlinks: bool

    # Write the document map as a list of links to the bookmarked places. Default: true.
    exportBookmarks: bool

    # Colour of the border around each page, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa (DevExpress PageBorderColor); the paged mode only. Absent uses the default page border colour.
    pageBorderColor: str

    # Width in points of the border around each page, 0 or more (DevExpress PageBorderWidth); the paged mode only. Default: 0.5. Range 0 to inf. Flags: PRESENCE.
    pageBorderWidth: float

    # The prefix of every class and id the file writes, so two reports can sit in one page: a lower-case letter, then up to 31 lower-case letters, digits or hyphens. Absent uses the default prefix.
    classPrefix: str

    # Document title (DevExpress HtmlExportOptions.Title); absent uses the report's name.
    title: str

    # Document author (the HTML metadata name author).
    author: str

    # Document keywords (the HTML metadata name keywords).
    keywords: str

    # Document description (the HTML metadata name description).
    description: str


class _ReportPaymentRequired(TypedDict):
    """The members of ReportPayment that are always present."""

    # The payment code format.
    kind: PaymentQrKindValue

    # Expression for the name of the beneficiary, 1 to 70 characters. Flags: EXPRESSION.
    beneficiary: str

    # Expression for the IBAN of the beneficiary's account. Spaces are removed; the length for the country and the MOD 97-10 check digits are verified. Flags: EXPRESSION.
    iban: str


class ReportPayment(_ReportPaymentRequired, total=False):
    """What a QR code's payload is built from when it is a payment code instead of free text: the fields of an EPC069-12 SEPA Credit Transfer code. Each field is an EREL expression evaluated per print, so an amount or an invoice reference binds to the data; the payload is built and validated by the native engine and is the same bytes on every target."""

    # EPC payload version: 1 (BIC mandatory) or 2 (BIC optional inside the European Economic Area). Absent: 2, the version Febelfin's Belgian guideline names. Range 1 to 2.
    version: int

    # Expression for the BIC of the beneficiary's bank, 8 or 11 characters. Mandatory for version 1 and for an IBAN outside the European Economic Area. Flags: EXPRESSION.
    bic: str

    # Expression for the amount in euro: a number or numeric text with at most two decimals, from 0.01 to 999999999.99. It is never rounded, so a computed total is wrapped in round(x, 2). Null or empty leaves the amount to the payer. Flags: EXPRESSION.
    amount: str

    # Expression for the purpose code, 1 to 4 letters or digits (for example GDDS). Flags: EXPRESSION.
    purpose: str

    # Expression for the structured remittance: an ISO 11649 RF Creditor Reference, or a Belgian structured communication (+++123/4567/89002+++), each with its check digits verified. Cannot be combined with remittance. Flags: EXPRESSION.
    reference: str

    # Expression for the unstructured remittance text, 1 to 140 characters, for example the invoice number. Cannot be combined with reference. Flags: EXPRESSION.
    remittance: str

    # Expression for the beneficiary-to-originator information, 1 to 70 characters. Flags: EXPRESSION.
    information: str


class ReportComposite(TypedDict):
    """The 2D component of a GS1 Composite symbol: its CC-A, CC-B or CC-C component and the GS1 element string that component carries. The element's own text or expression is the GS1-128 linear component, and both are validated and encoded by the native engine."""

    # The 2D component: CC-A, CC-B or CC-C.
    kind: CompositeKindValue

    # Expression for the parenthesised GS1 element string the 2D component carries, for example (10)AB1234. Flags: EXPRESSION.
    payload: str


class _ReportVinRequired(TypedDict):
    """The members of ReportVin that are always present."""

    # Expression for the 17-character VIN. Lower-case letters are folded to upper case; I, O and Q are refused. Flags: EXPRESSION.
    number: str


class ReportVin(_ReportVinRequired, total=False):
    """The Vehicle Identification Number a Code 39 symbol carries: seventeen characters from the VIN alphabet, with ISO 3779's position-9 check character verified when the preset asks for it. The number is an EREL expression evaluated per print, and the payload (the number itself, folded to upper case) is validated and handed to the native encoder, so the symbol is the same on every target."""

    # Verify the ninth character as ISO 3779's check character. Absent: no verification, so a European VIN with the Z placeholder is accepted.
    requireCheckDigit: bool


class ReportPublication(TypedDict):
    """The publication number an EAN-13 symbol carries: an ISBN-13, an ISMN or an ISSN, validated against its prefix and check-digit rule, with the symbol's caption hyphenated by the official range data. The number is an EREL expression evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target."""

    # The number's form: ISBN-13, ISMN or ISSN.
    kind: PublicationKindValue

    # Expression for the publication number, with or without its hyphens and spaces. An ISBN-13 and an ISMN are thirteen digits including their EAN-13 check digit; an ISSN is eight characters whose last one is 0-9 or X. Flags: EXPRESSION.
    number: str


class ReportIdentcode(TypedDict):
    """The Deutsche Post Identcode an Interleaved 2 of 5 symbol carries: the eleven digits the Deutsche Post assigns (the outgoing freight post centre, the customer number and the consignment number) plus the modulo-10 check digit the rule derives from them. The number is an EREL expression evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target."""

    # Expression for the eleven Identcode digits: the outgoing freight post centre, the customer number and the consignment number. The number with its check digit already appended (twelve digits) is verified instead. Leading zeros are part of the number and are kept. Flags: EXPRESSION.
    number: str


class ReportLeitcode(TypedDict):
    """The Deutsche Post Leitcode an Interleaved 2 of 5 symbol carries: the thirteen digits of the destination (postcode, street code, house number and product code) plus the modulo-10 check digit the rule derives from them. The number is an EREL expression evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target."""

    # Expression for the thirteen Leitcode digits: the postcode, the street code, the house number and the product code. The number with its check digit already appended (fourteen digits) is verified instead. Leading zeros are part of the number and are kept. Flags: EXPRESSION.
    number: str


class ReportSscc(TypedDict):
    """The Serial Shipping Container Code a GS1-128 symbol carries: the extension digit, GS1 Company Prefix and serial reference (seventeen digits) plus the GS1 modulo-10 check digit the rule derives from them, encoded under AI (00). The number is an EREL expression evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target."""

    # Expression for the seventeen SSCC digits: the extension digit, the GS1 Company Prefix and the serial reference. The number with its check digit already appended (eighteen digits) is verified instead. Leading zeros are part of the number and are kept. Flags: EXPRESSION.
    number: str


class ReportCepnet(TypedDict):
    """The eight-digit CEP a POSTNET symbol carries when it is a CEPNet: Correios' check digit is derived from those digits by the POSTNET modulo-10 rule, and the symbol is drawn on the same two-of-five bar alphabet with 47 bars. The number is an EREL expression evaluated per print, and the payload is validated by the native engine, so the symbol is the same on every target."""

    # Expression for the eight CEP digits, such as 28107023. The number with its check digit already appended (nine digits) is verified instead. Leading zeros are part of the CEP and are kept. Flags: EXPRESSION.
    number: str


class ReportHibc(TypedDict):
    """The HIBCC Primary Data Structure an HIBC symbol carries: the four-character Labeler Identification Code, the one-to-eighteen-character Product/Catalog Number and the one-digit Unit of Measure, plus the modulo-43 check character the rule derives from them. The three fields are EREL expressions evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target."""

    # Expression for the four-character Labeler Identification Code HIBCC assigned: the first character is a capital letter, the other three are capital letters or digits. Flags: EXPRESSION.
    lic: str

    # Expression for the Product/Catalog Number: one to eighteen capital letters or digits, with spaces and punctuation compressed away as HIBCC requires. Flags: EXPRESSION.
    pcn: str

    # Expression for the one-digit Unit of Measure code, 0 to 9. Flags: EXPRESSION.
    unitOfMeasure: str


class _ReportGs1DigitalLinkRequired(TypedDict):
    """The members of ReportGs1DigitalLink that are always present."""

    # Expression for the HTTPS origin the URI starts with, such as https://example.com; no path, query or fragment. Use https://id.gs1.org for the canonical URI. Flags: EXPRESSION.
    baseUrl: str

    # Expression for the GS1 element string, every AI parenthesised, such as (01)09520123456788(10)ABC1(21)12345(17)180426. Flags: EXPRESSION.
    elementString: str


class ReportGs1DigitalLink(_ReportGs1DigitalLinkRequired, total=False):
    """The GS1 Digital Link URI a QR Code or Data Matrix carries: the GTIN as primary key in the path, its Consumer Product Variant, batch/lot and serial qualifiers in the standard's fixed order, and every other AI as a lexically sorted query pair. The base URL and the GS1 element string are EREL expressions evaluated per print; the URI and its percent-encoding are built by the native engine, so the symbol is the same on every target."""

    # The GS1 identifier this URI puts in its path; the element string must carry that AI. Every other AI in the element string is a query data attribute. Absent: 01 (GTIN). Default: "01".
    primaryKey: Gs1PrimaryKeyValue


class ReportPostPac(TypedDict):
    """The Swiss Post item barcode a PostPac parcel carries: the fixed two-digit reference 99, the eight-digit franking licence and the eight-digit item number, drawn by Code 128 character set C with its modulo-103 check digit. The two fields are EREL expressions evaluated per print, the payload and the dotted visible text are built by the native engine, and the symbol is the same on every target."""

    # Expression for the eight-digit franking licence number Swiss Post assigned to the customer. Flags: EXPRESSION.
    frankingLicence: str

    # Expression for the eight-digit consecutive item number, 00000001 to 99999999. Swiss Post requires it to stay unique for 60 days. Flags: EXPRESSION.
    itemNumber: str


class _ReportSwissQrBillRequired(TypedDict):
    """The members of ReportSwissQrBill that are always present."""

    # Expression for the creditor's IBAN or QR-IBAN: exactly 21 characters, CH or LI, spaces removed and the MOD 97-10 check digits verified. A QR-IBAN (bank clearing number 30000-31999) is required for a QRR reference. Flags: EXPRESSION.
    iban: str

    # Expression for the creditor's name or company, 1 to 70 characters. Flags: EXPRESSION.
    creditorName: str

    # Expression for the creditor's postal code without the country, up to 16 characters. Flags: EXPRESSION.
    creditorPostalCode: str

    # Expression for the creditor's town, up to 35 characters. Flags: EXPRESSION.
    creditorTown: str

    # Expression for the creditor's two-letter ISO 3166-1 alpha-2 country code, such as CH. Flags: EXPRESSION.
    creditorCountry: str

    # Expression for the currency: CHF or EUR, folded to upper case. Flags: EXPRESSION.
    currency: str

    # The reference the payment carries: QRR (QR reference), SCOR (ISO 11649) or NON (no reference).
    referenceType: SwissQrReferenceTypeValue


class ReportSwissQrBill(_ReportSwissQrBillRequired, total=False):
    """The Swiss Payments Code payload a Swiss QR-bill carries: the 31 data elements SIX's Implementation Guidelines fix, from the QR type and the creditor's structured address through the amount, the reference and the trailer, plus the optional billing information and two alternative-procedure lines. Every text field is an EREL expression evaluated per print; the CRLF-separated payload is built and validated by the native engine and is the same bytes on every target. The symbol is the `swissQr` kind, which draws SIX's Swiss cross over the QR code."""

    # Expression for the creditor's street or P.O. box, up to 70 characters. Flags: EXPRESSION.
    creditorStreet: str

    # Expression for the creditor's building number, up to 16 characters. Flags: EXPRESSION.
    creditorBuildingNumber: str

    # Expression for the amount: a number or numeric text with at most two decimals, from 0.00 to 999999999.99. It is written with exactly two decimals and no leading zeroes; 0.00 is the standard's DO NOT USE FOR PAYMENT form. Flags: EXPRESSION.
    amount: str

    # Expression for the structured reference: 27 digits for QRR, or an ISO 11649 RF Creditor Reference for SCOR. Spaces are removed; it must be empty for NON. Flags: EXPRESSION.
    reference: str

    # Expression for the unstructured message, up to 140 characters; together with the billing information it may not exceed 140 characters. Flags: EXPRESSION.
    unstructuredMessage: str

    # Expression for the coded billing information, up to 140 characters, starting with // and the two-digit syntax name (SIX's Annex D). It counts towards the same 140 characters as the unstructured message. Flags: EXPRESSION.
    billingInformation: str

    # Expression for the debtor's name or company, up to 70 characters. Supplying any debtor field makes name, postal code, town and country required. Flags: EXPRESSION.
    debtorName: str

    # Expression for the debtor's street or P.O. box, up to 70 characters. Flags: EXPRESSION.
    debtorStreet: str

    # Expression for the debtor's building number, up to 16 characters. Flags: EXPRESSION.
    debtorBuildingNumber: str

    # Expression for the debtor's postal code without the country, up to 16 characters. Flags: EXPRESSION.
    debtorPostalCode: str

    # Expression for the debtor's town, up to 35 characters. Flags: EXPRESSION.
    debtorTown: str

    # Expression for the debtor's two-letter ISO 3166-1 alpha-2 country code, such as CH. Flags: EXPRESSION.
    debtorCountry: str

    # Expression for the first alternative-procedure line, up to 100 characters, for example eBill/... It is written after the EPD trailer only when it is not empty. Flags: EXPRESSION.
    alternativeProcedure1: str

    # Expression for the second alternative-procedure line, up to 100 characters, written after the first one. Flags: EXPRESSION.
    alternativeProcedure2: str


class ReportPeppolExportOptions(TypedDict, total=False):
    """Peppol BIS Billing 3.0 output settings: the mapping or canonical model, the profile, the embedded PDF and the attachment identity (documentation/14_reports/PEPPOL_OUTPUT.md, Format and options)."""

    # Where the business-term model comes from: the mapping over the report data, or the canonical model itself (D-095 Q1). Default: "mapping".
    source: PeppolSourceValue

    # The mapping object keyed by BT-/BG- identifier, or the canonical model when source is model; its values are EREL expressions or literals.
    mapping: dict[str, Any]

    # Peppol profile: 01 for Billing, 02 for Billing with Response (D-095 Q5). Default: "01".
    profile: str

    # Which specification the document follows: Peppol BIS Billing 3.0 (UBL), or XRechnung 3.0 as UBL or CII. Default: "peppol".
    customization: PeppolCustomizationValue

    # Whether the report's PDF rendition is embedded as an additional document (D-095 Q6). Default: false.
    embedPdf: bool

    # The file name and description of the embedded PDF; absent derives the name from BT-1.
    attachment: ReportPeppolAttachment


class ReportPeppolAttachment(TypedDict, total=False):
    """The file name and description of the embedded PDF rendition of a Peppol document (documentation/14_reports/PEPPOL_OUTPUT.md, Embedding a PDF rendition)."""

    # An EREL expression for the attachment file name; absent derives it from BT-1 plus .pdf.
    filename: str

    # An EREL expression for the attachment description (BT-123); absent omits it.
    description: str


class _ReportTabularExportOptionsRequired(TypedDict):
    """The members of ReportTabularExportOptions that are always present."""

    # Identifier of the table element this export projects. It must name exactly one table in the template and its subreports; a cross-tab is refused.
    table: str


class ReportTabularExportOptions(_ReportTabularExportOptionsRequired, total=False):
    """The table a CSV, TSV or JSON export projects and the options that format applies to it. One shared block serves the three formats; a member a format cannot honour is refused rather than ignored (documentation/14_reports/REPORT_OUTPUT_EXPANSION_PLAN.md, CSV and TSV)."""

    # Write the table's header row once, before its data rows. The header repeated on a continuation page is not written twice. Default: true.
    header: bool

    # Include the table's total rows after its data rows; a table laid out more than once writes each placement's total rows after that placement's data rows. Default: true.
    totals: bool

    # Text a CSV or TSV field carries when its cell's value is null and its printed text is empty; absent writes an empty field. JSON preserves null instead.
    nullText: str

    # The line ending CSV and TSV rows use: CRLF, the default, or LF. JSON refuses the member. Default: "crlf".
    lineEnding: TabularLineEndingValue

    # CSV quoting: minimal, the default, or all. TSV and JSON refuse the member because they do not quote. Default: "minimal".
    quote: TabularQuoteValue

    # Write a UTF-8 byte-order mark before a CSV or TSV file. JSON refuses the member. Default: false.
    bom: bool

    # Prefix a CSV or TSV field whose first character is =, +, -, @, a tab or a carriage return with an apostrophe, so a spreadsheet reads it as text. The default preserves the data. JSON refuses the member. Default: false.
    formulaGuard: bool

    # Write a JSON cell's typed value when it has one; false writes its formatted text as a string. CSV and TSV always write text and refuse the member. Default: true.
    typedValues: bool

    # Indent JSON with two spaces; false writes one line. CSV and TSV refuse the member. Default: false.
    pretty: bool


class ReportFacturXExportOptions(TypedDict, total=False):
    """Factur-X / ZUGFeRD EN 16931 output settings: the shared invoice mapping, the profile and the PDF/A-3b carrier (documentation/14_reports/FACTURX_OUTPUT.md, Options)."""

    # Where the business-term model comes from: the mapping over the report data, or the canonical model itself. Default: "mapping".
    source: FacturXSourceValue

    # The mapping object keyed by BT-/BG- identifier, or the canonical model when source is model; its values are EREL expressions or literals.
    mapping: dict[str, Any]

    # Factur-X conformance profile: minimum, basicwl, basic, en16931, extended or xrechnung. Default: "en16931".
    profile: FacturXProfileValue

    # The CII schema the document must validate against: facturx (the Factur-X EN 16931 XSD, unbounded BG-3) or cend16b (the CEN D16B subset, at most one ram:InvoiceReferencedDocument, more is refused with EFACTURX_LIMIT). Default: "facturx".
    ciiProfile: FacturXCiiProfileValue

    # The name written beside the project reference BT-11 (ram:Name of ram:SpecifiedProcuringProject): the CII schema requires one with the project ID and EN 16931 has no term for it. Absent writes "Project reference". A literal, not an expression; ignored when the document carries no BT-11.
    projectName: str


class _ReportPdfAttachmentRequired(TypedDict):
    """The members of ReportPdfAttachment that are always present."""

    # The key under which the render request's resources supply this attachment's bytes. The template never opens a path or a URL for an attachment.
    resourceKey: str

    # The file name the reader shows: NFC, no path separator, control character or bidi control, unique across the document without regard to ASCII case.
    filename: str

    # The file's media type, a type/subtype token without parameters; it is written as the embedded file stream's subtype and is never corrected silently.
    mediaType: str

    # What the embedded file means to the document (`/AFRelationship`). PDF/A-3 allows source, data, alternative, supplement and unspecified; the PDF 2.0 values are for PDF/A-4 and later.
    relationship: PdfAttachmentRelationshipValue


class ReportPdfAttachment(_ReportPdfAttachmentRequired, total=False):
    """One embedded file the PDF carries: its identity and the resource key whose bytes the request supplies. The bytes never travel in the template."""

    # What the file is, for the reader (`/Desc`); XML 1.0 text.
    description: str

    # The resource key of a RELAX NG schema associated with the document (PDF/A-4 and later only), written as an Associated File with relationship schema.
    schema: str


class ReportIso20022ExportOptions(TypedDict):
    """ISO 20022 payment-message output settings: which message to write and the mapping that builds it from the report data (documentation/14_reports/ISO20022_OUTPUT.md, Options)."""

    # Which message to write: pain001, pain008, camt053 or camt054.
    message: Iso20022MessageValue

    # The mapping object whose members mirror the message (documentation/14_reports/ISO20022_OUTPUT.md, Mapping); its values are EREL expressions, and a group member carries a source expression and the row members.
    mapping: dict[str, Any]


class ReportPzn(TypedDict):
    """The Pharmazentralnummer a Code 39 symbol carries: the PZN7 or PZN8 form, its information digits and the modulo-11 check digit IFA's rule derives from them. The number is an EREL expression evaluated per print, and the payload (the leading minus sign, the digits and the check digit) is built and validated by the native engine, so the symbol is the same on every target."""

    # The PZN form: PZN7 (six information digits) or PZN8 (seven information digits).
    kind: PznKindValue

    # Expression for the PZN digits: six for PZN7 or seven for PZN8, or the same number with its check digit already appended, which is then verified. Leading zeros are part of the number and are kept. Flags: EXPRESSION.
    number: str
