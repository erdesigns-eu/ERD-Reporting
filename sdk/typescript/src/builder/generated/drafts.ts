/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: typescript), output drafts.ts.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json, and the page-size
 *   constants of vendor/tsvm/erdtsvm/src/report/report_template_algorithms.h
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

import { Draft } from '../draft.ts';
import type { BlockInfo } from '../draft.ts';
import type {
  ReportAreaSparkline,
  ReportAsset,
  ReportBand,
  ReportBarSparkline,
  ReportBarcodeElement,
  ReportBorder,
  ReportCalculatedField,
  ReportCepnet,
  ReportCharacterCombElement,
  ReportChartAxis,
  ReportChartElement,
  ReportChartSeries,
  ReportChartTitle,
  ReportCheckboxElement,
  ReportCheckboxGlyphs,
  ReportComposite,
  ReportCrossBandBoxElement,
  ReportCrossBandLineElement,
  ReportCrossTabDataField,
  ReportCrossTabElement,
  ReportCrossTabField,
  ReportCrossTabLayout,
  ReportCrossTabPrint,
  ReportDefaults,
  ReportDesigner,
  ReportDetailBand,
  ReportDetailReportBand,
  ReportElement,
  ReportExportOptions,
  ReportExpressionBinding,
  ReportFont,
  ReportFormattingRule,
  ReportFormattingRuleRef,
  ReportFrame,
  ReportGroupElement,
  ReportGroupFooterBand,
  ReportGroupHeaderBand,
  ReportGroupSortingSummary,
  ReportGs1DigitalLink,
  ReportGuide,
  ReportHibc,
  ReportIdentcode,
  ReportImageElement,
  ReportImageWatermark,
  ReportLabelTarget,
  ReportLeitcode,
  ReportLineElement,
  ReportLineSparkline,
  ReportMargins,
  ReportMetadata,
  ReportModel3dElement,
  ReportMultiColumn,
  ReportNoteElement,
  ReportPadding,
  ReportPage,
  ReportPageBreakElement,
  ReportPageCountElement,
  ReportPageFooterBand,
  ReportPageHeaderBand,
  ReportPageNumberElement,
  ReportPaletteEntry,
  ReportPaperTarget,
  ReportParameter,
  ReportParameterBinding,
  ReportPathElement,
  ReportPayment,
  ReportPdfContentElement,
  ReportPdfSignatureElement,
  ReportPostPac,
  ReportPublication,
  ReportPzn,
  ReportReceiptTarget,
  ReportReportFooterBand,
  ReportReportHeaderBand,
  ReportRichTextElement,
  ReportSeriesTemplate,
  ReportShapeElement,
  ReportSignatureOptions,
  ReportSize,
  ReportSortField,
  ReportSpan,
  ReportSparkline,
  ReportSparklineElement,
  ReportSscc,
  ReportStyle,
  ReportStylePriority,
  ReportSubBandBand,
  ReportSubreportElement,
  ReportSummary,
  ReportSwissQrBill,
  ReportTableColumn,
  ReportTableElement,
  ReportTableOfContentsElement,
  ReportTableRow,
  ReportTarget,
  ReportTemplate,
  ReportTextElement,
  ReportTextWatermark,
  ReportTocLevel,
  ReportTocTitle,
  ReportVerticalDetailBand,
  ReportVerticalHeaderBand,
  ReportVerticalTotalBand,
  ReportVin,
  ReportWatermark,
  ReportWinLossSparkline,
  ReportZipCodeElement,
} from './model.ts';
import type {
  AccessibleRoleValue,
  BandKindValue,
  BarcodeKindValue,
  ChartKindValue,
  ChartPaletteNameValue,
  CheckDigitValue,
  CheckStateValue,
  CombSizeModeValue,
  CrossTabAutoWidthValue,
  ElementKindValue,
  FillRuleValue,
  GlyphAlignmentValue,
  GlyphStyleValue,
  HorizontalAnchorValue,
  ImageAnchorValue,
  ImageFitValue,
  LegendAlignValue,
  LegendOverflowValue,
  LegendPositionValue,
  LineDirectionValue,
  OverflowBehaviorValue,
  PaperKindValue,
  PrintOnPagesValue,
  ProcessDuplicatesModeValue,
  ProcessDuplicatesTargetValue,
  QrErrorCorrectionValue,
  ShapeKindValue,
  SortOrderValue,
  StrokeStyleValue,
  TextAlignValue,
  TextDirectionValue,
  TextFitValue,
  TextTrimmingValue,
  VerticalAlignValue,
  VerticalAnchorValue,
  VerticalBandLayoutValue,
} from './vocabularies.ts';

/** What `page(...)` accepts: a Page without its identifier being required. */
export type ReportPageInit = {
  /** Identifier of this page, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** The bands of the page, stacked from the top in the order given. */
  readonly bands?: readonly (BandDraft | ReportBand)[];
  /** The guide lines the author placed, saved with the design. */
  readonly guides?: readonly ReportGuide[];
  /** Colour the whole page is filled with before anything else is drawn. Absent means no fill. */
  readonly background?: string;
};

/** An immutable Page under construction: one setter per property. */
export class PageDraft extends Draft {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super(members, 'page', undefined);
  }

  /** Identifier of this page, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter. */
  public id(value: string): this {
    return this.set('id', value);
  }

  /** Page width in points (A4 is 595). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom. */
  public width(value: number): this {
    return this.set('width', value);
  }

  /** Page height in points (A4 is 842). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom. */
  public height(value: number): this {
    return this.set('height', value);
  }

  /** A named paper size; custom, the default, takes the width and height the page states (DevExpress XtraReport.PaperKind). Default: "custom". */
  public paperKind(value: PaperKindValue): this {
    return this.set('paperKind', value);
  }

  /** Turn a named paper size on its side: its width and height swap (DevExpress XtraReport.Landscape). A custom page states the extent it means, so it takes no landscape. Default: false. */
  public landscape(value: boolean): this {
    return this.set('landscape', value);
  }

  /** The unprinted margin on each side of the page, in points. Open the row to edit each side. */
  public margins(value: ReportMargins): this {
    return this.set('margins', value);
  }

  /** The elements placed directly on this node. */
  public elements(value: readonly (ElementDraft | ReportElement)[]): this {
    return this.set('elements', value);
  }

  /** The bands of the page, stacked from the top in the order given. */
  public bands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('bands', value);
  }

  /** The guide lines the author placed, saved with the design. */
  public guides(value: readonly ReportGuide[]): this {
    return this.set('guides', value);
  }

  /** Colour the whole page is filled with before anything else is drawn. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }
}

/** Setters of the members every Band carries. */
export abstract class BandDraftBase extends Draft {
  /**
   * @param kind The BandKind wire value.
   * @param members The members written so far.
   */
  protected constructor(kind: BandKindValue, members: Readonly<Record<string, unknown>>) {
    super(members, 'band', kind);
  }

  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  public id(value: string): this {
    return this.set('id', value);
  }

  /** Height of the band's content in points; the header bar on the canvas is not part of it. Finite. Greater than zero. */
  public height(value: number): this {
    return this.set('height', value);
  }

  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  public dataSource(value: string): this {
    return this.set('dataSource', value);
  }

  /** Expression whose value starts a new group when it changes between rows. Flags: EXPRESSION. */
  public groupExpression(value: string): this {
    return this.set('groupExpression', value);
  }

  /** Expression over the report data; the band prints only when it is true. Empty means always. May not read report.pageNumber or report.pageCount: they depend on the pagination this expression decides. Flags: EXPRESSION. */
  public visibleWhen(value: string): this {
    return this.set('visibleWhen', value);
  }

  /** Style the band's elements inherit: a band paints nothing itself, and every member of its style (colour, background, the font group, padding, alignment and borders) passes to the elements directly in it, under each element's own members and style (DevExpress: a band's appearance propagates to its child controls; owner decision D-083). Flags: REF. */
  public styleName(value: string): this {
    return this.set('styleName', value);
  }

  /** Which properties the band's style wins over values inherited from above it. */
  public stylePriority(value: ReportStylePriority): this {
    return this.set('stylePriority', value);
  }

  /** Appearance properties set by expression (colour, the font group, align, verticalAlign and styleName); they propagate to the band's elements like the band's style. */
  public expressionBindings(value: readonly ReportExpressionBinding[]): this {
    return this.set('expressionBindings', value);
  }

  /** Formatting rules this band applies, in order: the last rule that is true wins. A rule's text-ish members propagate to the band's elements like the band's style; its visible hides or shows the whole band occurrence. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
  public formattingRules(value: readonly ReportFormattingRuleRef[]): this {
    return this.set('formattingRules', value);
  }

  /** The elements placed directly on this node. */
  public elements(value: readonly (ElementDraft | ReportElement)[]): this {
    return this.set('elements', value);
  }

  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  public accessibleDescription(value: string): this {
    return this.set('accessibleDescription', value);
  }
}

/** What `band.reportHeader(...)` accepts. */
export type ReportReportHeaderBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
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
  readonly subBands?: readonly (BandDraft | ReportBand)[];
};

/** An immutable reportHeader band under construction. */
export class ReportHeaderBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('reportHeader', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }
}

/** What `band.reportFooter(...)` accepts. */
export type ReportReportFooterBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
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
  readonly subBands?: readonly (BandDraft | ReportBand)[];
};

