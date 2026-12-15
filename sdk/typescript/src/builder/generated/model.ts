/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: typescript), output model.ts.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json, and the page-size
 *   constants of vendor/tsvm/erdtsvm/src/report/report_template_algorithms.h
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

import type {
  AccessibleRoleValue,
  BandKindValue,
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
  ElementKindValue,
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
  SparklineKindValue,
  StrokeStyleValue,
  SummaryRunningValue,
  SwissQrReferenceTypeValue,
  TabularLineEndingValue,
  TabularQuoteValue,
  TargetKindValue,
  TextAlignValue,
  TextDirectionValue,
  TextFitValue,
  TextTrimmingValue,
  VerticalAlignValue,
  VerticalAnchorValue,
  VerticalBandLayoutValue,
  WatermarkKindValue,
  WatermarkPositionValue,
  XlsxExportModeValue,
  XlsxTextExportModeValue,
} from './vocabularies.ts';

/** The document root: format/version discriminators, identity, target profile, optional data shape and locale defaults, declared assets, and the pages that carry every band and element. */
export type ReportTemplate = {
  /** The kind of file this is. Fixed. */
  readonly format: 'erd-report-template';
  /** The template format version this file follows. Fixed. A mismatch reports TemplateMigration, not TemplateSchema: a future version is a migration concern a host may offer to resolve, never a malformed document. Flags: MIGRATION_CODE. */
  readonly templateVersion: 1;
  /** Name and identity of the report. */
  readonly metadata: ReportMetadata;
  /** What the report is rendered for: paper, a label on a thermal printer, or a receipt on a roll printer. A label has no bands, prints no colour, and its pages are the media's size. A receipt keeps the bands, prints no colour, and is one strip as wide as its roll. */
  readonly target: ReportTarget;
  /** The shape of the data the report binds to, as a JSON schema. */
  readonly dataSchema?: { readonly [key: string]: unknown };
  /** Locale and time zone the report formats numbers and dates in. */
  readonly defaults?: ReportDefaults;
  /** How the designer shows this design: the grid and its snapping. Saved with the template, so everyone who opens it lays out on the same grid. Nothing here reaches the printer. */
  readonly designer?: ReportDesigner;
  /** Images the report embeds, each with an id the image elements refer to. */
  readonly assets?: readonly ReportAsset[];
  /** Font resources the report declares, each an ordered fallback face list an element or span's own font may reference by id (owner decision, 2026-09-27). */
  readonly fonts?: readonly ReportFont[];
  /** Watermarks drawn on the pages each one's range names, behind or in front of the page content, in the order given: a later watermark paints over an earlier one on the same side (Q36, phase1-recs.md). A label target refuses them. */
  readonly watermarks?: readonly ReportWatermark[];
  /** Named styles that elements, bands, tables and columns apply by name (DevExpress XtraReport.StyleSheet). At most MAX_REPORT_STYLES items. */
  readonly styleSheet?: readonly ReportStyle[];
  /** Named formatting rules: a condition and the appearance applied while it is true. Elements, bands, tables, columns and the report apply them by id (DevExpress XtraReport.FormattingRuleSheet). At most MAX_REPORT_FORMATTING_RULES items. */
  readonly formattingRuleSheet?: readonly ReportFormattingRule[];
  /** Rules applied to the report itself: their appearance reaches every band and element like a band's does (DevExpress: each control, band or the report itself has FormattingRules). At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
  readonly formattingRules?: readonly ReportFormattingRuleRef[];
  /** Values the render request supplies, read by expressions as parameters.<name> (DevExpress report Parameters). At most MAX_REPORT_PARAMETERS items. */
  readonly parameters?: readonly ReportParameter[];
  /** Fields computed per record, readable as row.<name> before filtering, sorting and grouping (DevExpress CalculatedField). At most MAX_REPORT_CALCULATED_FIELDS items. */
  readonly calculatedFields?: readonly ReportCalculatedField[];
  /** The text of the root bookmark; absent uses the report's name (DevExpress XtraReport.Bookmark). */
  readonly bookmark?: string;
  /** Leave out a bookmark that repeats one already listed; on by default (DevExpress XtraReport.BookmarkDuplicateSuppress). Default: true. */
  readonly bookmarkDuplicateSuppress?: boolean;
  /** How this report is exported: the PDF, DOCX, XLSX, HTML and Peppol settings. A render request's own settings replace these member by member (DevExpress XtraReport.ExportOptions). */
  readonly exportOptions?: ReportExportOptions;
  /** The pages of the report, in print order. At least 1 item(s). */
  readonly pages: readonly ReportPage[];
};

/** The report's identity: an id stable across edits, a display name, and an optional description for a library of designs. Flattened onto ReportTemplate rather than kept as a nested struct (readMetadata() writes report.id/name/description directly). */
export type ReportMetadata = {
  /** Identifier of this report template, stable across edits so a saved reference to it keeps working. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** Display name of the report. */
  readonly name: string;
  /** A short description of the report, for people browsing a library of designs. */
  readonly description?: string;
};

/** A report for paper: pages of any size, rendered to PDF or a raster. */
export type ReportPaperTarget = {
  /** Discriminant: this is a paper target. */
  readonly kind: 'paper';
};

/** A label for a thermal printer: every page is one label of the target media's size, rendered to the printer's language or to a proof. */
export type ReportLabelTarget = {
  /** Discriminant: this is a label target. */
  readonly kind: 'label';
  /** The printer language a label job is written in: zpl (Zebra), tspl (TSC), epl2 (Eltron/Zebra), cpcl (Zebra mobile/desktop) or dymo (LabelWriter). One template, one language. */
  readonly language: LabelLanguageValue;
  /** Print-head density in dots per millimetre for ZPL, TSPL, EPL2 and a receipt. Zebra heads are 6, 8, 12 or 24 dots/mm (152, 203, 304 or 600 dpi); a 203 dpi receipt head is 8; another number is accepted but check it against the printer. Greater than zero when language=zpl|tspl|epl2|cpcl. Greater than zero when kind=receipt. */
  readonly density?: number;
  /** Print darkness in percent, sent at the start of every job. Leave it unset to keep the printer's own setting. Range 0 to 100. Flags: PRESENCE. */
  readonly darkness?: number;
  /** TSPL only: which bit value prints a dot in a picture sent to the printer. Leave it at "clear" unless this printer prints pictures inverted, which a few TSC models do. Default: "clear". */
  readonly bitmapInk?: BitmapInkValue;
  /** Whether the job tells the printer how this roll is tracked, or leaves it to the printer's own setting. "printer" is safest: on a Zebra printer, stating it rewrites a setting that stays put for every later job, and the gap length itself cannot be sent at all -- the printer calibrates that. TSPL and EPL2 printers are told the gap either way. Default: "printer". */
  readonly mediaTracking?: MediaTrackingValue;
  /** The label stock: width and height in millimetres with a gap or black mark for ZPL, TSPL and EPL2, or the roll's SKU for DYMO. */
  readonly media: ReportLabelMedia;
};

/** A receipt for a roll printer: a fixed width and a height that grows with the data, one continuous strip ending in an optional cut (RECEIPT_OUTPUT.md). */
export type ReportReceiptTarget = {
  /** Discriminant: this is a receipt target. */
  readonly kind: 'receipt';
  /** Print-head density in dots per millimetre for ZPL, TSPL, EPL2 and a receipt. Zebra heads are 6, 8, 12 or 24 dots/mm (152, 203, 304 or 600 dpi); a 203 dpi receipt head is 8; another number is accepted but check it against the printer. Greater than zero when language=zpl|tspl|epl2|cpcl. Greater than zero when kind=receipt. */
  readonly density: number;
  /** The printer language a receipt job is written in: escpos (Epson ESC/POS). Named apart from a label's language because a receipt language is a different vocabulary. */
  readonly receiptLanguage: ReceiptLanguageValue;
  /** The roll the receipt prints on: 58mm or 80mm. The page is the printable strip of that roll (384 or 576 dots at 8 dots/mm), so a design cannot be wider than the head can print. */
  readonly paperWidth: ReceiptPaperWidthValue;
  /** What the cutter does after the last line: none, partial or full. Default: "partial". */
  readonly cut?: ReceiptCutValue;
  /** Paper fed, in millimetres, beyond the point where the cutter reaches the paper, before the cut. Zero cuts as soon as the last line is under the cutter. Default: 0. Range 0 to inf when kind=receipt. */
  readonly feedBeforeCut?: number;
  /** Which GS V function the cut is sent as: functionB feeds to the cutting position by itself, functionA cuts where the paper stands. Leave it at functionB unless this printer does not implement it. Default: "functionB". */
  readonly cutCommand?: ReceiptCutCommandValue;
  /** The longest strip a receipt may be, in millimetres. A receipt that grows past it is refused (ERECEIPT_LENGTH) instead of printing a runaway roll. Default: 1000. Greater than zero when kind=receipt. */
  readonly maxLengthMm?: number;
  /** Whether a barcode the printer can generate is sent as the printer's own command. Switch it off for a printer whose barcode or QR firmware is broken: every symbol is then drawn as dots, which is correct on any printer. Default: true. */
  readonly nativeBarcode?: boolean;
  /** Dot rows in one raster block. A tall picture is sent as several blocks of this many rows, because some printers overflow their buffer on one tall block. Default: 256. Range 1 to 65535 when kind=receipt. */
  readonly rasterBlockRows?: number;
  /** The code page the printer is told to print its own fonts in (ESC t), used only by text whose font is printer:A or printer:B; all other text is drawn as dots in any character set. A character the page cannot encode refuses the render (ERECEIPT_CHARSET). PC858 has the euro sign and the Western European accents; use PC437 for a printer that lacks it. Default: "PC858". */
  readonly codePage?: ReceiptCodePageValue;
};

/** What the report is rendered for: paper of any size, a label on a named thermal-printer language, or a receipt on a roll printer, narrowing the template to what that printer can realise. A union over TargetKind. */
export type ReportTarget =
  | ReportPaperTarget
  | ReportLabelTarget
  | ReportReceiptTarget;

/** The label stock a target prints on: a vendor SKU for a host-rendered language (DYMO), or a millimetre size sensed by a gap or a black mark for a language the printer draws its own dots for (ZPL, TSPL). */
export type ReportLabelMedia = {
  /** The DYMO roll's vendor SKU, such as S0904980 for the 4 x 6 inch shipping label. The printer reads the label length from the roll itself. */
  readonly sku?: string;
  /** Label width across the print head, in millimetres. Every page becomes exactly this wide. Greater than zero when /target/language=zpl|tspl|epl2|cpcl. */
  readonly width?: number;
  /** Label height along the feed, in millimetres. Every page becomes exactly this tall. Greater than zero when /target/language=zpl|tspl|epl2|cpcl. */
  readonly height?: number;
  /** Gap between labels in millimetres, for gap-sensed stock. Use gap or blackMark, not both. Range 0 to inf. Flags: PRESENCE. */
  readonly gap?: number;
  /** Length of the black mark in millimetres, for mark-sensed stock. Use blackMark or gap, not both. Range 0 to inf. Flags: PRESENCE. */
  readonly blackMark?: number;
};

/** Locale and time zone the report formats numbers and dates in when an expression does not state its own. */
export type ReportDefaults = {
  /** BCP 47 locale the report formats numbers and dates in, such as nl-NL. */
  readonly locale?: string;
  /** IANA time zone dates are shown in, such as Europe/Amsterdam. */
  readonly timeZone?: string;
  /** ISO 4217 code the C format specifier prints, such as EUR. */
  readonly currency?: string;
};

/** Design-only view state (the grid and its snapping) saved with the template so every author who opens it lays out on the same grid. Parsed, validated against its own closed shape, and stored on ReportTemplate::designer (owner decision O6) so report.template.validate can describe it back — but it stays design-only DATA (owner decision O2): the renderer never reads a grid setting. */
export type ReportDesigner = {
  /** Whether the designer draws the grid over the page. */
  readonly showGrid?: boolean;
  /** Whether a drag lands on the nearest grid intersection. Independent of showGrid: an author can snap to a grid they cannot see, and look at one they do not snap to. */
  readonly snapToGrid?: boolean;
  /** The grid's pitch in POINTS, the unit every other measurement in this document uses; the designer shows it in whatever unit the rulers are set to. At least one point, because a zero pitch is a grid with no lines and a negative one has no meaning. On a label the designer rounds it to a whole number of printer dots, so that no drag can land between two. Range 1 to inf. */
  readonly gridSize?: number;
};

/** One embedded image the template's image elements may refer to by id. */
export type ReportAsset = {
  /** Identifier of this asset, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** Where the asset's bytes come from: a data: URI, or a path the renderer can read. */
  readonly source: string;
  /** The MIME type of the asset, such as image/png. */
  readonly mediaType?: string;
  /** Checksum of the asset's bytes, for the renderer to verify. */
  readonly checksum?: string;
};

/** One page of the report: its own size, an optional printable-area inset, the elements and bands stacked on it, and the designer's guide lines. */
export type ReportPage = {
  /** Identifier of this page, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** Page width in points (A4 is 595). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom. */
  readonly width?: number;
  /** Page height in points (A4 is 842). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom. */
  readonly height?: number;
  /** A named paper size; custom, the default, takes the width and height the page states (DevExpress XtraReport.PaperKind). Default: "custom". */
  readonly paperKind?: PaperKindValue;
  /** Turn a named paper size on its side: its width and height swap (DevExpress XtraReport.Landscape). A custom page states the extent it means, so it takes no landscape. Default: false. */
  readonly landscape?: boolean;
  /** The unprinted margin on each side of the page, in points. Open the row to edit each side. */
  readonly margins?: ReportMargins;
  /** The elements placed directly on this node. */
  readonly elements: readonly ReportElement[];
  /** The bands of the page, stacked from the top in the order given. */
  readonly bands?: readonly ReportBand[];
  /** The guide lines the author placed, saved with the design. */
  readonly guides?: readonly ReportGuide[];
  /** Colour the whole page is filled with before anything else is drawn. Absent means no fill. */
  readonly background?: string;
};

/** Insets of a page's printable area on its four edges. The validator holds every band element inside the printable width (ElementInPrintableWidth); the layout does not flow the bands inside the margins: a band element's frame and the elements of the page itself are both in page coordinates, the bands share the page's whole height and the page footer sits on its bottom edge. 0 (or the whole group absent) means no margin on that edge. */
export type ReportMargins = {
  /** Margin at the top of the page, in points: drawn grey on the ruler and dotted on the sheet, and kept free of bands when rendering (a page's own elements may stand in it). Range 0 to inf. Range 0 to inf. */
  readonly top?: number;
  /** Margin at the right of the page, in points: drawn grey on the ruler and dotted on the sheet, and kept free of bands when rendering (a page's own elements may stand in it). Range 0 to inf. Range 0 to inf. */
  readonly right?: number;
  /** Margin at the bottom of the page, in points: drawn grey on the ruler and dotted on the sheet, and kept free of bands when rendering (a page's own elements may stand in it). Range 0 to inf. Range 0 to inf. */
  readonly bottom?: number;
  /** Margin at the left of the page, in points: drawn grey on the ruler and dotted on the sheet, and kept free of bands when rendering (a page's own elements may stand in it). Range 0 to inf. Range 0 to inf. */
  readonly left?: number;
};

