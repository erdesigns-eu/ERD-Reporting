# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: python), output drafts.py.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

"""Immutable drafts of the blocks, the helper tables and `define_report`."""

from __future__ import annotations

from collections.abc import Sequence
from typing import Any, TypeVar, Union, cast

from ..define import BuiltReport, build_report
from ..draft import Draft
from .model import (
    ReportAreaSparkline,
    ReportAsset,
    ReportBand,
    ReportBarSparkline,
    ReportBorder,
    ReportCalculatedField,
    ReportCepnet,
    ReportChartAxis,
    ReportChartSeries,
    ReportChartTitle,
    ReportCheckboxGlyphs,
    ReportComposite,
    ReportCrossTabDataField,
    ReportCrossTabField,
    ReportCrossTabLayout,
    ReportCrossTabPrint,
    ReportDefaults,
    ReportDesigner,
    ReportElement,
    ReportExportOptions,
    ReportExpressionBinding,
    ReportFont,
    ReportFormattingRule,
    ReportFormattingRuleRef,
    ReportFrame,
    ReportGroupSortingSummary,
    ReportGs1DigitalLink,
    ReportGuide,
    ReportHibc,
    ReportIdentcode,
    ReportImageWatermark,
    ReportLabelMedia,
    ReportLabelTarget,
    ReportLeitcode,
    ReportLineSparkline,
    ReportMargins,
    ReportMetadata,
    ReportMultiColumn,
    ReportPadding,
    ReportPage,
    ReportPaletteEntry,
    ReportPaperTarget,
    ReportParameter,
    ReportParameterBinding,
    ReportPayment,
    ReportPostPac,
    ReportPublication,
    ReportPzn,
    ReportReceiptTarget,
    ReportSeriesTemplate,
    ReportSignatureOptions,
    ReportSize,
    ReportSortField,
    ReportSpan,
    ReportSparkline,
    ReportSscc,
    ReportStyle,
    ReportStylePriority,
    ReportSummary,
    ReportSwissQrBill,
    ReportTableColumn,
    ReportTableRow,
    ReportTarget,
    ReportTemplate,
    ReportTextWatermark,
    ReportTocLevel,
    ReportTocTitle,
    ReportVin,
    ReportWatermark,
    ReportWinLossSparkline,
)
from .vocabularies import (
    AccessibleRoleValue,
    BarcodeKindValue,
    BitmapInkValue,
    ChartKindValue,
    ChartPaletteNameValue,
    CheckDigitValue,
    CheckStateValue,
    CombSizeModeValue,
    CrossTabAutoWidthValue,
    FillRuleValue,
    GlyphAlignmentValue,
    GlyphStyleValue,
    HorizontalAnchorValue,
    ImageAnchorValue,
    ImageFitValue,
    LabelLanguageValue,
    LegendAlignValue,
    LegendOverflowValue,
    LegendPositionValue,
    LineDirectionValue,
    MediaTrackingValue,
    OverflowBehaviorValue,
    PaperKindValue,
    PrintOnPagesValue,
    ProcessDuplicatesModeValue,
    ProcessDuplicatesTargetValue,
    QrErrorCorrectionValue,
    ReceiptCodePageValue,
    ReceiptCutCommandValue,
    ReceiptCutValue,
    ReceiptLanguageValue,
    ReceiptPaperWidthValue,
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
    WatermarkPositionValue,
)

_D = TypeVar('_D', bound=Draft)


class PageDraft(Draft):
    """An immutable Page under construction: one setter per property."""

    BLOCK = 'page'

    def id(self: _D, value: str) -> _D:
        """Identifier of this page, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter."""
        return self._set('id', value)

    def width(self: _D, value: float) -> _D:
        """Page width in points (A4 is 595). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom."""
        return self._set('width', value)

    def height(self: _D, value: float) -> _D:
        """Page height in points (A4 is 842). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom."""
        return self._set('height', value)

    def paper_kind(self: _D, value: PaperKindValue) -> _D:
        """A named paper size; custom, the default, takes the width and height the page states (DevExpress XtraReport.PaperKind). Default: "custom"."""
        return self._set('paperKind', value)

    def landscape(self: _D, value: bool) -> _D:
        """Turn a named paper size on its side: its width and height swap (DevExpress XtraReport.Landscape). A custom page states the extent it means, so it takes no landscape. Default: false."""
        return self._set('landscape', value)

    def margins(self: _D, value: ReportMargins) -> _D:
        """The unprinted margin on each side of the page, in points. Open the row to edit each side."""
        return self._set('margins', value)

    def elements(self: _D, value: Sequence[ElementNode]) -> _D:
        """The elements placed directly on this node."""
        return self._set('elements', value)

    def bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The bands of the page, stacked from the top in the order given."""
        return self._set('bands', value)

    def guides(self: _D, value: list[ReportGuide]) -> _D:
        """The guide lines the author placed, saved with the design."""
        return self._set('guides', value)

    def background(self: _D, value: str) -> _D:
        """Colour the whole page is filled with before anything else is drawn. Absent means no fill."""
        return self._set('background', value)


PageNode = Union[PageDraft, ReportPage]
"""A Page as a draft or a plain dictionary."""


class BandDraftBase(Draft):
    """Setters of the members every Band carries."""

    BLOCK = 'band'

    def id(self: _D, value: str) -> _D:
        """Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter."""
        return self._set('id', value)

    def height(self: _D, value: float) -> _D:
        """Height of the band's content in points; the header bar on the canvas is not part of it. Finite. Greater than zero."""
        return self._set('height', value)

    def data_source(self: _D, value: str) -> _D:
        """Expression that yields the rows this node repeats over. Flags: EXPRESSION."""
        return self._set('dataSource', value)

    def group_expression(self: _D, value: str) -> _D:
        """Expression whose value starts a new group when it changes between rows. Flags: EXPRESSION."""
        return self._set('groupExpression', value)

    def visible_when(self: _D, value: str) -> _D:
        """Expression over the report data; the band prints only when it is true. Empty means always. May not read report.pageNumber or report.pageCount: they depend on the pagination this expression decides. Flags: EXPRESSION."""
        return self._set('visibleWhen', value)

    def style_name(self: _D, value: str) -> _D:
        """Style the band's elements inherit: a band paints nothing itself, and every member of its style (colour, background, the font group, padding, alignment and borders) passes to the elements directly in it, under each element's own members and style (DevExpress: a band's appearance propagates to its child controls; owner decision D-083). Flags: REF."""
        return self._set('styleName', value)

    def style_priority(self: _D, value: ReportStylePriority) -> _D:
        """Which properties the band's style wins over values inherited from above it."""
        return self._set('stylePriority', value)

    def expression_bindings(self: _D, value: list[ReportExpressionBinding]) -> _D:
        """Appearance properties set by expression (colour, the font group, align, verticalAlign and styleName); they propagate to the band's elements like the band's style."""
        return self._set('expressionBindings', value)

    def formatting_rules(self: _D, value: list[ReportFormattingRuleRef]) -> _D:
        """Formatting rules this band applies, in order: the last rule that is true wins. A rule's text-ish members propagate to the band's elements like the band's style; its visible hides or shows the whole band occurrence. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items."""
        return self._set('formattingRules', value)

    def elements(self: _D, value: Sequence[ElementNode]) -> _D:
        """The elements placed directly on this node."""
        return self._set('elements', value)

    def accessible_description(self: _D, value: str) -> _D:
        """A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark)."""
        return self._set('accessibleDescription', value)


class ReportHeaderBandDraft(BandDraftBase):
    """An immutable reportHeader band under construction."""

    KIND = 'reportHeader'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)


class ReportFooterBandDraft(BandDraftBase):
    """An immutable reportFooter band under construction."""

    KIND = 'reportFooter'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def print_at_bottom(self: _D, value: bool) -> _D:
        """Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom."""
        return self._set('printAtBottom', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)


class PageHeaderBandDraft(BandDraftBase):
    """An immutable pageHeader band under construction."""

    KIND = 'pageHeader'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def print_on(self: _D, value: PrintOnPagesValue) -> _D:
        """Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages"."""
        return self._set('printOn', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)

    def print_across_bands(self: _D, value: bool) -> _D:
        """Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)"""
        return self._set('printAcrossBands', value)


class PageFooterBandDraft(BandDraftBase):
    """An immutable pageFooter band under construction."""

    KIND = 'pageFooter'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def print_on(self: _D, value: PrintOnPagesValue) -> _D:
        """Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages"."""
        return self._set('printOn', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)


class GroupHeaderBandDraft(BandDraftBase):
    """An immutable groupHeader band under construction."""

    KIND = 'groupHeader'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def group_sort_order(self: _D, value: SortOrderValue) -> _D:
        """How the groups this header opens are ordered by their key (DevExpress GroupField.SortOrder). Default: "ascending"."""
        return self._set('groupSortOrder', value)

    def group_sorting_summary(self: _D, value: ReportGroupSortingSummary) -> _D:
        """Orders the groups by a summary result instead of by their key (DevExpress GroupHeaderBand.SortingSummary)."""
        return self._set('groupSortingSummary', value)

    def repeat_every_page(self: _D, value: bool) -> _D:
        """Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)"""
        return self._set('repeatEveryPage', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)

    def print_across_bands(self: _D, value: bool) -> _D:
        """Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)"""
        return self._set('printAcrossBands', value)


class GroupFooterBandDraft(BandDraftBase):
    """An immutable groupFooter band under construction."""

    KIND = 'groupFooter'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def repeat_every_page(self: _D, value: bool) -> _D:
        """Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)"""
        return self._set('repeatEveryPage', value)

    def print_at_bottom(self: _D, value: bool) -> _D:
        """Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom."""
        return self._set('printAtBottom', value)

    def keep_with_previous(self: _D, value: bool) -> _D:
        """Group footer only: never print this footer alone on a page. When no row of the group is above it on the page, the last row of the group moves to the next page with it. (DevExpress GroupFooterUnion.WithLastDetail.)"""
        return self._set('keepWithPrevious', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)


class DetailBandDraft(BandDraftBase):
    """An immutable detail band under construction."""

    KIND = 'detail'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def odd_style_name(self: _D, value: str) -> _D:
        """Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF."""
        return self._set('oddStyleName', value)

    def even_style_name(self: _D, value: str) -> _D:
        """Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF."""
        return self._set('evenStyleName', value)

    def filter(self: _D, value: str) -> _D:
        """Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION."""
        return self._set('filter', value)

    def sort_fields(self: _D, value: list[ReportSortField]) -> _D:
        """Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items."""
        return self._set('sortFields', value)

    def multi_column(self: _D, value: ReportMultiColumn) -> _D:
        """Print the rows of this detail band in several columns. Open the row to edit the mode, the column count or width, the spacing and the fill order."""
        return self._set('multiColumn', value)

    def fill_empty_space(self: _D, value: bool) -> _D:
        """After the last row of this detail band, fill the gap down to the next band or the page bottom with copies of the band that print no data: an element shows its literal text and evaluates no expression."""
        return self._set('fillEmptySpace', value)

    def keep_together_with_detail_reports(self: _D, value: bool) -> _D:
        """Print this detail band and the detail report below it on one page when they fit; start both on the next page when they do not fit the rest of this one."""
        return self._set('keepTogetherWithDetailReports', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)