/** An immutable reportFooter band under construction. */
export class ReportFooterBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('reportFooter', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom. */
  public printAtBottom(value: boolean): this {
    return this.set('printAtBottom', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }
}

/** What `band.pageHeader(...)` accepts. */
export type ReportPageHeaderBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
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
  readonly subBands?: readonly (BandDraft | ReportBand)[];
  /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
  readonly printAcrossBands?: boolean;
};

/** An immutable pageHeader band under construction. */
export class PageHeaderBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('pageHeader', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages". */
  public printOn(value: PrintOnPagesValue): this {
    return this.set('printOn', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }

  /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
  public printAcrossBands(value: boolean): this {
    return this.set('printAcrossBands', value);
  }
}

/** What `band.pageFooter(...)` accepts. */
export type ReportPageFooterBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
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
  readonly subBands?: readonly (BandDraft | ReportBand)[];
};

/** An immutable pageFooter band under construction. */
export class PageFooterBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('pageFooter', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages". */
  public printOn(value: PrintOnPagesValue): this {
    return this.set('printOn', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }
}

/** What `band.groupHeader(...)` accepts. */
export type ReportGroupHeaderBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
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
  readonly subBands?: readonly (BandDraft | ReportBand)[];
  /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
  readonly printAcrossBands?: boolean;
};

/** An immutable groupHeader band under construction. */
export class GroupHeaderBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('groupHeader', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** How the groups this header opens are ordered by their key (DevExpress GroupField.SortOrder). Default: "ascending". */
  public groupSortOrder(value: SortOrderValue): this {
    return this.set('groupSortOrder', value);
  }

  /** Orders the groups by a summary result instead of by their key (DevExpress GroupHeaderBand.SortingSummary). */
  public groupSortingSummary(value: ReportGroupSortingSummary): this {
    return this.set('groupSortingSummary', value);
  }

  /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
  public repeatEveryPage(value: boolean): this {
    return this.set('repeatEveryPage', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }

  /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
  public printAcrossBands(value: boolean): this {
    return this.set('printAcrossBands', value);
  }
}

/** What `band.groupFooter(...)` accepts. */
export type ReportGroupFooterBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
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
  readonly subBands?: readonly (BandDraft | ReportBand)[];
};

/** An immutable groupFooter band under construction. */
export class GroupFooterBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('groupFooter', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
  public repeatEveryPage(value: boolean): this {
    return this.set('repeatEveryPage', value);
  }

  /** Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom. */
  public printAtBottom(value: boolean): this {
    return this.set('printAtBottom', value);
  }

  /** Group footer only: never print this footer alone on a page. When no row of the group is above it on the page, the last row of the group moves to the next page with it. (DevExpress GroupFooterUnion.WithLastDetail.) */
  public keepWithPrevious(value: boolean): this {
    return this.set('keepWithPrevious', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }
}

/** What `band.detail(...)` accepts. */
export type ReportDetailBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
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
  readonly subBands?: readonly (BandDraft | ReportBand)[];
};

/** An immutable detail band under construction. */
export class DetailBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('detail', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  public oddStyleName(value: string): this {
    return this.set('oddStyleName', value);
  }

  /** Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  public evenStyleName(value: string): this {
    return this.set('evenStyleName', value);
  }

  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  public filter(value: string): this {
    return this.set('filter', value);
  }

  /** Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  public sortFields(value: readonly ReportSortField[]): this {
    return this.set('sortFields', value);
  }

  /** Print the rows of this detail band in several columns. Open the row to edit the mode, the column count or width, the spacing and the fill order. */
  public multiColumn(value: ReportMultiColumn): this {
    return this.set('multiColumn', value);
  }

  /** After the last row of this detail band, fill the gap down to the next band or the page bottom with copies of the band that print no data: an element shows its literal text and evaluates no expression. */
  public fillEmptySpace(value: boolean): this {
    return this.set('fillEmptySpace', value);
  }

  /** Print this detail band and the detail report below it on one page when they fit; start both on the next page when they do not fit the rest of this one. */
  public keepTogetherWithDetailReports(value: boolean): this {
    return this.set('keepTogetherWithDetailReports', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }
}

/** What `band.detailReport(...)` accepts. */
export type ReportDetailReportBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
  /** Start a new page before this band prints. */
  readonly pageBreakBefore?: boolean;
  /** Start a new page after this band prints. */
  readonly pageBreakAfter?: boolean;
  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  readonly keepTogether?: boolean;
  /** Keep this band on the same page as the band after it. */
  readonly keepWithNext?: boolean;
  /** The bands a detail report prints for each row of the band above it: report header, group header, detail, group footer, report footer, or a further detail report. At least 1 item(s) when kind=detailReport. Nesting depth limited by MAX_REPORT_DETAIL_REPORT_DEPTH when kind=detailReport. */
  readonly bands: readonly (BandDraft | ReportBand)[];
  /** Whether a detail report prints its report header and report footer when its dataSource yields no rows. Default: true. */
  readonly printOnEmptyDataSource?: boolean;
  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  readonly pageBreakBeforeExceptFirst?: boolean;
  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  readonly pageBreakAfterExceptLast?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly (BandDraft | ReportBand)[];
};

/** An immutable detailReport band under construction. */
export class DetailReportBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('detailReport', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** The bands a detail report prints for each row of the band above it: report header, group header, detail, group footer, report footer, or a further detail report. At least 1 item(s) when kind=detailReport. Nesting depth limited by MAX_REPORT_DETAIL_REPORT_DEPTH when kind=detailReport. */
  public bands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('bands', value);
  }

  /** Whether a detail report prints its report header and report footer when its dataSource yields no rows. Default: true. */
  public printOnEmptyDataSource(value: boolean): this {
    return this.set('printOnEmptyDataSource', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }
}

/** What `band.subBand(...)` accepts. */
export type ReportSubBandBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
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

/** An immutable subBand band under construction. */
export class SubBandBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('subBand', members);
  }

  /** Start a new page before this band prints. */
  public pageBreakBefore(value: boolean): this {
    return this.set('pageBreakBefore', value);
  }

  /** Start a new page after this band prints. */
  public pageBreakAfter(value: boolean): this {
    return this.set('pageBreakAfter', value);
  }

  /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** Keep this band on the same page as the band after it. */
  public keepWithNext(value: boolean): this {
    return this.set('keepWithNext', value);
  }

  /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
  public pageBreakBeforeExceptFirst(value: boolean): this {
    return this.set('pageBreakBeforeExceptFirst', value);
  }

  /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
  public pageBreakAfterExceptLast(value: boolean): this {
    return this.set('pageBreakAfterExceptLast', value);
  }

  /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
  public printAcrossBands(value: boolean): this {
    return this.set('printAcrossBands', value);
  }
}

/** What `band.verticalHeader(...)` accepts. */
export type ReportVerticalHeaderBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
  /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
  readonly repeatEveryPage?: boolean;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly (BandDraft | ReportBand)[];
  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  readonly width: number;
};

/** An immutable verticalHeader band under construction. */
export class VerticalHeaderBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('verticalHeader', members);
  }

  /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
  public repeatEveryPage(value: boolean): this {
    return this.set('repeatEveryPage', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }

  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  public width(value: number): this {
    return this.set('width', value);
  }
}

/** What `band.verticalDetail(...)` accepts. */
export type ReportVerticalDetailBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
  /** Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  readonly oddStyleName?: string;
  /** Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  readonly evenStyleName?: string;
  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  readonly filter?: string;
  /** Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  readonly sortFields?: readonly ReportSortField[];
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly (BandDraft | ReportBand)[];
  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  readonly width: number;
  /** Vertical detail band: whether records that do not fit across the page continue on the next page or in a strip below on the same page. Default: "acrossOnly". */
  readonly bandLayout?: VerticalBandLayoutValue;
  /** Vertical detail band: print the records from right to left; the vertical header band then sits at the right end and the vertical total band at the left end. (DevExpress follows the report's right-to-left setting.) */
  readonly rightToLeft?: boolean;
};

/** An immutable verticalDetail band under construction. */
export class VerticalDetailBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('verticalDetail', members);
  }

  /** Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  public oddStyleName(value: string): this {
    return this.set('oddStyleName', value);
  }

  /** Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
  public evenStyleName(value: string): this {
    return this.set('evenStyleName', value);
  }

  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  public filter(value: string): this {
    return this.set('filter', value);
  }

  /** Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  public sortFields(value: readonly ReportSortField[]): this {
    return this.set('sortFields', value);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }

  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  public width(value: number): this {
    return this.set('width', value);
  }

  /** Vertical detail band: whether records that do not fit across the page continue on the next page or in a strip below on the same page. Default: "acrossOnly". */
  public bandLayout(value: VerticalBandLayoutValue): this {
    return this.set('bandLayout', value);
  }

  /** Vertical detail band: print the records from right to left; the vertical header band then sits at the right end and the vertical total band at the left end. (DevExpress follows the report's right-to-left setting.) */
  public rightToLeft(value: boolean): this {
    return this.set('rightToLeft', value);
  }
}

/** What `band.verticalTotal(...)` accepts. */
export type ReportVerticalTotalBandInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  readonly elements: readonly (ElementDraft | ReportElement)[];
  /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
  readonly accessibleDescription?: string;
  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  readonly subBands?: readonly (BandDraft | ReportBand)[];
  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  readonly width: number;
};

/** An immutable verticalTotal band under construction. */
export class VerticalTotalBandDraft extends BandDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('verticalTotal', members);
  }

  /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
  public subBands(value: readonly (BandDraft | ReportBand)[]): this {
    return this.set('subBands', value);
  }

  /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
  public width(value: number): this {
    return this.set('width', value);
  }
}