/** Members every Element carries, whatever its kind. */
export type ReportElementBase = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** Position and size inside the band or page, in points. Open the row to edit each side. */
  readonly frame: ReportFrame;
  /** Expression over the report data; the element prints only when it is true. Empty means always. Flags: EXPRESSION. */
  readonly visibleWhen?: string;
  /** Stacking order among the elements of the same container: a higher value paints on top. Range 0 to 4294967295. */
  readonly zIndex?: number;
  /** A locked element cannot be moved, resized or rotated on the canvas until it is unlocked. */
  readonly locked?: boolean;
  /** What happens to content that does not fit the frame: refuse the render, or clip it at the frame. Default: "refuse". */
  readonly overflow?: OverflowBehaviorValue;
  /** The border drawn around the frame. Open the row to set its style, colour, width and visibility. */
  readonly border?: ReportBorder;
  /** Overrides border on the top edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
  readonly borderTop?: ReportBorder;
  /** Overrides border on the right edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
  readonly borderRight?: ReportBorder;
  /** Overrides border on the bottom edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
  readonly borderBottom?: ReportBorder;
  /** Overrides border on the left edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
  readonly borderLeft?: ReportBorder;
  /** The style of the style sheet this element applies. Flags: REF. */
  readonly styleName?: string;
  /** Which properties the style wins over this element's own values. */
  readonly stylePriority?: ReportStylePriority;
  /** Appearance properties set by expression. */
  readonly expressionBindings?: readonly ReportExpressionBinding[];
  /** Formatting rules this element applies, in order: the last rule that is true wins (DevExpress XRControl.FormattingRules). On a table the rules are evaluated per record and style that record's cells. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
  readonly formattingRules?: readonly ReportFormattingRuleRef[];
  /** The name a bookmark parent refers to, unique across the whole template (DevExpress XRControl.Name). An element that prints once per record is reached at its first print. */
  readonly name?: string;
  /** The text of this element's entry in the table of contents (DevExpress XRControl.Bookmark). Data-driven through expressionBindings. */
  readonly bookmark?: string;
  /** The name of the element whose bookmark is this bookmark's parent; absent attaches it to the root (DevExpress XRControl.BookmarkParent). Flags: REF. */
  readonly bookmarkParent?: string;
  /** Where a click goes (DevExpress NavigateUrl): an http, https or mailto URL, or with target _self the name of an element of this report. Data-driven through expressionBindings. */
  readonly navigateUrl?: string;
  /** The window or frame the link opens in (DevExpress Target): _self links to an element of this report, so navigateUrl is that element's name; absent, _blank, _parent, _search, _top or a frame name link to an address outside the report. A document has no frames, so only _self changes what is written. */
  readonly target?: string;
  /** What a screen reader reads for the element: the alternative text of a figure (DevExpress AccessibleDescription). Data-driven through expressionBindings. */
  readonly accessibleDescription?: string;
  /** The meaning of the element in a tagged PDF (DevExpress AccessibleRole); decorative leaves it out of the document structure. Default: "default". */
  readonly accessibleRole?: AccessibleRoleValue;
};

/** Plain or data-bound text element. */
export type ReportTextElement = ReportElementBase & {
  /** Discriminant: this is a text element. */
  readonly kind: 'text';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text: string;
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Underlined text. */
  readonly underline?: boolean;
  /** Struck-through text. */
  readonly strikethrough?: boolean;
  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  readonly textDirection?: TextDirectionValue;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  readonly lineSpacing?: number;
  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  readonly verticalAlign?: VerticalAlignValue;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  readonly align?: TextAlignValue;
  /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
  readonly wrap?: boolean;
  /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
  readonly maxLines?: number;
  /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
  readonly trimming?: TextTrimmingValue;
  /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
  readonly textFit?: TextFitValue;
  /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  readonly minSize?: number;
  /** Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING. */
  readonly format?: string;
  /** The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format. */
  readonly xlsxFormat?: string;
  /** Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText). */
  readonly nullValueText?: string;
  /** Region and null handling for the summary.* calls in this element's expression (DevExpress XRSummary). */
  readonly summary?: ReportSummary;
  /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
  readonly processDuplicates?: ProcessDuplicatesModeValue;
  /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
  readonly processDuplicatesTarget?: ProcessDuplicatesTargetValue;
  /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
  readonly tag?: string;
  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  readonly canGrow?: boolean;
  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  readonly canShrink?: boolean;
  /** Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true. */
  readonly keepTogether?: boolean;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
  readonly autoWidth?: boolean;
};

/** Structured rich-text span element. */
export type ReportRichTextElement = ReportElementBase & {
  /** Discriminant: this is a richText element. */
  readonly kind: 'richText';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** The styled runs of a rich-text element, in print order. At least 1 item(s) when kind=richText. */
  readonly spans: readonly ReportSpan[];
  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  readonly textDirection?: TextDirectionValue;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  readonly lineSpacing?: number;
  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  readonly verticalAlign?: VerticalAlignValue;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  readonly align?: TextAlignValue;
  /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
  readonly wrap?: boolean;
  /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
  readonly maxLines?: number;
  /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
  readonly trimming?: TextTrimmingValue;
  /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
  readonly textFit?: TextFitValue;
  /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  readonly minSize?: number;
  /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
  readonly processDuplicates?: ProcessDuplicatesModeValue;
  /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
  readonly processDuplicatesTarget?: ProcessDuplicatesTargetValue;
  /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
  readonly tag?: string;
  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  readonly canGrow?: boolean;
  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  readonly canShrink?: boolean;
  /** Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true. */
  readonly keepTogether?: boolean;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
};

/** Image asset element. */
export type ReportImageElement = ReportElementBase & {
  /** Discriminant: this is a image element. */
  readonly kind: 'image';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
  readonly assetId?: string;
  /** How the image is scaled into its frame. Default: "fill". */
  readonly fit?: ImageFitValue;
  /** Where the image sits inside its frame when it does not fill it. Default: "center". */
  readonly anchor?: ImageAnchorValue;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
  readonly processDuplicates?: ProcessDuplicatesModeValue;
  /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
  readonly processDuplicatesTarget?: ProcessDuplicatesTargetValue;
  /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
  readonly tag?: string;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
};

/** Shape element. */
export type ReportShapeElement = ReportElementBase & {
  /** Discriminant: this is a shape element. */
  readonly kind: 'shape';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** The shape drawn in the frame. */
  readonly shape: ShapeKindValue;
  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  readonly thickness?: number;
  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  readonly style?: StrokeStyleValue;
  /** Colour the inside of a shape or path is filled with. Absent means no fill. */
  readonly fill?: string;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Number of sides of a polygon. Default: 6. Range 3 to 64 when kind=shape. */
  readonly sides?: number;
  /** Height of the arrow head as a percentage of the frame height, 0 to 100. Default: 50. Range 0 to 100 when kind=shape. */
  readonly arrowHeight?: number;
  /** Width of the arrow shaft as a percentage of the frame width, 0 to 100. Default: 50. Range 0 to 100 when kind=shape. */
  readonly arrowWidth?: number;
  /** Length of a brace's tip, or of both tips of a bracket, as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape. */
  readonly tipLength?: number;
  /** Length of both tails of a brace as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape. */
  readonly tailLength?: number;
  /** Thickness of the horizontal bar of a cross as a percentage of the frame height, 0 to 100. Default: 33. Range 0 to 100 when kind=shape. */
  readonly horizontalLineWidth?: number;
  /** Thickness of the vertical bar of a cross as a percentage of the frame width, 0 to 100. Default: 33. Range 0 to 100 when kind=shape. */
  readonly verticalLineWidth?: number;
  /** Number of points of a star. Default: 5. Range 3 to 64 when kind=shape. */
  readonly starPoints?: number;
  /** How deep the notch between two star points goes, as a percentage of the outer radius, 0 to 100. Default: 60. Range 0 to 100 when kind=shape. */
  readonly concavity?: number;
  /** Roundness of the corners of an arrow, brace, cross, polygon or star, 0 (sharp) to 100. Default: 0. Range 0 to 100 when kind=shape. */
  readonly fillet?: number;
};

/** Straight line element. */
export type ReportLineElement = ReportElementBase & {
  /** Discriminant: this is a line element. */
  readonly kind: 'line';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** Which line is drawn inside the frame: horizontal or vertical through its middle, or one of the two corner-to-corner slants. Default: "horizontal". */
  readonly direction?: LineDirectionValue;
  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  readonly thickness?: number;
  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  readonly style?: StrokeStyleValue;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
};

/** SVG path element. */
export type ReportPathElement = ReportElementBase & {
  /** Discriminant: this is a path element. */
  readonly kind: 'path';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  readonly thickness?: number;
  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  readonly style?: StrokeStyleValue;
  /** The path to draw, in SVG path syntax, in the frame's own coordinates. */
  readonly pathData: string;
  /** Colour the inside of a shape or path is filled with. Absent means no fill. */
  readonly fill?: string;
  /** Which winding rule decides what is inside a path's fill: nonzero (the default) or evenodd. Default: "nonzero". */
  readonly fillRule?: FillRuleValue;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
};

/** Child-element group. */
export type ReportGroupElement = ReportElementBase & {
  /** Discriminant: this is a group element. */
  readonly kind: 'group';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** The elements grouped inside this group; their frames are relative to the group. At least 1 item(s) when kind=group. Nesting depth limited by MAX_REPORT_TEMPLATE_GROUP_DEPTH when kind=group. */
  readonly children: readonly ReportElement[];
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  readonly canGrow?: boolean;
  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  readonly canShrink?: boolean;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
};

/** Data-bound table element. */
export type ReportTableElement = ReportElementBase & {
  /** Discriminant: this is a table element. */
  readonly kind: 'table';
  /** Table: style of the odd rows (DevExpress OddStyleName; the first row is EVEN, decision 2.4). Flags: REF. */
  readonly oddStyleName?: string;
  /** Table: style of the even rows. Flags: REF. */
  readonly evenStyleName?: string;
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  readonly dataSource: string;
  /** The columns of the table, in print order. At least 1 item(s) when kind=table. */
  readonly columns: readonly ReportTableColumn[];
  /** Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab. */
  readonly cellPadding?: number;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  readonly filter?: string;
  /** Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  readonly sortFields?: readonly ReportSortField[];
  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  readonly canGrow?: boolean;
  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  readonly canShrink?: boolean;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab. */
  readonly rowHeight?: number;
  /** Whether the header row prints again at the top of every page the table continues onto. Default: true. */
  readonly repeatHeader?: boolean;
  /** Static rows printed above the data, repeating with repeatHeader. Absent: one header row from the columns' header members, as before. At most MAX_REPORT_TABLE_STATIC_ROWS items. */
  readonly headerRows?: readonly ReportTableRow[];
  /** Static rows printed once, after the last data row. Their cells' summary.* calls total the table's rows. At most MAX_REPORT_TABLE_STATIC_ROWS items. */
  readonly totalRows?: readonly ReportTableRow[];
};

/** Declarative chart element. */
export type ReportChartElement = ReportElementBase & {
  /** Discriminant: this is a chart element. */
  readonly kind: 'chart';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  readonly dataSource?: string;
  /** The chart drawn from the series. */
  readonly chartKind: ChartKindValue;
  /** The data series the chart draws, each with an expression per row. At least 1 item(s) when kind=chart. */
  readonly series?: readonly ReportChartSeries[];
  /** Where the legend sits relative to the plot. Default: "bottom". */
  readonly legendPosition?: LegendPositionValue;
  /** How the legend is aligned along its side. Default: "left". */
  readonly legendAlign?: LegendAlignValue;
  /** The border drawn around the legend. */
  readonly legendBorder?: ReportBorder;
  /** Space between the plot and the legend, in points. Default: 6. Range 0 to inf when kind=chart. */
  readonly legendGap?: number;
  /** Space inside the legend's border, in points. Default: 5. Range 0 to inf when kind=chart. */
  readonly legendPadding?: number;
  /** What happens when the legend does not fit its side. Default: "ellipsis". */
  readonly legendOverflow?: LegendOverflowValue;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  readonly filter?: string;
  /** Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  readonly sortFields?: readonly ReportSortField[];
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Titles docked to the chart's edges, in order (DevExpress Titles). At most MAX_REPORT_CHART_TITLES items. */
  readonly titles?: readonly ReportChartTitle[];
  /** Title, range and grid lines of the category axis (DevExpress AxisX). */
  readonly categoryAxis?: ReportChartAxis;
  /** Title, range and grid lines of the value axis (DevExpress AxisY). */
  readonly valueAxis?: ReportChartAxis;
  /** Colours handed to series and slices in order, replacing the engine's six; a series or slice past the last takes the muted ink as before (DevExpress custom palette). At most MAX_REPORT_CHART_PALETTE items. */
  readonly palette?: readonly ReportPaletteEntry[];
  /** Expression over each row whose value names the series the row belongs to: one series is generated per distinct value (DevExpress SeriesDataMember). Flags: EXPRESSION. */
  readonly seriesBy?: string;
  /** How each generated series is drawn and named. */
  readonly seriesTemplate?: ReportSeriesTemplate;
  /** Order of the generated series by name; none keeps the order of first appearance (DevExpress SeriesSorting). Default: "none". */
  readonly seriesSorting?: SortOrderValue;
  /** A named palette whose colours go to the series and slices in order (DevExpress PaletteName). Absent: the engine's own six, which is the palette named default. A custom palette and a named one are alternatives. Default: "default". */
  readonly paletteName?: ChartPaletteNameValue;
};