class DetailReportBandDraft(BandDraftBase):
    """An immutable detailReport band under construction."""

    KIND = 'detailReport'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The bands a detail report prints for each row of the band above it: report header, group header, detail, group footer, report footer, or a further detail report. At least 1 item(s) when kind=detailReport. Nesting depth limited by MAX_REPORT_DETAIL_REPORT_DEPTH when kind=detailReport."""
        return self._set('bands', value)

    def print_on_empty_data_source(self: _D, value: bool) -> _D:
        """Whether a detail report prints its report header and report footer when its dataSource yields no rows. Default: true."""
        return self._set('printOnEmptyDataSource', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)


class SubBandBandDraft(BandDraftBase):
    """An immutable subBand band under construction."""

    KIND = 'subBand'

    def page_break_before(self: _D, value: bool) -> _D:
        """Start a new page before this band prints."""
        return self._set('pageBreakBefore', value)

    def page_break_after(self: _D, value: bool) -> _D:
        """Start a new page after this band prints."""
        return self._set('pageBreakAfter', value)

    def keep_together(self: _D, value: bool) -> _D:
        """When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether)."""
        return self._set('keepTogether', value)

    def keep_with_next(self: _D, value: bool) -> _D:
        """Keep this band on the same page as the band after it."""
        return self._set('keepWithNext', value)

    def page_break_before_except_first(self: _D, value: bool) -> _D:
        """Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)"""
        return self._set('pageBreakBeforeExceptFirst', value)

    def page_break_after_except_last(self: _D, value: bool) -> _D:
        """Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)"""
        return self._set('pageBreakAfterExceptLast', value)

    def print_across_bands(self: _D, value: bool) -> _D:
        """Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)"""
        return self._set('printAcrossBands', value)


class VerticalHeaderBandDraft(BandDraftBase):
    """An immutable verticalHeader band under construction."""

    KIND = 'verticalHeader'

    def repeat_every_page(self: _D, value: bool) -> _D:
        """Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)"""
        return self._set('repeatEveryPage', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)

    def width(self: _D, value: float) -> _D:
        """Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero."""
        return self._set('width', value)


class VerticalDetailBandDraft(BandDraftBase):
    """An immutable verticalDetail band under construction."""

    KIND = 'verticalDetail'

    def odd_style_name(self: _D, value: str) -> _D:
        """Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF."""
        return self._set('oddStyleName', value)

    def even_style_name(self: _D, value: str) -> _D:
        """Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF."""
        return self._set('evenStyleName', value)

    def filter(self: _D, value: str) -> _D:
        """Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION."""
        return self._set('filter', value)

    def sort_fields(self: _D, value: list[ReportSortField]) -> _D:
        """Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items."""
        return self._set('sortFields', value)

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)

    def width(self: _D, value: float) -> _D:
        """Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero."""
        return self._set('width', value)

    def band_layout(self: _D, value: VerticalBandLayoutValue) -> _D:
        """Vertical detail band: whether records that do not fit across the page continue on the next page or in a strip below on the same page. Default: "acrossOnly"."""
        return self._set('bandLayout', value)

    def right_to_left(self: _D, value: bool) -> _D:
        """Vertical detail band: print the records from right to left; the vertical header band then sits at the right end and the vertical total band at the left end. (DevExpress follows the report's right-to-left setting.)"""
        return self._set('rightToLeft', value)


class VerticalTotalBandDraft(BandDraftBase):
    """An immutable verticalTotal band under construction."""

    KIND = 'verticalTotal'

    def sub_bands(self: _D, value: Sequence[BandNode]) -> _D:
        """The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items."""
        return self._set('subBands', value)

    def width(self: _D, value: float) -> _D:
        """Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero."""
        return self._set('width', value)


BandDraft = Union[ReportHeaderBandDraft, ReportFooterBandDraft, PageHeaderBandDraft, PageFooterBandDraft, GroupHeaderBandDraft, GroupFooterBandDraft, DetailBandDraft, DetailReportBandDraft, SubBandBandDraft, VerticalHeaderBandDraft, VerticalDetailBandDraft, VerticalTotalBandDraft]
"""Any Band draft."""

BandNode = Union[BandDraft, ReportBand]
"""A Band as a draft or a plain dictionary."""


class ElementDraftBase(Draft):
    """Setters of the members every Element carries."""

    BLOCK = 'element'

    def id(self: _D, value: str) -> _D:
        """Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter."""
        return self._set('id', value)

    def frame(self: _D, value: ReportFrame) -> _D:
        """Position and size inside the band or page, in points. Open the row to edit each side."""
        return self._set('frame', value)

    def visible_when(self: _D, value: str) -> _D:
        """Expression over the report data; the element prints only when it is true. Empty means always. Flags: EXPRESSION."""
        return self._set('visibleWhen', value)

    def z_index(self: _D, value: int) -> _D:
        """Stacking order among the elements of the same container: a higher value paints on top. Range 0 to 4294967295."""
        return self._set('zIndex', value)

    def locked(self: _D, value: bool) -> _D:
        """A locked element cannot be moved, resized or rotated on the canvas until it is unlocked."""
        return self._set('locked', value)

    def overflow(self: _D, value: OverflowBehaviorValue) -> _D:
        """What happens to content that does not fit the frame: refuse the render, or clip it at the frame. Default: "refuse"."""
        return self._set('overflow', value)

    def border(self: _D, value: ReportBorder) -> _D:
        """The border drawn around the frame. Open the row to set its style, colour, width and visibility."""
        return self._set('border', value)

    def border_top(self: _D, value: ReportBorder) -> _D:
        """Overrides border on the top edge only; a declared member here replaces border's on this side, and visible: false hides just this side."""
        return self._set('borderTop', value)

    def border_right(self: _D, value: ReportBorder) -> _D:
        """Overrides border on the right edge only; a declared member here replaces border's on this side, and visible: false hides just this side."""
        return self._set('borderRight', value)

    def border_bottom(self: _D, value: ReportBorder) -> _D:
        """Overrides border on the bottom edge only; a declared member here replaces border's on this side, and visible: false hides just this side."""
        return self._set('borderBottom', value)

    def border_left(self: _D, value: ReportBorder) -> _D:
        """Overrides border on the left edge only; a declared member here replaces border's on this side, and visible: false hides just this side."""
        return self._set('borderLeft', value)

    def style_name(self: _D, value: str) -> _D:
        """The style of the style sheet this element applies. Flags: REF."""
        return self._set('styleName', value)

    def style_priority(self: _D, value: ReportStylePriority) -> _D:
        """Which properties the style wins over this element's own values."""
        return self._set('stylePriority', value)

    def expression_bindings(self: _D, value: list[ReportExpressionBinding]) -> _D:
        """Appearance properties set by expression."""
        return self._set('expressionBindings', value)

    def formatting_rules(self: _D, value: list[ReportFormattingRuleRef]) -> _D:
        """Formatting rules this element applies, in order: the last rule that is true wins (DevExpress XRControl.FormattingRules). On a table the rules are evaluated per record and style that record's cells. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items."""
        return self._set('formattingRules', value)

    def name(self: _D, value: str) -> _D:
        """The name a bookmark parent refers to, unique across the whole template (DevExpress XRControl.Name). An element that prints once per record is reached at its first print."""
        return self._set('name', value)

    def bookmark(self: _D, value: str) -> _D:
        """The text of this element's entry in the table of contents (DevExpress XRControl.Bookmark). Data-driven through expressionBindings."""
        return self._set('bookmark', value)

    def bookmark_parent(self: _D, value: str) -> _D:
        """The name of the element whose bookmark is this bookmark's parent; absent attaches it to the root (DevExpress XRControl.BookmarkParent). Flags: REF."""
        return self._set('bookmarkParent', value)

    def navigate_url(self: _D, value: str) -> _D:
        """Where a click goes (DevExpress NavigateUrl): an http, https or mailto URL, or with target _self the name of an element of this report. Data-driven through expressionBindings."""
        return self._set('navigateUrl', value)

    def target(self: _D, value: str) -> _D:
        """The window or frame the link opens in (DevExpress Target): _self links to an element of this report, so navigateUrl is that element's name; absent, _blank, _parent, _search, _top or a frame name link to an address outside the report. A document has no frames, so only _self changes what is written."""
        return self._set('target', value)

    def accessible_description(self: _D, value: str) -> _D:
        """What a screen reader reads for the element: the alternative text of a figure (DevExpress AccessibleDescription). Data-driven through expressionBindings."""
        return self._set('accessibleDescription', value)

    def accessible_role(self: _D, value: AccessibleRoleValue) -> _D:
        """The meaning of the element in a tagged PDF (DevExpress AccessibleRole); decorative leaves it out of the document structure. Default: "default"."""
        return self._set('accessibleRole', value)


class TextElementDraft(ElementDraftBase):
    """An immutable text element under construction."""

    KIND = 'text'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def text(self: _D, value: str) -> _D:
        """What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK."""
        return self._set('text', value)

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def font(self: _D, value: str) -> _D:
        """A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF."""
        return self._set('font', value)

    def size(self: _D, value: float) -> _D:
        """Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL."""
        return self._set('size', value)

    def bold(self: _D, value: bool) -> _D:
        """Bold weight."""
        return self._set('bold', value)

    def italic(self: _D, value: bool) -> _D:
        """Italic style."""
        return self._set('italic', value)

    def underline(self: _D, value: bool) -> _D:
        """Underlined text."""
        return self._set('underline', value)

    def strikethrough(self: _D, value: bool) -> _D:
        """Struck-through text."""
        return self._set('strikethrough', value)

    def text_direction(self: _D, value: TextDirectionValue) -> _D:
        """Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr"."""
        return self._set('textDirection', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def line_spacing(self: _D, value: float) -> _D:
        """Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount."""
        return self._set('lineSpacing', value)

    def vertical_align(self: _D, value: VerticalAlignValue) -> _D:
        """Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE."""
        return self._set('verticalAlign', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def align(self: _D, value: TextAlignValue) -> _D:
        """Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE."""
        return self._set('align', value)

    def wrap(self: _D, value: bool) -> _D:
        """Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true."""
        return self._set('wrap', value)

    def max_lines(self: _D, value: int) -> _D:
        """The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount."""
        return self._set('maxLines', value)

    def trimming(self: _D, value: TextTrimmingValue) -> _D:
        """What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none"."""
        return self._set('trimming', value)

    def text_fit(self: _D, value: TextFitValue) -> _D:
        """Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none"."""
        return self._set('textFit', value)

    def min_size(self: _D, value: float) -> _D:
        """The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount."""
        return self._set('minSize', value)

    def format(self: _D, value: str) -> _D:
        """Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING."""
        return self._set('format', value)

    def xlsx_format(self: _D, value: str) -> _D:
        """The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format."""
        return self._set('xlsxFormat', value)

    def null_value_text(self: _D, value: str) -> _D:
        """Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText)."""
        return self._set('nullValueText', value)

    def summary(self: _D, value: ReportSummary) -> _D:
        """Region and null handling for the summary.* calls in this element's expression (DevExpress XRSummary)."""
        return self._set('summary', value)

    def process_duplicates(self: _D, value: ProcessDuplicatesModeValue) -> _D:
        """How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave"."""
        return self._set('processDuplicates', value)

    def process_duplicates_target(self: _D, value: ProcessDuplicatesTargetValue) -> _D:
        """What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value"."""
        return self._set('processDuplicatesTarget', value)

    def tag(self: _D, value: str) -> _D:
        """Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION."""
        return self._set('tag', value)

    def can_grow(self: _D, value: bool) -> _D:
        """Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true."""
        return self._set('canGrow', value)

    def can_shrink(self: _D, value: bool) -> _D:
        """Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both."""
        return self._set('canShrink', value)

    def keep_together(self: _D, value: bool) -> _D:
        """Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true."""
        return self._set('keepTogether', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def auto_width(self: _D, value: bool) -> _D:
        """Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move."""
        return self._set('autoWidth', value)


class RichTextElementDraft(ElementDraftBase):
    """An immutable richText element under construction."""

    KIND = 'richText'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def spans(self: _D, value: list[ReportSpan]) -> _D:
        """The styled runs of a rich-text element, in print order. At least 1 item(s) when kind=richText."""
        return self._set('spans', value)

    def text_direction(self: _D, value: TextDirectionValue) -> _D:
        """Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr"."""
        return self._set('textDirection', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def line_spacing(self: _D, value: float) -> _D:
        """Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount."""
        return self._set('lineSpacing', value)

    def vertical_align(self: _D, value: VerticalAlignValue) -> _D:
        """Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE."""
        return self._set('verticalAlign', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def align(self: _D, value: TextAlignValue) -> _D:
        """Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE."""
        return self._set('align', value)

    def wrap(self: _D, value: bool) -> _D:
        """Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true."""
        return self._set('wrap', value)

    def max_lines(self: _D, value: int) -> _D:
        """The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount."""
        return self._set('maxLines', value)

    def trimming(self: _D, value: TextTrimmingValue) -> _D:
        """What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none"."""
        return self._set('trimming', value)

    def text_fit(self: _D, value: TextFitValue) -> _D:
        """Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none"."""
        return self._set('textFit', value)

    def min_size(self: _D, value: float) -> _D:
        """The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount."""
        return self._set('minSize', value)

    def process_duplicates(self: _D, value: ProcessDuplicatesModeValue) -> _D:
        """How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave"."""
        return self._set('processDuplicates', value)

    def process_duplicates_target(self: _D, value: ProcessDuplicatesTargetValue) -> _D:
        """What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value"."""
        return self._set('processDuplicatesTarget', value)

    def tag(self: _D, value: str) -> _D:
        """Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION."""
        return self._set('tag', value)

    def can_grow(self: _D, value: bool) -> _D:
        """Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true."""
        return self._set('canGrow', value)

    def can_shrink(self: _D, value: bool) -> _D:
        """Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both."""
        return self._set('canShrink', value)

    def keep_together(self: _D, value: bool) -> _D:
        """Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true."""
        return self._set('keepTogether', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)


class ImageElementDraft(ElementDraftBase):
    """An immutable image element under construction."""

    KIND = 'image'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def asset_id(self: _D, value: str) -> _D:
        """The asset this image shows, by the id declared under the template's assets. Flags: REF."""
        return self._set('assetId', value)

    def fit(self: _D, value: ImageFitValue) -> _D:
        """How the image is scaled into its frame. Default: "fill"."""
        return self._set('fit', value)

    def anchor(self: _D, value: ImageAnchorValue) -> _D:
        """Where the image sits inside its frame when it does not fill it. Default: "center"."""
        return self._set('anchor', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def process_duplicates(self: _D, value: ProcessDuplicatesModeValue) -> _D:
        """How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave"."""
        return self._set('processDuplicates', value)

    def process_duplicates_target(self: _D, value: ProcessDuplicatesTargetValue) -> _D:
        """What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value"."""
        return self._set('processDuplicatesTarget', value)

    def tag(self: _D, value: str) -> _D:
        """Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION."""
        return self._set('tag', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)


class ShapeElementDraft(ElementDraftBase):
    """An immutable shape element under construction."""

    KIND = 'shape'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def shape(self: _D, value: ShapeKindValue) -> _D:
        """The shape drawn in the frame."""
        return self._set('shape', value)

    def thickness(self: _D, value: float) -> _D:
        """Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox."""
        return self._set('thickness', value)

    def style(self: _D, value: StrokeStyleValue) -> _D:
        """Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid"."""
        return self._set('style', value)

    def fill(self: _D, value: str) -> _D:
        """Colour the inside of a shape or path is filled with. Absent means no fill."""
        return self._set('fill', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def sides(self: _D, value: int) -> _D:
        """Number of sides of a polygon. Default: 6. Range 3 to 64 when kind=shape."""
        return self._set('sides', value)

    def arrow_height(self: _D, value: float) -> _D:
        """Height of the arrow head as a percentage of the frame height, 0 to 100. Default: 50. Range 0 to 100 when kind=shape."""
        return self._set('arrowHeight', value)

    def arrow_width(self: _D, value: float) -> _D:
        """Width of the arrow shaft as a percentage of the frame width, 0 to 100. Default: 50. Range 0 to 100 when kind=shape."""
        return self._set('arrowWidth', value)

    def tip_length(self: _D, value: float) -> _D:
        """Length of a brace's tip, or of both tips of a bracket, as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape."""
        return self._set('tipLength', value)

    def tail_length(self: _D, value: float) -> _D:
        """Length of both tails of a brace as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape."""
        return self._set('tailLength', value)

    def horizontal_line_width(self: _D, value: float) -> _D:
        """Thickness of the horizontal bar of a cross as a percentage of the frame height, 0 to 100. Default: 33. Range 0 to 100 when kind=shape."""
        return self._set('horizontalLineWidth', value)

    def vertical_line_width(self: _D, value: float) -> _D:
        """Thickness of the vertical bar of a cross as a percentage of the frame width, 0 to 100. Default: 33. Range 0 to 100 when kind=shape."""
        return self._set('verticalLineWidth', value)

    def star_points(self: _D, value: int) -> _D:
        """Number of points of a star. Default: 5. Range 3 to 64 when kind=shape."""
        return self._set('starPoints', value)

    def concavity(self: _D, value: float) -> _D:
        """How deep the notch between two star points goes, as a percentage of the outer radius, 0 to 100. Default: 60. Range 0 to 100 when kind=shape."""
        return self._set('concavity', value)

    def fillet(self: _D, value: float) -> _D:
        """Roundness of the corners of an arrow, brace, cross, polygon or star, 0 (sharp) to 100. Default: 0. Range 0 to 100 when kind=shape."""
        return self._set('fillet', value)


class LineElementDraft(ElementDraftBase):
    """An immutable line element under construction."""

    KIND = 'line'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def direction(self: _D, value: LineDirectionValue) -> _D:
        """Which line is drawn inside the frame: horizontal or vertical through its middle, or one of the two corner-to-corner slants. Default: "horizontal"."""
        return self._set('direction', value)

    def thickness(self: _D, value: float) -> _D:
        """Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox."""
        return self._set('thickness', value)

    def style(self: _D, value: StrokeStyleValue) -> _D:
        """Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid"."""
        return self._set('style', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)


class PathElementDraft(ElementDraftBase):
    """An immutable path element under construction."""

    KIND = 'path'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def thickness(self: _D, value: float) -> _D:
        """Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox."""
        return self._set('thickness', value)

    def style(self: _D, value: StrokeStyleValue) -> _D:
        """Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid"."""
        return self._set('style', value)

    def path_data(self: _D, value: str) -> _D:
        """The path to draw, in SVG path syntax, in the frame's own coordinates."""
        return self._set('pathData', value)

    def fill(self: _D, value: str) -> _D:
        """Colour the inside of a shape or path is filled with. Absent means no fill."""
        return self._set('fill', value)

    def fill_rule(self: _D, value: FillRuleValue) -> _D:
        """Which winding rule decides what is inside a path's fill: nonzero (the default) or evenodd. Default: "nonzero"."""
        return self._set('fillRule', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)


class GroupElementDraft(ElementDraftBase):
    """An immutable group element under construction."""

    KIND = 'group'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def children(self: _D, value: Sequence[ElementNode]) -> _D:
        """The elements grouped inside this group; their frames are relative to the group. At least 1 item(s) when kind=group. Nesting depth limited by MAX_REPORT_TEMPLATE_GROUP_DEPTH when kind=group."""
        return self._set('children', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def can_grow(self: _D, value: bool) -> _D:
        """Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true."""
        return self._set('canGrow', value)

    def can_shrink(self: _D, value: bool) -> _D:
        """Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both."""
        return self._set('canShrink', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)


class TableElementDraft(ElementDraftBase):
    """An immutable table element under construction."""

    KIND = 'table'

    def odd_style_name(self: _D, value: str) -> _D:
        """Table: style of the odd rows (DevExpress OddStyleName; the first row is EVEN, decision 2.4). Flags: REF."""
        return self._set('oddStyleName', value)

    def even_style_name(self: _D, value: str) -> _D:
        """Table: style of the even rows. Flags: REF."""
        return self._set('evenStyleName', value)

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def data_source(self: _D, value: str) -> _D:
        """Expression that yields the rows this node repeats over. Flags: EXPRESSION."""
        return self._set('dataSource', value)

    def columns(self: _D, value: list[ReportTableColumn]) -> _D:
        """The columns of the table, in print order. At least 1 item(s) when kind=table."""
        return self._set('columns', value)

    def cell_padding(self: _D, value: float) -> _D:
        """Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab."""
        return self._set('cellPadding', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def filter(self: _D, value: str) -> _D:
        """Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION."""
        return self._set('filter', value)

    def sort_fields(self: _D, value: list[ReportSortField]) -> _D:
        """Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items."""
        return self._set('sortFields', value)

    def can_grow(self: _D, value: bool) -> _D:
        """Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true."""
        return self._set('canGrow', value)

    def can_shrink(self: _D, value: bool) -> _D:
        """Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both."""
        return self._set('canShrink', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def row_height(self: _D, value: float) -> _D:
        """Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab."""
        return self._set('rowHeight', value)

    def repeat_header(self: _D, value: bool) -> _D:
        """Whether the header row prints again at the top of every page the table continues onto. Default: true."""
        return self._set('repeatHeader', value)

    def header_rows(self: _D, value: list[ReportTableRow]) -> _D:
        """Static rows printed above the data, repeating with repeatHeader. Absent: one header row from the columns' header members, as before. At most MAX_REPORT_TABLE_STATIC_ROWS items."""
        return self._set('headerRows', value)

    def total_rows(self: _D, value: list[ReportTableRow]) -> _D:
        """Static rows printed once, after the last data row. Their cells' summary.* calls total the table's rows. At most MAX_REPORT_TABLE_STATIC_ROWS items."""
        return self._set('totalRows', value)


class ChartElementDraft(ElementDraftBase):
    """An immutable chart element under construction."""

    KIND = 'chart'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def data_source(self: _D, value: str) -> _D:
        """Expression that yields the rows this node repeats over. Flags: EXPRESSION."""
        return self._set('dataSource', value)

    def chart_kind(self: _D, value: ChartKindValue) -> _D:
        """The chart drawn from the series."""
        return self._set('chartKind', value)

    def series(self: _D, value: list[ReportChartSeries]) -> _D:
        """The data series the chart draws, each with an expression per row. At least 1 item(s) when kind=chart."""
        return self._set('series', value)

    def legend_position(self: _D, value: LegendPositionValue) -> _D:
        """Where the legend sits relative to the plot. Default: "bottom"."""
        return self._set('legendPosition', value)

    def legend_align(self: _D, value: LegendAlignValue) -> _D:
        """How the legend is aligned along its side. Default: "left"."""
        return self._set('legendAlign', value)

    def legend_border(self: _D, value: ReportBorder) -> _D:
        """The border drawn around the legend."""
        return self._set('legendBorder', value)

    def legend_gap(self: _D, value: float) -> _D:
        """Space between the plot and the legend, in points. Default: 6. Range 0 to inf when kind=chart."""
        return self._set('legendGap', value)

    def legend_padding(self: _D, value: float) -> _D:
        """Space inside the legend's border, in points. Default: 5. Range 0 to inf when kind=chart."""
        return self._set('legendPadding', value)

    def legend_overflow(self: _D, value: LegendOverflowValue) -> _D:
        """What happens when the legend does not fit its side. Default: "ellipsis"."""
        return self._set('legendOverflow', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def filter(self: _D, value: str) -> _D:
        """Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION."""
        return self._set('filter', value)

    def sort_fields(self: _D, value: list[ReportSortField]) -> _D:
        """Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items."""
        return self._set('sortFields', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def titles(self: _D, value: list[ReportChartTitle]) -> _D:
        """Titles docked to the chart's edges, in order (DevExpress Titles). At most MAX_REPORT_CHART_TITLES items."""
        return self._set('titles', value)

    def category_axis(self: _D, value: ReportChartAxis) -> _D:
        """Title, range and grid lines of the category axis (DevExpress AxisX)."""
        return self._set('categoryAxis', value)

    def value_axis(self: _D, value: ReportChartAxis) -> _D:
        """Title, range and grid lines of the value axis (DevExpress AxisY)."""
        return self._set('valueAxis', value)

    def palette(self: _D, value: list[ReportPaletteEntry]) -> _D:
        """Colours handed to series and slices in order, replacing the engine's six; a series or slice past the last takes the muted ink as before (DevExpress custom palette). At most MAX_REPORT_CHART_PALETTE items."""
        return self._set('palette', value)

    def series_by(self: _D, value: str) -> _D:
        """Expression over each row whose value names the series the row belongs to: one series is generated per distinct value (DevExpress SeriesDataMember). Flags: EXPRESSION."""
        return self._set('seriesBy', value)

    def series_template(self: _D, value: ReportSeriesTemplate) -> _D:
        """How each generated series is drawn and named."""
        return self._set('seriesTemplate', value)

    def series_sorting(self: _D, value: SortOrderValue) -> _D:
        """Order of the generated series by name; none keeps the order of first appearance (DevExpress SeriesSorting). Default: "none"."""
        return self._set('seriesSorting', value)

    def palette_name(self: _D, value: ChartPaletteNameValue) -> _D:
        """A named palette whose colours go to the series and slices in order (DevExpress PaletteName). Absent: the engine's own six, which is the palette named default. A custom palette and a named one are alternatives. Default: "default"."""
        return self._set('paletteName', value)


class BarcodeElementDraft(ElementDraftBase):
    """An immutable barcode element under construction."""

    KIND = 'barcode'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def text(self: _D, value: str) -> _D:
        """What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK."""
        return self._set('text', value)

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def font(self: _D, value: str) -> _D:
        """A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF."""
        return self._set('font', value)

    def size(self: _D, value: float) -> _D:
        """Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL."""
        return self._set('size', value)

    def bold(self: _D, value: bool) -> _D:
        """Bold weight."""
        return self._set('bold', value)

    def italic(self: _D, value: bool) -> _D:
        """Italic style."""
        return self._set('italic', value)

    def anchor(self: _D, value: ImageAnchorValue) -> _D:
        """Where the image sits inside its frame when it does not fill it. Default: "center"."""
        return self._set('anchor', value)

    def barcode_kind(self: _D, value: BarcodeKindValue) -> _D:
        """The symbology the value is encoded in."""
        return self._set('barcodeKind', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def vertical_align(self: _D, value: VerticalAlignValue) -> _D:
        """Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE."""
        return self._set('verticalAlign', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def align(self: _D, value: TextAlignValue) -> _D:
        """Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE."""
        return self._set('align', value)

    def process_duplicates(self: _D, value: ProcessDuplicatesModeValue) -> _D:
        """How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave"."""
        return self._set('processDuplicates', value)

    def process_duplicates_target(self: _D, value: ProcessDuplicatesTargetValue) -> _D:
        """What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value"."""
        return self._set('processDuplicatesTarget', value)

    def tag(self: _D, value: str) -> _D:
        """Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION."""
        return self._set('tag', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def show_text(self: _D, value: bool) -> _D:
        """Print the value under the symbol, in the barcode's font (DevExpress ShowText). Default: true."""
        return self._set('showText', value)

    def module_width(self: _D, value: float) -> _D:
        """Width in points of the narrowest bar or space (DevExpress Module). Absent: the symbol is sized to fill the frame. Greater than zero when kind=barcode."""
        return self._set('moduleWidth', value)

    def qr_error_correction(self: _D, value: QrErrorCorrectionValue) -> _D:
        """Error-correction level of a QR symbol. Default: "auto"."""
        return self._set('qrErrorCorrection', value)

    def check_digit(self: _D, value: CheckDigitValue) -> _D:
        """Check-digit scheme appended to the payload of a symbology that defines one. Default: "none"."""
        return self._set('checkDigit', value)

    def full_ascii(self: _D, value: bool) -> _D:
        """Encode the text as Code 39 Extended or Code 93 Extended: every ASCII character becomes one or two symbols through the base symbology's published shift table, and the caption stays the text as written. Meaningful only on a Code 39 or Code 93 symbol."""
        return self._set('fullAscii', value)

    def payment(self: _D, value: ReportPayment) -> _D:
        """Makes this QR symbol a payment code: its payload is built from these fields (EPC069-12, error-correction level M) instead of from text or expression."""
        return self._set('payment', value)

    def composite(self: _D, value: ReportComposite) -> _D:
        """Makes this GS1 Composite symbol carry a 2D component: the component type and the GS1 element string it encodes. The element's own text or expression is the GS1-128 linear component."""
        return self._set('composite', value)

    def pzn(self: _D, value: ReportPzn) -> _D:
        """Makes this Code 39 symbol a Pharmazentralnummer: its payload is built from the number and the chosen PZN form instead of from text or expression, with the leading minus sign and the modulo-11 check digit added."""
        return self._set('pzn', value)

    def vin(self: _D, value: ReportVin) -> _D:
        """Makes this Code 39 symbol a Vehicle Identification Number: the number is validated against ISO 3779 instead of being taken as free text, and its position-9 check character can be verified."""
        return self._set('vin', value)

    def publication(self: _D, value: ReportPublication) -> _D:
        """Makes this EAN-13 symbol a publication number: its payload is built from the number and its form instead of from text or expression, and its caption is printed with the hyphens the official ranges place."""
        return self._set('publication', value)

    def identcode(self: _D, value: ReportIdentcode) -> _D:
        """Makes this Interleaved 2 of 5 symbol a Deutsche Post Identcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added."""
        return self._set('identcode', value)

    def leitcode(self: _D, value: ReportLeitcode) -> _D:
        """Makes this Interleaved 2 of 5 symbol a Deutsche Post Leitcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added."""
        return self._set('leitcode', value)

    def sscc(self: _D, value: ReportSscc) -> _D:
        """Makes this GS1-128 symbol a Serial Shipping Container Code: its payload is built from the number instead of from text or expression, as AI (00) and the eighteen digits with the GS1 modulo-10 check digit added."""
        return self._set('sscc', value)

    def cepnet(self: _D, value: ReportCepnet) -> _D:
        """Makes this POSTNET symbol a CEPNet: its payload is the eight-digit CEP instead of text or expression, and Correios' modulo-10 check digit is added by the POSTNET encoder."""
        return self._set('cepnet', value)

    def hibc(self: _D, value: ReportHibc) -> _D:
        """Makes this symbol an HIBC Primary Data Structure: its payload is built from the LIC, PCN and U/M instead of from text or expression, with the modulo-43 check character added."""
        return self._set('hibc', value)

    def gs1_digital_link(self: _D, value: ReportGs1DigitalLink) -> _D:
        """Makes this QR Code or Data Matrix a GS1 Digital Link: its payload is the URI built from the base URL and the GS1 element string, not from text or expression."""
        return self._set('gs1DigitalLink', value)

    def postpac(self: _D, value: ReportPostPac) -> _D:
        """Makes this Code 128 symbol a Swiss Post PostPac item barcode: its payload is 99, the franking licence and the item number instead of text or expression, drawn in character set C with the encoder's modulo-103 check digit."""
        return self._set('postpac', value)

    def swiss_qr_bill(self: _D, value: ReportSwissQrBill) -> _D:
        """Makes this Swiss QR Code a Swiss QR-bill: its payload is the 31-element Swiss Payments Code built from these fields instead of text or expression."""
        return self._set('swissQrBill', value)


class PageNumberElementDraft(ElementDraftBase):
    """An immutable pageNumber element under construction."""

    KIND = 'pageNumber'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def text(self: _D, value: str) -> _D:
        """What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK."""
        return self._set('text', value)

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def font(self: _D, value: str) -> _D:
        """A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF."""
        return self._set('font', value)

    def size(self: _D, value: float) -> _D:
        """Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL."""
        return self._set('size', value)

    def bold(self: _D, value: bool) -> _D:
        """Bold weight."""
        return self._set('bold', value)

    def italic(self: _D, value: bool) -> _D:
        """Italic style."""
        return self._set('italic', value)

    def underline(self: _D, value: bool) -> _D:
        """Underlined text."""
        return self._set('underline', value)

    def strikethrough(self: _D, value: bool) -> _D:
        """Struck-through text."""
        return self._set('strikethrough', value)

    def text_direction(self: _D, value: TextDirectionValue) -> _D:
        """Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr"."""
        return self._set('textDirection', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def line_spacing(self: _D, value: float) -> _D:
        """Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount."""
        return self._set('lineSpacing', value)

    def vertical_align(self: _D, value: VerticalAlignValue) -> _D:
        """Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE."""
        return self._set('verticalAlign', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def align(self: _D, value: TextAlignValue) -> _D:
        """Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE."""
        return self._set('align', value)

    def wrap(self: _D, value: bool) -> _D:
        """Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true."""
        return self._set('wrap', value)

    def max_lines(self: _D, value: int) -> _D:
        """The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount."""
        return self._set('maxLines', value)

    def trimming(self: _D, value: TextTrimmingValue) -> _D:
        """What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none"."""
        return self._set('trimming', value)

    def text_fit(self: _D, value: TextFitValue) -> _D:
        """Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none"."""
        return self._set('textFit', value)

    def min_size(self: _D, value: float) -> _D:
        """The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount."""
        return self._set('minSize', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def auto_width(self: _D, value: bool) -> _D:
        """Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move."""
        return self._set('autoWidth', value)

    def start_page_number(self: _D, value: int) -> _D:
        """The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295."""
        return self._set('startPageNumber', value)

    def running_band(self: _D, value: str) -> _D:
        """A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF."""
        return self._set('runningBand', value)


class PageCountElementDraft(ElementDraftBase):
    """An immutable pageCount element under construction."""

    KIND = 'pageCount'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def text(self: _D, value: str) -> _D:
        """What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK."""
        return self._set('text', value)

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def font(self: _D, value: str) -> _D:
        """A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF."""
        return self._set('font', value)

    def size(self: _D, value: float) -> _D:
        """Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL."""
        return self._set('size', value)

    def bold(self: _D, value: bool) -> _D:
        """Bold weight."""
        return self._set('bold', value)

    def italic(self: _D, value: bool) -> _D:
        """Italic style."""
        return self._set('italic', value)

    def underline(self: _D, value: bool) -> _D:
        """Underlined text."""
        return self._set('underline', value)

    def strikethrough(self: _D, value: bool) -> _D:
        """Struck-through text."""
        return self._set('strikethrough', value)

    def text_direction(self: _D, value: TextDirectionValue) -> _D:
        """Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr"."""
        return self._set('textDirection', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def line_spacing(self: _D, value: float) -> _D:
        """Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount."""
        return self._set('lineSpacing', value)

    def vertical_align(self: _D, value: VerticalAlignValue) -> _D:
        """Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE."""
        return self._set('verticalAlign', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def align(self: _D, value: TextAlignValue) -> _D:
        """Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE."""
        return self._set('align', value)

    def wrap(self: _D, value: bool) -> _D:
        """Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true."""
        return self._set('wrap', value)

    def max_lines(self: _D, value: int) -> _D:
        """The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount."""
        return self._set('maxLines', value)

    def trimming(self: _D, value: TextTrimmingValue) -> _D:
        """What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none"."""
        return self._set('trimming', value)

    def text_fit(self: _D, value: TextFitValue) -> _D:
        """Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none"."""
        return self._set('textFit', value)

    def min_size(self: _D, value: float) -> _D:
        """The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount."""
        return self._set('minSize', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def auto_width(self: _D, value: bool) -> _D:
        """Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move."""
        return self._set('autoWidth', value)

    def start_page_number(self: _D, value: int) -> _D:
        """The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295."""
        return self._set('startPageNumber', value)

    def running_band(self: _D, value: str) -> _D:
        """A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF."""
        return self._set('runningBand', value)


class NoteElementDraft(ElementDraftBase):
    """An immutable note element under construction."""

    KIND = 'note'

    def text(self: _D, value: str) -> _D:
        """What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK."""
        return self._set('text', value)


class SubreportElementDraft(ElementDraftBase):
    """An immutable subreport element under construction."""

    KIND = 'subreport'

    def can_grow(self: _D, value: bool) -> _D:
        """Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true."""
        return self._set('canGrow', value)

    def can_shrink(self: _D, value: bool) -> _D:
        """Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both."""
        return self._set('canShrink', value)

    def report_ref(self: _D, value: str) -> _D:
        """Name of the report this element prints, resolved by the host when the report is rendered. It is not embedded in this template."""
        return self._set('reportRef', value)

    def parameters(self: _D, value: list[ReportParameterBinding]) -> _D:
        """The values handed to the subreport: each name becomes a root identifier of the subreport's data, evaluated in the scope of the band that holds this element."""
        return self._set('parameters', value)

    def generate_own_pages(self: _D, value: bool) -> _D:
        """Whether the subreport prints on pages of its own, with its own page size, instead of flowing into this report's pages."""
        return self._set('generateOwnPages', value)


class CrossBandLineElementDraft(ElementDraftBase):
    """An immutable crossBandLine element under construction."""

    KIND = 'crossBandLine'

    def thickness(self: _D, value: float) -> _D:
        """Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox."""
        return self._set('thickness', value)

    def style(self: _D, value: StrokeStyleValue) -> _D:
        """Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid"."""
        return self._set('style', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def start_band(self: _D, value: str) -> _D:
        """The band the line or box starts in, by id. Flags: REF."""
        return self._set('startBand', value)

    def end_band(self: _D, value: str) -> _D:
        """The band the line or box ends in, by id. Flags: REF."""
        return self._set('endBand', value)

    def start_offset(self: _D, value: float) -> _D:
        """Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE."""
        return self._set('startOffset', value)

    def end_offset(self: _D, value: float) -> _D:
        """Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE."""
        return self._set('endOffset', value)


class CrossBandBoxElementDraft(ElementDraftBase):
    """An immutable crossBandBox element under construction."""

    KIND = 'crossBandBox'

    def thickness(self: _D, value: float) -> _D:
        """Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox."""
        return self._set('thickness', value)

    def style(self: _D, value: StrokeStyleValue) -> _D:
        """Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid"."""
        return self._set('style', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def start_band(self: _D, value: str) -> _D:
        """The band the line or box starts in, by id. Flags: REF."""
        return self._set('startBand', value)

    def end_band(self: _D, value: str) -> _D:
        """The band the line or box ends in, by id. Flags: REF."""
        return self._set('endBand', value)

    def start_offset(self: _D, value: float) -> _D:
        """Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE."""
        return self._set('startOffset', value)

    def end_offset(self: _D, value: float) -> _D:
        """Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE."""
        return self._set('endOffset', value)


class CheckboxElementDraft(ElementDraftBase):
    """An immutable checkbox element under construction."""

    KIND = 'checkbox'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def text(self: _D, value: str) -> _D:
        """What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK."""
        return self._set('text', value)

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def font(self: _D, value: str) -> _D:
        """A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF."""
        return self._set('font', value)

    def size(self: _D, value: float) -> _D:
        """Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL."""
        return self._set('size', value)

    def bold(self: _D, value: bool) -> _D:
        """Bold weight."""
        return self._set('bold', value)

    def italic(self: _D, value: bool) -> _D:
        """Italic style."""
        return self._set('italic', value)

    def underline(self: _D, value: bool) -> _D:
        """Underlined text."""
        return self._set('underline', value)

    def strikethrough(self: _D, value: bool) -> _D:
        """Struck-through text."""
        return self._set('strikethrough', value)

    def text_direction(self: _D, value: TextDirectionValue) -> _D:
        """Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr"."""
        return self._set('textDirection', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def vertical_align(self: _D, value: VerticalAlignValue) -> _D:
        """Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE."""
        return self._set('verticalAlign', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def align(self: _D, value: TextAlignValue) -> _D:
        """Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE."""
        return self._set('align', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def check_state(self: _D, value: CheckStateValue) -> _D:
        """The state the check box shows when it has no expression: unchecked, checked or indeterminate. Default: "unchecked"."""
        return self._set('checkState', value)

    def caption_expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result is the caption instead of text (DevExpress binds Text beside CheckBoxState). Flags: EXPRESSION."""
        return self._set('captionExpression', value)

    def glyph_style(self: _D, value: GlyphStyleValue) -> _D:
        """The predefined glyph the states are drawn with. Default: "standardBox1"."""
        return self._set('glyphStyle', value)

    def glyph_alignment(self: _D, value: GlyphAlignmentValue) -> _D:
        """Where the glyph sits in the frame; the caption takes the rest. Default: "start"."""
        return self._set('glyphAlignment', value)

    def glyph_size(self: _D, value: ReportSize) -> _D:
        """Width and height of the glyph in points. Absent: a square the height of one line of the caption's font."""
        return self._set('glyphSize', value)

    def custom_glyphs(self: _D, value: ReportCheckboxGlyphs) -> _D:
        """A glyph image for each state, replacing glyphStyle for the states it names."""
        return self._set('customGlyphs', value)


class PageBreakElementDraft(ElementDraftBase):
    """An immutable pageBreak element under construction."""

    KIND = 'pageBreak'


class TableOfContentsElementDraft(ElementDraftBase):
    """An immutable tableOfContents element under construction."""

    KIND = 'tableOfContents'

    def toc_title(self: _D, value: ReportTocTitle) -> _D:
        """The title printed above the entries. Absent: no title."""
        return self._set('tocTitle', value)

    def level_default(self: _D, value: ReportTocLevel) -> _D:
        """How entries print that have no level of their own (DevExpress LevelDefault)."""
        return self._set('levelDefault', value)

    def levels(self: _D, value: list[ReportTocLevel]) -> _D:
        """How the entries of nesting level 1, 2, ... print, in order; a level the list does not reach uses levelDefault. At most MAX_REPORT_TOC_LEVELS items."""
        return self._set('levels', value)

    def max_nesting_level(self: _D, value: int) -> _D:
        """The deepest nesting level listed. Absent: no limit (DevExpress 0). Range 1 to 4294967295."""
        return self._set('maxNestingLevel', value)


class CrossTabElementDraft(ElementDraftBase):
    """An immutable crossTab element under construction."""

    KIND = 'crossTab'

    def data_source(self: _D, value: str) -> _D:
        """Expression that yields the rows this node repeats over. Flags: EXPRESSION."""
        return self._set('dataSource', value)

    def cell_padding(self: _D, value: float) -> _D:
        """Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab."""
        return self._set('cellPadding', value)

    def filter(self: _D, value: str) -> _D:
        """Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION."""
        return self._set('filter', value)

    def row_height(self: _D, value: float) -> _D:
        """Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab."""
        return self._set('rowHeight', value)

    def row_fields(self: _D, value: list[ReportCrossTabField]) -> _D:
        """The fields whose values become row headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items."""
        return self._set('rowFields', value)

    def column_fields(self: _D, value: list[ReportCrossTabField]) -> _D:
        """The fields whose values become column headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items."""
        return self._set('columnFields', value)

    def data_fields(self: _D, value: list[ReportCrossTabDataField]) -> _D:
        """The fields summarised where a row and a column meet. At least 1 item(s) when kind=crossTab. At most MAX_REPORT_CROSSTAB_FIELDS items."""
        return self._set('dataFields', value)

    def cross_tab_layout(self: _D, value: ReportCrossTabLayout) -> _D:
        """Where totals and headers sit."""
        return self._set('crossTabLayout', value)

    def cross_tab_print(self: _D, value: ReportCrossTabPrint) -> _D:
        """How a cross-tab wider or taller than the page is cut."""
        return self._set('crossTabPrint', value)

    def show_row_totals(self: _D, value: bool) -> _D:
        """Print a total row for each outer row field value. Default: true."""
        return self._set('showRowTotals', value)

    def show_column_totals(self: _D, value: bool) -> _D:
        """Print a total column for each outer column field value. Default: true."""
        return self._set('showColumnTotals', value)

    def show_row_grand_totals(self: _D, value: bool) -> _D:
        """Print the grand total row. Default: true."""
        return self._set('showRowGrandTotals', value)

    def show_column_grand_totals(self: _D, value: bool) -> _D:
        """Print the grand total column. Default: true."""
        return self._set('showColumnGrandTotals', value)

    def total_text(self: _D, value: str) -> _D:
        """The text of a total header (the header of the total of one value of an outer field). Absent: Total (CROSSTAB_TOTAL_TEXT); empty prints an empty header. Default: "Total". Flags: EMPTY_OK."""
        return self._set('totalText', value)

    def grand_total_text(self: _D, value: str) -> _D:
        """The text of a grand total header. Absent: Grand Total (CROSSTAB_GRAND_TOTAL_TEXT); empty prints an empty header. Default: "Grand Total". Flags: EMPTY_OK."""
        return self._set('grandTotalText', value)

    def row_header_width(self: _D, value: float) -> _D:
        """Width in points of each row-header column. Default: 80. Greater than zero when kind=crossTab."""
        return self._set('rowHeaderWidth', value)

    def column_width(self: _D, value: float) -> _D:
        """Width in points of each data column. Default: 60. Greater than zero when kind=crossTab."""
        return self._set('columnWidth', value)

    def column_auto_width(self: _D, value: CrossTabAutoWidthValue) -> _D:
        """Whether a data column follows the width of its content (DevExpress ColumnAutoWidthMode). Default: "none"."""
        return self._set('columnAutoWidth', value)

    def header_area_style_name(self: _D, value: str) -> _D:
        """Style of the header cells; absent: the element's styleName (DevExpress HeaderAreaStyle). Flags: REF."""
        return self._set('headerAreaStyleName', value)

    def data_area_style_name(self: _D, value: str) -> _D:
        """Style of the data cells; absent: the element's styleName. Flags: REF."""
        return self._set('dataAreaStyleName', value)

    def total_area_style_name(self: _D, value: str) -> _D:
        """Style of the total and grand total cells; absent: the element's styleName. Flags: REF."""
        return self._set('totalAreaStyleName', value)


class SparklineElementDraft(ElementDraftBase):
    """An immutable sparkline element under construction."""

    KIND = 'sparkline'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def data_source(self: _D, value: str) -> _D:
        """Expression that yields the rows this node repeats over. Flags: EXPRESSION."""
        return self._set('dataSource', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def filter(self: _D, value: str) -> _D:
        """Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION."""
        return self._set('filter', value)

    def sort_fields(self: _D, value: list[ReportSortField]) -> _D:
        """Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items."""
        return self._set('sortFields', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def sparkline(self: _D, value: ReportSparkline) -> _D:
        """How the sparkline draws its values."""
        return self._set('sparkline', value)

    def value_expression(self: _D, value: str) -> _D:
        """Expression over each row of dataSource whose result is one point (DevExpress ValueMember). Required on a sparkline. Flags: EXPRESSION."""
        return self._set('valueExpression', value)


class CharacterCombElementDraft(ElementDraftBase):
    """An immutable characterComb element under construction."""

    KIND = 'characterComb'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def text(self: _D, value: str) -> _D:
        """What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK."""
        return self._set('text', value)

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def font(self: _D, value: str) -> _D:
        """A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF."""
        return self._set('font', value)

    def size(self: _D, value: float) -> _D:
        """Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL."""
        return self._set('size', value)

    def bold(self: _D, value: bool) -> _D:
        """Bold weight."""
        return self._set('bold', value)

    def italic(self: _D, value: bool) -> _D:
        """Italic style."""
        return self._set('italic', value)

    def underline(self: _D, value: bool) -> _D:
        """Underlined text."""
        return self._set('underline', value)

    def strikethrough(self: _D, value: bool) -> _D:
        """Struck-through text."""
        return self._set('strikethrough', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def vertical_align(self: _D, value: VerticalAlignValue) -> _D:
        """Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE."""
        return self._set('verticalAlign', value)

    def align(self: _D, value: TextAlignValue) -> _D:
        """Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE."""
        return self._set('align', value)

    def format(self: _D, value: str) -> _D:
        """Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING."""
        return self._set('format', value)

    def xlsx_format(self: _D, value: str) -> _D:
        """The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format."""
        return self._set('xlsxFormat', value)

    def null_value_text(self: _D, value: str) -> _D:
        """Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText)."""
        return self._set('nullValueText', value)

    def can_grow(self: _D, value: bool) -> _D:
        """Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true."""
        return self._set('canGrow', value)

    def can_shrink(self: _D, value: bool) -> _D:
        """Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both."""
        return self._set('canShrink', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def auto_width(self: _D, value: bool) -> _D:
        """Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move."""
        return self._set('autoWidth', value)

    def cell_size_mode(self: _D, value: CombSizeModeValue) -> _D:
        """Whether the cell size follows the font. Default: "custom"."""
        return self._set('cellSizeMode', value)

    def cell_width(self: _D, value: float) -> _D:
        """Cell width in points; read when cellSizeMode is custom or autoHeight. Default: 14. Greater than zero when kind=characterComb."""
        return self._set('cellWidth', value)

    def cell_height(self: _D, value: float) -> _D:
        """Cell height in points; read when cellSizeMode is custom or autoWidth. Default: 18. Greater than zero when kind=characterComb."""
        return self._set('cellHeight', value)

    def cell_horizontal_spacing(self: _D, value: float) -> _D:
        """Space between two cells of a row, in points. Default: 0. Range 0 to inf when kind=characterComb."""
        return self._set('cellHorizontalSpacing', value)

    def cell_vertical_spacing(self: _D, value: float) -> _D:
        """Space between two rows of cells, in points. Default: 0. Range 0 to inf when kind=characterComb."""
        return self._set('cellVerticalSpacing', value)


class ZipCodeElementDraft(ElementDraftBase):
    """An immutable zipCode element under construction."""

    KIND = 'zipCode'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def text(self: _D, value: str) -> _D:
        """What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK."""
        return self._set('text', value)

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def color(self: _D, value: str) -> _D:
        """Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink."""
        return self._set('color', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def segment_width(self: _D, value: float) -> _D:
        """Stroke width in points of the segments the digits are drawn with. Default: 1. Greater than zero when kind=zipCode."""
        return self._set('segmentWidth', value)


class PdfContentElementDraft(ElementDraftBase):
    """An immutable pdfContent element under construction."""

    KIND = 'pdfContent'

    def expression(self: _D, value: str) -> _D:
        """Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION."""
        return self._set('expression', value)

    def asset_id(self: _D, value: str) -> _D:
        """The asset this image shows, by the id declared under the template's assets. Flags: REF."""
        return self._set('assetId', value)

    def anchor(self: _D, value: ImageAnchorValue) -> _D:
        """Where the image sits inside its frame when it does not fill it. Default: "center"."""
        return self._set('anchor', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def page_range(self: _D, value: str) -> _D:
        """The pages of the PDF to print, as 1,3-5,8- ; absent: every page (DevExpress PageRange). Flags: PAGE_RANGE."""
        return self._set('pageRange', value)

    def embed(self: _D, value: bool) -> _D:
        """Embed the one selected page in the frame. Absent: print each selected page as a page of this report (DevExpress GenerateOwnPages, true by default, inverted so that absent is the default)."""
        return self._set('embed', value)


class PdfSignatureElementDraft(ElementDraftBase):
    """An immutable pdfSignature element under construction."""

    KIND = 'pdfSignature'

    def corner_radius(self: _D, value: float) -> _D:
        """Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf."""
        return self._set('cornerRadius', value)

    def background(self: _D, value: str) -> _D:
        """Colour the frame is filled with, behind the content and the border. Absent means no fill."""
        return self._set('background', value)

    def opacity(self: _D, value: float) -> _D:
        """How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1."""
        return self._set('opacity', value)

    def padding(self: _D, value: ReportPadding) -> _D:
        """Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side."""
        return self._set('padding', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)

    def signature_options(self: _D, value: ReportSignatureOptions) -> _D:
        """What the signature field shows."""
        return self._set('signatureOptions', value)


class Model3dElementDraft(ElementDraftBase):
    """An immutable model3d element under construction."""

    KIND = 'model3d'

    def asset_id(self: _D, value: str) -> _D:
        """The asset this image shows, by the id declared under the template's assets. Flags: REF."""
        return self._set('assetId', value)

    def poster_asset_id(self: _D, value: str) -> _D:
        """The image a model3d element shows in every output that cannot carry a 3D annotation, and under the annotation (drawn as page content) until it is activated, by the id declared under the template's assets. Flags: REF."""
        return self._set('posterAssetId', value)

    def anchor_vertical(self: _D, value: VerticalAnchorValue) -> _D:
        """How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none"."""
        return self._set('anchorVertical', value)

    def anchor_horizontal(self: _D, value: HorizontalAnchorValue) -> _D:
        """How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none"."""
        return self._set('anchorHorizontal', value)


ElementDraft = Union[TextElementDraft, RichTextElementDraft, ImageElementDraft, ShapeElementDraft, LineElementDraft, PathElementDraft, GroupElementDraft, TableElementDraft, ChartElementDraft, BarcodeElementDraft, PageNumberElementDraft, PageCountElementDraft, NoteElementDraft, SubreportElementDraft, CrossBandLineElementDraft, CrossBandBoxElementDraft, CheckboxElementDraft, PageBreakElementDraft, TableOfContentsElementDraft, CrossTabElementDraft, SparklineElementDraft, CharacterCombElementDraft, ZipCodeElementDraft, PdfContentElementDraft, PdfSignatureElementDraft, Model3dElementDraft]
"""Any Element draft."""

ElementNode = Union[ElementDraft, ReportElement]
"""A Element as a draft or a plain dictionary."""


def page(
    *,
    elements: Sequence[ElementNode],
    id: str | None = None,
    width: float | None = None,
    height: float | None = None,
    paper_kind: PaperKindValue | None = None,
    landscape: bool | None = None,
    margins: ReportMargins | None = None,
    bands: Sequence[BandNode] | None = None,
    guides: list[ReportGuide] | None = None,
    background: str | None = None,
) -> PageDraft:
    """Starts a Page draft from its members."""
    return PageDraft({'elements': elements, 'id': id, 'width': width, 'height': height, 'paperKind': paper_kind, 'landscape': landscape, 'margins': margins, 'bands': bands, 'guides': guides, 'background': background})


class _BandHelpers:
    """One helper per BandKind value: `band.reportHeader(...)`."""

    @staticmethod
    def report_header(
        *,
        height: float,
        elements: Sequence[ElementNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
    ) -> ReportHeaderBandDraft:
        """Report header band."""
        return ReportHeaderBandDraft({'height': height, 'elements': elements, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'subBands': sub_bands})

    @staticmethod
    def report_footer(
        *,
        height: float,
        elements: Sequence[ElementNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        print_at_bottom: bool | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
    ) -> ReportFooterBandDraft:
        """Report footer band."""
        return ReportFooterBandDraft({'height': height, 'elements': elements, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'printAtBottom': print_at_bottom, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'subBands': sub_bands})

    @staticmethod
    def page_header(
        *,
        height: float,
        elements: Sequence[ElementNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        print_on: PrintOnPagesValue | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
        print_across_bands: bool | None = None,
    ) -> PageHeaderBandDraft:
        """Page header band."""
        return PageHeaderBandDraft({'height': height, 'elements': elements, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'printOn': print_on, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'subBands': sub_bands, 'printAcrossBands': print_across_bands})

    @staticmethod
    def page_footer(
        *,
        height: float,
        elements: Sequence[ElementNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        print_on: PrintOnPagesValue | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
    ) -> PageFooterBandDraft:
        """Page footer band."""
        return PageFooterBandDraft({'height': height, 'elements': elements, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'printOn': print_on, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'subBands': sub_bands})

    @staticmethod
    def group_header(
        *,
        height: float,
        elements: Sequence[ElementNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        group_sort_order: SortOrderValue | None = None,
        group_sorting_summary: ReportGroupSortingSummary | None = None,
        repeat_every_page: bool | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
        print_across_bands: bool | None = None,
    ) -> GroupHeaderBandDraft:
        """Group header band."""
        return GroupHeaderBandDraft({'height': height, 'elements': elements, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'groupSortOrder': group_sort_order, 'groupSortingSummary': group_sorting_summary, 'repeatEveryPage': repeat_every_page, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'subBands': sub_bands, 'printAcrossBands': print_across_bands})

    @staticmethod
    def group_footer(
        *,
        height: float,
        elements: Sequence[ElementNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        repeat_every_page: bool | None = None,
        print_at_bottom: bool | None = None,
        keep_with_previous: bool | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
    ) -> GroupFooterBandDraft:
        """Group footer band."""
        return GroupFooterBandDraft({'height': height, 'elements': elements, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'repeatEveryPage': repeat_every_page, 'printAtBottom': print_at_bottom, 'keepWithPrevious': keep_with_previous, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'subBands': sub_bands})

    @staticmethod
    def detail(
        *,
        height: float,
        elements: Sequence[ElementNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        odd_style_name: str | None = None,
        even_style_name: str | None = None,
        filter: str | None = None,
        sort_fields: list[ReportSortField] | None = None,
        multi_column: ReportMultiColumn | None = None,
        fill_empty_space: bool | None = None,
        keep_together_with_detail_reports: bool | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
    ) -> DetailBandDraft:
        """Repeating detail band."""
        return DetailBandDraft({'height': height, 'elements': elements, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'oddStyleName': odd_style_name, 'evenStyleName': even_style_name, 'filter': filter, 'sortFields': sort_fields, 'multiColumn': multi_column, 'fillEmptySpace': fill_empty_space, 'keepTogetherWithDetailReports': keep_together_with_detail_reports, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'subBands': sub_bands})

    @staticmethod
    def detail_report(
        *,
        height: float,
        elements: Sequence[ElementNode],
        bands: Sequence[BandNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        print_on_empty_data_source: bool | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
    ) -> DetailReportBandDraft:
        """Master-detail: a nested set of bands printed once for each row of the band above it."""
        return DetailReportBandDraft({'height': height, 'elements': elements, 'bands': bands, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'printOnEmptyDataSource': print_on_empty_data_source, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'subBands': sub_bands})

    @staticmethod
    def sub_band(
        *,
        height: float,
        elements: Sequence[ElementNode],
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        page_break_before: bool | None = None,
        page_break_after: bool | None = None,
        keep_together: bool | None = None,
        keep_with_next: bool | None = None,
        page_break_before_except_first: bool | None = None,
        page_break_after_except_last: bool | None = None,
        print_across_bands: bool | None = None,
    ) -> SubBandBandDraft:
        """A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility."""
        return SubBandBandDraft({'height': height, 'elements': elements, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'pageBreakBefore': page_break_before, 'pageBreakAfter': page_break_after, 'keepTogether': keep_together, 'keepWithNext': keep_with_next, 'pageBreakBeforeExceptFirst': page_break_before_except_first, 'pageBreakAfterExceptLast': page_break_after_except_last, 'printAcrossBands': print_across_bands})

    @staticmethod
    def vertical_header(
        *,
        height: float,
        elements: Sequence[ElementNode],
        width: float,
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        repeat_every_page: bool | None = None,
        sub_bands: Sequence[BandNode] | None = None,
    ) -> VerticalHeaderBandDraft:
        """Vertical report: the column before the records, such as the field names."""
        return VerticalHeaderBandDraft({'height': height, 'elements': elements, 'width': width, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'repeatEveryPage': repeat_every_page, 'subBands': sub_bands})

    @staticmethod
    def vertical_detail(
        *,
        height: float,
        elements: Sequence[ElementNode],
        width: float,
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        odd_style_name: str | None = None,
        even_style_name: str | None = None,
        filter: str | None = None,
        sort_fields: list[ReportSortField] | None = None,
        sub_bands: Sequence[BandNode] | None = None,
        band_layout: VerticalBandLayoutValue | None = None,
        right_to_left: bool | None = None,
    ) -> VerticalDetailBandDraft:
        """Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right."""
        return VerticalDetailBandDraft({'height': height, 'elements': elements, 'width': width, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'oddStyleName': odd_style_name, 'evenStyleName': even_style_name, 'filter': filter, 'sortFields': sort_fields, 'subBands': sub_bands, 'bandLayout': band_layout, 'rightToLeft': right_to_left})

    @staticmethod
    def vertical_total(
        *,
        height: float,
        elements: Sequence[ElementNode],
        width: float,
        id: str | None = None,
        data_source: str | None = None,
        group_expression: str | None = None,
        visible_when: str | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        accessible_description: str | None = None,
        sub_bands: Sequence[BandNode] | None = None,
    ) -> VerticalTotalBandDraft:
        """Vertical report: the column after the records, such as the totals."""
        return VerticalTotalBandDraft({'height': height, 'elements': elements, 'width': width, 'id': id, 'dataSource': data_source, 'groupExpression': group_expression, 'visibleWhen': visible_when, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'accessibleDescription': accessible_description, 'subBands': sub_bands})


band = _BandHelpers()
"""The Band helpers."""


class _ElementHelpers:
    """One helper per ElementKind value: `el.text(...)`."""

    @staticmethod
    def text(
        *,
        frame: ReportFrame,
        text: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        expression: str | None = None,
        font: str | None = None,
        size: float | None = None,
        bold: bool | None = None,
        italic: bool | None = None,
        underline: bool | None = None,
        strikethrough: bool | None = None,
        text_direction: TextDirectionValue | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        line_spacing: float | None = None,
        vertical_align: VerticalAlignValue | None = None,
        padding: ReportPadding | None = None,
        align: TextAlignValue | None = None,
        wrap: bool | None = None,
        max_lines: int | None = None,
        trimming: TextTrimmingValue | None = None,
        text_fit: TextFitValue | None = None,
        min_size: float | None = None,
        format: str | None = None,
        xlsx_format: str | None = None,
        null_value_text: str | None = None,
        summary: ReportSummary | None = None,
        process_duplicates: ProcessDuplicatesModeValue | None = None,
        process_duplicates_target: ProcessDuplicatesTargetValue | None = None,
        tag: str | None = None,
        can_grow: bool | None = None,
        can_shrink: bool | None = None,
        keep_together: bool | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        auto_width: bool | None = None,
    ) -> TextElementDraft:
        """Plain or data-bound text element."""
        return TextElementDraft({'frame': frame, 'text': text, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'expression': expression, 'font': font, 'size': size, 'bold': bold, 'italic': italic, 'underline': underline, 'strikethrough': strikethrough, 'textDirection': text_direction, 'color': color, 'background': background, 'opacity': opacity, 'lineSpacing': line_spacing, 'verticalAlign': vertical_align, 'padding': padding, 'align': align, 'wrap': wrap, 'maxLines': max_lines, 'trimming': trimming, 'textFit': text_fit, 'minSize': min_size, 'format': format, 'xlsxFormat': xlsx_format, 'nullValueText': null_value_text, 'summary': summary, 'processDuplicates': process_duplicates, 'processDuplicatesTarget': process_duplicates_target, 'tag': tag, 'canGrow': can_grow, 'canShrink': can_shrink, 'keepTogether': keep_together, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'autoWidth': auto_width})

    @staticmethod
    def rich_text(
        *,
        frame: ReportFrame,
        spans: list[ReportSpan],
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        text_direction: TextDirectionValue | None = None,
        background: str | None = None,
        opacity: float | None = None,
        line_spacing: float | None = None,
        vertical_align: VerticalAlignValue | None = None,
        padding: ReportPadding | None = None,
        align: TextAlignValue | None = None,
        wrap: bool | None = None,
        max_lines: int | None = None,
        trimming: TextTrimmingValue | None = None,
        text_fit: TextFitValue | None = None,
        min_size: float | None = None,
        process_duplicates: ProcessDuplicatesModeValue | None = None,
        process_duplicates_target: ProcessDuplicatesTargetValue | None = None,
        tag: str | None = None,
        can_grow: bool | None = None,
        can_shrink: bool | None = None,
        keep_together: bool | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
    ) -> RichTextElementDraft:
        """Structured rich-text span element."""
        return RichTextElementDraft({'frame': frame, 'spans': spans, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'textDirection': text_direction, 'background': background, 'opacity': opacity, 'lineSpacing': line_spacing, 'verticalAlign': vertical_align, 'padding': padding, 'align': align, 'wrap': wrap, 'maxLines': max_lines, 'trimming': trimming, 'textFit': text_fit, 'minSize': min_size, 'processDuplicates': process_duplicates, 'processDuplicatesTarget': process_duplicates_target, 'tag': tag, 'canGrow': can_grow, 'canShrink': can_shrink, 'keepTogether': keep_together, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal})

    @staticmethod
    def image(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        expression: str | None = None,
        asset_id: str | None = None,
        fit: ImageFitValue | None = None,
        anchor: ImageAnchorValue | None = None,
        background: str | None = None,
        opacity: float | None = None,
        padding: ReportPadding | None = None,
        process_duplicates: ProcessDuplicatesModeValue | None = None,
        process_duplicates_target: ProcessDuplicatesTargetValue | None = None,
        tag: str | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
    ) -> ImageElementDraft:
        """Image asset element."""
        return ImageElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'expression': expression, 'assetId': asset_id, 'fit': fit, 'anchor': anchor, 'background': background, 'opacity': opacity, 'padding': padding, 'processDuplicates': process_duplicates, 'processDuplicatesTarget': process_duplicates_target, 'tag': tag, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal})

    @staticmethod
    def shape(
        *,
        frame: ReportFrame,
        shape: ShapeKindValue,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        thickness: float | None = None,
        style: StrokeStyleValue | None = None,
        fill: str | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        sides: int | None = None,
        arrow_height: float | None = None,
        arrow_width: float | None = None,
        tip_length: float | None = None,
        tail_length: float | None = None,
        horizontal_line_width: float | None = None,
        vertical_line_width: float | None = None,
        star_points: int | None = None,
        concavity: float | None = None,
        fillet: float | None = None,
    ) -> ShapeElementDraft:
        """Shape element."""
        return ShapeElementDraft({'frame': frame, 'shape': shape, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'thickness': thickness, 'style': style, 'fill': fill, 'color': color, 'background': background, 'opacity': opacity, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'sides': sides, 'arrowHeight': arrow_height, 'arrowWidth': arrow_width, 'tipLength': tip_length, 'tailLength': tail_length, 'horizontalLineWidth': horizontal_line_width, 'verticalLineWidth': vertical_line_width, 'starPoints': star_points, 'concavity': concavity, 'fillet': fillet})

    @staticmethod
    def line(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        direction: LineDirectionValue | None = None,
        thickness: float | None = None,
        style: StrokeStyleValue | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
    ) -> LineElementDraft:
        """Straight line element."""
        return LineElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'direction': direction, 'thickness': thickness, 'style': style, 'color': color, 'background': background, 'opacity': opacity, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal})

    @staticmethod
    def path(
        *,
        frame: ReportFrame,
        path_data: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        thickness: float | None = None,
        style: StrokeStyleValue | None = None,
        fill: str | None = None,
        fill_rule: FillRuleValue | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
    ) -> PathElementDraft:
        """SVG path element."""
        return PathElementDraft({'frame': frame, 'pathData': path_data, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'thickness': thickness, 'style': style, 'fill': fill, 'fillRule': fill_rule, 'color': color, 'background': background, 'opacity': opacity, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal})

    @staticmethod
    def group(
        *,
        frame: ReportFrame,
        children: Sequence[ElementNode],
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        background: str | None = None,
        opacity: float | None = None,
        can_grow: bool | None = None,
        can_shrink: bool | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
    ) -> GroupElementDraft:
        """Child-element group."""
        return GroupElementDraft({'frame': frame, 'children': children, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'background': background, 'opacity': opacity, 'canGrow': can_grow, 'canShrink': can_shrink, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal})

    @staticmethod
    def table(
        *,
        frame: ReportFrame,
        data_source: str,
        columns: list[ReportTableColumn],
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        odd_style_name: str | None = None,
        even_style_name: str | None = None,
        corner_radius: float | None = None,
        cell_padding: float | None = None,
        background: str | None = None,
        opacity: float | None = None,
        filter: str | None = None,
        sort_fields: list[ReportSortField] | None = None,
        can_grow: bool | None = None,
        can_shrink: bool | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        row_height: float | None = None,
        repeat_header: bool | None = None,
        header_rows: list[ReportTableRow] | None = None,
        total_rows: list[ReportTableRow] | None = None,
    ) -> TableElementDraft:
        """Data-bound table element."""
        return TableElementDraft({'frame': frame, 'dataSource': data_source, 'columns': columns, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'oddStyleName': odd_style_name, 'evenStyleName': even_style_name, 'cornerRadius': corner_radius, 'cellPadding': cell_padding, 'background': background, 'opacity': opacity, 'filter': filter, 'sortFields': sort_fields, 'canGrow': can_grow, 'canShrink': can_shrink, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'rowHeight': row_height, 'repeatHeader': repeat_header, 'headerRows': header_rows, 'totalRows': total_rows})

    @staticmethod
    def chart(
        *,
        frame: ReportFrame,
        chart_kind: ChartKindValue,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        data_source: str | None = None,
        series: list[ReportChartSeries] | None = None,
        legend_position: LegendPositionValue | None = None,
        legend_align: LegendAlignValue | None = None,
        legend_border: ReportBorder | None = None,
        legend_gap: float | None = None,
        legend_padding: float | None = None,
        legend_overflow: LegendOverflowValue | None = None,
        background: str | None = None,
        opacity: float | None = None,
        filter: str | None = None,
        sort_fields: list[ReportSortField] | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        titles: list[ReportChartTitle] | None = None,
        category_axis: ReportChartAxis | None = None,
        value_axis: ReportChartAxis | None = None,
        palette: list[ReportPaletteEntry] | None = None,
        series_by: str | None = None,
        series_template: ReportSeriesTemplate | None = None,
        series_sorting: SortOrderValue | None = None,
        palette_name: ChartPaletteNameValue | None = None,
    ) -> ChartElementDraft:
        """Declarative chart element."""
        return ChartElementDraft({'frame': frame, 'chartKind': chart_kind, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'dataSource': data_source, 'series': series, 'legendPosition': legend_position, 'legendAlign': legend_align, 'legendBorder': legend_border, 'legendGap': legend_gap, 'legendPadding': legend_padding, 'legendOverflow': legend_overflow, 'background': background, 'opacity': opacity, 'filter': filter, 'sortFields': sort_fields, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'titles': titles, 'categoryAxis': category_axis, 'valueAxis': value_axis, 'palette': palette, 'seriesBy': series_by, 'seriesTemplate': series_template, 'seriesSorting': series_sorting, 'paletteName': palette_name})

    @staticmethod
    def barcode(
        *,
        frame: ReportFrame,
        text: str,
        barcode_kind: BarcodeKindValue,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        expression: str | None = None,
        font: str | None = None,
        size: float | None = None,
        bold: bool | None = None,
        italic: bool | None = None,
        anchor: ImageAnchorValue | None = None,
        background: str | None = None,
        opacity: float | None = None,
        vertical_align: VerticalAlignValue | None = None,
        padding: ReportPadding | None = None,
        align: TextAlignValue | None = None,
        process_duplicates: ProcessDuplicatesModeValue | None = None,
        process_duplicates_target: ProcessDuplicatesTargetValue | None = None,
        tag: str | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        show_text: bool | None = None,
        module_width: float | None = None,
        qr_error_correction: QrErrorCorrectionValue | None = None,
        check_digit: CheckDigitValue | None = None,
        full_ascii: bool | None = None,
        payment: ReportPayment | None = None,
        composite: ReportComposite | None = None,
        pzn: ReportPzn | None = None,
        vin: ReportVin | None = None,
        publication: ReportPublication | None = None,
        identcode: ReportIdentcode | None = None,
        leitcode: ReportLeitcode | None = None,
        sscc: ReportSscc | None = None,
        cepnet: ReportCepnet | None = None,
        hibc: ReportHibc | None = None,
        gs1_digital_link: ReportGs1DigitalLink | None = None,
        postpac: ReportPostPac | None = None,
        swiss_qr_bill: ReportSwissQrBill | None = None,
    ) -> BarcodeElementDraft:
        """Barcode element."""
        return BarcodeElementDraft({'frame': frame, 'text': text, 'barcodeKind': barcode_kind, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'expression': expression, 'font': font, 'size': size, 'bold': bold, 'italic': italic, 'anchor': anchor, 'background': background, 'opacity': opacity, 'verticalAlign': vertical_align, 'padding': padding, 'align': align, 'processDuplicates': process_duplicates, 'processDuplicatesTarget': process_duplicates_target, 'tag': tag, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'showText': show_text, 'moduleWidth': module_width, 'qrErrorCorrection': qr_error_correction, 'checkDigit': check_digit, 'fullAscii': full_ascii, 'payment': payment, 'composite': composite, 'pzn': pzn, 'vin': vin, 'publication': publication, 'identcode': identcode, 'leitcode': leitcode, 'sscc': sscc, 'cepnet': cepnet, 'hibc': hibc, 'gs1DigitalLink': gs1_digital_link, 'postpac': postpac, 'swissQrBill': swiss_qr_bill})

    @staticmethod
    def page_number(
        *,
        frame: ReportFrame,
        text: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        expression: str | None = None,
        font: str | None = None,
        size: float | None = None,
        bold: bool | None = None,
        italic: bool | None = None,
        underline: bool | None = None,
        strikethrough: bool | None = None,
        text_direction: TextDirectionValue | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        line_spacing: float | None = None,
        vertical_align: VerticalAlignValue | None = None,
        padding: ReportPadding | None = None,
        align: TextAlignValue | None = None,
        wrap: bool | None = None,
        max_lines: int | None = None,
        trimming: TextTrimmingValue | None = None,
        text_fit: TextFitValue | None = None,
        min_size: float | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        auto_width: bool | None = None,
        start_page_number: int | None = None,
        running_band: str | None = None,
    ) -> PageNumberElementDraft:
        """Current page number."""
        return PageNumberElementDraft({'frame': frame, 'text': text, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'expression': expression, 'font': font, 'size': size, 'bold': bold, 'italic': italic, 'underline': underline, 'strikethrough': strikethrough, 'textDirection': text_direction, 'color': color, 'background': background, 'opacity': opacity, 'lineSpacing': line_spacing, 'verticalAlign': vertical_align, 'padding': padding, 'align': align, 'wrap': wrap, 'maxLines': max_lines, 'trimming': trimming, 'textFit': text_fit, 'minSize': min_size, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'autoWidth': auto_width, 'startPageNumber': start_page_number, 'runningBand': running_band})

    @staticmethod
    def page_count(
        *,
        frame: ReportFrame,
        text: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        expression: str | None = None,
        font: str | None = None,
        size: float | None = None,
        bold: bool | None = None,
        italic: bool | None = None,
        underline: bool | None = None,
        strikethrough: bool | None = None,
        text_direction: TextDirectionValue | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        line_spacing: float | None = None,
        vertical_align: VerticalAlignValue | None = None,
        padding: ReportPadding | None = None,
        align: TextAlignValue | None = None,
        wrap: bool | None = None,
        max_lines: int | None = None,
        trimming: TextTrimmingValue | None = None,
        text_fit: TextFitValue | None = None,
        min_size: float | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        auto_width: bool | None = None,
        start_page_number: int | None = None,
        running_band: str | None = None,
    ) -> PageCountElementDraft:
        """Total page count."""
        return PageCountElementDraft({'frame': frame, 'text': text, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'expression': expression, 'font': font, 'size': size, 'bold': bold, 'italic': italic, 'underline': underline, 'strikethrough': strikethrough, 'textDirection': text_direction, 'color': color, 'background': background, 'opacity': opacity, 'lineSpacing': line_spacing, 'verticalAlign': vertical_align, 'padding': padding, 'align': align, 'wrap': wrap, 'maxLines': max_lines, 'trimming': trimming, 'textFit': text_fit, 'minSize': min_size, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'autoWidth': auto_width, 'startPageNumber': start_page_number, 'runningBand': running_band})

    @staticmethod
    def note(
        *,
        frame: ReportFrame,
        text: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
    ) -> NoteElementDraft:
        """Design-time note: shown in the designer, never rendered."""
        return NoteElementDraft({'frame': frame, 'text': text, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role})

    @staticmethod
    def subreport(
        *,
        frame: ReportFrame,
        report_ref: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        can_grow: bool | None = None,
        can_shrink: bool | None = None,
        parameters: list[ReportParameterBinding] | None = None,
        generate_own_pages: bool | None = None,
    ) -> SubreportElementDraft:
        """Another report printed in place of this element: its bands flow through the pages of this report."""
        return SubreportElementDraft({'frame': frame, 'reportRef': report_ref, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'canGrow': can_grow, 'canShrink': can_shrink, 'parameters': parameters, 'generateOwnPages': generate_own_pages})

    @staticmethod
    def cross_band_line(
        *,
        frame: ReportFrame,
        start_band: str,
        end_band: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        thickness: float | None = None,
        style: StrokeStyleValue | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        start_offset: float | None = None,
        end_offset: float | None = None,
    ) -> CrossBandLineElementDraft:
        """A vertical line drawn through several bands of the page."""
        return CrossBandLineElementDraft({'frame': frame, 'startBand': start_band, 'endBand': end_band, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'thickness': thickness, 'style': style, 'color': color, 'background': background, 'opacity': opacity, 'anchorVertical': anchor_vertical, 'startOffset': start_offset, 'endOffset': end_offset})

    @staticmethod
    def cross_band_box(
        *,
        frame: ReportFrame,
        start_band: str,
        end_band: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        thickness: float | None = None,
        style: StrokeStyleValue | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        start_offset: float | None = None,
        end_offset: float | None = None,
    ) -> CrossBandBoxElementDraft:
        """A rectangle drawn through several bands of the page."""
        return CrossBandBoxElementDraft({'frame': frame, 'startBand': start_band, 'endBand': end_band, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'thickness': thickness, 'style': style, 'color': color, 'background': background, 'opacity': opacity, 'anchorVertical': anchor_vertical, 'startOffset': start_offset, 'endOffset': end_offset})

    @staticmethod
    def checkbox(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        text: str | None = None,
        expression: str | None = None,
        font: str | None = None,
        size: float | None = None,
        bold: bool | None = None,
        italic: bool | None = None,
        underline: bool | None = None,
        strikethrough: bool | None = None,
        text_direction: TextDirectionValue | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        vertical_align: VerticalAlignValue | None = None,
        padding: ReportPadding | None = None,
        align: TextAlignValue | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        check_state: CheckStateValue | None = None,
        caption_expression: str | None = None,
        glyph_style: GlyphStyleValue | None = None,
        glyph_alignment: GlyphAlignmentValue | None = None,
        glyph_size: ReportSize | None = None,
        custom_glyphs: ReportCheckboxGlyphs | None = None,
    ) -> CheckboxElementDraft:
        """A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox)."""
        return CheckboxElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'text': text, 'expression': expression, 'font': font, 'size': size, 'bold': bold, 'italic': italic, 'underline': underline, 'strikethrough': strikethrough, 'textDirection': text_direction, 'color': color, 'background': background, 'opacity': opacity, 'verticalAlign': vertical_align, 'padding': padding, 'align': align, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'checkState': check_state, 'captionExpression': caption_expression, 'glyphStyle': glyph_style, 'glyphAlignment': glyph_alignment, 'glyphSize': glyph_size, 'customGlyphs': custom_glyphs})

    @staticmethod
    def page_break(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
    ) -> PageBreakElementDraft:
        """A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak)."""
        return PageBreakElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role})

    @staticmethod
    def table_of_contents(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        toc_title: ReportTocTitle | None = None,
        level_default: ReportTocLevel | None = None,
        levels: list[ReportTocLevel] | None = None,
        max_nesting_level: int | None = None,
    ) -> TableOfContentsElementDraft:
        """A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents)."""
        return TableOfContentsElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'tocTitle': toc_title, 'levelDefault': level_default, 'levels': levels, 'maxNestingLevel': max_nesting_level})

    @staticmethod
    def cross_tab(
        *,
        frame: ReportFrame,
        data_source: str,
        data_fields: list[ReportCrossTabDataField],
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        cell_padding: float | None = None,
        filter: str | None = None,
        row_height: float | None = None,
        row_fields: list[ReportCrossTabField] | None = None,
        column_fields: list[ReportCrossTabField] | None = None,
        cross_tab_layout: ReportCrossTabLayout | None = None,
        cross_tab_print: ReportCrossTabPrint | None = None,
        show_row_totals: bool | None = None,
        show_column_totals: bool | None = None,
        show_row_grand_totals: bool | None = None,
        show_column_grand_totals: bool | None = None,
        total_text: str | None = None,
        grand_total_text: str | None = None,
        row_header_width: float | None = None,
        column_width: float | None = None,
        column_auto_width: CrossTabAutoWidthValue | None = None,
        header_area_style_name: str | None = None,
        data_area_style_name: str | None = None,
        total_area_style_name: str | None = None,
    ) -> CrossTabElementDraft:
        """A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab)."""
        return CrossTabElementDraft({'frame': frame, 'dataSource': data_source, 'dataFields': data_fields, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cellPadding': cell_padding, 'filter': filter, 'rowHeight': row_height, 'rowFields': row_fields, 'columnFields': column_fields, 'crossTabLayout': cross_tab_layout, 'crossTabPrint': cross_tab_print, 'showRowTotals': show_row_totals, 'showColumnTotals': show_column_totals, 'showRowGrandTotals': show_row_grand_totals, 'showColumnGrandTotals': show_column_grand_totals, 'totalText': total_text, 'grandTotalText': grand_total_text, 'rowHeaderWidth': row_header_width, 'columnWidth': column_width, 'columnAutoWidth': column_auto_width, 'headerAreaStyleName': header_area_style_name, 'dataAreaStyleName': data_area_style_name, 'totalAreaStyleName': total_area_style_name})

    @staticmethod
    def sparkline(
        *,
        frame: ReportFrame,
        data_source: str,
        sparkline: ReportSparkline,
        value_expression: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        background: str | None = None,
        opacity: float | None = None,
        padding: ReportPadding | None = None,
        filter: str | None = None,
        sort_fields: list[ReportSortField] | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
    ) -> SparklineElementDraft:
        """A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline)."""
        return SparklineElementDraft({'frame': frame, 'dataSource': data_source, 'sparkline': sparkline, 'valueExpression': value_expression, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'background': background, 'opacity': opacity, 'padding': padding, 'filter': filter, 'sortFields': sort_fields, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal})

    @staticmethod
    def character_comb(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        text: str | None = None,
        expression: str | None = None,
        font: str | None = None,
        size: float | None = None,
        bold: bool | None = None,
        italic: bool | None = None,
        underline: bool | None = None,
        strikethrough: bool | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        vertical_align: VerticalAlignValue | None = None,
        align: TextAlignValue | None = None,
        format: str | None = None,
        xlsx_format: str | None = None,
        null_value_text: str | None = None,
        can_grow: bool | None = None,
        can_shrink: bool | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        auto_width: bool | None = None,
        cell_size_mode: CombSizeModeValue | None = None,
        cell_width: float | None = None,
        cell_height: float | None = None,
        cell_horizontal_spacing: float | None = None,
        cell_vertical_spacing: float | None = None,
    ) -> CharacterCombElementDraft:
        """Text printed one character to a cell (DevExpress XRCharacterComb)."""
        return CharacterCombElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'text': text, 'expression': expression, 'font': font, 'size': size, 'bold': bold, 'italic': italic, 'underline': underline, 'strikethrough': strikethrough, 'color': color, 'background': background, 'opacity': opacity, 'verticalAlign': vertical_align, 'align': align, 'format': format, 'xlsxFormat': xlsx_format, 'nullValueText': null_value_text, 'canGrow': can_grow, 'canShrink': can_shrink, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'autoWidth': auto_width, 'cellSizeMode': cell_size_mode, 'cellWidth': cell_width, 'cellHeight': cell_height, 'cellHorizontalSpacing': cell_horizontal_spacing, 'cellVerticalSpacing': cell_vertical_spacing})

    @staticmethod
    def zip_code(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        text: str | None = None,
        expression: str | None = None,
        color: str | None = None,
        background: str | None = None,
        opacity: float | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        segment_width: float | None = None,
    ) -> ZipCodeElementDraft:
        """A numeric postal code drawn as segmented digits (DevExpress XRZipCode)."""
        return ZipCodeElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'text': text, 'expression': expression, 'color': color, 'background': background, 'opacity': opacity, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'segmentWidth': segment_width})

    @staticmethod
    def pdf_content(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        expression: str | None = None,
        asset_id: str | None = None,
        anchor: ImageAnchorValue | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        page_range: str | None = None,
        embed: bool | None = None,
    ) -> PdfContentElementDraft:
        """The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent)."""
        return PdfContentElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'expression': expression, 'assetId': asset_id, 'anchor': anchor, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'pageRange': page_range, 'embed': embed})

    @staticmethod
    def pdf_signature(
        *,
        frame: ReportFrame,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        corner_radius: float | None = None,
        background: str | None = None,
        opacity: float | None = None,
        padding: ReportPadding | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
        signature_options: ReportSignatureOptions | None = None,
    ) -> PdfSignatureElementDraft:
        """A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature)."""
        return PdfSignatureElementDraft({'frame': frame, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'cornerRadius': corner_radius, 'background': background, 'opacity': opacity, 'padding': padding, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal, 'signatureOptions': signature_options})

    @staticmethod
    def model3d(
        *,
        frame: ReportFrame,
        asset_id: str,
        poster_asset_id: str,
        id: str | None = None,
        visible_when: str | None = None,
        z_index: int | None = None,
        locked: bool | None = None,
        overflow: OverflowBehaviorValue | None = None,
        border: ReportBorder | None = None,
        border_top: ReportBorder | None = None,
        border_right: ReportBorder | None = None,
        border_bottom: ReportBorder | None = None,
        border_left: ReportBorder | None = None,
        style_name: str | None = None,
        style_priority: ReportStylePriority | None = None,
        expression_bindings: list[ReportExpressionBinding] | None = None,
        formatting_rules: list[ReportFormattingRuleRef] | None = None,
        name: str | None = None,
        bookmark: str | None = None,
        bookmark_parent: str | None = None,
        navigate_url: str | None = None,
        target: str | None = None,
        accessible_description: str | None = None,
        accessible_role: AccessibleRoleValue | None = None,
        anchor_vertical: VerticalAnchorValue | None = None,
        anchor_horizontal: HorizontalAnchorValue | None = None,
    ) -> Model3dElementDraft:
        """A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B)."""
        return Model3dElementDraft({'frame': frame, 'assetId': asset_id, 'posterAssetId': poster_asset_id, 'id': id, 'visibleWhen': visible_when, 'zIndex': z_index, 'locked': locked, 'overflow': overflow, 'border': border, 'borderTop': border_top, 'borderRight': border_right, 'borderBottom': border_bottom, 'borderLeft': border_left, 'styleName': style_name, 'stylePriority': style_priority, 'expressionBindings': expression_bindings, 'formattingRules': formatting_rules, 'name': name, 'bookmark': bookmark, 'bookmarkParent': bookmark_parent, 'navigateUrl': navigate_url, 'target': target, 'accessibleDescription': accessible_description, 'accessibleRole': accessible_role, 'anchorVertical': anchor_vertical, 'anchorHorizontal': anchor_horizontal})


el = _ElementHelpers()
"""The Element helpers."""


class _TargetHelpers:
    """One constructor per TargetKind value: `target.paper(...)`."""

    @staticmethod
    def paper() -> ReportPaperTarget:
        """A report for paper: pages of any size, rendered to PDF or a raster."""
        members: dict[str, Any] = {'kind': 'paper'}
        return cast(ReportPaperTarget, {key: item for key, item in members.items() if item is not None})

    @staticmethod
    def label(
        *,
        language: LabelLanguageValue,
        media: ReportLabelMedia,
        density: float | None = None,
        darkness: float | None = None,
        bitmap_ink: BitmapInkValue | None = None,
        media_tracking: MediaTrackingValue | None = None,
    ) -> ReportLabelTarget:
        """A label for a thermal printer: every page is one label of the target media's size, rendered to the printer's language or to a proof."""
        members: dict[str, Any] = {'kind': 'label', 'language': language, 'media': media, 'density': density, 'darkness': darkness, 'bitmapInk': bitmap_ink, 'mediaTracking': media_tracking}
        return cast(ReportLabelTarget, {key: item for key, item in members.items() if item is not None})

    @staticmethod
    def receipt(
        *,
        density: float,
        receipt_language: ReceiptLanguageValue,
        paper_width: ReceiptPaperWidthValue,
        cut: ReceiptCutValue | None = None,
        feed_before_cut: float | None = None,
        cut_command: ReceiptCutCommandValue | None = None,
        max_length_mm: float | None = None,
        native_barcode: bool | None = None,
        raster_block_rows: int | None = None,
        code_page: ReceiptCodePageValue | None = None,
    ) -> ReportReceiptTarget:
        """A receipt for a roll printer: a fixed width and a height that grows with the data, one continuous strip ending in an optional cut (RECEIPT_OUTPUT.md)."""
        members: dict[str, Any] = {'kind': 'receipt', 'density': density, 'receiptLanguage': receipt_language, 'paperWidth': paper_width, 'cut': cut, 'feedBeforeCut': feed_before_cut, 'cutCommand': cut_command, 'maxLengthMm': max_length_mm, 'nativeBarcode': native_barcode, 'rasterBlockRows': raster_block_rows, 'codePage': code_page}
        return cast(ReportReceiptTarget, {key: item for key, item in members.items() if item is not None})


target = _TargetHelpers()
"""The Target constructors."""


class _WatermarkHelpers:
    """One constructor per WatermarkKind value: `watermark.text(...)`."""

    @staticmethod
    def text(
        *,
        text: str,
        id: str | None = None,
        pages: str | None = None,
        position: WatermarkPositionValue | None = None,
        opacity: float | None = None,
        expression: str | None = None,
        font: str | None = None,
        size: float | None = None,
        bold: bool | None = None,
        italic: bool | None = None,
        color: str | None = None,
        angle: float | None = None,
        text_direction: TextDirectionValue | None = None,
    ) -> ReportTextWatermark:
        """A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre."""
        members: dict[str, Any] = {'kind': 'text', 'text': text, 'id': id, 'pages': pages, 'position': position, 'opacity': opacity, 'expression': expression, 'font': font, 'size': size, 'bold': bold, 'italic': italic, 'color': color, 'angle': angle, 'textDirection': text_direction}
        return cast(ReportTextWatermark, {key: item for key, item in members.items() if item is not None})

    @staticmethod
    def image(
        *,
        asset_id: str,
        id: str | None = None,
        pages: str | None = None,
        position: WatermarkPositionValue | None = None,
        opacity: float | None = None,
        tiling: bool | None = None,
        fit: ImageFitValue | None = None,
        anchor: ImageAnchorValue | None = None,
    ) -> ReportImageWatermark:
        """An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page."""
        members: dict[str, Any] = {'kind': 'image', 'assetId': asset_id, 'id': id, 'pages': pages, 'position': position, 'opacity': opacity, 'tiling': tiling, 'fit': fit, 'anchor': anchor}
        return cast(ReportImageWatermark, {key: item for key, item in members.items() if item is not None})


watermark = _WatermarkHelpers()
"""The Watermark constructors."""


class _SparklineHelpers:
    """One constructor per SparklineKind value: `sparkline.line(...)`."""

    @staticmethod
    def line(
        *,
        color: str | None = None,
        highlight_start_point: bool | None = None,
        highlight_end_point: bool | None = None,
        highlight_min_point: bool | None = None,
        highlight_max_point: bool | None = None,
        highlight_negative_points: bool | None = None,
        start_point_color: str | None = None,
        end_point_color: str | None = None,
        min_point_color: str | None = None,
        max_point_color: str | None = None,
        negative_point_color: str | None = None,
        range_min: float | None = None,
        range_max: float | None = None,
        line_width: float | None = None,
        marker_size: float | None = None,
    ) -> ReportLineSparkline:
        """A line through the points."""
        members: dict[str, Any] = {'kind': 'line', 'color': color, 'highlightStartPoint': highlight_start_point, 'highlightEndPoint': highlight_end_point, 'highlightMinPoint': highlight_min_point, 'highlightMaxPoint': highlight_max_point, 'highlightNegativePoints': highlight_negative_points, 'startPointColor': start_point_color, 'endPointColor': end_point_color, 'minPointColor': min_point_color, 'maxPointColor': max_point_color, 'negativePointColor': negative_point_color, 'rangeMin': range_min, 'rangeMax': range_max, 'lineWidth': line_width, 'markerSize': marker_size}
        return cast(ReportLineSparkline, {key: item for key, item in members.items() if item is not None})

    @staticmethod
    def area(
        *,
        color: str | None = None,
        highlight_start_point: bool | None = None,
        highlight_end_point: bool | None = None,
        highlight_min_point: bool | None = None,
        highlight_max_point: bool | None = None,
        highlight_negative_points: bool | None = None,
        start_point_color: str | None = None,
        end_point_color: str | None = None,
        min_point_color: str | None = None,
        max_point_color: str | None = None,
        negative_point_color: str | None = None,
        range_min: float | None = None,
        range_max: float | None = None,
        line_width: float | None = None,
        marker_size: float | None = None,
        area_opacity: float | None = None,
    ) -> ReportAreaSparkline:
        """A line with the area under it filled."""
        members: dict[str, Any] = {'kind': 'area', 'color': color, 'highlightStartPoint': highlight_start_point, 'highlightEndPoint': highlight_end_point, 'highlightMinPoint': highlight_min_point, 'highlightMaxPoint': highlight_max_point, 'highlightNegativePoints': highlight_negative_points, 'startPointColor': start_point_color, 'endPointColor': end_point_color, 'minPointColor': min_point_color, 'maxPointColor': max_point_color, 'negativePointColor': negative_point_color, 'rangeMin': range_min, 'rangeMax': range_max, 'lineWidth': line_width, 'markerSize': marker_size, 'areaOpacity': area_opacity}
        return cast(ReportAreaSparkline, {key: item for key, item in members.items() if item is not None})

    @staticmethod
    def bar(
        *,
        color: str | None = None,
        highlight_start_point: bool | None = None,
        highlight_end_point: bool | None = None,
        highlight_min_point: bool | None = None,
        highlight_max_point: bool | None = None,
        highlight_negative_points: bool | None = None,
        start_point_color: str | None = None,
        end_point_color: str | None = None,
        min_point_color: str | None = None,
        max_point_color: str | None = None,
        negative_point_color: str | None = None,
        range_min: float | None = None,
        range_max: float | None = None,
        bar_distance: float | None = None,
    ) -> ReportBarSparkline:
        """One bar per point."""
        members: dict[str, Any] = {'kind': 'bar', 'color': color, 'highlightStartPoint': highlight_start_point, 'highlightEndPoint': highlight_end_point, 'highlightMinPoint': highlight_min_point, 'highlightMaxPoint': highlight_max_point, 'highlightNegativePoints': highlight_negative_points, 'startPointColor': start_point_color, 'endPointColor': end_point_color, 'minPointColor': min_point_color, 'maxPointColor': max_point_color, 'negativePointColor': negative_point_color, 'rangeMin': range_min, 'rangeMax': range_max, 'barDistance': bar_distance}
        return cast(ReportBarSparkline, {key: item for key, item in members.items() if item is not None})

    @staticmethod
    def win_loss(
        *,
        color: str | None = None,
        highlight_start_point: bool | None = None,
        highlight_end_point: bool | None = None,
        highlight_min_point: bool | None = None,
        highlight_max_point: bool | None = None,
        highlight_negative_points: bool | None = None,
        start_point_color: str | None = None,
        end_point_color: str | None = None,
        min_point_color: str | None = None,
        max_point_color: str | None = None,
        negative_point_color: str | None = None,
        range_min: float | None = None,
        range_max: float | None = None,
        bar_distance: float | None = None,
    ) -> ReportWinLossSparkline:
        """One equal bar per point, up for a positive value and down for a negative one."""
        members: dict[str, Any] = {'kind': 'winLoss', 'color': color, 'highlightStartPoint': highlight_start_point, 'highlightEndPoint': highlight_end_point, 'highlightMinPoint': highlight_min_point, 'highlightMaxPoint': highlight_max_point, 'highlightNegativePoints': highlight_negative_points, 'startPointColor': start_point_color, 'endPointColor': end_point_color, 'minPointColor': min_point_color, 'maxPointColor': max_point_color, 'negativePointColor': negative_point_color, 'rangeMin': range_min, 'rangeMax': range_max, 'barDistance': bar_distance}
        return cast(ReportWinLossSparkline, {key: item for key, item in members.items() if item is not None})


sparkline = _SparklineHelpers()
"""The Sparkline constructors."""


def define_report(
    *,
    metadata: ReportMetadata,
    pages: Sequence[PageNode],
    target: ReportTarget | None = None,
    data_schema: dict[str, Any] | None = None,
    defaults: ReportDefaults | None = None,
    designer: ReportDesigner | None = None,
    assets: list[ReportAsset] | None = None,
    fonts: list[ReportFont] | None = None,
    watermarks: list[ReportWatermark] | None = None,
    style_sheet: list[ReportStyle] | None = None,
    formatting_rule_sheet: list[ReportFormattingRule] | None = None,
    formatting_rules: list[ReportFormattingRuleRef] | None = None,
    parameters: list[ReportParameter] | None = None,
    calculated_fields: list[ReportCalculatedField] | None = None,
    bookmark: str | None = None,
    bookmark_duplicate_suppress: bool | None = None,
    export_options: ReportExportOptions | None = None,
) -> BuiltReport:
    """Defines a report template: the template without its fixed members, pages as drafts or plain dictionaries."""
    return build_report({'metadata': metadata, 'pages': pages, 'target': target, 'dataSchema': data_schema, 'defaults': defaults, 'designer': designer, 'assets': assets, 'fonts': fonts, 'watermarks': watermarks, 'styleSheet': style_sheet, 'formattingRuleSheet': formatting_rule_sheet, 'formattingRules': formatting_rules, 'parameters': parameters, 'calculatedFields': calculated_fields, 'bookmark': bookmark, 'bookmarkDuplicateSuppress': bookmark_duplicate_suppress, 'exportOptions': export_options})