/** Any Band draft. */
export type BandDraft = ReportHeaderBandDraft | ReportFooterBandDraft | PageHeaderBandDraft | PageFooterBandDraft | GroupHeaderBandDraft | GroupFooterBandDraft | DetailBandDraft | DetailReportBandDraft | SubBandBandDraft | VerticalHeaderBandDraft | VerticalDetailBandDraft | VerticalTotalBandDraft;

/** Setters of the members every Element carries. */
export abstract class ElementDraftBase extends Draft {
  /**
   * @param kind The ElementKind wire value.
   * @param members The members written so far.
   */
  protected constructor(kind: ElementKindValue, members: Readonly<Record<string, unknown>>) {
    super(members, 'element', kind);
  }

  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  public id(value: string): this {
    return this.set('id', value);
  }

  /** Position and size inside the band or page, in points. Open the row to edit each side. */
  public frame(value: ReportFrame): this {
    return this.set('frame', value);
  }

  /** Expression over the report data; the element prints only when it is true. Empty means always. Flags: EXPRESSION. */
  public visibleWhen(value: string): this {
    return this.set('visibleWhen', value);
  }

  /** Stacking order among the elements of the same container: a higher value paints on top. Range 0 to 4294967295. */
  public zIndex(value: number): this {
    return this.set('zIndex', value);
  }

  /** A locked element cannot be moved, resized or rotated on the canvas until it is unlocked. */
  public locked(value: boolean): this {
    return this.set('locked', value);
  }

  /** What happens to content that does not fit the frame: refuse the render, or clip it at the frame. Default: "refuse". */
  public overflow(value: OverflowBehaviorValue): this {
    return this.set('overflow', value);
  }

  /** The border drawn around the frame. Open the row to set its style, colour, width and visibility. */
  public border(value: ReportBorder): this {
    return this.set('border', value);
  }

  /** Overrides border on the top edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
  public borderTop(value: ReportBorder): this {
    return this.set('borderTop', value);
  }

  /** Overrides border on the right edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
  public borderRight(value: ReportBorder): this {
    return this.set('borderRight', value);
  }

  /** Overrides border on the bottom edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
  public borderBottom(value: ReportBorder): this {
    return this.set('borderBottom', value);
  }

  /** Overrides border on the left edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
  public borderLeft(value: ReportBorder): this {
    return this.set('borderLeft', value);
  }

  /** The style of the style sheet this element applies. Flags: REF. */
  public styleName(value: string): this {
    return this.set('styleName', value);
  }

  /** Which properties the style wins over this element's own values. */
  public stylePriority(value: ReportStylePriority): this {
    return this.set('stylePriority', value);
  }

  /** Appearance properties set by expression. */
  public expressionBindings(value: readonly ReportExpressionBinding[]): this {
    return this.set('expressionBindings', value);
  }

  /** Formatting rules this element applies, in order: the last rule that is true wins (DevExpress XRControl.FormattingRules). On a table the rules are evaluated per record and style that record's cells. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
  public formattingRules(value: readonly ReportFormattingRuleRef[]): this {
    return this.set('formattingRules', value);
  }

  /** The name a bookmark parent refers to, unique across the whole template (DevExpress XRControl.Name). An element that prints once per record is reached at its first print. */
  public name(value: string): this {
    return this.set('name', value);
  }

  /** The text of this element's entry in the table of contents (DevExpress XRControl.Bookmark). Data-driven through expressionBindings. */
  public bookmark(value: string): this {
    return this.set('bookmark', value);
  }

  /** The name of the element whose bookmark is this bookmark's parent; absent attaches it to the root (DevExpress XRControl.BookmarkParent). Flags: REF. */
  public bookmarkParent(value: string): this {
    return this.set('bookmarkParent', value);
  }

  /** Where a click goes (DevExpress NavigateUrl): an http, https or mailto URL, or with target _self the name of an element of this report. Data-driven through expressionBindings. */
  public navigateUrl(value: string): this {
    return this.set('navigateUrl', value);
  }

  /** The window or frame the link opens in (DevExpress Target): _self links to an element of this report, so navigateUrl is that element's name; absent, _blank, _parent, _search, _top or a frame name link to an address outside the report. A document has no frames, so only _self changes what is written. */
  public target(value: string): this {
    return this.set('target', value);
  }

  /** What a screen reader reads for the element: the alternative text of a figure (DevExpress AccessibleDescription). Data-driven through expressionBindings. */
  public accessibleDescription(value: string): this {
    return this.set('accessibleDescription', value);
  }

  /** The meaning of the element in a tagged PDF (DevExpress AccessibleRole); decorative leaves it out of the document structure. Default: "default". */
  public accessibleRole(value: AccessibleRoleValue): this {
    return this.set('accessibleRole', value);
  }
}