/** Barcode element. */
export type ReportBarcodeElement = ReportElementBase & {
  /** Discriminant: this is a barcode element. */
  readonly kind: 'barcode';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text: string;
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Where the image sits inside its frame when it does not fill it. Default: "center". */
  readonly anchor?: ImageAnchorValue;
  /** The symbology the value is encoded in. */
  readonly barcodeKind: BarcodeKindValue;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  readonly verticalAlign?: VerticalAlignValue;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  readonly align?: TextAlignValue;
  /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
  readonly processDuplicates?: ProcessDuplicatesModeValue;
  /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
  readonly processDuplicatesTarget?: ProcessDuplicatesTargetValue;
  /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
  readonly tag?: string;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Print the value under the symbol, in the barcode's font (DevExpress ShowText). Default: true. */
  readonly showText?: boolean;
  /** Width in points of the narrowest bar or space (DevExpress Module). Absent: the symbol is sized to fill the frame. Greater than zero when kind=barcode. */
  readonly moduleWidth?: number;
  /** Error-correction level of a QR symbol. Default: "auto". */
  readonly qrErrorCorrection?: QrErrorCorrectionValue;
  /** Check-digit scheme appended to the payload of a symbology that defines one. Default: "none". */
  readonly checkDigit?: CheckDigitValue;
  /** Encode the text as Code 39 Extended or Code 93 Extended: every ASCII character becomes one or two symbols through the base symbology's published shift table, and the caption stays the text as written. Meaningful only on a Code 39 or Code 93 symbol. */
  readonly fullAscii?: boolean;
  /** Makes this QR symbol a payment code: its payload is built from these fields (EPC069-12, error-correction level M) instead of from text or expression. */
  readonly payment?: ReportPayment;
  /** Makes this GS1 Composite symbol carry a 2D component: the component type and the GS1 element string it encodes. The element's own text or expression is the GS1-128 linear component. */
  readonly composite?: ReportComposite;
  /** Makes this Code 39 symbol a Pharmazentralnummer: its payload is built from the number and the chosen PZN form instead of from text or expression, with the leading minus sign and the modulo-11 check digit added. */
  readonly pzn?: ReportPzn;
  /** Makes this Code 39 symbol a Vehicle Identification Number: the number is validated against ISO 3779 instead of being taken as free text, and its position-9 check character can be verified. */
  readonly vin?: ReportVin;
  /** Makes this EAN-13 symbol a publication number: its payload is built from the number and its form instead of from text or expression, and its caption is printed with the hyphens the official ranges place. */
  readonly publication?: ReportPublication;
  /** Makes this Interleaved 2 of 5 symbol a Deutsche Post Identcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added. */
  readonly identcode?: ReportIdentcode;
  /** Makes this Interleaved 2 of 5 symbol a Deutsche Post Leitcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added. */
  readonly leitcode?: ReportLeitcode;
  /** Makes this GS1-128 symbol a Serial Shipping Container Code: its payload is built from the number instead of from text or expression, as AI (00) and the eighteen digits with the GS1 modulo-10 check digit added. */
  readonly sscc?: ReportSscc;
  /** Makes this POSTNET symbol a CEPNet: its payload is the eight-digit CEP instead of text or expression, and Correios' modulo-10 check digit is added by the POSTNET encoder. */
  readonly cepnet?: ReportCepnet;
  /** Makes this symbol an HIBC Primary Data Structure: its payload is built from the LIC, PCN and U/M instead of from text or expression, with the modulo-43 check character added. */
  readonly hibc?: ReportHibc;
  /** Makes this QR Code or Data Matrix a GS1 Digital Link: its payload is the URI built from the base URL and the GS1 element string, not from text or expression. */
  readonly gs1DigitalLink?: ReportGs1DigitalLink;
  /** Makes this Code 128 symbol a Swiss Post PostPac item barcode: its payload is 99, the franking licence and the item number instead of text or expression, drawn in character set C with the encoder's modulo-103 check digit. */
  readonly postpac?: ReportPostPac;
  /** Makes this Swiss QR Code a Swiss QR-bill: its payload is the 31-element Swiss Payments Code built from these fields instead of text or expression. */
  readonly swissQrBill?: ReportSwissQrBill;
};

/** Current page number. */
export type ReportPageNumberElement = ReportElementBase & {
  /** Discriminant: this is a pageNumber element. */
  readonly kind: 'pageNumber';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text: string;
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Underlined text. */
  readonly underline?: boolean;
  /** Struck-through text. */
  readonly strikethrough?: boolean;
  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  readonly textDirection?: TextDirectionValue;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  readonly lineSpacing?: number;
  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  readonly verticalAlign?: VerticalAlignValue;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  readonly align?: TextAlignValue;
  /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
  readonly wrap?: boolean;
  /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
  readonly maxLines?: number;
  /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
  readonly trimming?: TextTrimmingValue;
  /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
  readonly textFit?: TextFitValue;
  /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  readonly minSize?: number;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
  readonly autoWidth?: boolean;
  /** The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295. */
  readonly startPageNumber?: number;
  /** A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF. */
  readonly runningBand?: string;
};

/** Total page count. */
export type ReportPageCountElement = ReportElementBase & {
  /** Discriminant: this is a pageCount element. */
  readonly kind: 'pageCount';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text: string;
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Underlined text. */
  readonly underline?: boolean;
  /** Struck-through text. */
  readonly strikethrough?: boolean;
  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  readonly textDirection?: TextDirectionValue;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  readonly lineSpacing?: number;
  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  readonly verticalAlign?: VerticalAlignValue;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  readonly align?: TextAlignValue;
  /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
  readonly wrap?: boolean;
  /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
  readonly maxLines?: number;
  /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
  readonly trimming?: TextTrimmingValue;
  /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
  readonly textFit?: TextFitValue;
  /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  readonly minSize?: number;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
  readonly autoWidth?: boolean;
  /** The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295. */
  readonly startPageNumber?: number;
  /** A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF. */
  readonly runningBand?: string;
};

/** Design-time note: shown in the designer, never rendered. */
export type ReportNoteElement = ReportElementBase & {
  /** Discriminant: this is a note element. */
  readonly kind: 'note';
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text: string;
};

/** Another report printed in place of this element: its bands flow through the pages of this report. */
export type ReportSubreportElement = ReportElementBase & {
  /** Discriminant: this is a subreport element. */
  readonly kind: 'subreport';
  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  readonly canGrow?: boolean;
  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  readonly canShrink?: boolean;
  /** Name of the report this element prints, resolved by the host when the report is rendered. It is not embedded in this template. */
  readonly reportRef: string;
  /** The values handed to the subreport: each name becomes a root identifier of the subreport's data, evaluated in the scope of the band that holds this element. */
  readonly parameters?: readonly ReportParameterBinding[];
  /** Whether the subreport prints on pages of its own, with its own page size, instead of flowing into this report's pages. */
  readonly generateOwnPages?: boolean;
};

/** A vertical line drawn through several bands of the page. */
export type ReportCrossBandLineElement = ReportElementBase & {
  /** Discriminant: this is a crossBandLine element. */
  readonly kind: 'crossBandLine';
  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  readonly thickness?: number;
  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  readonly style?: StrokeStyleValue;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** The band the line or box starts in, by id. Flags: REF. */
  readonly startBand: string;
  /** The band the line or box ends in, by id. Flags: REF. */
  readonly endBand: string;
  /** Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE. */
  readonly startOffset?: number;
  /** Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE. */
  readonly endOffset?: number;
};

/** A rectangle drawn through several bands of the page. */
export type ReportCrossBandBoxElement = ReportElementBase & {
  /** Discriminant: this is a crossBandBox element. */
  readonly kind: 'crossBandBox';
  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  readonly thickness?: number;
  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  readonly style?: StrokeStyleValue;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** The band the line or box starts in, by id. Flags: REF. */
  readonly startBand: string;
  /** The band the line or box ends in, by id. Flags: REF. */
  readonly endBand: string;
  /** Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE. */
  readonly startOffset?: number;
  /** Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE. */
  readonly endOffset?: number;
};

/** A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox). */
export type ReportCheckboxElement = ReportElementBase & {
  /** Discriminant: this is a checkbox element. */
  readonly kind: 'checkbox';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text?: string;
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Underlined text. */
  readonly underline?: boolean;
  /** Struck-through text. */
  readonly strikethrough?: boolean;
  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  readonly textDirection?: TextDirectionValue;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  readonly verticalAlign?: VerticalAlignValue;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  readonly align?: TextAlignValue;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** The state the check box shows when it has no expression: unchecked, checked or indeterminate. Default: "unchecked". */
  readonly checkState?: CheckStateValue;
  /** Expression over the report data whose result is the caption instead of text (DevExpress binds Text beside CheckBoxState). Flags: EXPRESSION. */
  readonly captionExpression?: string;
  /** The predefined glyph the states are drawn with. Default: "standardBox1". */
  readonly glyphStyle?: GlyphStyleValue;
  /** Where the glyph sits in the frame; the caption takes the rest. Default: "start". */
  readonly glyphAlignment?: GlyphAlignmentValue;
  /** Width and height of the glyph in points. Absent: a square the height of one line of the caption's font. */
  readonly glyphSize?: ReportSize;
  /** A glyph image for each state, replacing glyphStyle for the states it names. */
  readonly customGlyphs?: ReportCheckboxGlyphs;
};

/** A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak). */
export type ReportPageBreakElement = ReportElementBase & {
  /** Discriminant: this is a pageBreak element. */
  readonly kind: 'pageBreak';
};

/** A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents). */
export type ReportTableOfContentsElement = ReportElementBase & {
  /** Discriminant: this is a tableOfContents element. */
  readonly kind: 'tableOfContents';
  /** The title printed above the entries. Absent: no title. */
  readonly tocTitle?: ReportTocTitle;
  /** How entries print that have no level of their own (DevExpress LevelDefault). */
  readonly levelDefault?: ReportTocLevel;
  /** How the entries of nesting level 1, 2, ... print, in order; a level the list does not reach uses levelDefault. At most MAX_REPORT_TOC_LEVELS items. */
  readonly levels?: readonly ReportTocLevel[];
  /** The deepest nesting level listed. Absent: no limit (DevExpress 0). Range 1 to 4294967295. */
  readonly maxNestingLevel?: number;
};

/** A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab). */
export type ReportCrossTabElement = ReportElementBase & {
  /** Discriminant: this is a crossTab element. */
  readonly kind: 'crossTab';
  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  readonly dataSource: string;
  /** Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab. */
  readonly cellPadding?: number;
  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  readonly filter?: string;
  /** Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab. */
  readonly rowHeight?: number;
  /** The fields whose values become row headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items. */
  readonly rowFields?: readonly ReportCrossTabField[];
  /** The fields whose values become column headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items. */
  readonly columnFields?: readonly ReportCrossTabField[];
  /** The fields summarised where a row and a column meet. At least 1 item(s) when kind=crossTab. At most MAX_REPORT_CROSSTAB_FIELDS items. */
  readonly dataFields: readonly ReportCrossTabDataField[];
  /** Where totals and headers sit. */
  readonly crossTabLayout?: ReportCrossTabLayout;
  /** How a cross-tab wider or taller than the page is cut. */
  readonly crossTabPrint?: ReportCrossTabPrint;
  /** Print a total row for each outer row field value. Default: true. */
  readonly showRowTotals?: boolean;
  /** Print a total column for each outer column field value. Default: true. */
  readonly showColumnTotals?: boolean;
  /** Print the grand total row. Default: true. */
  readonly showRowGrandTotals?: boolean;
  /** Print the grand total column. Default: true. */
  readonly showColumnGrandTotals?: boolean;
  /** The text of a total header (the header of the total of one value of an outer field). Absent: Total (CROSSTAB_TOTAL_TEXT); empty prints an empty header. Default: "Total". Flags: EMPTY_OK. */
  readonly totalText?: string;
  /** The text of a grand total header. Absent: Grand Total (CROSSTAB_GRAND_TOTAL_TEXT); empty prints an empty header. Default: "Grand Total". Flags: EMPTY_OK. */
  readonly grandTotalText?: string;
  /** Width in points of each row-header column. Default: 80. Greater than zero when kind=crossTab. */
  readonly rowHeaderWidth?: number;
  /** Width in points of each data column. Default: 60. Greater than zero when kind=crossTab. */
  readonly columnWidth?: number;
  /** Whether a data column follows the width of its content (DevExpress ColumnAutoWidthMode). Default: "none". */
  readonly columnAutoWidth?: CrossTabAutoWidthValue;
  /** Style of the header cells; absent: the element's styleName (DevExpress HeaderAreaStyle). Flags: REF. */
  readonly headerAreaStyleName?: string;
  /** Style of the data cells; absent: the element's styleName. Flags: REF. */
  readonly dataAreaStyleName?: string;
  /** Style of the total and grand total cells; absent: the element's styleName. Flags: REF. */
  readonly totalAreaStyleName?: string;
};

/** A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline). */
export type ReportSparklineElement = ReportElementBase & {
  /** Discriminant: this is a sparkline element. */
  readonly kind: 'sparkline';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  readonly dataSource: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  readonly filter?: string;
  /** Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  readonly sortFields?: readonly ReportSortField[];
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** How the sparkline draws its values. */
  readonly sparkline: ReportSparkline;
  /** Expression over each row of dataSource whose result is one point (DevExpress ValueMember). Required on a sparkline. Flags: EXPRESSION. */
  readonly valueExpression: string;
};

/** Text printed one character to a cell (DevExpress XRCharacterComb). */
export type ReportCharacterCombElement = ReportElementBase & {
  /** Discriminant: this is a characterComb element. */
  readonly kind: 'characterComb';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text?: string;
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Underlined text. */
  readonly underline?: boolean;
  /** Struck-through text. */
  readonly strikethrough?: boolean;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  readonly verticalAlign?: VerticalAlignValue;
  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  readonly align?: TextAlignValue;
  /** Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING. */
  readonly format?: string;
  /** The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format. */
  readonly xlsxFormat?: string;
  /** Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText). */
  readonly nullValueText?: string;
  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  readonly canGrow?: boolean;
  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  readonly canShrink?: boolean;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
  readonly autoWidth?: boolean;
  /** Whether the cell size follows the font. Default: "custom". */
  readonly cellSizeMode?: CombSizeModeValue;
  /** Cell width in points; read when cellSizeMode is custom or autoHeight. Default: 14. Greater than zero when kind=characterComb. */
  readonly cellWidth?: number;
  /** Cell height in points; read when cellSizeMode is custom or autoWidth. Default: 18. Greater than zero when kind=characterComb. */
  readonly cellHeight?: number;
  /** Space between two cells of a row, in points. Default: 0. Range 0 to inf when kind=characterComb. */
  readonly cellHorizontalSpacing?: number;
  /** Space between two rows of cells, in points. Default: 0. Range 0 to inf when kind=characterComb. */
  readonly cellVerticalSpacing?: number;
};

/** A numeric postal code drawn as segmented digits (DevExpress XRZipCode). */
export type ReportZipCodeElement = ReportElementBase & {
  /** Discriminant: this is a zipCode element. */
  readonly kind: 'zipCode';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text?: string;
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  readonly color?: string;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** Stroke width in points of the segments the digits are drawn with. Default: 1. Greater than zero when kind=zipCode. */
  readonly segmentWidth?: number;
};

/** The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent). */
export type ReportPdfContentElement = ReportElementBase & {
  /** Discriminant: this is a pdfContent element. */
  readonly kind: 'pdfContent';
  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
  readonly assetId?: string;
  /** Where the image sits inside its frame when it does not fill it. Default: "center". */
  readonly anchor?: ImageAnchorValue;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** The pages of the PDF to print, as 1,3-5,8- ; absent: every page (DevExpress PageRange). Flags: PAGE_RANGE. */
  readonly pageRange?: string;
  /** Embed the one selected page in the frame. Absent: print each selected page as a page of this report (DevExpress GenerateOwnPages, true by default, inverted so that absent is the default). */
  readonly embed?: boolean;
};

/** A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature). */
export type ReportPdfSignatureElement = ReportElementBase & {
  /** Discriminant: this is a pdfSignature element. */
  readonly kind: 'pdfSignature';
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  readonly background?: string;
  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  readonly opacity?: number;
  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  readonly padding?: ReportPadding;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
  /** What the signature field shows. */
  readonly signatureOptions?: ReportSignatureOptions;
};

/** A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B). */
export type ReportModel3dElement = ReportElementBase & {
  /** Discriminant: this is a model3d element. */
  readonly kind: 'model3d';
  /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
  readonly assetId: string;
  /** The image a model3d element shows in every output that cannot carry a 3D annotation, and under the annotation (drawn as page content) until it is activated, by the id declared under the template's assets. Flags: REF. */
  readonly posterAssetId: string;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
};

/** One item placed on a page or inside a band: a discriminated union over ElementKind, where only the members its own kind gives meaning to may be present. A union over ElementKind. */
export type ReportElement =
  | ReportTextElement
  | ReportRichTextElement
  | ReportImageElement
  | ReportShapeElement
  | ReportLineElement
  | ReportPathElement
  | ReportGroupElement
  | ReportTableElement
  | ReportChartElement
  | ReportBarcodeElement
  | ReportPageNumberElement
  | ReportPageCountElement
  | ReportNoteElement
  | ReportSubreportElement
  | ReportCrossBandLineElement
  | ReportCrossBandBoxElement
  | ReportCheckboxElement
  | ReportPageBreakElement
  | ReportTableOfContentsElement
  | ReportCrossTabElement
  | ReportSparklineElement
  | ReportCharacterCombElement
  | ReportZipCodeElement
  | ReportPdfContentElement
  | ReportPdfSignatureElement
  | ReportModel3dElement;

/** An element's position, size and rotation, in points, relative to its owning band or page. */
export type ReportFrame = {
  /** Left edge inside the band or page, in points from its left edge. Finite. Finite. */
  readonly x: number;
  /** Top edge inside the band or page, in points from the top of its content. Finite. Finite. */
  readonly y: number;
  /** Width of the element, in points. Must be greater than 0. Finite. Greater than zero. */
  readonly width: number;
  /** Height of the element, in points. Must be greater than 0. Finite. Greater than zero. */
  readonly height: number;
  /** Clockwise rotation about the centre of the frame, in degrees. Finite. Finite. */
  readonly rotation?: number;
};

/** An optional stroke drawn around a frame: a group entirely absent draws nothing, a group present with no members draws every default (hence the `declared` presence flag). Also carries a `has<Member>` presence flag per member (`hasStyle`, `hasColor`, `hasWidth`, `hasVisible`), used by a per-side border (`borderTop`/`borderRight`/`borderBottom`/`borderLeft`) to merge PER MEMBER over `border` rather than as a whole object (Q30, phase1-recs.md): a side's declared members replace border's on that side, and any member the side did not declare still falls back to border's own value. */
export type ReportBorder = {
  /** How the border is stroked: solid, dashed, dotted or double. Default: "solid". */
  readonly style?: BorderStyleValue;
  /** Colour of the border, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa. */
  readonly color?: string;
  /** Stroke width of the border, in points. Must be greater than 0. Default: 1. Greater than zero. Flags: UNSET_SENTINEL. */
  readonly width?: number;
  /** Whether the border is drawn; off hides it without losing its settings. Default: true. */
  readonly visible?: boolean;
};

/** One styled run inside a rich-text element: its own literal text or bound expression, face, size, decoration flags and colour. */
export type ReportSpan = {
  /** The literal text of this span. Flags: EMPTY_OK. */
  readonly text: string;
  /** Expression whose value the span prints instead of its text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Underlined text. */
  readonly underline?: boolean;
  /** Struck-through text. */
  readonly strikethrough?: boolean;
  /** Ink colour, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa. */
  readonly color?: string;
  /** A link on this run (DevExpress: the href markup of a label): an http, https or mailto URL, or with target _self the name of an element of this report. */
  readonly navigateUrl?: string;
  /** The window or frame the link opens in, as on an element. */
  readonly target?: string;
};

/** One column of a table element: the expression each row's cell evaluates, an optional heading, width and alignment. */
export type ReportTableColumn = {
  /** Identifier of this column, unique among the columns of this table. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** The column heading printed above the cells. */
  readonly header?: string;
  /** Expression evaluated per row for this column's cell. Flags: EXPRESSION. */
  readonly value: string;
  /** Width of the column in points. Greater than zero. */
  readonly width?: number;
  /** Horizontal alignment of the text inside the frame. Default: "start". Flags: PRESENCE. */
  readonly align?: TextAlignValue;
  /** Style of this column's cells. Flags: REF. */
  readonly styleName?: string;
  /** Which properties the column's style wins over the column's own values and the row's. */
  readonly stylePriority?: ReportStylePriority;
  /** Appearance properties of this column's cells, set by expression with `row` bound to the table row. */
  readonly expressionBindings?: readonly ReportExpressionBinding[];
  /** Formatting rules this column's cells apply, evaluated per record with `row` bound to the table row, in order: the last rule that is true wins. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
  readonly formattingRules?: readonly ReportFormattingRuleRef[];
  /** Output format of this column's cells: a .NET composite format string such as {0:#,##0.00} (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING. */
  readonly format?: string;
  /** The Excel number format of this column's cells, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format. */
  readonly xlsxFormat?: string;
  /** Text this column's cells print when the bound value is null. Absent means a blank. */
  readonly nullValueText?: string;
  /** Region and null handling for the summary.* calls in this column's value. */
  readonly summary?: ReportSummary;
  /** How consecutive identical cell values of this column are printed. Default: "leave". */
  readonly processDuplicates?: ProcessDuplicatesModeValue;
  /** What is compared to find duplicates in this column. Default: "value". */
  readonly processDuplicatesTarget?: ProcessDuplicatesTargetValue;
  /** Expression compared for duplicates when processDuplicatesTarget is tag. Flags: EXPRESSION. */
  readonly tag?: string;
  /** Where a click on one of this column's cells goes (DevExpress XRTableCell.NavigateUrl). Data-driven through the column's expressionBindings, with `row` bound. */
  readonly navigateUrl?: string;
  /** The window or frame the link opens in, as on an element. */
  readonly target?: string;
  /** The text of the bookmark each cell of this column adds to the document map (DevExpress XRTableCell.Bookmark). Data-driven through the column's expressionBindings. */
  readonly bookmark?: string;
  /** The name of the element whose bookmark is the parent of this column's bookmarks; absent attaches them to the root. Flags: REF. */
  readonly bookmarkParent?: string;
  /** What a screen reader reads for one of this column's cells (DevExpress XRTableCell.AccessibleDescription). Data-driven through the column's expressionBindings. */
  readonly accessibleDescription?: string;
};

/** One data series of a chart element: the expression yielding its values, an optional category/name/colour, and — on a combo chart only — its own drawn form. */
export type ReportChartSeries = {
  /** Identifier of this series, unique among the series of this chart. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** How this series is drawn: bars, a line or an area. A combo chart needs it on every series. */
  readonly type?: SeriesTypeValue;
  /** The series name, as the legend prints it. */
  readonly name?: string;
  /** Expression yielding the category of each row. Flags: EXPRESSION. */
  readonly category?: string;
  /** Expression yielding the value of each row. Flags: EXPRESSION. */
  readonly value: string;
  /** Colour of this series' marks, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa. */
  readonly color?: string;
};

/** Members every Band carries, whatever its kind. */
export type ReportBandBase = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** Height of the band's content in points; the header bar on the canvas is not part of it. Finite. Greater than zero. */
  readonly height: number;
  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  readonly dataSource?: string;
  /** Expression whose value starts a new group when it changes between rows. Flags: EXPRESSION. */
  readonly groupExpression?: string;
  /** Expression over the report data; the band prints only when it is true. Empty means always. May not read report.pageNumber or report.pageCount: they depend on the pagination this expression decides. Flags: EXPRESSION. */
  readonly visibleWhen?: string;
  /** Style the band's elements inherit: a band paints nothing itself, and every member of its style (colour, background, the font group, padding, alignment and borders) passes to the elements directly in it, under each element's own members and style (DevExpress: a band's appearance propagates to its child controls; owner decision D-083). Flags: REF. */
  readonly styleName?: string;
  /** Which properties the band's style wins over values inherited from above it. */
  readonly stylePriority?: ReportStylePriority;
  /** Appearance properties set by expression (colour, the font group, align, verticalAlign and styleName); they propagate to the band's elements like the band's style. */
  readonly expressionBindings?: readonly ReportExpressionBinding[];
  /** Formatting rules this band applies, in order: the last rule that is true wins. A rule's text-ish members propagate to the band's elements like the band's style; its visible hides or shows the whole band occurrence. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
  readonly formattingRules?: readonly ReportFormattingRuleRef[];
  /** The elements placed directly on this node. */
  readonly elements: readonly ReportElement[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
};

/** Report header band. */
export type ReportReportHeaderBand = ReportBandBase & {
  /** Discriminant: this is a reportHeader band. */
  readonly kind: 'reportHeader';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
};

/** Report footer band. */
export type ReportReportFooterBand = ReportBandBase & {
  /** Discriminant: this is a reportFooter band. */
  readonly kind: 'reportFooter';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom. */
  readonly printAtBottom?: boolean;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
};

/** Page header band. */
export type ReportPageHeaderBand = ReportBandBase & {
  /** Discriminant: this is a pageHeader band. */
  readonly kind: 'pageHeader';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages". */
  readonly printOn?: PrintOnPagesValue;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
  /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
  readonly printAcrossBands?: boolean;
};

/** Page footer band. */
export type ReportPageFooterBand = ReportBandBase & {
  /** Discriminant: this is a pageFooter band. */
  readonly kind: 'pageFooter';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages". */
  readonly printOn?: PrintOnPagesValue;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
};

/** Group header band. */
export type ReportGroupHeaderBand = ReportBandBase & {
  /** Discriminant: this is a groupHeader band. */
  readonly kind: 'groupHeader';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** How the groups this header opens are ordered by their key (DevExpress GroupField.SortOrder). Default: "ascending". */
  readonly groupSortOrder?: SortOrderValue;
  /** Orders the groups by a summary result instead of by their key (DevExpress GroupHeaderBand.SortingSummary). */
  readonly groupSortingSummary?: ReportGroupSortingSummary;
  /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
  readonly repeatEveryPage?: boolean;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
  /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
  readonly printAcrossBands?: boolean;
};

/** Group footer band. */
export type ReportGroupFooterBand = ReportBandBase & {
  /** Discriminant: this is a groupFooter band. */
  readonly kind: 'groupFooter';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
  readonly repeatEveryPage?: boolean;
  /** Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom. */
  readonly printAtBottom?: boolean;
  /** Group footer only: never print this footer alone on a page. When no row of the group is above it on the page, the last row of the group moves to the next page with it. (DevExpress GroupFooterUnion.WithLastDetail.) */
  readonly keepWithPrevious?: boolean;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
};

/** Repeating detail band. */
export type ReportDetailBand = ReportBandBase & {
  /** Discriminant: this is a detail band. */
  readonly kind: 'detail';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  readonly oddStyleName?: string;
  /** Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  readonly evenStyleName?: string;
  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  readonly filter?: string;
  /** Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  readonly sortFields?: readonly ReportSortField[];
  /** Print the rows of this detail band in several columns. Open the row to edit the mode, the column count or width, the spacing and the fill order. */
  readonly multiColumn?: ReportMultiColumn;
  /** After the last row of this detail band, fill the gap down to the next band or the page bottom with copies of the band that print no data: an element shows its literal text and evaluates no expression. */
  readonly fillEmptySpace?: boolean;
  /** Print this detail band and the detail report below it on one page when they fit; start both on the next page when they do not fit the rest of this one. */
  readonly keepTogetherWithDetailReports?: boolean;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
};

/** Master-detail: a nested set of bands printed once for each row of the band above it. */
export type ReportDetailReportBand = ReportBandBase & {
  /** Discriminant: this is a detailReport band. */
  readonly kind: 'detailReport';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** The bands a detail report prints for each row of the band above it: report header, group header, detail, group footer, report footer, or a further detail report. At least 1 item(s) when kind=detailReport. Nesting depth limited by MAX_REPORT_DETAIL_REPORT_DEPTH when kind=detailReport. */
  readonly bands: readonly ReportBand[];
  /** Whether a detail report prints its report header and report footer when its dataSource yields no rows. Default: true. */
  readonly printOnEmptyDataSource?: boolean;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
};

/** A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility. */
export type ReportSubBandBand = ReportBandBase & {
  /** Discriminant: this is a subBand band. */
  readonly kind: 'subBand';
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
  readonly printAcrossBands?: boolean;
};

/** Vertical report: the column before the records, such as the field names. */
export type ReportVerticalHeaderBand = ReportBandBase & {
  /** Discriminant: this is a verticalHeader band. */
  readonly kind: 'verticalHeader';
  /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
  readonly repeatEveryPage?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  readonly width: number;
};

/** Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right. */
export type ReportVerticalDetailBand = ReportBandBase & {
  /** Discriminant: this is a verticalDetail band. */
  readonly kind: 'verticalDetail';
  /** Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  readonly oddStyleName?: string;
  /** Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  readonly evenStyleName?: string;
  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  readonly filter?: string;
  /** Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  readonly sortFields?: readonly ReportSortField[];
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  readonly width: number;
  /** Vertical detail band: whether records that do not fit across the page continue on the next page or in a strip below on the same page. Default: "acrossOnly". */
  readonly bandLayout?: VerticalBandLayoutValue;
  /** Vertical detail band: print the records from right to left; the vertical header band then sits at the right end and the vertical total band at the left end. (DevExpress follows the report's right-to-left setting.) */
  readonly rightToLeft?: boolean;
};

/** Vertical report: the column after the records, such as the totals. */
export type ReportVerticalTotalBand = ReportBandBase & {
  /** Discriminant: this is a verticalTotal band. */
  readonly kind: 'verticalTotal';
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly ReportBand[];
  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  readonly width: number;
};