/** What `el.text(...)` accepts. */
export type ReportTextElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable text element under construction. */
export class TextElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('text', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  public text(value: string): this {
    return this.set('text', value);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  public font(value: string): this {
    return this.set('font', value);
  }

  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  public size(value: number): this {
    return this.set('size', value);
  }

  /** Bold weight. */
  public bold(value: boolean): this {
    return this.set('bold', value);
  }

  /** Italic style. */
  public italic(value: boolean): this {
    return this.set('italic', value);
  }

  /** Underlined text. */
  public underline(value: boolean): this {
    return this.set('underline', value);
  }

  /** Struck-through text. */
  public strikethrough(value: boolean): this {
    return this.set('strikethrough', value);
  }

  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  public textDirection(value: TextDirectionValue): this {
    return this.set('textDirection', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  public lineSpacing(value: number): this {
    return this.set('lineSpacing', value);
  }

  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  public verticalAlign(value: VerticalAlignValue): this {
    return this.set('verticalAlign', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  public align(value: TextAlignValue): this {
    return this.set('align', value);
  }

  /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
  public wrap(value: boolean): this {
    return this.set('wrap', value);
  }

  /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
  public maxLines(value: number): this {
    return this.set('maxLines', value);
  }

  /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
  public trimming(value: TextTrimmingValue): this {
    return this.set('trimming', value);
  }

  /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
  public textFit(value: TextFitValue): this {
    return this.set('textFit', value);
  }

  /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  public minSize(value: number): this {
    return this.set('minSize', value);
  }

  /** Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING. */
  public format(value: string): this {
    return this.set('format', value);
  }

  /** The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format. */
  public xlsxFormat(value: string): this {
    return this.set('xlsxFormat', value);
  }

  /** Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText). */
  public nullValueText(value: string): this {
    return this.set('nullValueText', value);
  }

  /** Region and null handling for the summary.* calls in this element's expression (DevExpress XRSummary). */
  public summary(value: ReportSummary): this {
    return this.set('summary', value);
  }

  /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
  public processDuplicates(value: ProcessDuplicatesModeValue): this {
    return this.set('processDuplicates', value);
  }

  /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
  public processDuplicatesTarget(value: ProcessDuplicatesTargetValue): this {
    return this.set('processDuplicatesTarget', value);
  }

  /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
  public tag(value: string): this {
    return this.set('tag', value);
  }

  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  public canGrow(value: boolean): this {
    return this.set('canGrow', value);
  }

  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  public canShrink(value: boolean): this {
    return this.set('canShrink', value);
  }

  /** Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true. */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
  public autoWidth(value: boolean): this {
    return this.set('autoWidth', value);
  }
}

/** What `el.richText(...)` accepts. */
export type ReportRichTextElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable richText element under construction. */
export class RichTextElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('richText', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** The styled runs of a rich-text element, in print order. At least 1 item(s) when kind=richText. */
  public spans(value: readonly ReportSpan[]): this {
    return this.set('spans', value);
  }

  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  public textDirection(value: TextDirectionValue): this {
    return this.set('textDirection', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  public lineSpacing(value: number): this {
    return this.set('lineSpacing', value);
  }

  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  public verticalAlign(value: VerticalAlignValue): this {
    return this.set('verticalAlign', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  public align(value: TextAlignValue): this {
    return this.set('align', value);
  }

  /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
  public wrap(value: boolean): this {
    return this.set('wrap', value);
  }

  /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
  public maxLines(value: number): this {
    return this.set('maxLines', value);
  }

  /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
  public trimming(value: TextTrimmingValue): this {
    return this.set('trimming', value);
  }

  /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
  public textFit(value: TextFitValue): this {
    return this.set('textFit', value);
  }

  /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  public minSize(value: number): this {
    return this.set('minSize', value);
  }

  /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
  public processDuplicates(value: ProcessDuplicatesModeValue): this {
    return this.set('processDuplicates', value);
  }

  /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
  public processDuplicatesTarget(value: ProcessDuplicatesTargetValue): this {
    return this.set('processDuplicatesTarget', value);
  }

  /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
  public tag(value: string): this {
    return this.set('tag', value);
  }

  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  public canGrow(value: boolean): this {
    return this.set('canGrow', value);
  }

  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  public canShrink(value: boolean): this {
    return this.set('canShrink', value);
  }

  /** Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true. */
  public keepTogether(value: boolean): this {
    return this.set('keepTogether', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }
}

/** What `el.image(...)` accepts. */
export type ReportImageElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable image element under construction. */
export class ImageElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('image', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
  public assetId(value: string): this {
    return this.set('assetId', value);
  }

  /** How the image is scaled into its frame. Default: "fill". */
  public fit(value: ImageFitValue): this {
    return this.set('fit', value);
  }

  /** Where the image sits inside its frame when it does not fill it. Default: "center". */
  public anchor(value: ImageAnchorValue): this {
    return this.set('anchor', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
  public processDuplicates(value: ProcessDuplicatesModeValue): this {
    return this.set('processDuplicates', value);
  }

  /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
  public processDuplicatesTarget(value: ProcessDuplicatesTargetValue): this {
    return this.set('processDuplicatesTarget', value);
  }

  /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
  public tag(value: string): this {
    return this.set('tag', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }
}

/** What `el.shape(...)` accepts. */
export type ReportShapeElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable shape element under construction. */
export class ShapeElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('shape', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** The shape drawn in the frame. */
  public shape(value: ShapeKindValue): this {
    return this.set('shape', value);
  }

  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  public thickness(value: number): this {
    return this.set('thickness', value);
  }

  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  public style(value: StrokeStyleValue): this {
    return this.set('style', value);
  }

  /** Colour the inside of a shape or path is filled with. Absent means no fill. */
  public fill(value: string): this {
    return this.set('fill', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Number of sides of a polygon. Default: 6. Range 3 to 64 when kind=shape. */
  public sides(value: number): this {
    return this.set('sides', value);
  }

  /** Height of the arrow head as a percentage of the frame height, 0 to 100. Default: 50. Range 0 to 100 when kind=shape. */
  public arrowHeight(value: number): this {
    return this.set('arrowHeight', value);
  }

  /** Width of the arrow shaft as a percentage of the frame width, 0 to 100. Default: 50. Range 0 to 100 when kind=shape. */
  public arrowWidth(value: number): this {
    return this.set('arrowWidth', value);
  }

  /** Length of a brace's tip, or of both tips of a bracket, as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape. */
  public tipLength(value: number): this {
    return this.set('tipLength', value);
  }

  /** Length of both tails of a brace as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape. */
  public tailLength(value: number): this {
    return this.set('tailLength', value);
  }

  /** Thickness of the horizontal bar of a cross as a percentage of the frame height, 0 to 100. Default: 33. Range 0 to 100 when kind=shape. */
  public horizontalLineWidth(value: number): this {
    return this.set('horizontalLineWidth', value);
  }

  /** Thickness of the vertical bar of a cross as a percentage of the frame width, 0 to 100. Default: 33. Range 0 to 100 when kind=shape. */
  public verticalLineWidth(value: number): this {
    return this.set('verticalLineWidth', value);
  }

  /** Number of points of a star. Default: 5. Range 3 to 64 when kind=shape. */
  public starPoints(value: number): this {
    return this.set('starPoints', value);
  }

  /** How deep the notch between two star points goes, as a percentage of the outer radius, 0 to 100. Default: 60. Range 0 to 100 when kind=shape. */
  public concavity(value: number): this {
    return this.set('concavity', value);
  }

  /** Roundness of the corners of an arrow, brace, cross, polygon or star, 0 (sharp) to 100. Default: 0. Range 0 to 100 when kind=shape. */
  public fillet(value: number): this {
    return this.set('fillet', value);
  }
}

/** What `el.line(...)` accepts. */
export type ReportLineElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable line element under construction. */
export class LineElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('line', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** Which line is drawn inside the frame: horizontal or vertical through its middle, or one of the two corner-to-corner slants. Default: "horizontal". */
  public direction(value: LineDirectionValue): this {
    return this.set('direction', value);
  }

  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  public thickness(value: number): this {
    return this.set('thickness', value);
  }

  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  public style(value: StrokeStyleValue): this {
    return this.set('style', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }
}

/** What `el.path(...)` accepts. */
export type ReportPathElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable path element under construction. */
export class PathElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('path', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  public thickness(value: number): this {
    return this.set('thickness', value);
  }

  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  public style(value: StrokeStyleValue): this {
    return this.set('style', value);
  }

  /** The path to draw, in SVG path syntax, in the frame's own coordinates. */
  public pathData(value: string): this {
    return this.set('pathData', value);
  }

  /** Colour the inside of a shape or path is filled with. Absent means no fill. */
  public fill(value: string): this {
    return this.set('fill', value);
  }

  /** Which winding rule decides what is inside a path's fill: nonzero (the default) or evenodd. Default: "nonzero". */
  public fillRule(value: FillRuleValue): this {
    return this.set('fillRule', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }
}

/** What `el.group(...)` accepts. */
export type ReportGroupElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  readonly cornerRadius?: number;
  /** The elements grouped inside this group; their frames are relative to the group. At least 1 item(s) when kind=group. Nesting depth limited by MAX_REPORT_TEMPLATE_GROUP_DEPTH when kind=group. */
  readonly children: readonly (ElementDraft | ReportElement)[];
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

/** An immutable group element under construction. */
export class GroupElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('group', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** The elements grouped inside this group; their frames are relative to the group. At least 1 item(s) when kind=group. Nesting depth limited by MAX_REPORT_TEMPLATE_GROUP_DEPTH when kind=group. */
  public children(value: readonly (ElementDraft | ReportElement)[]): this {
    return this.set('children', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  public canGrow(value: boolean): this {
    return this.set('canGrow', value);
  }

  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  public canShrink(value: boolean): this {
    return this.set('canShrink', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }
}

/** What `el.table(...)` accepts. */
export type ReportTableElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable table element under construction. */
export class TableElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('table', members);
  }

  /** Table: style of the odd rows (DevExpress OddStyleName; the first row is EVEN, decision 2.4). Flags: REF. */
  public oddStyleName(value: string): this {
    return this.set('oddStyleName', value);
  }

  /** Table: style of the even rows. Flags: REF. */
  public evenStyleName(value: string): this {
    return this.set('evenStyleName', value);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  public dataSource(value: string): this {
    return this.set('dataSource', value);
  }

  /** The columns of the table, in print order. At least 1 item(s) when kind=table. */
  public columns(value: readonly ReportTableColumn[]): this {
    return this.set('columns', value);
  }

  /** Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab. */
  public cellPadding(value: number): this {
    return this.set('cellPadding', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  public filter(value: string): this {
    return this.set('filter', value);
  }

  /** Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  public sortFields(value: readonly ReportSortField[]): this {
    return this.set('sortFields', value);
  }

  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  public canGrow(value: boolean): this {
    return this.set('canGrow', value);
  }

  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  public canShrink(value: boolean): this {
    return this.set('canShrink', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab. */
  public rowHeight(value: number): this {
    return this.set('rowHeight', value);
  }

  /** Whether the header row prints again at the top of every page the table continues onto. Default: true. */
  public repeatHeader(value: boolean): this {
    return this.set('repeatHeader', value);
  }

  /** Static rows printed above the data, repeating with repeatHeader. Absent: one header row from the columns' header members, as before. At most MAX_REPORT_TABLE_STATIC_ROWS items. */
  public headerRows(value: readonly ReportTableRow[]): this {
    return this.set('headerRows', value);
  }

  /** Static rows printed once, after the last data row. Their cells' summary.* calls total the table's rows. At most MAX_REPORT_TABLE_STATIC_ROWS items. */
  public totalRows(value: readonly ReportTableRow[]): this {
    return this.set('totalRows', value);
  }
}

/** What `el.chart(...)` accepts. */
export type ReportChartElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable chart element under construction. */
export class ChartElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('chart', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  public dataSource(value: string): this {
    return this.set('dataSource', value);
  }

  /** The chart drawn from the series. */
  public chartKind(value: ChartKindValue): this {
    return this.set('chartKind', value);
  }

  /** The data series the chart draws, each with an expression per row. At least 1 item(s) when kind=chart. */
  public series(value: readonly ReportChartSeries[]): this {
    return this.set('series', value);
  }

  /** Where the legend sits relative to the plot. Default: "bottom". */
  public legendPosition(value: LegendPositionValue): this {
    return this.set('legendPosition', value);
  }

  /** How the legend is aligned along its side. Default: "left". */
  public legendAlign(value: LegendAlignValue): this {
    return this.set('legendAlign', value);
  }

  /** The border drawn around the legend. */
  public legendBorder(value: ReportBorder): this {
    return this.set('legendBorder', value);
  }

  /** Space between the plot and the legend, in points. Default: 6. Range 0 to inf when kind=chart. */
  public legendGap(value: number): this {
    return this.set('legendGap', value);
  }

  /** Space inside the legend's border, in points. Default: 5. Range 0 to inf when kind=chart. */
  public legendPadding(value: number): this {
    return this.set('legendPadding', value);
  }

  /** What happens when the legend does not fit its side. Default: "ellipsis". */
  public legendOverflow(value: LegendOverflowValue): this {
    return this.set('legendOverflow', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  public filter(value: string): this {
    return this.set('filter', value);
  }

  /** Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  public sortFields(value: readonly ReportSortField[]): this {
    return this.set('sortFields', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Titles docked to the chart's edges, in order (DevExpress Titles). At most MAX_REPORT_CHART_TITLES items. */
  public titles(value: readonly ReportChartTitle[]): this {
    return this.set('titles', value);
  }

  /** Title, range and grid lines of the category axis (DevExpress AxisX). */
  public categoryAxis(value: ReportChartAxis): this {
    return this.set('categoryAxis', value);
  }

  /** Title, range and grid lines of the value axis (DevExpress AxisY). */
  public valueAxis(value: ReportChartAxis): this {
    return this.set('valueAxis', value);
  }

  /** Colours handed to series and slices in order, replacing the engine's six; a series or slice past the last takes the muted ink as before (DevExpress custom palette). At most MAX_REPORT_CHART_PALETTE items. */
  public palette(value: readonly ReportPaletteEntry[]): this {
    return this.set('palette', value);
  }

  /** Expression over each row whose value names the series the row belongs to: one series is generated per distinct value (DevExpress SeriesDataMember). Flags: EXPRESSION. */
  public seriesBy(value: string): this {
    return this.set('seriesBy', value);
  }

  /** How each generated series is drawn and named. */
  public seriesTemplate(value: ReportSeriesTemplate): this {
    return this.set('seriesTemplate', value);
  }

  /** Order of the generated series by name; none keeps the order of first appearance (DevExpress SeriesSorting). Default: "none". */
  public seriesSorting(value: SortOrderValue): this {
    return this.set('seriesSorting', value);
  }

  /** A named palette whose colours go to the series and slices in order (DevExpress PaletteName). Absent: the engine's own six, which is the palette named default. A custom palette and a named one are alternatives. Default: "default". */
  public paletteName(value: ChartPaletteNameValue): this {
    return this.set('paletteName', value);
  }
}

/** What `el.barcode(...)` accepts. */
export type ReportBarcodeElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable barcode element under construction. */
export class BarcodeElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('barcode', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  public text(value: string): this {
    return this.set('text', value);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  public font(value: string): this {
    return this.set('font', value);
  }

  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  public size(value: number): this {
    return this.set('size', value);
  }

  /** Bold weight. */
  public bold(value: boolean): this {
    return this.set('bold', value);
  }

  /** Italic style. */
  public italic(value: boolean): this {
    return this.set('italic', value);
  }

  /** Where the image sits inside its frame when it does not fill it. Default: "center". */
  public anchor(value: ImageAnchorValue): this {
    return this.set('anchor', value);
  }

  /** The symbology the value is encoded in. */
  public barcodeKind(value: BarcodeKindValue): this {
    return this.set('barcodeKind', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  public verticalAlign(value: VerticalAlignValue): this {
    return this.set('verticalAlign', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  public align(value: TextAlignValue): this {
    return this.set('align', value);
  }

  /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
  public processDuplicates(value: ProcessDuplicatesModeValue): this {
    return this.set('processDuplicates', value);
  }

  /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
  public processDuplicatesTarget(value: ProcessDuplicatesTargetValue): this {
    return this.set('processDuplicatesTarget', value);
  }

  /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
  public tag(value: string): this {
    return this.set('tag', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Print the value under the symbol, in the barcode's font (DevExpress ShowText). Default: true. */
  public showText(value: boolean): this {
    return this.set('showText', value);
  }

  /** Width in points of the narrowest bar or space (DevExpress Module). Absent: the symbol is sized to fill the frame. Greater than zero when kind=barcode. */
  public moduleWidth(value: number): this {
    return this.set('moduleWidth', value);
  }

  /** Error-correction level of a QR symbol. Default: "auto". */
  public qrErrorCorrection(value: QrErrorCorrectionValue): this {
    return this.set('qrErrorCorrection', value);
  }

  /** Check-digit scheme appended to the payload of a symbology that defines one. Default: "none". */
  public checkDigit(value: CheckDigitValue): this {
    return this.set('checkDigit', value);
  }

  /** Encode the text as Code 39 Extended or Code 93 Extended: every ASCII character becomes one or two symbols through the base symbology's published shift table, and the caption stays the text as written. Meaningful only on a Code 39 or Code 93 symbol. */
  public fullAscii(value: boolean): this {
    return this.set('fullAscii', value);
  }

  /** Makes this QR symbol a payment code: its payload is built from these fields (EPC069-12, error-correction level M) instead of from text or expression. */
  public payment(value: ReportPayment): this {
    return this.set('payment', value);
  }

  /** Makes this GS1 Composite symbol carry a 2D component: the component type and the GS1 element string it encodes. The element's own text or expression is the GS1-128 linear component. */
  public composite(value: ReportComposite): this {
    return this.set('composite', value);
  }

  /** Makes this Code 39 symbol a Pharmazentralnummer: its payload is built from the number and the chosen PZN form instead of from text or expression, with the leading minus sign and the modulo-11 check digit added. */
  public pzn(value: ReportPzn): this {
    return this.set('pzn', value);
  }

  /** Makes this Code 39 symbol a Vehicle Identification Number: the number is validated against ISO 3779 instead of being taken as free text, and its position-9 check character can be verified. */
  public vin(value: ReportVin): this {
    return this.set('vin', value);
  }

  /** Makes this EAN-13 symbol a publication number: its payload is built from the number and its form instead of from text or expression, and its caption is printed with the hyphens the official ranges place. */
  public publication(value: ReportPublication): this {
    return this.set('publication', value);
  }

  /** Makes this Interleaved 2 of 5 symbol a Deutsche Post Identcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added. */
  public identcode(value: ReportIdentcode): this {
    return this.set('identcode', value);
  }

  /** Makes this Interleaved 2 of 5 symbol a Deutsche Post Leitcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added. */
  public leitcode(value: ReportLeitcode): this {
    return this.set('leitcode', value);
  }

  /** Makes this GS1-128 symbol a Serial Shipping Container Code: its payload is built from the number instead of from text or expression, as AI (00) and the eighteen digits with the GS1 modulo-10 check digit added. */
  public sscc(value: ReportSscc): this {
    return this.set('sscc', value);
  }

  /** Makes this POSTNET symbol a CEPNet: its payload is the eight-digit CEP instead of text or expression, and Correios' modulo-10 check digit is added by the POSTNET encoder. */
  public cepnet(value: ReportCepnet): this {
    return this.set('cepnet', value);
  }

  /** Makes this symbol an HIBC Primary Data Structure: its payload is built from the LIC, PCN and U/M instead of from text or expression, with the modulo-43 check character added. */
  public hibc(value: ReportHibc): this {
    return this.set('hibc', value);
  }

  /** Makes this QR Code or Data Matrix a GS1 Digital Link: its payload is the URI built from the base URL and the GS1 element string, not from text or expression. */
  public gs1DigitalLink(value: ReportGs1DigitalLink): this {
    return this.set('gs1DigitalLink', value);
  }

  /** Makes this Code 128 symbol a Swiss Post PostPac item barcode: its payload is 99, the franking licence and the item number instead of text or expression, drawn in character set C with the encoder's modulo-103 check digit. */
  public postpac(value: ReportPostPac): this {
    return this.set('postpac', value);
  }

  /** Makes this Swiss QR Code a Swiss QR-bill: its payload is the 31-element Swiss Payments Code built from these fields instead of text or expression. */
  public swissQrBill(value: ReportSwissQrBill): this {
    return this.set('swissQrBill', value);
  }
}

/** What `el.pageNumber(...)` accepts. */
export type ReportPageNumberElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable pageNumber element under construction. */
export class PageNumberElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('pageNumber', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  public text(value: string): this {
    return this.set('text', value);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  public font(value: string): this {
    return this.set('font', value);
  }

  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  public size(value: number): this {
    return this.set('size', value);
  }

  /** Bold weight. */
  public bold(value: boolean): this {
    return this.set('bold', value);
  }

  /** Italic style. */
  public italic(value: boolean): this {
    return this.set('italic', value);
  }

  /** Underlined text. */
  public underline(value: boolean): this {
    return this.set('underline', value);
  }

  /** Struck-through text. */
  public strikethrough(value: boolean): this {
    return this.set('strikethrough', value);
  }

  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  public textDirection(value: TextDirectionValue): this {
    return this.set('textDirection', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  public lineSpacing(value: number): this {
    return this.set('lineSpacing', value);
  }

  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  public verticalAlign(value: VerticalAlignValue): this {
    return this.set('verticalAlign', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  public align(value: TextAlignValue): this {
    return this.set('align', value);
  }

  /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
  public wrap(value: boolean): this {
    return this.set('wrap', value);
  }

  /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
  public maxLines(value: number): this {
    return this.set('maxLines', value);
  }

  /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
  public trimming(value: TextTrimmingValue): this {
    return this.set('trimming', value);
  }

  /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
  public textFit(value: TextFitValue): this {
    return this.set('textFit', value);
  }

  /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  public minSize(value: number): this {
    return this.set('minSize', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
  public autoWidth(value: boolean): this {
    return this.set('autoWidth', value);
  }

  /** The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295. */
  public startPageNumber(value: number): this {
    return this.set('startPageNumber', value);
  }

  /** A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF. */
  public runningBand(value: string): this {
    return this.set('runningBand', value);
  }
}

/** What `el.pageCount(...)` accepts. */
export type ReportPageCountElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable pageCount element under construction. */
export class PageCountElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('pageCount', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  public text(value: string): this {
    return this.set('text', value);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  public font(value: string): this {
    return this.set('font', value);
  }

  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  public size(value: number): this {
    return this.set('size', value);
  }

  /** Bold weight. */
  public bold(value: boolean): this {
    return this.set('bold', value);
  }

  /** Italic style. */
  public italic(value: boolean): this {
    return this.set('italic', value);
  }

  /** Underlined text. */
  public underline(value: boolean): this {
    return this.set('underline', value);
  }

  /** Struck-through text. */
  public strikethrough(value: boolean): this {
    return this.set('strikethrough', value);
  }

  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  public textDirection(value: TextDirectionValue): this {
    return this.set('textDirection', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  public lineSpacing(value: number): this {
    return this.set('lineSpacing', value);
  }

  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  public verticalAlign(value: VerticalAlignValue): this {
    return this.set('verticalAlign', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  public align(value: TextAlignValue): this {
    return this.set('align', value);
  }

  /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
  public wrap(value: boolean): this {
    return this.set('wrap', value);
  }

  /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
  public maxLines(value: number): this {
    return this.set('maxLines', value);
  }

  /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
  public trimming(value: TextTrimmingValue): this {
    return this.set('trimming', value);
  }

  /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
  public textFit(value: TextFitValue): this {
    return this.set('textFit', value);
  }

  /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
  public minSize(value: number): this {
    return this.set('minSize', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
  public autoWidth(value: boolean): this {
    return this.set('autoWidth', value);
  }

  /** The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295. */
  public startPageNumber(value: number): this {
    return this.set('startPageNumber', value);
  }

  /** A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF. */
  public runningBand(value: string): this {
    return this.set('runningBand', value);
  }
}

/** What `el.note(...)` accepts. */
export type ReportNoteElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  readonly text: string;
};

/** An immutable note element under construction. */
export class NoteElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('note', members);
  }

  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  public text(value: string): this {
    return this.set('text', value);
  }
}

/** What `el.subreport(...)` accepts. */
export type ReportSubreportElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable subreport element under construction. */
export class SubreportElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('subreport', members);
  }

  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  public canGrow(value: boolean): this {
    return this.set('canGrow', value);
  }

  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  public canShrink(value: boolean): this {
    return this.set('canShrink', value);
  }

  /** Name of the report this element prints, resolved by the host when the report is rendered. It is not embedded in this template. */
  public reportRef(value: string): this {
    return this.set('reportRef', value);
  }

  /** The values handed to the subreport: each name becomes a root identifier of the subreport's data, evaluated in the scope of the band that holds this element. */
  public parameters(value: readonly ReportParameterBinding[]): this {
    return this.set('parameters', value);
  }

  /** Whether the subreport prints on pages of its own, with its own page size, instead of flowing into this report's pages. */
  public generateOwnPages(value: boolean): this {
    return this.set('generateOwnPages', value);
  }
}

/** What `el.crossBandLine(...)` accepts. */
export type ReportCrossBandLineElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable crossBandLine element under construction. */
export class CrossBandLineElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('crossBandLine', members);
  }

  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  public thickness(value: number): this {
    return this.set('thickness', value);
  }

  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  public style(value: StrokeStyleValue): this {
    return this.set('style', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** The band the line or box starts in, by id. Flags: REF. */
  public startBand(value: string): this {
    return this.set('startBand', value);
  }

  /** The band the line or box ends in, by id. Flags: REF. */
  public endBand(value: string): this {
    return this.set('endBand', value);
  }

  /** Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE. */
  public startOffset(value: number): this {
    return this.set('startOffset', value);
  }

  /** Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE. */
  public endOffset(value: number): this {
    return this.set('endOffset', value);
  }
}

/** What `el.crossBandBox(...)` accepts. */
export type ReportCrossBandBoxElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable crossBandBox element under construction. */
export class CrossBandBoxElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('crossBandBox', members);
  }

  /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
  public thickness(value: number): this {
    return this.set('thickness', value);
  }

  /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
  public style(value: StrokeStyleValue): this {
    return this.set('style', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** The band the line or box starts in, by id. Flags: REF. */
  public startBand(value: string): this {
    return this.set('startBand', value);
  }

  /** The band the line or box ends in, by id. Flags: REF. */
  public endBand(value: string): this {
    return this.set('endBand', value);
  }

  /** Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE. */
  public startOffset(value: number): this {
    return this.set('startOffset', value);
  }

  /** Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE. */
  public endOffset(value: number): this {
    return this.set('endOffset', value);
  }
}

/** What `el.checkbox(...)` accepts. */
export type ReportCheckboxElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable checkbox element under construction. */
export class CheckboxElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('checkbox', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  public text(value: string): this {
    return this.set('text', value);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  public font(value: string): this {
    return this.set('font', value);
  }

  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  public size(value: number): this {
    return this.set('size', value);
  }

  /** Bold weight. */
  public bold(value: boolean): this {
    return this.set('bold', value);
  }

  /** Italic style. */
  public italic(value: boolean): this {
    return this.set('italic', value);
  }

  /** Underlined text. */
  public underline(value: boolean): this {
    return this.set('underline', value);
  }

  /** Struck-through text. */
  public strikethrough(value: boolean): this {
    return this.set('strikethrough', value);
  }

  /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
  public textDirection(value: TextDirectionValue): this {
    return this.set('textDirection', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  public verticalAlign(value: VerticalAlignValue): this {
    return this.set('verticalAlign', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  public align(value: TextAlignValue): this {
    return this.set('align', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** The state the check box shows when it has no expression: unchecked, checked or indeterminate. Default: "unchecked". */
  public checkState(value: CheckStateValue): this {
    return this.set('checkState', value);
  }

  /** Expression over the report data whose result is the caption instead of text (DevExpress binds Text beside CheckBoxState). Flags: EXPRESSION. */
  public captionExpression(value: string): this {
    return this.set('captionExpression', value);
  }

  /** The predefined glyph the states are drawn with. Default: "standardBox1". */
  public glyphStyle(value: GlyphStyleValue): this {
    return this.set('glyphStyle', value);
  }

  /** Where the glyph sits in the frame; the caption takes the rest. Default: "start". */
  public glyphAlignment(value: GlyphAlignmentValue): this {
    return this.set('glyphAlignment', value);
  }

  /** Width and height of the glyph in points. Absent: a square the height of one line of the caption's font. */
  public glyphSize(value: ReportSize): this {
    return this.set('glyphSize', value);
  }

  /** A glyph image for each state, replacing glyphStyle for the states it names. */
  public customGlyphs(value: ReportCheckboxGlyphs): this {
    return this.set('customGlyphs', value);
  }
}

/** What `el.pageBreak(...)` accepts. */
export type ReportPageBreakElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable pageBreak element under construction. */
export class PageBreakElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('pageBreak', members);
  }

}

/** What `el.tableOfContents(...)` accepts. */
export type ReportTableOfContentsElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  /** The title printed above the entries. Absent: no title. */
  readonly tocTitle?: ReportTocTitle;
  /** How entries print that have no level of their own (DevExpress LevelDefault). */
  readonly levelDefault?: ReportTocLevel;
  /** How the entries of nesting level 1, 2, ... print, in order; a level the list does not reach uses levelDefault. At most MAX_REPORT_TOC_LEVELS items. */
  readonly levels?: readonly ReportTocLevel[];
  /** The deepest nesting level listed. Absent: no limit (DevExpress 0). Range 1 to 4294967295. */
  readonly maxNestingLevel?: number;
};

/** An immutable tableOfContents element under construction. */
export class TableOfContentsElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('tableOfContents', members);
  }

  /** The title printed above the entries. Absent: no title. */
  public tocTitle(value: ReportTocTitle): this {
    return this.set('tocTitle', value);
  }

  /** How entries print that have no level of their own (DevExpress LevelDefault). */
  public levelDefault(value: ReportTocLevel): this {
    return this.set('levelDefault', value);
  }

  /** How the entries of nesting level 1, 2, ... print, in order; a level the list does not reach uses levelDefault. At most MAX_REPORT_TOC_LEVELS items. */
  public levels(value: readonly ReportTocLevel[]): this {
    return this.set('levels', value);
  }

  /** The deepest nesting level listed. Absent: no limit (DevExpress 0). Range 1 to 4294967295. */
  public maxNestingLevel(value: number): this {
    return this.set('maxNestingLevel', value);
  }
}

/** What `el.crossTab(...)` accepts. */
export type ReportCrossTabElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable crossTab element under construction. */
export class CrossTabElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('crossTab', members);
  }

  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  public dataSource(value: string): this {
    return this.set('dataSource', value);
  }

  /** Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab. */
  public cellPadding(value: number): this {
    return this.set('cellPadding', value);
  }

  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  public filter(value: string): this {
    return this.set('filter', value);
  }

  /** Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab. */
  public rowHeight(value: number): this {
    return this.set('rowHeight', value);
  }

  /** The fields whose values become row headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items. */
  public rowFields(value: readonly ReportCrossTabField[]): this {
    return this.set('rowFields', value);
  }

  /** The fields whose values become column headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items. */
  public columnFields(value: readonly ReportCrossTabField[]): this {
    return this.set('columnFields', value);
  }

  /** The fields summarised where a row and a column meet. At least 1 item(s) when kind=crossTab. At most MAX_REPORT_CROSSTAB_FIELDS items. */
  public dataFields(value: readonly ReportCrossTabDataField[]): this {
    return this.set('dataFields', value);
  }

  /** Where totals and headers sit. */
  public crossTabLayout(value: ReportCrossTabLayout): this {
    return this.set('crossTabLayout', value);
  }

  /** How a cross-tab wider or taller than the page is cut. */
  public crossTabPrint(value: ReportCrossTabPrint): this {
    return this.set('crossTabPrint', value);
  }

  /** Print a total row for each outer row field value. Default: true. */
  public showRowTotals(value: boolean): this {
    return this.set('showRowTotals', value);
  }

  /** Print a total column for each outer column field value. Default: true. */
  public showColumnTotals(value: boolean): this {
    return this.set('showColumnTotals', value);
  }

  /** Print the grand total row. Default: true. */
  public showRowGrandTotals(value: boolean): this {
    return this.set('showRowGrandTotals', value);
  }

  /** Print the grand total column. Default: true. */
  public showColumnGrandTotals(value: boolean): this {
    return this.set('showColumnGrandTotals', value);
  }

  /** The text of a total header (the header of the total of one value of an outer field). Absent: Total (CROSSTAB_TOTAL_TEXT); empty prints an empty header. Default: "Total". Flags: EMPTY_OK. */
  public totalText(value: string): this {
    return this.set('totalText', value);
  }

  /** The text of a grand total header. Absent: Grand Total (CROSSTAB_GRAND_TOTAL_TEXT); empty prints an empty header. Default: "Grand Total". Flags: EMPTY_OK. */
  public grandTotalText(value: string): this {
    return this.set('grandTotalText', value);
  }

  /** Width in points of each row-header column. Default: 80. Greater than zero when kind=crossTab. */
  public rowHeaderWidth(value: number): this {
    return this.set('rowHeaderWidth', value);
  }

  /** Width in points of each data column. Default: 60. Greater than zero when kind=crossTab. */
  public columnWidth(value: number): this {
    return this.set('columnWidth', value);
  }

  /** Whether a data column follows the width of its content (DevExpress ColumnAutoWidthMode). Default: "none". */
  public columnAutoWidth(value: CrossTabAutoWidthValue): this {
    return this.set('columnAutoWidth', value);
  }

  /** Style of the header cells; absent: the element's styleName (DevExpress HeaderAreaStyle). Flags: REF. */
  public headerAreaStyleName(value: string): this {
    return this.set('headerAreaStyleName', value);
  }

  /** Style of the data cells; absent: the element's styleName. Flags: REF. */
  public dataAreaStyleName(value: string): this {
    return this.set('dataAreaStyleName', value);
  }

  /** Style of the total and grand total cells; absent: the element's styleName. Flags: REF. */
  public totalAreaStyleName(value: string): this {
    return this.set('totalAreaStyleName', value);
  }
}

/** What `el.sparkline(...)` accepts. */
export type ReportSparklineElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable sparkline element under construction. */
export class SparklineElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('sparkline', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
  public dataSource(value: string): this {
    return this.set('dataSource', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
  public filter(value: string): this {
    return this.set('filter', value);
  }

  /** Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
  public sortFields(value: readonly ReportSortField[]): this {
    return this.set('sortFields', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** How the sparkline draws its values. */
  public sparkline(value: ReportSparkline): this {
    return this.set('sparkline', value);
  }

  /** Expression over each row of dataSource whose result is one point (DevExpress ValueMember). Required on a sparkline. Flags: EXPRESSION. */
  public valueExpression(value: string): this {
    return this.set('valueExpression', value);
  }
}

/** What `el.characterComb(...)` accepts. */
export type ReportCharacterCombElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable characterComb element under construction. */
export class CharacterCombElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('characterComb', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  public text(value: string): this {
    return this.set('text', value);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
  public font(value: string): this {
    return this.set('font', value);
  }

  /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
  public size(value: number): this {
    return this.set('size', value);
  }

  /** Bold weight. */
  public bold(value: boolean): this {
    return this.set('bold', value);
  }

  /** Italic style. */
  public italic(value: boolean): this {
    return this.set('italic', value);
  }

  /** Underlined text. */
  public underline(value: boolean): this {
    return this.set('underline', value);
  }

  /** Struck-through text. */
  public strikethrough(value: boolean): this {
    return this.set('strikethrough', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
  public verticalAlign(value: VerticalAlignValue): this {
    return this.set('verticalAlign', value);
  }

  /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
  public align(value: TextAlignValue): this {
    return this.set('align', value);
  }

  /** Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING. */
  public format(value: string): this {
    return this.set('format', value);
  }

  /** The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format. */
  public xlsxFormat(value: string): this {
    return this.set('xlsxFormat', value);
  }

  /** Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText). */
  public nullValueText(value: string): this {
    return this.set('nullValueText', value);
  }

  /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
  public canGrow(value: boolean): this {
    return this.set('canGrow', value);
  }

  /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
  public canShrink(value: boolean): this {
    return this.set('canShrink', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
  public autoWidth(value: boolean): this {
    return this.set('autoWidth', value);
  }

  /** Whether the cell size follows the font. Default: "custom". */
  public cellSizeMode(value: CombSizeModeValue): this {
    return this.set('cellSizeMode', value);
  }

  /** Cell width in points; read when cellSizeMode is custom or autoHeight. Default: 14. Greater than zero when kind=characterComb. */
  public cellWidth(value: number): this {
    return this.set('cellWidth', value);
  }

  /** Cell height in points; read when cellSizeMode is custom or autoWidth. Default: 18. Greater than zero when kind=characterComb. */
  public cellHeight(value: number): this {
    return this.set('cellHeight', value);
  }

  /** Space between two cells of a row, in points. Default: 0. Range 0 to inf when kind=characterComb. */
  public cellHorizontalSpacing(value: number): this {
    return this.set('cellHorizontalSpacing', value);
  }

  /** Space between two rows of cells, in points. Default: 0. Range 0 to inf when kind=characterComb. */
  public cellVerticalSpacing(value: number): this {
    return this.set('cellVerticalSpacing', value);
  }
}

/** What `el.zipCode(...)` accepts. */
export type ReportZipCodeElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable zipCode element under construction. */
export class ZipCodeElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('zipCode', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
  public text(value: string): this {
    return this.set('text', value);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
  public color(value: string): this {
    return this.set('color', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** Stroke width in points of the segments the digits are drawn with. Default: 1. Greater than zero when kind=zipCode. */
  public segmentWidth(value: number): this {
    return this.set('segmentWidth', value);
  }
}

/** What `el.pdfContent(...)` accepts. */
export type ReportPdfContentElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable pdfContent element under construction. */
export class PdfContentElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('pdfContent', members);
  }

  /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
  public expression(value: string): this {
    return this.set('expression', value);
  }

  /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
  public assetId(value: string): this {
    return this.set('assetId', value);
  }

  /** Where the image sits inside its frame when it does not fill it. Default: "center". */
  public anchor(value: ImageAnchorValue): this {
    return this.set('anchor', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** The pages of the PDF to print, as 1,3-5,8- ; absent: every page (DevExpress PageRange). Flags: PAGE_RANGE. */
  public pageRange(value: string): this {
    return this.set('pageRange', value);
  }

  /** Embed the one selected page in the frame. Absent: print each selected page as a page of this report (DevExpress GenerateOwnPages, true by default, inverted so that absent is the default). */
  public embed(value: boolean): this {
    return this.set('embed', value);
  }
}

/** What `el.pdfSignature(...)` accepts. */
export type ReportPdfSignatureElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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

/** An immutable pdfSignature element under construction. */
export class PdfSignatureElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('pdfSignature', members);
  }

  /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
  public cornerRadius(value: number): this {
    return this.set('cornerRadius', value);
  }

  /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
  public background(value: string): this {
    return this.set('background', value);
  }

  /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
  public opacity(value: number): this {
    return this.set('opacity', value);
  }

  /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
  public padding(value: ReportPadding): this {
    return this.set('padding', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }

  /** What the signature field shows. */
  public signatureOptions(value: ReportSignatureOptions): this {
    return this.set('signatureOptions', value);
  }
}

/** What `el.model3d(...)` accepts. */
export type ReportModel3dElementInit = {
  /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
  readonly id?: string;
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
  /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
  readonly assetId: string;
  /** The image a model3d element shows in every output that cannot carry a 3D annotation, and under the annotation (drawn as page content) until it is activated, by the id declared under the template's assets. Flags: REF. */
  readonly posterAssetId: string;
  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  readonly anchorVertical?: VerticalAnchorValue;
  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  readonly anchorHorizontal?: HorizontalAnchorValue;
};

/** An immutable model3d element under construction. */
export class Model3dElementDraft extends ElementDraftBase {
  /** @param members The members written so far. */
  public constructor(members: Readonly<Record<string, unknown>>) {
    super('model3d', members);
  }

  /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
  public assetId(value: string): this {
    return this.set('assetId', value);
  }

  /** The image a model3d element shows in every output that cannot carry a 3D annotation, and under the annotation (drawn as page content) until it is activated, by the id declared under the template's assets. Flags: REF. */
  public posterAssetId(value: string): this {
    return this.set('posterAssetId', value);
  }

  /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
  public anchorVertical(value: VerticalAnchorValue): this {
    return this.set('anchorVertical', value);
  }

  /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
  public anchorHorizontal(value: HorizontalAnchorValue): this {
    return this.set('anchorHorizontal', value);
  }
}

/** Any Element draft. */
export type ElementDraft = TextElementDraft | RichTextElementDraft | ImageElementDraft | ShapeElementDraft | LineElementDraft | PathElementDraft | GroupElementDraft | TableElementDraft | ChartElementDraft | BarcodeElementDraft | PageNumberElementDraft | PageCountElementDraft | NoteElementDraft | SubreportElementDraft | CrossBandLineElementDraft | CrossBandBoxElementDraft | CheckboxElementDraft | PageBreakElementDraft | TableOfContentsElementDraft | CrossTabElementDraft | SparklineElementDraft | CharacterCombElementDraft | ZipCodeElementDraft | PdfContentElementDraft | PdfSignatureElementDraft | Model3dElementDraft;

/** Starts a Page draft from its members. */
export function page(init: ReportPageInit): PageDraft {
  return new PageDraft(init);
}

/** One helper per BandKind value: `band.reportHeader(...)`. */
export const band = Object.freeze({
  /** Report header band. */
  reportHeader(init: ReportReportHeaderBandInit): ReportHeaderBandDraft {
    return new ReportHeaderBandDraft(init);
  },
  /** Report footer band. */
  reportFooter(init: ReportReportFooterBandInit): ReportFooterBandDraft {
    return new ReportFooterBandDraft(init);
  },
  /** Page header band. */
  pageHeader(init: ReportPageHeaderBandInit): PageHeaderBandDraft {
    return new PageHeaderBandDraft(init);
  },
  /** Page footer band. */
  pageFooter(init: ReportPageFooterBandInit): PageFooterBandDraft {
    return new PageFooterBandDraft(init);
  },
  /** Group header band. */
  groupHeader(init: ReportGroupHeaderBandInit): GroupHeaderBandDraft {
    return new GroupHeaderBandDraft(init);
  },
  /** Group footer band. */
  groupFooter(init: ReportGroupFooterBandInit): GroupFooterBandDraft {
    return new GroupFooterBandDraft(init);
  },
  /** Repeating detail band. */
  detail(init: ReportDetailBandInit): DetailBandDraft {
    return new DetailBandDraft(init);
  },
  /** Master-detail: a nested set of bands printed once for each row of the band above it. */
  detailReport(init: ReportDetailReportBandInit): DetailReportBandDraft {
    return new DetailReportBandDraft(init);
  },
  /** A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility. */
  subBand(init: ReportSubBandBandInit): SubBandBandDraft {
    return new SubBandBandDraft(init);
  },
  /** Vertical report: the column before the records, such as the field names. */
  verticalHeader(init: ReportVerticalHeaderBandInit): VerticalHeaderBandDraft {
    return new VerticalHeaderBandDraft(init);
  },
  /** Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right. */
  verticalDetail(init: ReportVerticalDetailBandInit): VerticalDetailBandDraft {
    return new VerticalDetailBandDraft(init);
  },
  /** Vertical report: the column after the records, such as the totals. */
  verticalTotal(init: ReportVerticalTotalBandInit): VerticalTotalBandDraft {
    return new VerticalTotalBandDraft(init);
  },
});

/** One helper per ElementKind value: `el.text(...)`. */
export const el = Object.freeze({
  /** Plain or data-bound text element. */
  text(init: ReportTextElementInit): TextElementDraft {
    return new TextElementDraft(init);
  },
  /** Structured rich-text span element. */
  richText(init: ReportRichTextElementInit): RichTextElementDraft {
    return new RichTextElementDraft(init);
  },
  /** Image asset element. */
  image(init: ReportImageElementInit): ImageElementDraft {
    return new ImageElementDraft(init);
  },
  /** Shape element. */
  shape(init: ReportShapeElementInit): ShapeElementDraft {
    return new ShapeElementDraft(init);
  },
  /** Straight line element. */
  line(init: ReportLineElementInit): LineElementDraft {
    return new LineElementDraft(init);
  },
  /** SVG path element. */
  path(init: ReportPathElementInit): PathElementDraft {
    return new PathElementDraft(init);
  },
  /** Child-element group. */
  group(init: ReportGroupElementInit): GroupElementDraft {
    return new GroupElementDraft(init);
  },
  /** Data-bound table element. */
  table(init: ReportTableElementInit): TableElementDraft {
    return new TableElementDraft(init);
  },
  /** Declarative chart element. */
  chart(init: ReportChartElementInit): ChartElementDraft {
    return new ChartElementDraft(init);
  },
  /** Barcode element. */
  barcode(init: ReportBarcodeElementInit): BarcodeElementDraft {
    return new BarcodeElementDraft(init);
  },
  /** Current page number. */
  pageNumber(init: ReportPageNumberElementInit): PageNumberElementDraft {
    return new PageNumberElementDraft(init);
  },
  /** Total page count. */
  pageCount(init: ReportPageCountElementInit): PageCountElementDraft {
    return new PageCountElementDraft(init);
  },
  /** Design-time note: shown in the designer, never rendered. */
  note(init: ReportNoteElementInit): NoteElementDraft {
    return new NoteElementDraft(init);
  },
  /** Another report printed in place of this element: its bands flow through the pages of this report. */
  subreport(init: ReportSubreportElementInit): SubreportElementDraft {
    return new SubreportElementDraft(init);
  },
  /** A vertical line drawn through several bands of the page. */
  crossBandLine(init: ReportCrossBandLineElementInit): CrossBandLineElementDraft {
    return new CrossBandLineElementDraft(init);
  },
  /** A rectangle drawn through several bands of the page. */
  crossBandBox(init: ReportCrossBandBoxElementInit): CrossBandBoxElementDraft {
    return new CrossBandBoxElementDraft(init);
  },
  /** A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox). */
  checkbox(init: ReportCheckboxElementInit): CheckboxElementDraft {
    return new CheckboxElementDraft(init);
  },
  /** A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak). */
  pageBreak(init: ReportPageBreakElementInit): PageBreakElementDraft {
    return new PageBreakElementDraft(init);
  },
  /** A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents). */
  tableOfContents(init: ReportTableOfContentsElementInit): TableOfContentsElementDraft {
    return new TableOfContentsElementDraft(init);
  },
  /** A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab). */
  crossTab(init: ReportCrossTabElementInit): CrossTabElementDraft {
    return new CrossTabElementDraft(init);
  },
  /** A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline). */
  sparkline(init: ReportSparklineElementInit): SparklineElementDraft {
    return new SparklineElementDraft(init);
  },
  /** Text printed one character to a cell (DevExpress XRCharacterComb). */
  characterComb(init: ReportCharacterCombElementInit): CharacterCombElementDraft {
    return new CharacterCombElementDraft(init);
  },
  /** A numeric postal code drawn as segmented digits (DevExpress XRZipCode). */
  zipCode(init: ReportZipCodeElementInit): ZipCodeElementDraft {
    return new ZipCodeElementDraft(init);
  },
  /** The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent). */
  pdfContent(init: ReportPdfContentElementInit): PdfContentElementDraft {
    return new PdfContentElementDraft(init);
  },
  /** A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature). */
  pdfSignature(init: ReportPdfSignatureElementInit): PdfSignatureElementDraft {
    return new PdfSignatureElementDraft(init);
  },
  /** A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B). */
  model3d(init: ReportModel3dElementInit): Model3dElementDraft {
    return new Model3dElementDraft(init);
  },
});

/** One constructor per TargetKind value: `target.paper(...)`. */
export const target = Object.freeze({
  /** A report for paper: pages of any size, rendered to PDF or a raster. */
  paper(init: Omit<ReportPaperTarget, 'kind'> = {}): ReportPaperTarget {
    return { ...init, kind: 'paper' } as ReportPaperTarget;
  },
  /** A label for a thermal printer: every page is one label of the target media's size, rendered to the printer's language or to a proof. */
  label(init: Omit<ReportLabelTarget, 'kind'>): ReportLabelTarget {
    return { ...init, kind: 'label' } as ReportLabelTarget;
  },
  /** A receipt for a roll printer: a fixed width and a height that grows with the data, one continuous strip ending in an optional cut (RECEIPT_OUTPUT.md). */
  receipt(init: Omit<ReportReceiptTarget, 'kind'>): ReportReceiptTarget {
    return { ...init, kind: 'receipt' } as ReportReceiptTarget;
  },
});

/** One constructor per WatermarkKind value: `watermark.text(...)`. */
export const watermark = Object.freeze({
  /** A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre. */
  text(init: Omit<ReportTextWatermark, 'kind'>): ReportTextWatermark {
    return { ...init, kind: 'text' } as ReportTextWatermark;
  },
  /** An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page. */
  image(init: Omit<ReportImageWatermark, 'kind'>): ReportImageWatermark {
    return { ...init, kind: 'image' } as ReportImageWatermark;
  },
});

/** One constructor per SparklineKind value: `sparkline.line(...)`. */
export const sparkline = Object.freeze({
  /** A line through the points. */
  line(init: Omit<ReportLineSparkline, 'kind'> = {}): ReportLineSparkline {
    return { ...init, kind: 'line' } as ReportLineSparkline;
  },
  /** A line with the area under it filled. */
  area(init: Omit<ReportAreaSparkline, 'kind'> = {}): ReportAreaSparkline {
    return { ...init, kind: 'area' } as ReportAreaSparkline;
  },
  /** One bar per point. */
  bar(init: Omit<ReportBarSparkline, 'kind'> = {}): ReportBarSparkline {
    return { ...init, kind: 'bar' } as ReportBarSparkline;
  },
  /** One equal bar per point, up for a positive value and down for a negative one. */
  winLoss(init: Omit<ReportWinLossSparkline, 'kind'> = {}): ReportWinLossSparkline {
    return { ...init, kind: 'winLoss' } as ReportWinLossSparkline;
  },
});

/** The blocks a report is composed of, and where each holds other blocks. */
export const BLOCKS = {
  page: { idPrefix: 'page', children: [{ member: 'elements', child: 'element' }, { member: 'bands', child: 'band' }] },
  band: { idPrefix: 'kind', children: [{ member: 'elements', child: 'element' }, { member: 'bands', child: 'band' }, { member: 'subBands', child: 'band' }] },
  element: { idPrefix: 'kind', children: [{ member: 'children', child: 'element' }] },
} as const satisfies Readonly<Record<string, BlockInfo>>;

/** The name of a block. */
export type BlockName = keyof typeof BLOCKS;

/** The members of the template root whose value is fixed; `defineReport` writes them. */
export const TEMPLATE_CONSTANTS = Object.freeze({
  format: 'erd-report-template',
  templateVersion: 1,
} as const);

/** What `defineReport` accepts: the template without its fixed members, pages as drafts or plain pages. */
export type ReportTemplateInit = {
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
  readonly pages: readonly (PageDraft | ReportPage)[];
};