/** One report band: what it prints as (BandKind), its content height, optional data/group-expression bindings, page-break and keep-together flags, and the elements placed on it. A union over BandKind. */
export type ReportBand =
  | ReportReportHeaderBand
  | ReportReportFooterBand
  | ReportPageHeaderBand
  | ReportPageFooterBand
  | ReportGroupHeaderBand
  | ReportGroupFooterBand
  | ReportDetailBand
  | ReportDetailReportBand
  | ReportSubBandBand
  | ReportVerticalHeaderBand
  | ReportVerticalDetailBand
  | ReportVerticalTotalBand;

/** One designer-placed guide line: an orientation, an offset from the page or band edge, and — for a horizontal guide — the band it is anchored to. */
export type ReportGuide = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** Whether the guide runs across the page or down it. */
  readonly orientation: GuideOrientationValue;
  /** Where the guide sits, in points from the page edge or the band's content top. Finite. */
  readonly offset: number;
  /** The band this guide belongs to, by id; empty for a page guide. Flags: REF. */
  readonly band?: string;
};

/** One font resource the template declares: an id an element or span's own font may reference, and the ordered comma-separated family fallback list per-cluster shaping tries in order (owner decision, 2026-09-27). */
export type ReportFont = {
  /** Identifier of this font resource, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** An ordered, comma-separated CSS font-family fallback list -- the same shorthand syntax an element's own font member already accepts. Per-cluster shaping tries each declared face in order; the first that covers a cluster wins. A cluster no declared face covers refuses the whole draw, naming the codepoint, rather than silently substituting a system font. */
  readonly families: string;
};

/** Space inside a frame's four edges the content is inset by, in points (Q11/Q12/Q13, phase1-recs.md): text, richText, pageNumber, pageCount, image and barcode wrap, align, fit and place their content inside the resulting CONTENT box, while the overflow verdict and an overflow: clip clip stay measured against the frame itself. */
export type ReportPadding = {
  /** Space inset from the top of the frame before the content starts, in points. Range 0 to inf. Range 0 to inf. */
  readonly top?: number;
  /** Space inset from the right of the frame before the content starts, in points. Range 0 to inf. Range 0 to inf. */
  readonly right?: number;
  /** Space inset from the bottom of the frame before the content starts, in points. Range 0 to inf. Range 0 to inf. */
  readonly bottom?: number;
  /** Space inset from the left of the frame before the content starts, in points. Range 0 to inf. Range 0 to inf. */
  readonly left?: number;
};

/** Members every Watermark carries, whatever its kind. */
export type ReportWatermarkBase = {
  /** Identifier of this watermark, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id: string;
  /** The pages the watermark appears on, as a page-range string such as 1,3-5,8- : comma-separated page numbers, closed ranges and open-ended ranges (8- is page 8 to the last), counted from 1 over the whole rendered document. Absent means every page. Flags: PAGE_RANGE. */
  readonly pages?: string;
  /** Whether the watermark is drawn behind the page content or in front of it. Default: "behind". */
  readonly position?: WatermarkPositionValue;
  /** How opaque the watermark is, from 0 (invisible) to 1 (solid). Default: 0.5. Range 0 to 1. Range 0 to 1. */
  readonly opacity?: number;
};

/** A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre. */
export type ReportTextWatermark = ReportWatermarkBase & {
  /** Discriminant: this is a text watermark. */
  readonly kind: 'text';
  /** What the watermark prints, written as itself -- no quotes, and no expression unless you set one. Drawn in a page-sized box centred on the page. Required on a text watermark. */
  readonly text: string;
  /** Expression over the report data whose result the watermark prints instead of its text. Leave it empty to print the text. It is evaluated once per page, after pagination, so it may read the page number and the page count. Flags: EXPRESSION. */
  readonly expression?: string;
  /** A font family the service resolves, or the id of a font resource declared under the template's fonts, as an element's own font. A `printer:` resident font is refused: a watermark is a paper-target overlay, and the printer's own fonts exist only on a ZPL label. Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Fixed: the text is never shrunk to fit, and text that leaves the page is refused (Q39). Default: 72. Greater than zero. Greater than zero. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Colour of the text, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa. Absent means the default watermark ink; the colour's own alpha multiplies with opacity. */
  readonly color?: string;
  /** Clockwise rotation of the text about the centre of the page, in degrees; the default rises to the right. Default: -45. Finite. Finite. */
  readonly angle?: number;
  /** Base direction the text resolves under: ltr, rtl, or auto, as an element's own textDirection. Default: "ltr". */
  readonly textDirection?: TextDirectionValue;
};

/** An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page. */
export type ReportImageWatermark = ReportWatermarkBase & {
  /** Discriminant: this is a image watermark. */
  readonly kind: 'image';
  /** The asset this image watermark shows, by the id declared under the template's assets. Flags: REF. */
  readonly assetId: string;
  /** Whether the image repeats at its natural size across the whole page instead of being placed once. Natural size is one point per pixel (72 dpi, the resolution a page rasterises at when the request names none): a 100 x 50 pixel asset tiles at 100 x 50 points, from the page's top-left corner, clipped at the page's right and bottom edges. fit and anchor have no effect on a tiled image. Absent means false (DevExpress's ImageTiling default). */
  readonly tiling?: boolean;
  /** How the image is scaled into the page: the whole page is its frame. Ignored when tiling is true. Default: "contain". */
  readonly fit?: ImageFitValue;
  /** Where the image sits on the page when it does not fill it. Ignored when tiling is true. Default: "center". */
  readonly anchor?: ImageAnchorValue;
};

/** One watermark: a text or an image layer drawn behind or in front of the page content on the pages its range names (Q36-Q40, phase1-recs.md). Watermarks are page furniture: they never feed back into pagination, and a label target refuses them. A union over WatermarkKind. */
export type ReportWatermark =
  | ReportTextWatermark
  | ReportImageWatermark;

/** One named style of the template's style sheet: appearance members an element, band, table or column applies by name. An absent member means this style does not set it (decision 2.2), hence the per-member presence flags. */
export type ReportStyle = {
  /** Name of the style, unique across the template's style sheet. */
  readonly id: string;
  /** Ink colour. DevExpress ForeColor. */
  readonly color?: string;
  /** Frame fill colour. DevExpress BackColor. */
  readonly background?: string;
  /** Font family or font-resource id. Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Greater than zero. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Underline. */
  readonly underline?: boolean;
  /** Strike-through. */
  readonly strikethrough?: boolean;
  /** Space inside the frame. DevExpress Padding. */
  readonly padding?: ReportPadding;
  /** Horizontal alignment. DevExpress TextAlignment (horizontal half). */
  readonly align?: TextAlignValue;
  /** Vertical alignment. DevExpress TextAlignment (vertical half). */
  readonly verticalAlign?: VerticalAlignValue;
  /** Border on every side: style, colour, width, visibility. DevExpress BorderDashStyle/BorderColor/BorderWidth/Borders. */
  readonly border?: ReportBorder;
  /** Overrides border on the top edge. */
  readonly borderTop?: ReportBorder;
  /** Overrides border on the right edge. */
  readonly borderRight?: ReportBorder;
  /** Overrides border on the bottom edge. */
  readonly borderBottom?: ReportBorder;
  /** Overrides border on the left edge. */
  readonly borderLeft?: ReportBorder;
};

/** Per property group: whether the assigned style (true) or the node's own value (false) wins (DevExpress StylePriority). */
export type ReportStylePriority = {
  /** Style colour wins over the node's own color. DevExpress UseForeColor. Default: true. */
  readonly useColor?: boolean;
  /** Style background wins over the node's own background. DevExpress UseBackColor. Default: true. */
  readonly useBackground?: boolean;
  /** One flag for font, size, bold, italic, underline and strikethrough (DevExpress's Font is one property; decision 2.3). Default: true. */
  readonly useFont?: boolean;
  /** Style padding wins over the node's own padding. DevExpress UsePadding. Default: true. */
  readonly usePadding?: boolean;
  /** align and verticalAlign. DevExpress UseTextAlignment; false unless stated, as DevExpress. Default: false. */
  readonly useAlign?: boolean;
  /** The style's border*.visible wins. DevExpress UseBorders. Default: true. */
  readonly useBorders?: boolean;
  /** The style's border*.color wins. DevExpress UseBorderColor. Default: true. */
  readonly useBorderColor?: boolean;
  /** The style's border*.width wins. DevExpress UseBorderWidth. Default: true. */
  readonly useBorderWidth?: boolean;
  /** The style's border*.style wins. DevExpress UseBorderDashStyle. Default: true. */
  readonly useBorderStyle?: boolean;
};

/** One appearance property whose value is an expression evaluated per print (DevExpress ExpressionBinding). */
export type ReportExpressionBinding = {
  /** The appearance property the expression sets. */
  readonly property: BindablePropertyValue;
  /** EREL expression whose result becomes the property's value; null leaves the value the cascade produced. Flags: EXPRESSION. */
  readonly expression: string;
};

/** One formatting rule of the template's rule sheet: a condition and the appearance applied while it is true (DevExpress FormattingRule). */
export type ReportFormattingRule = {
  /** Name of the rule, unique across the template's formatting rule sheet. DevExpress FormattingRule.Name. */
  readonly id: string;
  /** EREL expression evaluated for each node that applies the rule, in that node's scope: the rule applies while it is true. It must yield a boolean or null; null counts as false. DevExpress FormattingRule.Condition. Flags: EXPRESSION. */
  readonly condition: string;
  /** What the rule applies while its condition is true. A member it does not declare is left as it was. DevExpress FormattingRule.Formatting. */
  readonly formatting: ReportFormatting;
};

/** What a formatting rule applies while its condition is true: the appearance members of a style, plus visible (DevExpress Formatting inherits XRControlStyle and adds Visible). An absent member is left as it was. */
export type ReportFormatting = {
  /** Ink colour. DevExpress ForeColor. */
  readonly color?: string;
  /** Frame fill colour. DevExpress BackColor. */
  readonly background?: string;
  /** Font family or font-resource id. Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Greater than zero. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Underline. */
  readonly underline?: boolean;
  /** Strike-through. */
  readonly strikethrough?: boolean;
  /** Space inside the frame. DevExpress Padding. */
  readonly padding?: ReportPadding;
  /** Horizontal alignment. DevExpress TextAlignment (horizontal half). */
  readonly align?: TextAlignValue;
  /** Vertical alignment. DevExpress TextAlignment (vertical half). */
  readonly verticalAlign?: VerticalAlignValue;
  /** Border on every side: style, colour, width, visibility. DevExpress BorderDashStyle/BorderColor/BorderWidth/Borders. */
  readonly border?: ReportBorder;
  /** Overrides border on the top edge. */
  readonly borderTop?: ReportBorder;
  /** Overrides border on the right edge. */
  readonly borderRight?: ReportBorder;
  /** Overrides border on the bottom edge. */
  readonly borderBottom?: ReportBorder;
  /** Overrides border on the left edge. */
  readonly borderLeft?: ReportBorder;
  /** true shows and false hides the node while the rule applies; absent leaves its visibility as it was (DevExpress DefaultBoolean: Default is the absent state). */
  readonly visible?: boolean;
};

/** One use of a formatting rule by a node: the id of a rule in the template's formatting rule sheet. An array holds objects only, so the list of rules a node applies is an array of one-member objects. */
export type ReportFormattingRuleRef = {
  /** The id of the rule of the formatting rule sheet that is applied. Flags: REF. */
  readonly rule: string;
};

/** One sort key of a repeating scope: an expression over the row and the direction to sort it in (DevExpress GroupField / DetailBand.SortFields). */
export type ReportSortField = {
  /** Expression over the row whose value orders the rows. Flags: EXPRESSION. */
  readonly expression: string;
  /** Direction to sort in. none leaves the key out of the ordering. Default: "ascending". */
  readonly sortOrder?: SortOrderValue;
};

/** Sorts a group's instances by the result of a summary over their rows instead of by their key (DevExpress GroupHeaderBand.SortingSummary). A group header that writes it declares it. */
export type ReportGroupSortingSummary = {
  /** Expression over each row whose values the function summarises per group (DevExpress FieldName). Flags: EXPRESSION. */
  readonly expression: string;
  /** The summary function whose result orders the groups. */
  readonly function: SortingSummaryFunctionValue;
  /** Skip null values. Absent means nulls count as zero. */
  readonly ignoreNullValues?: boolean;
  /** Direction the groups are ordered in by the summary result. Default: "ascending". */
  readonly sortOrder?: SortOrderValue;
};

/** The region a summary.* call in this element or column covers, and whether nulls are skipped (DevExpress XRSummary). An element or column that writes it declares a summary. */
export type ReportSummary = {
  /** Where the summary is calculated: the current group, the current page, or the whole report (DevExpress XRSummary.Running). */
  readonly running: SummaryRunningValue;
  /** Skip null values. Absent means nulls count as zero (DevExpress XRSummary.IgnoreNullValues). */
  readonly ignoreNullValues?: boolean;
};

/** One report parameter: a name, a type, and an optional default expression; the render request supplies the value (DevExpress Parameter). */
export type ReportParameter = {
  /** Name the parameter is read by: parameters.<name>. */
  readonly name: string;
  /** The kind of value the parameter accepts. */
  readonly type: ParameterTypeValue;
  /** Expression giving the value used when the render request supplies none. It reads no row, and may read now() and the parameters declared before it. Flags: EXPRESSION. */
  readonly defaultValue?: string;
  /** A null value is accepted. Without it, a parameter with no default must be supplied. */
  readonly allowNull?: boolean;
  /** What the parameter is for; shown by the designer. */
  readonly description?: string;
};

/** A field computed per record of one collection and readable as row.<name> wherever that collection's rows are bound (DevExpress CalculatedField). */
export type ReportCalculatedField = {
  /** Name the field is read by: row.<name>. */
  readonly name: string;
  /** The collection expression whose rows carry the field: the same expression a band's or element's dataSource states. Flags: EXPRESSION. */
  readonly dataSource: string;
  /** Expression evaluated once per row; it may read row.*, parameters.* and calculated fields declared on the same dataSource. Flags: EXPRESSION. */
  readonly expression: string;
};

/** One value a subreport receives: a name and the expression that supplies it. */
export type ReportParameterBinding = {
  /** The identifier the subreport reads the value by. */
  readonly name: string;
  /** Expression over the report data whose result is the value. Flags: EXPRESSION. */
  readonly expression: string;
};

/** How a detail band prints in several columns across the page. */
export type ReportMultiColumn = {
  /** Whether the band prints in columns, and which of columnCount and columnWidth decides the layout. */
  readonly mode: MultiColumnModeValue;
  /** Number of columns; the width of one is the page width less the spacing, shared out equally. Range 2 to 4294967295. */
  readonly columnCount?: number;
  /** Width of one column in points; as many columns as fit the page width are printed. Greater than zero. */
  readonly columnWidth?: number;
  /** Space between two columns, in points. Default: 0. Range 0 to inf. */
  readonly columnSpacing?: number;
  /** Whether rows fill a column top to bottom before the next column (downThenAcross) or fill a line across the columns before the next line (acrossThenDown). Default: "downThenAcross". */
  readonly layout?: ColumnLayoutValue;
};

/** A width and a height in points. */
export type ReportSize = {
  /** Width in points. Greater than zero. */
  readonly width: number;
  /** Height in points. Greater than zero. */
  readonly height: number;
};

/** A custom glyph image for each check box state, by asset id (DevExpress GlyphOptions.CustomGlyphs). */
export type ReportCheckboxGlyphs = {
  /** Asset drawn for the checked state. Flags: REF. */
  readonly checked?: string;
  /** Asset drawn for the unchecked state. Flags: REF. */
  readonly unchecked?: string;
  /** Asset drawn for the indeterminate state. Flags: REF. */
  readonly indeterminate?: string;
};

/** How the entries of one nesting level of a table of contents print (DevExpress XRTableOfContentsLevel). */
export type ReportTocLevel = {
  /** Font family or font-resource id of the entries. Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Ink colour. */
  readonly color?: string;
  /** Fill colour of the entry's row. */
  readonly background?: string;
  /** Space inside the entry's row. */
  readonly padding?: ReportPadding;
  /** Height of one entry's row in points. Absent: one line of the level's font plus its padding. Greater than zero. */
  readonly height?: number;
  /** Space in points the entry is indented by, per nesting level. Default: 12. Finite. */
  readonly indent?: number;
  /** One character repeated to fill the space between the entry's text and its page number. Absent: a full stop (DevExpress default '.'). */
  readonly leaderSymbol?: string;
};

/** The title of a table of contents (DevExpress XRTableOfContentsTitle). */
export type ReportTocTitle = {
  /** The title. Flags: EMPTY_OK. */
  readonly text: string;
  /** Font family or font-resource id of the title. Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 10. Greater than zero. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Ink colour. */
  readonly color?: string;
  /** Fill colour of the title's row. */
  readonly background?: string;
  /** Space inside the title's row. */
  readonly padding?: ReportPadding;
  /** Height of the title's row in points. Absent: one line of the title's font plus its padding. Greater than zero. */
  readonly height?: number;
};

/** A row or column field of a cross-tab: the expression whose values become headers, how they are grouped and ordered (DevExpress CrossTabRowField, CrossTabColumnField). */
export type ReportCrossTabField = {
  /** Identifier of the field, unique among the fields of this cross-tab. */
  readonly id: string;
  /** Expression over the row whose value is grouped (DevExpress FieldName). Flags: EXPRESSION. */
  readonly expression: string;
  /** The heading shown for the field. Absent: its id. Flags: EMPTY_OK. */
  readonly header?: string;
  /** Order of the values; none keeps the order of the data (Phase 3 vocabulary). Default: "ascending". */
  readonly sortOrder?: SortOrderValue;
  /** How values are combined into groups. Default: "default". */
  readonly groupInterval?: CrossTabGroupIntervalValue;
  /** The length of a group for numeric and age intervals. Greater than zero. */
  readonly groupIntervalRange?: number;
  /** Order the values by a data field's summary instead of by the values. */
  readonly sortBySummary?: ReportCrossTabSortBySummary;
  /** Style of this field's header cells. Flags: REF. */
  readonly styleName?: string;
};

/** A data field of a cross-tab: the expression summarised at each row and column intersection (DevExpress CrossTabDataField). */
export type ReportCrossTabDataField = {
  /** Identifier of the field, unique among the fields of this cross-tab. */
  readonly id: string;
  /** Expression over the row whose values are summarised. Flags: EXPRESSION. */
  readonly expression: string;
  /** The heading shown when there are several data fields. Absent: its id. Flags: EMPTY_OK. */
  readonly header?: string;
  /** The summary function. Default: "sum". */
  readonly summaryType?: CrossTabSummaryTypeValue;
  /** Whether the summary is shown as calculated or in relation to other cells. Default: "default". */
  readonly summaryDisplay?: CrossTabSummaryDisplayValue;
  /** Output format of the cell value (Phase 3 format dialect). Flags: FORMAT_STRING. */
  readonly format?: string;
  /** Text printed when the value is null. */
  readonly nullValueText?: string;
  /** Style of this field's data cells. Flags: REF. */
  readonly styleName?: string;
  /** Formatting rules this field's cells apply (Phase 2); the condition reads row.value, row.rowIndex, row.columnIndex, row.isTotal and row.isGrandTotal. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
  readonly formattingRules?: readonly ReportFormattingRuleRef[];
};

/** Orders the values of a field by a data field's summary instead of by the values (DevExpress SortBySummaryInfo). */
export type ReportCrossTabSortBySummary = {
  /** The id of the data field whose summary orders the values. */
  readonly dataField: string;
  /** Direction of the summary order. Default: "ascending". */
  readonly sortOrder?: SortOrderValue;
};

/** Where totals and headers sit in a cross-tab (DevExpress LayoutOptions). */
export type ReportCrossTabLayout = {
  /** Where column total headers sit. Default: "inner". */
  readonly columnTotalHeaderPosition?: CrossTabTotalHeaderPositionValue;
  /** Where row total headers sit. Default: "inner". */
  readonly rowTotalHeaderPosition?: CrossTabTotalHeaderPositionValue;
  /** Whether column totals and the grand total come after or before the field values. Default: "afterData". */
  readonly columnTotalsPosition?: CrossTabTotalsPositionValue;
  /** Whether row totals and the grand total come after or before the field values. Default: "afterData". */
  readonly rowTotalsPosition?: CrossTabTotalsPositionValue;
  /** What the top left corner shows. Default: "rowFieldNames". */
  readonly cornerHeaderDisplayMode?: CrossTabCornerHeaderValue;
  /** How several data fields are arranged. Default: "inColumn". */
  readonly dataFieldLayout?: CrossTabDataFieldLayoutValue;
  /** Row headers as a tree, one below the other (true) or in one line (false). Default: true. */
  readonly hierarchicalRowLayout?: boolean;
};

/** How a cross-tab that does not fit one page is cut and repeated (DevExpress PrintOptions). */
export type ReportCrossTabPrint = {
  /** Where content wider than the frame continues. Default: "acrossOnly". */
  readonly printLayout?: CrossTabPrintLayoutValue;
  /** Vertical distance in points between the parts in the acrossThenDown layout. Default: 0. Range 0 to inf. */
  readonly acrossThenDownOffset?: number;
  /** Print a total for a field value that has only one nested value. Default: true. */
  readonly printTotalsForSingleValues?: boolean;
  /** Repeat the row headers when the content is split horizontally. Default: true. */
  readonly repeatRowHeaders?: boolean;
  /** Repeat the column headers when the content is split vertically. Default: true. */
  readonly repeatColumnHeaders?: boolean;
};

/** Members every Sparkline carries, whatever its kind. */
export type ReportSparklineBase = {
  /** Colour of the line, area or bars. */
  readonly color?: string;
  /** Mark the first point. */
  readonly highlightStartPoint?: boolean;
  /** Mark the last point. */
  readonly highlightEndPoint?: boolean;
  /** Mark the lowest point. */
  readonly highlightMinPoint?: boolean;
  /** Mark the highest point. */
  readonly highlightMaxPoint?: boolean;
  /** Mark every point below zero. */
  readonly highlightNegativePoints?: boolean;
  /** Colour of the marked first point. */
  readonly startPointColor?: string;
  /** Colour of the marked last point. */
  readonly endPointColor?: string;
  /** Colour of the marked lowest point. */
  readonly minPointColor?: string;
  /** Colour of the marked highest point. */
  readonly maxPointColor?: string;
  /** Colour of points below zero when they are marked, and of losing bars. */
  readonly negativePointColor?: string;
  /** Lowest value of the value axis. Absent: the lowest value (DevExpress ValueRange). Finite. Flags: PRESENCE. */
  readonly rangeMin?: number;
  /** Highest value of the value axis. Absent: the highest value. Finite. Flags: PRESENCE. */
  readonly rangeMax?: number;
};

/** A line through the points. */
export type ReportLineSparkline = ReportSparklineBase & {
  /** Discriminant: this is a line sparkline. */
  readonly kind: 'line';
  /** Stroke width of a line or area sparkline in points. Default: 1. Greater than zero. */
  readonly lineWidth?: number;
  /** Diameter in points of the dot drawn on a marked point of a line or area sparkline. Default: 4. Greater than zero. */
  readonly markerSize?: number;
};

/** A line with the area under it filled. */
export type ReportAreaSparkline = ReportSparklineBase & {
  /** Discriminant: this is a area sparkline. */
  readonly kind: 'area';
  /** Stroke width of a line or area sparkline in points. Default: 1. Greater than zero. */
  readonly lineWidth?: number;
  /** Diameter in points of the dot drawn on a marked point of a line or area sparkline. Default: 4. Greater than zero. */
  readonly markerSize?: number;
  /** Opacity of the area under an area sparkline, 0 to 1 (DevExpress counts 0 to 255). Default: 0.4. Range 0 to 1. */
  readonly areaOpacity?: number;
};

/** One bar per point. */
export type ReportBarSparkline = ReportSparklineBase & {
  /** Discriminant: this is a bar sparkline. */
  readonly kind: 'bar';
  /** Space in points between two bars. Default: 1. Range 0 to inf. */
  readonly barDistance?: number;
};

/** One equal bar per point, up for a positive value and down for a negative one. */
export type ReportWinLossSparkline = ReportSparklineBase & {
  /** Discriminant: this is a winLoss sparkline. */
  readonly kind: 'winLoss';
  /** Space in points between two bars. Default: 1. Range 0 to inf. */
  readonly barDistance?: number;
};

/** How a sparkline draws its values (DevExpress sparkline view and ValueRange). A union over SparklineKind. */
export type ReportSparkline =
  | ReportLineSparkline
  | ReportAreaSparkline
  | ReportBarSparkline
  | ReportWinLossSparkline;

/** One static row of a table's header or total block. */
export type ReportTableRow = {
  /** Height of the row in points. Absent: the table's rowHeight, else an equal share of the frame. Greater than zero. */
  readonly height?: number;
  /** Style of the row's cells; a cell's own styleName wins. Flags: REF. */
  readonly styleName?: string;
  /** The cells, left to right; each covers columnSpan columns. At least 1 item(s). */
  readonly cells: readonly ReportTableCell[];
};

/** One cell of a static table row: its content and how many columns and rows it spans. */
export type ReportTableCell = {
  /** The literal content. Absent with no expression: an empty cell. */
  readonly text?: string;
  /** Expression whose result is the content instead of text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** Columns the cell covers. Absent: 1. Range 1 to 4294967295. */
  readonly columnSpan?: number;
  /** Rows of this block the cell covers. Absent: 1 (DevExpress RowSpan). Range 1 to 4294967295. */
  readonly rowSpan?: number;
  /** Horizontal alignment of the text in the cell. Default: "start". */
  readonly align?: TextAlignValue;
  /** Output format of the content (Phase 3). Flags: FORMAT_STRING. */
  readonly format?: string;
  /** Style of this cell. Flags: REF. */
  readonly styleName?: string;
};

/** A title docked to an edge of a chart (DevExpress ChartTitle). */
export type ReportChartTitle = {
  /** The title text, or its design-time preview when an expression is set. Flags: EMPTY_OK. */
  readonly text: string;
  /** Expression whose result is the title instead of text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** The edge the title is docked to. Default: "top". */
  readonly dock?: ChartDockValue;
  /** Where along the edge the title sits. Default: "center". */
  readonly alignment?: ChartTitleAlignmentValue;
  /** Font family or font-resource id. Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 14. Greater than zero. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Ink colour; absent: the chart's primary ink. */
  readonly color?: string;
  /** Space in points between the title and the edge it is docked to. Default: 4. Range 0 to inf. */
  readonly indent?: number;
  /** Most lines the title wraps to. Absent: one. Range 1 to 4294967295. */
  readonly maxLines?: number;
  /** false hides the title without deleting it (DevExpress Visibility). Default: true. */
  readonly visible?: boolean;
};

/** The title, range and grid lines of one chart axis (DevExpress AxisBase). */
export type ReportChartAxis = {
  /** The axis title. */
  readonly title?: ReportAxisTitle;
  /** The displayed range. */
  readonly range?: ReportAxisRange;
  /** Grid line settings. */
  readonly gridLines?: ReportGridLines;
};

/** The title of a chart axis (DevExpress AxisTitle). */
export type ReportAxisTitle = {
  /** The title text, or its design-time preview when an expression is set. Flags: EMPTY_OK. */
  readonly text: string;
  /** Expression whose result is the title instead of text. Flags: EXPRESSION. */
  readonly expression?: string;
  /** Where along the axis the title sits. Default: "center". */
  readonly alignment?: ChartTitleAlignmentValue;
  /** Font family or font-resource id. Flags: FONT_REF. */
  readonly font?: string;
  /** Font size in points. Default: 9. Greater than zero. Flags: UNSET_SENTINEL. */
  readonly size?: number;
  /** Bold weight. */
  readonly bold?: boolean;
  /** Italic style. */
  readonly italic?: boolean;
  /** Ink colour; absent: the muted axis ink. */
  readonly color?: string;
  /** Most lines the title wraps to. Absent: one. Range 1 to 4294967295. */
  readonly maxLines?: number;
  /** false hides the title without deleting it. Default: true. */
  readonly visible?: boolean;
};

/** The displayed range of a chart axis (DevExpress VisualRange). */
export type ReportAxisRange = {
  /** Lowest value shown. Absent: calculated from the data. Finite. Flags: PRESENCE. */
  readonly min?: number;
  /** Highest value shown. Absent: calculated from the data. Finite. Flags: PRESENCE. */
  readonly max?: number;
};

/** The major and minor grid lines of a chart axis (DevExpress GridLines). */
export type ReportGridLines = {
  /** Draw the major grid lines. Default: true. */
  readonly visible?: boolean;
  /** Colour of the major grid lines. Absent: the engine's grid ink. */
  readonly color?: string;
  /** Stroke pattern of the major grid lines. Default: "solid". */
  readonly style?: StrokeStyleValue;
  /** Draw the minor grid lines. */
  readonly minorVisible?: boolean;
  /** Colour of the minor grid lines. Absent: the major colour. */
  readonly minorColor?: string;
  /** Stroke pattern of the minor grid lines. Default: "dotted". */
  readonly minorStyle?: StrokeStyleValue;
  /** Number of minor grid lines between two major ones (DevExpress MinorCount). Default: 4. Range 1 to 9. */
  readonly minorCount?: number;
};

/** One colour of a chart palette (DevExpress PaletteEntry). */
export type ReportPaletteEntry = {
  /** The colour. */
  readonly color: string;
};

/** The template of series generated from data: one series per distinct value of seriesBy (DevExpress SeriesTemplate and SeriesNameTemplate). */
export type ReportSeriesTemplate = {
  /** How each generated series is drawn; required on a combo chart, refused elsewhere, as a series type is. */
  readonly type?: SeriesTypeValue;
  /** Expression yielding the category of each row (DevExpress ArgumentDataMember). Flags: EXPRESSION. */
  readonly category?: string;
  /** Expression yielding the value of each row (DevExpress ValueDataMembers). Flags: EXPRESSION. */
  readonly value: string;
  /** Text put before the series name (DevExpress SeriesNameTemplate.BeginText). Flags: EMPTY_OK. */
  readonly namePrefix?: string;
  /** Text put after the series name (DevExpress SeriesNameTemplate.EndText). Flags: EMPTY_OK. */
  readonly namePostfix?: string;
};

/** What a signature field shows (DevExpress SignatureOptions). */
export type ReportSignatureOptions = {
  /** Show the signature of the document. Absent: the field is a placeholder that becomes a signature form field. */
  readonly displayDocumentSignature?: boolean;
  /** Whether the field shows a sample signature image, nothing, or the certificate name. Default: "show". */
  readonly imageDisplayMode?: PdfSignatureImageValue;
  /** Print a caption before each line. Default: true. */
  readonly showCaptions?: boolean;
  /** Show the certificate name. Default: true. */
  readonly showCertificateName?: boolean;
  /** Show the distinguished name. Default: true. */
  readonly showDistinguishedName?: boolean;
  /** Show the location. Default: true. */
  readonly showLocation?: boolean;
  /** Show the signature date. Default: true. */
  readonly showSignatureDate?: boolean;
  /** Show the reason. Default: true. */
  readonly showSignatureReason?: boolean;
};

/** How this report is exported: the PDF, DOCX, XLSX, HTML and Peppol settings. A render request's own settings replace these member by member (DevExpress XtraReport.ExportOptions). */
export type ReportExportOptions = {
  /** PDF export settings. */
  readonly pdf?: ReportPdfExportOptions;
  /** DOCX export settings. */
  readonly docx?: ReportDocxExportOptions;
  /** XLSX export settings. */
  readonly xlsx?: ReportXlsxExportOptions;
  /** HTML export settings. */
  readonly html?: ReportHtmlExportOptions;
  /** Peppol BIS Billing 3.0 export settings; an absent block means a request for this format is refused. */
  readonly peppol?: ReportPeppolExportOptions;
  /** Factur-X / ZUGFeRD EN 16931 export settings; an absent block means a request for this format is refused. */
  readonly facturX?: ReportFacturXExportOptions;
  /** ISO 20022 payment-message export settings; an absent block means a request for this format is refused. */
  readonly iso20022?: ReportIso20022ExportOptions;
  /** The table and options of a CSV, TSV or JSON export; an absent block means a request for one of those formats is refused. */
  readonly tabular?: ReportTabularExportOptions;
};

/** PDF export settings: document properties, the document map as an outline, PDF/A and PDF/UA, image handling and the page range (DevExpress PdfExportOptions). */
export type ReportPdfExportOptions = {
  /** Document title (DevExpress PdfDocumentOptions.Title); absent uses the report's name. */
  readonly title?: string;
  /** Document author (Author). */
  readonly author?: string;
  /** Document subject (Subject). */
  readonly subject?: string;
  /** Document keywords (Keywords). */
  readonly keywords?: string;
  /** The application the document was made with (Application). */
  readonly application?: string;
  /** The product that wrote the PDF (Producer); absent uses the engine's own product name. */
  readonly producer?: string;
  /** Write the document map as the PDF outline (DevExpress ExportBookmarks). Default: true. */
  readonly exportBookmarks?: boolean;
  /** The PDF/A level the document conforms to (DevExpress PdfACompatibility). Default: "none". */
  readonly pdfACompatibility?: PdfACompatibilityValue;
  /** The PDF/UA version the document conforms to (DevExpress PdfUACompatibility). Default: "none". */
  readonly pdfUACompatibility?: PdfUACompatibilityValue;
  /** How a PDF/A-1 export handles transparency: refuse the render or flatten each transparent paint range to an opaque image. Meaningful only with pdfACompatibility pdfA1a or pdfA1b; any other profile refuses a non-default value. Default: "preserve". */
  readonly pdfTransparencyHandling?: PdfTransparencyHandlingValue;
  /** The embedded files the PDF carries, each a slot that declares the file's identity and names the request resource that supplies its bytes. Allowed with PDF/A-3a, 3b, 3u, PDF/A-4, 4f and 4e only; the request cannot add or remove a slot. At most MAX_REPORT_ATTACHMENTS items. */
  readonly pdfAttachments?: readonly ReportPdfAttachment[];
  /** The quality of the images the PDF carries (DevExpress ImageQuality). Default: "highest". */
  readonly imageQuality?: PdfJpegImageQualityValue;
  /** Convert the bitmap images of the document to JPEG during the export (DevExpress ConvertImagesToJpeg). Default: true. */
  readonly convertImagesToJpeg?: boolean;
  /** The resolution in dots per inch used to rasterize vector images that have to be rasterized (DevExpress RasterizationResolution). Default: 96. Range 1 to 4294967295. */
  readonly rasterizationResolution?: number;
  /** The pages to export, as comma-separated numbers and ranges such as 1,3,5-12 (DevExpress PageRange); absent exports every page. Pages keep their numbers. Flags: PAGE_RANGE. */
  readonly pageRange?: string;
};

/** DOCX export settings: the document properties (DevExpress DocxExportOptions.DocumentOptions). */
export type ReportDocxExportOptions = {
  /** Document title (DevExpress DocxDocumentOptions.Title); absent uses the report's name. */
  readonly title?: string;
  /** Document author (Author). */
  readonly author?: string;
  /** Document subject (Subject). */
  readonly subject?: string;
  /** Document keywords (Keywords). */
  readonly keywords?: string;
  /** Document category (Category). */
  readonly category?: string;
  /** Document comments (Comments). */
  readonly comments?: string;
};

/** XLSX export settings: the sheet mode, typed or text cells, raw data, the sheet name, grid lines, the page range, hyperlinks, the sheet direction and the document properties (DevExpress XlsxExportOptions). */
export type ReportXlsxExportOptions = {
  /** One sheet for the whole document, or one sheet per page (DevExpress XlsxExportOptions.ExportMode). Default: "singleFile". */
  readonly exportMode?: XlsxExportModeValue;
  /** Whether a cell holds the typed value or the printed text (DevExpress TextExportMode). Default: "value". */
  readonly textExportMode?: XlsxTextExportModeValue;
  /** Write the values only: no fonts, fills, borders, pictures or charts (DevExpress RawDataMode). Default: false. */
  readonly rawDataMode?: boolean;
  /** The name of the sheet (DevExpress SheetName); absent uses the report's name. In singleFilePageByPage it is the stem every page's sheet name is made from. */
  readonly sheetName?: string;
  /** Show the worksheet grid lines (DevExpress ShowGridLines). Default: false. */
  readonly showGridLines?: boolean;
  /** The pages to export, as comma-separated numbers and ranges such as 1,3,5-12 (DevExpress PageRange); absent exports every page. Flags: PAGE_RANGE. */
  readonly pageRange?: string;
  /** Write an element's navigateUrl as a cell hyperlink (DevExpress ExportHyperlinks). Default: true. */
  readonly exportHyperlinks?: boolean;
  /** Lay the sheet out right to left, column A at the right (DevExpress RightToLeftDocument). Default: false. */
  readonly rightToLeftDocument?: boolean;
  /** Document title (DevExpress XlDocumentOptions.Title); absent uses the report's name. */
  readonly title?: string;
  /** Document author (Author). */
  readonly author?: string;
  /** Document subject (Subject). */
  readonly subject?: string;
  /** Document keywords (Tags). */
  readonly keywords?: string;
  /** Document category (Category). */
  readonly category?: string;
  /** Document comments (Comments). */
  readonly comments?: string;
};

/** HTML export settings: the presentation mode, the page range, hyperlinks, bookmarks, the page border of the paged presentation, the class prefix and the document properties (DevExpress HtmlExportOptions). */
export type ReportHtmlExportOptions = {
  /** The presentation: paged draws each page as a page, flat leaves the page frame out (DevExpress HtmlExportOptions.ExportMode). Default: "paged". */
  readonly mode?: HtmlExportModeValue;
  /** The pages to export, as comma-separated numbers and ranges such as 1,3,5-12 (DevExpress PageRange); absent exports every page. Pages keep their numbers. Flags: PAGE_RANGE. */
  readonly pageRange?: string;
  /** Write an element's navigateUrl as a link. Default: true. */
  readonly exportHyperlinks?: boolean;
  /** Write the document map as a list of links to the bookmarked places. Default: true. */
  readonly exportBookmarks?: boolean;
  /** Colour of the border around each page, as hex: #rgb, #rgba, #rrggbb or #rrggbbaa (DevExpress PageBorderColor); the paged mode only. Absent uses the default page border colour. */
  readonly pageBorderColor?: string;
  /** Width in points of the border around each page, 0 or more (DevExpress PageBorderWidth); the paged mode only. Default: 0.5. Range 0 to inf. Flags: PRESENCE. */
  readonly pageBorderWidth?: number;
  /** The prefix of every class and id the file writes, so two reports can sit in one page: a lower-case letter, then up to 31 lower-case letters, digits or hyphens. Absent uses the default prefix. */
  readonly classPrefix?: string;
  /** Document title (DevExpress HtmlExportOptions.Title); absent uses the report's name. */
  readonly title?: string;
  /** Document author (the HTML metadata name author). */
  readonly author?: string;
  /** Document keywords (the HTML metadata name keywords). */
  readonly keywords?: string;
  /** Document description (the HTML metadata name description). */
  readonly description?: string;
};

/** What a QR code's payload is built from when it is a payment code instead of free text: the fields of an EPC069-12 SEPA Credit Transfer code. Each field is an EREL expression evaluated per print, so an amount or an invoice reference binds to the data; the payload is built and validated by the native engine and is the same bytes on every target. */
export type ReportPayment = {
  /** The payment code format. */
  readonly kind: PaymentQrKindValue;
  /** EPC payload version: 1 (BIC mandatory) or 2 (BIC optional inside the European Economic Area). Absent: 2, the version Febelfin's Belgian guideline names. Range 1 to 2. */
  readonly version?: number;
  /** Expression for the name of the beneficiary, 1 to 70 characters. Flags: EXPRESSION. */
  readonly beneficiary: string;
  /** Expression for the IBAN of the beneficiary's account. Spaces are removed; the length for the country and the MOD 97-10 check digits are verified. Flags: EXPRESSION. */
  readonly iban: string;
  /** Expression for the BIC of the beneficiary's bank, 8 or 11 characters. Mandatory for version 1 and for an IBAN outside the European Economic Area. Flags: EXPRESSION. */
  readonly bic?: string;
  /** Expression for the amount in euro: a number or numeric text with at most two decimals, from 0.01 to 999999999.99. It is never rounded, so a computed total is wrapped in round(x, 2). Null or empty leaves the amount to the payer. Flags: EXPRESSION. */
  readonly amount?: string;
  /** Expression for the purpose code, 1 to 4 letters or digits (for example GDDS). Flags: EXPRESSION. */
  readonly purpose?: string;
  /** Expression for the structured remittance: an ISO 11649 RF Creditor Reference, or a Belgian structured communication (+++123/4567/89002+++), each with its check digits verified. Cannot be combined with remittance. Flags: EXPRESSION. */
  readonly reference?: string;
  /** Expression for the unstructured remittance text, 1 to 140 characters, for example the invoice number. Cannot be combined with reference. Flags: EXPRESSION. */
  readonly remittance?: string;
  /** Expression for the beneficiary-to-originator information, 1 to 70 characters. Flags: EXPRESSION. */
  readonly information?: string;
};

/** The 2D component of a GS1 Composite symbol: its CC-A, CC-B or CC-C component and the GS1 element string that component carries. The element's own text or expression is the GS1-128 linear component, and both are validated and encoded by the native engine. */
export type ReportComposite = {
  /** The 2D component: CC-A, CC-B or CC-C. */
  readonly kind: CompositeKindValue;
  /** Expression for the parenthesised GS1 element string the 2D component carries, for example (10)AB1234. Flags: EXPRESSION. */
  readonly payload: string;
};

/** The Vehicle Identification Number a Code 39 symbol carries: seventeen characters from the VIN alphabet, with ISO 3779's position-9 check character verified when the preset asks for it. The number is an EREL expression evaluated per print, and the payload (the number itself, folded to upper case) is validated and handed to the native encoder, so the symbol is the same on every target. */
export type ReportVin = {
  /** Expression for the 17-character VIN. Lower-case letters are folded to upper case; I, O and Q are refused. Flags: EXPRESSION. */
  readonly number: string;
  /** Verify the ninth character as ISO 3779's check character. Absent: no verification, so a European VIN with the Z placeholder is accepted. */
  readonly requireCheckDigit?: boolean;
};

/** The publication number an EAN-13 symbol carries: an ISBN-13, an ISMN or an ISSN, validated against its prefix and check-digit rule, with the symbol's caption hyphenated by the official range data. The number is an EREL expression evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target. */
export type ReportPublication = {
  /** The number's form: ISBN-13, ISMN or ISSN. */
  readonly kind: PublicationKindValue;
  /** Expression for the publication number, with or without its hyphens and spaces. An ISBN-13 and an ISMN are thirteen digits including their EAN-13 check digit; an ISSN is eight characters whose last one is 0-9 or X. Flags: EXPRESSION. */
  readonly number: string;
};

/** The Deutsche Post Identcode an Interleaved 2 of 5 symbol carries: the eleven digits the Deutsche Post assigns (the outgoing freight post centre, the customer number and the consignment number) plus the modulo-10 check digit the rule derives from them. The number is an EREL expression evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target. */
export type ReportIdentcode = {
  /** Expression for the eleven Identcode digits: the outgoing freight post centre, the customer number and the consignment number. The number with its check digit already appended (twelve digits) is verified instead. Leading zeros are part of the number and are kept. Flags: EXPRESSION. */
  readonly number: string;
};

/** The Deutsche Post Leitcode an Interleaved 2 of 5 symbol carries: the thirteen digits of the destination (postcode, street code, house number and product code) plus the modulo-10 check digit the rule derives from them. The number is an EREL expression evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target. */
export type ReportLeitcode = {
  /** Expression for the thirteen Leitcode digits: the postcode, the street code, the house number and the product code. The number with its check digit already appended (fourteen digits) is verified instead. Leading zeros are part of the number and are kept. Flags: EXPRESSION. */
  readonly number: string;
};

/** The Serial Shipping Container Code a GS1-128 symbol carries: the extension digit, GS1 Company Prefix and serial reference (seventeen digits) plus the GS1 modulo-10 check digit the rule derives from them, encoded under AI (00). The number is an EREL expression evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target. */
export type ReportSscc = {
  /** Expression for the seventeen SSCC digits: the extension digit, the GS1 Company Prefix and the serial reference. The number with its check digit already appended (eighteen digits) is verified instead. Leading zeros are part of the number and are kept. Flags: EXPRESSION. */
  readonly number: string;
};

/** The eight-digit CEP a POSTNET symbol carries when it is a CEPNet: Correios' check digit is derived from those digits by the POSTNET modulo-10 rule, and the symbol is drawn on the same two-of-five bar alphabet with 47 bars. The number is an EREL expression evaluated per print, and the payload is validated by the native engine, so the symbol is the same on every target. */
export type ReportCepnet = {
  /** Expression for the eight CEP digits, such as 28107023. The number with its check digit already appended (nine digits) is verified instead. Leading zeros are part of the CEP and are kept. Flags: EXPRESSION. */
  readonly number: string;
};

/** The HIBCC Primary Data Structure an HIBC symbol carries: the four-character Labeler Identification Code, the one-to-eighteen-character Product/Catalog Number and the one-digit Unit of Measure, plus the modulo-43 check character the rule derives from them. The three fields are EREL expressions evaluated per print, and the payload is built and validated by the native engine, so the symbol is the same on every target. */
export type ReportHibc = {
  /** Expression for the four-character Labeler Identification Code HIBCC assigned: the first character is a capital letter, the other three are capital letters or digits. Flags: EXPRESSION. */
  readonly lic: string;
  /** Expression for the Product/Catalog Number: one to eighteen capital letters or digits, with spaces and punctuation compressed away as HIBCC requires. Flags: EXPRESSION. */
  readonly pcn: string;
  /** Expression for the one-digit Unit of Measure code, 0 to 9. Flags: EXPRESSION. */
  readonly unitOfMeasure: string;
};

/** The GS1 Digital Link URI a QR Code or Data Matrix carries: the GTIN as primary key in the path, its Consumer Product Variant, batch/lot and serial qualifiers in the standard's fixed order, and every other AI as a lexically sorted query pair. The base URL and the GS1 element string are EREL expressions evaluated per print; the URI and its percent-encoding are built by the native engine, so the symbol is the same on every target. */
export type ReportGs1DigitalLink = {
  /** Expression for the HTTPS origin the URI starts with, such as https://example.com; no path, query or fragment. Use https://id.gs1.org for the canonical URI. Flags: EXPRESSION. */
  readonly baseUrl: string;
  /** Expression for the GS1 element string, every AI parenthesised, such as (01)09520123456788(10)ABC1(21)12345(17)180426. Flags: EXPRESSION. */
  readonly elementString: string;
  /** The GS1 identifier this URI puts in its path; the element string must carry that AI. Every other AI in the element string is a query data attribute. Absent: 01 (GTIN). Default: "01". */
  readonly primaryKey?: Gs1PrimaryKeyValue;
};

/** The Swiss Post item barcode a PostPac parcel carries: the fixed two-digit reference 99, the eight-digit franking licence and the eight-digit item number, drawn by Code 128 character set C with its modulo-103 check digit. The two fields are EREL expressions evaluated per print, the payload and the dotted visible text are built by the native engine, and the symbol is the same on every target. */
export type ReportPostPac = {
  /** Expression for the eight-digit franking licence number Swiss Post assigned to the customer. Flags: EXPRESSION. */
  readonly frankingLicence: string;
  /** Expression for the eight-digit consecutive item number, 00000001 to 99999999. Swiss Post requires it to stay unique for 60 days. Flags: EXPRESSION. */
  readonly itemNumber: string;
};

/** The Swiss Payments Code payload a Swiss QR-bill carries: the 31 data elements SIX's Implementation Guidelines fix, from the QR type and the creditor's structured address through the amount, the reference and the trailer, plus the optional billing information and two alternative-procedure lines. Every text field is an EREL expression evaluated per print; the CRLF-separated payload is built and validated by the native engine and is the same bytes on every target. The symbol is the `swissQr` kind, which draws SIX's Swiss cross over the QR code. */
export type ReportSwissQrBill = {
  /** Expression for the creditor's IBAN or QR-IBAN: exactly 21 characters, CH or LI, spaces removed and the MOD 97-10 check digits verified. A QR-IBAN (bank clearing number 30000-31999) is required for a QRR reference. Flags: EXPRESSION. */
  readonly iban: string;
  /** Expression for the creditor's name or company, 1 to 70 characters. Flags: EXPRESSION. */
  readonly creditorName: string;
  /** Expression for the creditor's street or P.O. box, up to 70 characters. Flags: EXPRESSION. */
  readonly creditorStreet?: string;
  /** Expression for the creditor's building number, up to 16 characters. Flags: EXPRESSION. */
  readonly creditorBuildingNumber?: string;
  /** Expression for the creditor's postal code without the country, up to 16 characters. Flags: EXPRESSION. */
  readonly creditorPostalCode: string;
  /** Expression for the creditor's town, up to 35 characters. Flags: EXPRESSION. */
  readonly creditorTown: string;
  /** Expression for the creditor's two-letter ISO 3166-1 alpha-2 country code, such as CH. Flags: EXPRESSION. */
  readonly creditorCountry: string;
  /** Expression for the amount: a number or numeric text with at most two decimals, from 0.00 to 999999999.99. It is written with exactly two decimals and no leading zeroes; 0.00 is the standard's DO NOT USE FOR PAYMENT form. Flags: EXPRESSION. */
  readonly amount?: string;
  /** Expression for the currency: CHF or EUR, folded to upper case. Flags: EXPRESSION. */
  readonly currency: string;
  /** The reference the payment carries: QRR (QR reference), SCOR (ISO 11649) or NON (no reference). */
  readonly referenceType: SwissQrReferenceTypeValue;
  /** Expression for the structured reference: 27 digits for QRR, or an ISO 11649 RF Creditor Reference for SCOR. Spaces are removed; it must be empty for NON. Flags: EXPRESSION. */
  readonly reference?: string;
  /** Expression for the unstructured message, up to 140 characters; together with the billing information it may not exceed 140 characters. Flags: EXPRESSION. */
  readonly unstructuredMessage?: string;
  /** Expression for the coded billing information, up to 140 characters, starting with // and the two-digit syntax name (SIX's Annex D). It counts towards the same 140 characters as the unstructured message. Flags: EXPRESSION. */
  readonly billingInformation?: string;
  /** Expression for the debtor's name or company, up to 70 characters. Supplying any debtor field makes name, postal code, town and country required. Flags: EXPRESSION. */
  readonly debtorName?: string;
  /** Expression for the debtor's street or P.O. box, up to 70 characters. Flags: EXPRESSION. */
  readonly debtorStreet?: string;
  /** Expression for the debtor's building number, up to 16 characters. Flags: EXPRESSION. */
  readonly debtorBuildingNumber?: string;
  /** Expression for the debtor's postal code without the country, up to 16 characters. Flags: EXPRESSION. */
  readonly debtorPostalCode?: string;
  /** Expression for the debtor's town, up to 35 characters. Flags: EXPRESSION. */
  readonly debtorTown?: string;
  /** Expression for the debtor's two-letter ISO 3166-1 alpha-2 country code, such as CH. Flags: EXPRESSION. */
  readonly debtorCountry?: string;
  /** Expression for the first alternative-procedure line, up to 100 characters, for example eBill/... It is written after the EPD trailer only when it is not empty. Flags: EXPRESSION. */
  readonly alternativeProcedure1?: string;
  /** Expression for the second alternative-procedure line, up to 100 characters, written after the first one. Flags: EXPRESSION. */
  readonly alternativeProcedure2?: string;
};

/** Peppol BIS Billing 3.0 output settings: the mapping or canonical model, the profile, the embedded PDF and the attachment identity (documentation/14_reports/PEPPOL_OUTPUT.md, Format and options). */
export type ReportPeppolExportOptions = {
  /** Where the business-term model comes from: the mapping over the report data, or the canonical model itself (D-095 Q1). Default: "mapping". */
  readonly source?: PeppolSourceValue;
  /** The mapping object keyed by BT-/BG- identifier, or the canonical model when source is model; its values are EREL expressions or literals. */
  readonly mapping?: { readonly [key: string]: unknown };
  /** Peppol profile: 01 for Billing, 02 for Billing with Response (D-095 Q5). Default: "01". */
  readonly profile?: string;
  /** Which specification the document follows: Peppol BIS Billing 3.0 (UBL), or XRechnung 3.0 as UBL or CII. Default: "peppol". */
  readonly customization?: PeppolCustomizationValue;
  /** Whether the report's PDF rendition is embedded as an additional document (D-095 Q6). Default: false. */
  readonly embedPdf?: boolean;
  /** The file name and description of the embedded PDF; absent derives the name from BT-1. */
  readonly attachment?: ReportPeppolAttachment;
};

/** The file name and description of the embedded PDF rendition of a Peppol document (documentation/14_reports/PEPPOL_OUTPUT.md, Embedding a PDF rendition). */
export type ReportPeppolAttachment = {
  /** An EREL expression for the attachment file name; absent derives it from BT-1 plus .pdf. */
  readonly filename?: string;
  /** An EREL expression for the attachment description (BT-123); absent omits it. */
  readonly description?: string;
};

/** The table a CSV, TSV or JSON export projects and the options that format applies to it. One shared block serves the three formats; a member a format cannot honour is refused rather than ignored (documentation/14_reports/REPORT_OUTPUT_EXPANSION_PLAN.md, CSV and TSV). */
export type ReportTabularExportOptions = {
  /** Identifier of the table element this export projects. It must name exactly one table in the template and its subreports; a cross-tab is refused. */
  readonly table: string;
  /** Write the table's header row once, before its data rows. The header repeated on a continuation page is not written twice. Default: true. */
  readonly header?: boolean;
  /** Include the table's total rows after its data rows; a table laid out more than once writes each placement's total rows after that placement's data rows. Default: true. */
  readonly totals?: boolean;
  /** Text a CSV or TSV field carries when its cell's value is null and its printed text is empty; absent writes an empty field. JSON preserves null instead. */
  readonly nullText?: string;
  /** The line ending CSV and TSV rows use: CRLF, the default, or LF. JSON refuses the member. Default: "crlf". */
  readonly lineEnding?: TabularLineEndingValue;
  /** CSV quoting: minimal, the default, or all. TSV and JSON refuse the member because they do not quote. Default: "minimal". */
  readonly quote?: TabularQuoteValue;
  /** Write a UTF-8 byte-order mark before a CSV or TSV file. JSON refuses the member. Default: false. */
  readonly bom?: boolean;
  /** Prefix a CSV or TSV field whose first character is =, +, -, @, a tab or a carriage return with an apostrophe, so a spreadsheet reads it as text. The default preserves the data. JSON refuses the member. Default: false. */
  readonly formulaGuard?: boolean;
  /** Write a JSON cell's typed value when it has one; false writes its formatted text as a string. CSV and TSV always write text and refuse the member. Default: true. */
  readonly typedValues?: boolean;
  /** Indent JSON with two spaces; false writes one line. CSV and TSV refuse the member. Default: false. */
  readonly pretty?: boolean;
};

/** Factur-X / ZUGFeRD EN 16931 output settings: the shared invoice mapping, the profile and the PDF/A-3b carrier (documentation/14_reports/FACTURX_OUTPUT.md, Options). */
export type ReportFacturXExportOptions = {
  /** Where the business-term model comes from: the mapping over the report data, or the canonical model itself. Default: "mapping". */
  readonly source?: FacturXSourceValue;
  /** The mapping object keyed by BT-/BG- identifier, or the canonical model when source is model; its values are EREL expressions or literals. */
  readonly mapping?: { readonly [key: string]: unknown };
  /** Factur-X conformance profile: minimum, basicwl, basic, en16931, extended or xrechnung. Default: "en16931". */
  readonly profile?: FacturXProfileValue;
  /** The CII schema the document must validate against: facturx (the Factur-X EN 16931 XSD, unbounded BG-3) or cend16b (the CEN D16B subset, at most one ram:InvoiceReferencedDocument, more is refused with EFACTURX_LIMIT). Default: "facturx". */
  readonly ciiProfile?: FacturXCiiProfileValue;
  /** The name written beside the project reference BT-11 (ram:Name of ram:SpecifiedProcuringProject): the CII schema requires one with the project ID and EN 16931 has no term for it. Absent writes "Project reference". A literal, not an expression; ignored when the document carries no BT-11. */
  readonly projectName?: string;
};

/** One embedded file the PDF carries: its identity and the resource key whose bytes the request supplies. The bytes never travel in the template. */
export type ReportPdfAttachment = {
  /** The key under which the render request's resources supply this attachment's bytes. The template never opens a path or a URL for an attachment. */
  readonly resourceKey: string;
  /** The file name the reader shows: NFC, no path separator, control character or bidi control, unique across the document without regard to ASCII case. */
  readonly filename: string;
  /** The file's media type, a type/subtype token without parameters; it is written as the embedded file stream's subtype and is never corrected silently. */
  readonly mediaType: string;
  /** What the embedded file means to the document (`/AFRelationship`). PDF/A-3 allows source, data, alternative, supplement and unspecified; the PDF 2.0 values are for PDF/A-4 and later. */
  readonly relationship: PdfAttachmentRelationshipValue;
  /** What the file is, for the reader (`/Desc`); XML 1.0 text. */
  readonly description?: string;
  /** The resource key of a RELAX NG schema associated with the document (PDF/A-4 and later only), written as an Associated File with relationship schema. */
  readonly schema?: string;
};

/** ISO 20022 payment-message output settings: which message to write and the mapping that builds it from the report data (documentation/14_reports/ISO20022_OUTPUT.md, Options). */
export type ReportIso20022ExportOptions = {
  /** Which message to write: pain001, pain008, camt053 or camt054. */
  readonly message: Iso20022MessageValue;
  /** The mapping object whose members mirror the message (documentation/14_reports/ISO20022_OUTPUT.md, Mapping); its values are EREL expressions, and a group member carries a source expression and the row members. */
  readonly mapping: { readonly [key: string]: unknown };
};

/** The Pharmazentralnummer a Code 39 symbol carries: the PZN7 or PZN8 form, its information digits and the modulo-11 check digit IFA's rule derives from them. The number is an EREL expression evaluated per print, and the payload (the leading minus sign, the digits and the check digit) is built and validated by the native engine, so the symbol is the same on every target. */
export type ReportPzn = {
  /** The PZN form: PZN7 (six information digits) or PZN8 (seven information digits). */
  readonly kind: PznKindValue;
  /** Expression for the PZN digits: six for PZN7 or seven for PZN8, or the same number with its check digit already appended, which is then verified. Leading zeros are part of the number and are kept. Flags: EXPRESSION. */
  readonly number: string;
};
