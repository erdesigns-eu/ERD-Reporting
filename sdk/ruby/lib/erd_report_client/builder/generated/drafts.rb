# frozen_string_literal: true

# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: ruby), output drafts.rb.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

module ERDesigns
  module ReportClient
    module Builder
      # The immutable drafts of the blocks an author composes.
      module Drafts
        # An immutable Page under construction: one setter per property.
        class PageDraft < Draft
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super(members, 'Page', nil, 'Page')
          end

          # Identifier of this page, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter.
          #
          # @param value [String]
          # @return [PageDraft] a new draft; this one is unchanged
          def id(value)
            set('id', value)
          end

          # Page width in points (A4 is 595). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom.
          #
          # @param value [Numeric]
          # @return [PageDraft] a new draft; this one is unchanged
          def width(value)
            set('width', value)
          end

          # Page height in points (A4 is 842). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom.
          #
          # @param value [Numeric]
          # @return [PageDraft] a new draft; this one is unchanged
          def height(value)
            set('height', value)
          end

          # A named paper size; custom, the default, takes the width and height the page states (DevExpress XtraReport.PaperKind). Default: "custom".
          #
          # @param value [String, Symbol (a Vocabulary::PaperKind value)]
          # @return [PageDraft] a new draft; this one is unchanged
          def paper_kind(value)
            set('paperKind', value)
          end

          # Turn a named paper size on its side: its width and height swap (DevExpress XtraReport.Landscape). A custom page states the extent it means, so it takes no landscape. Default: false.
          #
          # @param value [Boolean]
          # @return [PageDraft] a new draft; this one is unchanged
          def landscape(value)
            set('landscape', value)
          end

          # The unprinted margin on each side of the page, in points. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [PageDraft] a new draft; this one is unchanged
          def margins(value)
            set('margins', value)
          end

          # The elements placed directly on this node.
          #
          # @param value [Array]
          # @return [PageDraft] a new draft; this one is unchanged
          def elements(value)
            set('elements', value)
          end

          # The bands of the page, stacked from the top in the order given.
          #
          # @param value [Array]
          # @return [PageDraft] a new draft; this one is unchanged
          def bands(value)
            set('bands', value)
          end

          # The guide lines the author placed, saved with the design.
          #
          # @param value [Array]
          # @return [PageDraft] a new draft; this one is unchanged
          def guides(value)
            set('guides', value)
          end

          # Colour the whole page is filled with before anything else is drawn. Absent means no fill.
          #
          # @param value [String]
          # @return [PageDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end
        end

        # Setters of the members every Band carries, whatever its kind.
        class BandDraftBase < Draft
          # @param kind [String] the BandKind wire value
          # @param schema [String] the schema name of the variant
          # @param members [Hash] the members written so far
          def initialize(kind, schema, members)
            super(members, 'Band', kind, schema)
          end

          # Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter.
          #
          # @param value [String]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def id(value)
            set('id', value)
          end

          # Height of the band's content in points; the header bar on the canvas is not part of it. Finite. Greater than zero.
          #
          # @param value [Numeric]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def height(value)
            set('height', value)
          end

          # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def data_source(value)
            set('dataSource', value)
          end

          # Expression whose value starts a new group when it changes between rows. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def group_expression(value)
            set('groupExpression', value)
          end

          # Expression over the report data; the band prints only when it is true. Empty means always. May not read report.pageNumber or report.pageCount: they depend on the pagination this expression decides. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def visible_when(value)
            set('visibleWhen', value)
          end

          # Style the band's elements inherit: a band paints nothing itself, and every member of its style (colour, background, the font group, padding, alignment and borders) passes to the elements directly in it, under each element's own members and style (DevExpress: a band's appearance propagates to its child controls; owner decision D-083). Flags: REF.
          #
          # @param value [String]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def style_name(value)
            set('styleName', value)
          end

          # Which properties the band's style wins over values inherited from above it.
          #
          # @param value [Hash]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def style_priority(value)
            set('stylePriority', value)
          end

          # Appearance properties set by expression (colour, the font group, align, verticalAlign and styleName); they propagate to the band's elements like the band's style.
          #
          # @param value [Array]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def expression_bindings(value)
            set('expressionBindings', value)
          end

          # Formatting rules this band applies, in order: the last rule that is true wins. A rule's text-ish members propagate to the band's elements like the band's style; its visible hides or shows the whole band occurrence. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items.
          #
          # @param value [Array]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def formatting_rules(value)
            set('formattingRules', value)
          end

          # The elements placed directly on this node.
          #
          # @param value [Array]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def elements(value)
            set('elements', value)
          end

          # A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark).
          #
          # @param value [String]
          # @return [BandDraftBase] a new draft; this one is unchanged
          def accessible_description(value)
            set('accessibleDescription', value)
          end
        end

        # An immutable reportHeader band under construction.
        class ReportHeaderBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('reportHeader', 'ReportReportHeaderBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [ReportHeaderBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [ReportHeaderBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [ReportHeaderBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [ReportHeaderBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [ReportHeaderBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [ReportHeaderBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [ReportHeaderBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end
        end

        # An immutable reportFooter band under construction.
        class ReportFooterBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('reportFooter', 'ReportReportFooterBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [ReportFooterBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [ReportFooterBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [ReportFooterBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [ReportFooterBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom.
          #
          # @param value [Boolean]
          # @return [ReportFooterBandDraft] a new draft; this one is unchanged
          def print_at_bottom(value)
            set('printAtBottom', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [ReportFooterBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [ReportFooterBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [ReportFooterBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end
        end

        # An immutable pageHeader band under construction.
        class PageHeaderBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('pageHeader', 'ReportPageHeaderBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages".
          #
          # @param value [String, Symbol (a Vocabulary::PrintOnPages value)]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def print_on(value)
            set('printOn', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end

          # Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)
          #
          # @param value [Boolean]
          # @return [PageHeaderBandDraft] a new draft; this one is unchanged
          def print_across_bands(value)
            set('printAcrossBands', value)
          end
        end

        # An immutable pageFooter band under construction.
        class PageFooterBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('pageFooter', 'ReportPageFooterBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [PageFooterBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [PageFooterBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [PageFooterBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [PageFooterBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages".
          #
          # @param value [String, Symbol (a Vocabulary::PrintOnPages value)]
          # @return [PageFooterBandDraft] a new draft; this one is unchanged
          def print_on(value)
            set('printOn', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [PageFooterBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [PageFooterBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [PageFooterBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end
        end

        # An immutable groupHeader band under construction.
        class GroupHeaderBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('groupHeader', 'ReportGroupHeaderBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # How the groups this header opens are ordered by their key (DevExpress GroupField.SortOrder). Default: "ascending".
          #
          # @param value [String, Symbol (a Vocabulary::SortOrder value)]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def group_sort_order(value)
            set('groupSortOrder', value)
          end

          # Orders the groups by a summary result instead of by their key (DevExpress GroupHeaderBand.SortingSummary).
          #
          # @param value [Hash]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def group_sorting_summary(value)
            set('groupSortingSummary', value)
          end

          # Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)
          #
          # @param value [Boolean]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def repeat_every_page(value)
            set('repeatEveryPage', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end

          # Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)
          #
          # @param value [Boolean]
          # @return [GroupHeaderBandDraft] a new draft; this one is unchanged
          def print_across_bands(value)
            set('printAcrossBands', value)
          end
        end

        # An immutable groupFooter band under construction.
        class GroupFooterBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('groupFooter', 'ReportGroupFooterBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def repeat_every_page(value)
            set('repeatEveryPage', value)
          end

          # Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom.
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def print_at_bottom(value)
            set('printAtBottom', value)
          end

          # Group footer only: never print this footer alone on a page. When no row of the group is above it on the page, the last row of the group moves to the next page with it. (DevExpress GroupFooterUnion.WithLastDetail.)
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def keep_with_previous(value)
            set('keepWithPrevious', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [GroupFooterBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end
        end

        # An immutable detail band under construction.
        class DetailBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('detail', 'ReportDetailBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF.
          #
          # @param value [String]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def odd_style_name(value)
            set('oddStyleName', value)
          end

          # Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF.
          #
          # @param value [String]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def even_style_name(value)
            set('evenStyleName', value)
          end

          # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def filter(value)
            set('filter', value)
          end

          # Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
          #
          # @param value [Array]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def sort_fields(value)
            set('sortFields', value)
          end

          # Print the rows of this detail band in several columns. Open the row to edit the mode, the column count or width, the spacing and the fill order.
          #
          # @param value [Hash]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def multi_column(value)
            set('multiColumn', value)
          end

          # After the last row of this detail band, fill the gap down to the next band or the page bottom with copies of the band that print no data: an element shows its literal text and evaluates no expression.
          #
          # @param value [Boolean]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def fill_empty_space(value)
            set('fillEmptySpace', value)
          end

          # Print this detail band and the detail report below it on one page when they fit; start both on the next page when they do not fit the rest of this one.
          #
          # @param value [Boolean]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def keep_together_with_detail_reports(value)
            set('keepTogetherWithDetailReports', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [DetailBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end
        end

        # An immutable detailReport band under construction.
        class DetailReportBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('detailReport', 'ReportDetailReportBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # The bands a detail report prints for each row of the band above it: report header, group header, detail, group footer, report footer, or a further detail report. At least 1 item(s) when kind=detailReport. Nesting depth limited by MAX_REPORT_DETAIL_REPORT_DEPTH when kind=detailReport.
          #
          # @param value [Array]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def bands(value)
            set('bands', value)
          end

          # Whether a detail report prints its report header and report footer when its dataSource yields no rows. Default: true.
          #
          # @param value [Boolean]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def print_on_empty_data_source(value)
            set('printOnEmptyDataSource', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [DetailReportBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end
        end

        # An immutable subBand band under construction.
        class SubBandBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('subBand', 'ReportSubBandBand', members)
          end

          # Start a new page before this band prints.
          #
          # @param value [Boolean]
          # @return [SubBandBandDraft] a new draft; this one is unchanged
          def page_break_before(value)
            set('pageBreakBefore', value)
          end

          # Start a new page after this band prints.
          #
          # @param value [Boolean]
          # @return [SubBandBandDraft] a new draft; this one is unchanged
          def page_break_after(value)
            set('pageBreakAfter', value)
          end

          # When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether).
          #
          # @param value [Boolean]
          # @return [SubBandBandDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # Keep this band on the same page as the band after it.
          #
          # @param value [Boolean]
          # @return [SubBandBandDraft] a new draft; this one is unchanged
          def keep_with_next(value)
            set('keepWithNext', value)
          end

          # Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.)
          #
          # @param value [Boolean]
          # @return [SubBandBandDraft] a new draft; this one is unchanged
          def page_break_before_except_first(value)
            set('pageBreakBeforeExceptFirst', value)
          end

          # Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.)
          #
          # @param value [Boolean]
          # @return [SubBandBandDraft] a new draft; this one is unchanged
          def page_break_after_except_last(value)
            set('pageBreakAfterExceptLast', value)
          end

          # Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.)
          #
          # @param value [Boolean]
          # @return [SubBandBandDraft] a new draft; this one is unchanged
          def print_across_bands(value)
            set('printAcrossBands', value)
          end
        end

        # An immutable verticalHeader band under construction.
        class VerticalHeaderBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('verticalHeader', 'ReportVerticalHeaderBand', members)
          end

          # Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.)
          #
          # @param value [Boolean]
          # @return [VerticalHeaderBandDraft] a new draft; this one is unchanged
          def repeat_every_page(value)
            set('repeatEveryPage', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [VerticalHeaderBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end

          # Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero.
          #
          # @param value [Numeric]
          # @return [VerticalHeaderBandDraft] a new draft; this one is unchanged
          def width(value)
            set('width', value)
          end
        end

        # An immutable verticalDetail band under construction.
        class VerticalDetailBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('verticalDetail', 'ReportVerticalDetailBand', members)
          end

          # Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF.
          #
          # @param value [String]
          # @return [VerticalDetailBandDraft] a new draft; this one is unchanged
          def odd_style_name(value)
            set('oddStyleName', value)
          end

          # Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF.
          #
          # @param value [String]
          # @return [VerticalDetailBandDraft] a new draft; this one is unchanged
          def even_style_name(value)
            set('evenStyleName', value)
          end

          # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [VerticalDetailBandDraft] a new draft; this one is unchanged
          def filter(value)
            set('filter', value)
          end

          # Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
          #
          # @param value [Array]
          # @return [VerticalDetailBandDraft] a new draft; this one is unchanged
          def sort_fields(value)
            set('sortFields', value)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [VerticalDetailBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end

          # Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero.
          #
          # @param value [Numeric]
          # @return [VerticalDetailBandDraft] a new draft; this one is unchanged
          def width(value)
            set('width', value)
          end

          # Vertical detail band: whether records that do not fit across the page continue on the next page or in a strip below on the same page. Default: "acrossOnly".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalBandLayout value)]
          # @return [VerticalDetailBandDraft] a new draft; this one is unchanged
          def band_layout(value)
            set('bandLayout', value)
          end

          # Vertical detail band: print the records from right to left; the vertical header band then sits at the right end and the vertical total band at the left end. (DevExpress follows the report's right-to-left setting.)
          #
          # @param value [Boolean]
          # @return [VerticalDetailBandDraft] a new draft; this one is unchanged
          def right_to_left(value)
            set('rightToLeft', value)
          end
        end

        # An immutable verticalTotal band under construction.
        class VerticalTotalBandDraft < BandDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('verticalTotal', 'ReportVerticalTotalBand', members)
          end

          # The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items.
          #
          # @param value [Array]
          # @return [VerticalTotalBandDraft] a new draft; this one is unchanged
          def sub_bands(value)
            set('subBands', value)
          end

          # Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero.
          #
          # @param value [Numeric]
          # @return [VerticalTotalBandDraft] a new draft; this one is unchanged
          def width(value)
            set('width', value)
          end
        end

        # Setters of the members every Element carries, whatever its kind.
        class ElementDraftBase < Draft
          # @param kind [String] the ElementKind wire value
          # @param schema [String] the schema name of the variant
          # @param members [Hash] the members written so far
          def initialize(kind, schema, members)
            super(members, 'Element', kind, schema)
          end

          # Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def id(value)
            set('id', value)
          end

          # Position and size inside the band or page, in points. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def frame(value)
            set('frame', value)
          end

          # Expression over the report data; the element prints only when it is true. Empty means always. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def visible_when(value)
            set('visibleWhen', value)
          end

          # Stacking order among the elements of the same container: a higher value paints on top. Range 0 to 4294967295.
          #
          # @param value [Integer]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def z_index(value)
            set('zIndex', value)
          end

          # A locked element cannot be moved, resized or rotated on the canvas until it is unlocked.
          #
          # @param value [Boolean]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def locked(value)
            set('locked', value)
          end

          # What happens to content that does not fit the frame: refuse the render, or clip it at the frame. Default: "refuse".
          #
          # @param value [String, Symbol (a Vocabulary::OverflowBehavior value)]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def overflow(value)
            set('overflow', value)
          end

          # The border drawn around the frame. Open the row to set its style, colour, width and visibility.
          #
          # @param value [Hash]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def border(value)
            set('border', value)
          end

          # Overrides border on the top edge only; a declared member here replaces border's on this side, and visible: false hides just this side.
          #
          # @param value [Hash]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def border_top(value)
            set('borderTop', value)
          end

          # Overrides border on the right edge only; a declared member here replaces border's on this side, and visible: false hides just this side.
          #
          # @param value [Hash]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def border_right(value)
            set('borderRight', value)
          end

          # Overrides border on the bottom edge only; a declared member here replaces border's on this side, and visible: false hides just this side.
          #
          # @param value [Hash]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def border_bottom(value)
            set('borderBottom', value)
          end

          # Overrides border on the left edge only; a declared member here replaces border's on this side, and visible: false hides just this side.
          #
          # @param value [Hash]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def border_left(value)
            set('borderLeft', value)
          end

          # The style of the style sheet this element applies. Flags: REF.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def style_name(value)
            set('styleName', value)
          end

          # Which properties the style wins over this element's own values.
          #
          # @param value [Hash]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def style_priority(value)
            set('stylePriority', value)
          end

          # Appearance properties set by expression.
          #
          # @param value [Array]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def expression_bindings(value)
            set('expressionBindings', value)
          end

          # Formatting rules this element applies, in order: the last rule that is true wins (DevExpress XRControl.FormattingRules). On a table the rules are evaluated per record and style that record's cells. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items.
          #
          # @param value [Array]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def formatting_rules(value)
            set('formattingRules', value)
          end

          # The name a bookmark parent refers to, unique across the whole template (DevExpress XRControl.Name). An element that prints once per record is reached at its first print.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def name(value)
            set('name', value)
          end

          # The text of this element's entry in the table of contents (DevExpress XRControl.Bookmark). Data-driven through expressionBindings.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def bookmark(value)
            set('bookmark', value)
          end

          # The name of the element whose bookmark is this bookmark's parent; absent attaches it to the root (DevExpress XRControl.BookmarkParent). Flags: REF.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def bookmark_parent(value)
            set('bookmarkParent', value)
          end

          # Where a click goes (DevExpress NavigateUrl): an http, https or mailto URL, or with target _self the name of an element of this report. Data-driven through expressionBindings.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def navigate_url(value)
            set('navigateUrl', value)
          end

          # The window or frame the link opens in (DevExpress Target): _self links to an element of this report, so navigateUrl is that element's name; absent, _blank, _parent, _search, _top or a frame name link to an address outside the report. A document has no frames, so only _self changes what is written.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def target(value)
            set('target', value)
          end

          # What a screen reader reads for the element: the alternative text of a figure (DevExpress AccessibleDescription). Data-driven through expressionBindings.
          #
          # @param value [String]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def accessible_description(value)
            set('accessibleDescription', value)
          end

          # The meaning of the element in a tagged PDF (DevExpress AccessibleRole); decorative leaves it out of the document structure. Default: "default".
          #
          # @param value [String, Symbol (a Vocabulary::AccessibleRole value)]
          # @return [ElementDraftBase] a new draft; this one is unchanged
          def accessible_role(value)
            set('accessibleRole', value)
          end
        end

        # An immutable text element under construction.
        class TextElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('text', 'ReportTextElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def text(value)
            set('text', value)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def font(value)
            set('font', value)
          end

          # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
          #
          # @param value [Numeric]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def size(value)
            set('size', value)
          end

          # Bold weight.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def bold(value)
            set('bold', value)
          end

          # Italic style.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def italic(value)
            set('italic', value)
          end

          # Underlined text.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def underline(value)
            set('underline', value)
          end

          # Struck-through text.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def strikethrough(value)
            set('strikethrough', value)
          end

          # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
          #
          # @param value [String, Symbol (a Vocabulary::TextDirection value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def text_direction(value)
            set('textDirection', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Numeric]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def line_spacing(value)
            set('lineSpacing', value)
          end

          # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAlign value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def vertical_align(value)
            set('verticalAlign', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::TextAlign value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def align(value)
            set('align', value)
          end

          # Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def wrap(value)
            set('wrap', value)
          end

          # The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Integer]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def max_lines(value)
            set('maxLines', value)
          end

          # What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::TextTrimming value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def trimming(value)
            set('trimming', value)
          end

          # Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::TextFit value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def text_fit(value)
            set('textFit', value)
          end

          # The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Numeric]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def min_size(value)
            set('minSize', value)
          end

          # Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING.
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def format(value)
            set('format', value)
          end

          # The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format.
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def xlsx_format(value)
            set('xlsxFormat', value)
          end

          # Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText).
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def null_value_text(value)
            set('nullValueText', value)
          end

          # Region and null handling for the summary.* calls in this element's expression (DevExpress XRSummary).
          #
          # @param value [Hash]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def summary(value)
            set('summary', value)
          end

          # How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave".
          #
          # @param value [String, Symbol (a Vocabulary::ProcessDuplicatesMode value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def process_duplicates(value)
            set('processDuplicates', value)
          end

          # What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value".
          #
          # @param value [String, Symbol (a Vocabulary::ProcessDuplicatesTarget value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def process_duplicates_target(value)
            set('processDuplicatesTarget', value)
          end

          # Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def tag(value)
            set('tag', value)
          end

          # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def can_grow(value)
            set('canGrow', value)
          end

          # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def can_shrink(value)
            set('canShrink', value)
          end

          # Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move.
          #
          # @param value [Boolean]
          # @return [TextElementDraft] a new draft; this one is unchanged
          def auto_width(value)
            set('autoWidth', value)
          end
        end

        # An immutable richText element under construction.
        class RichTextElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('richText', 'ReportRichTextElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # The styled runs of a rich-text element, in print order. At least 1 item(s) when kind=richText.
          #
          # @param value [Array]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def spans(value)
            set('spans', value)
          end

          # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
          #
          # @param value [String, Symbol (a Vocabulary::TextDirection value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def text_direction(value)
            set('textDirection', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Numeric]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def line_spacing(value)
            set('lineSpacing', value)
          end

          # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAlign value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def vertical_align(value)
            set('verticalAlign', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::TextAlign value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def align(value)
            set('align', value)
          end

          # Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true.
          #
          # @param value [Boolean]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def wrap(value)
            set('wrap', value)
          end

          # The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Integer]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def max_lines(value)
            set('maxLines', value)
          end

          # What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::TextTrimming value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def trimming(value)
            set('trimming', value)
          end

          # Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::TextFit value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def text_fit(value)
            set('textFit', value)
          end

          # The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Numeric]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def min_size(value)
            set('minSize', value)
          end

          # How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave".
          #
          # @param value [String, Symbol (a Vocabulary::ProcessDuplicatesMode value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def process_duplicates(value)
            set('processDuplicates', value)
          end

          # What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value".
          #
          # @param value [String, Symbol (a Vocabulary::ProcessDuplicatesTarget value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def process_duplicates_target(value)
            set('processDuplicatesTarget', value)
          end

          # Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def tag(value)
            set('tag', value)
          end

          # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
          #
          # @param value [Boolean]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def can_grow(value)
            set('canGrow', value)
          end

          # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
          #
          # @param value [Boolean]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def can_shrink(value)
            set('canShrink', value)
          end

          # Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true.
          #
          # @param value [Boolean]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def keep_together(value)
            set('keepTogether', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [RichTextElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end
        end

        # An immutable image element under construction.
        class ImageElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('image', 'ReportImageElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # The asset this image shows, by the id declared under the template's assets. Flags: REF.
          #
          # @param value [String]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def asset_id(value)
            set('assetId', value)
          end

          # How the image is scaled into its frame. Default: "fill".
          #
          # @param value [String, Symbol (a Vocabulary::ImageFit value)]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def fit(value)
            set('fit', value)
          end

          # Where the image sits inside its frame when it does not fill it. Default: "center".
          #
          # @param value [String, Symbol (a Vocabulary::ImageAnchor value)]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def anchor(value)
            set('anchor', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave".
          #
          # @param value [String, Symbol (a Vocabulary::ProcessDuplicatesMode value)]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def process_duplicates(value)
            set('processDuplicates', value)
          end

          # What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value".
          #
          # @param value [String, Symbol (a Vocabulary::ProcessDuplicatesTarget value)]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def process_duplicates_target(value)
            set('processDuplicatesTarget', value)
          end

          # Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def tag(value)
            set('tag', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [ImageElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end
        end

        # An immutable shape element under construction.
        class ShapeElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('shape', 'ReportShapeElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # The shape drawn in the frame.
          #
          # @param value [String, Symbol (a Vocabulary::ShapeKind value)]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def shape(value)
            set('shape', value)
          end

          # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def thickness(value)
            set('thickness', value)
          end

          # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
          #
          # @param value [String, Symbol (a Vocabulary::StrokeStyle value)]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def style(value)
            set('style', value)
          end

          # Colour the inside of a shape or path is filled with. Absent means no fill.
          #
          # @param value [String]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def fill(value)
            set('fill', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Number of sides of a polygon. Default: 6. Range 3 to 64 when kind=shape.
          #
          # @param value [Integer]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def sides(value)
            set('sides', value)
          end

          # Height of the arrow head as a percentage of the frame height, 0 to 100. Default: 50. Range 0 to 100 when kind=shape.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def arrow_height(value)
            set('arrowHeight', value)
          end

          # Width of the arrow shaft as a percentage of the frame width, 0 to 100. Default: 50. Range 0 to 100 when kind=shape.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def arrow_width(value)
            set('arrowWidth', value)
          end

          # Length of a brace's tip, or of both tips of a bracket, as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def tip_length(value)
            set('tipLength', value)
          end

          # Length of both tails of a brace as a percentage of the frame width, 0 to 100. Default: 20. Range 0 to 100 when kind=shape.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def tail_length(value)
            set('tailLength', value)
          end

          # Thickness of the horizontal bar of a cross as a percentage of the frame height, 0 to 100. Default: 33. Range 0 to 100 when kind=shape.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def horizontal_line_width(value)
            set('horizontalLineWidth', value)
          end

          # Thickness of the vertical bar of a cross as a percentage of the frame width, 0 to 100. Default: 33. Range 0 to 100 when kind=shape.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def vertical_line_width(value)
            set('verticalLineWidth', value)
          end

          # Number of points of a star. Default: 5. Range 3 to 64 when kind=shape.
          #
          # @param value [Integer]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def star_points(value)
            set('starPoints', value)
          end

          # How deep the notch between two star points goes, as a percentage of the outer radius, 0 to 100. Default: 60. Range 0 to 100 when kind=shape.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def concavity(value)
            set('concavity', value)
          end

          # Roundness of the corners of an arrow, brace, cross, polygon or star, 0 (sharp) to 100. Default: 0. Range 0 to 100 when kind=shape.
          #
          # @param value [Numeric]
          # @return [ShapeElementDraft] a new draft; this one is unchanged
          def fillet(value)
            set('fillet', value)
          end
        end

        # An immutable line element under construction.
        class LineElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('line', 'ReportLineElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # Which line is drawn inside the frame: horizontal or vertical through its middle, or one of the two corner-to-corner slants. Default: "horizontal".
          #
          # @param value [String, Symbol (a Vocabulary::LineDirection value)]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def direction(value)
            set('direction', value)
          end

          # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
          #
          # @param value [Numeric]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def thickness(value)
            set('thickness', value)
          end

          # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
          #
          # @param value [String, Symbol (a Vocabulary::StrokeStyle value)]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def style(value)
            set('style', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [LineElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end
        end

        # An immutable path element under construction.
        class PathElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('path', 'ReportPathElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
          #
          # @param value [Numeric]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def thickness(value)
            set('thickness', value)
          end

          # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
          #
          # @param value [String, Symbol (a Vocabulary::StrokeStyle value)]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def style(value)
            set('style', value)
          end

          # The path to draw, in SVG path syntax, in the frame's own coordinates.
          #
          # @param value [String]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def path_data(value)
            set('pathData', value)
          end

          # Colour the inside of a shape or path is filled with. Absent means no fill.
          #
          # @param value [String]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def fill(value)
            set('fill', value)
          end

          # Which winding rule decides what is inside a path's fill: nonzero (the default) or evenodd. Default: "nonzero".
          #
          # @param value [String, Symbol (a Vocabulary::FillRule value)]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def fill_rule(value)
            set('fillRule', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [PathElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end
        end

        # An immutable group element under construction.
        class GroupElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('group', 'ReportGroupElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [GroupElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # The elements grouped inside this group; their frames are relative to the group. At least 1 item(s) when kind=group. Nesting depth limited by MAX_REPORT_TEMPLATE_GROUP_DEPTH when kind=group.
          #
          # @param value [Array]
          # @return [GroupElementDraft] a new draft; this one is unchanged
          def children(value)
            set('children', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [GroupElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [GroupElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
          #
          # @param value [Boolean]
          # @return [GroupElementDraft] a new draft; this one is unchanged
          def can_grow(value)
            set('canGrow', value)
          end

          # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
          #
          # @param value [Boolean]
          # @return [GroupElementDraft] a new draft; this one is unchanged
          def can_shrink(value)
            set('canShrink', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [GroupElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [GroupElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end
        end

        # An immutable table element under construction.
        class TableElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('table', 'ReportTableElement', members)
          end

          # Table: style of the odd rows (DevExpress OddStyleName; the first row is EVEN, decision 2.4). Flags: REF.
          #
          # @param value [String]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def odd_style_name(value)
            set('oddStyleName', value)
          end

          # Table: style of the even rows. Flags: REF.
          #
          # @param value [String]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def even_style_name(value)
            set('evenStyleName', value)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def data_source(value)
            set('dataSource', value)
          end

          # The columns of the table, in print order. At least 1 item(s) when kind=table.
          #
          # @param value [Array]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def columns(value)
            set('columns', value)
          end

          # Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab.
          #
          # @param value [Numeric]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def cell_padding(value)
            set('cellPadding', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def filter(value)
            set('filter', value)
          end

          # Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
          #
          # @param value [Array]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def sort_fields(value)
            set('sortFields', value)
          end

          # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
          #
          # @param value [Boolean]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def can_grow(value)
            set('canGrow', value)
          end

          # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
          #
          # @param value [Boolean]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def can_shrink(value)
            set('canShrink', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab.
          #
          # @param value [Numeric]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def row_height(value)
            set('rowHeight', value)
          end

          # Whether the header row prints again at the top of every page the table continues onto. Default: true.
          #
          # @param value [Boolean]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def repeat_header(value)
            set('repeatHeader', value)
          end

          # Static rows printed above the data, repeating with repeatHeader. Absent: one header row from the columns' header members, as before. At most MAX_REPORT_TABLE_STATIC_ROWS items.
          #
          # @param value [Array]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def header_rows(value)
            set('headerRows', value)
          end

          # Static rows printed once, after the last data row. Their cells' summary.* calls total the table's rows. At most MAX_REPORT_TABLE_STATIC_ROWS items.
          #
          # @param value [Array]
          # @return [TableElementDraft] a new draft; this one is unchanged
          def total_rows(value)
            set('totalRows', value)
          end
        end

        # An immutable chart element under construction.
        class ChartElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('chart', 'ReportChartElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def data_source(value)
            set('dataSource', value)
          end

          # The chart drawn from the series.
          #
          # @param value [String, Symbol (a Vocabulary::ChartKind value)]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def chart_kind(value)
            set('chartKind', value)
          end

          # The data series the chart draws, each with an expression per row. At least 1 item(s) when kind=chart.
          #
          # @param value [Array]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def series(value)
            set('series', value)
          end

          # Where the legend sits relative to the plot. Default: "bottom".
          #
          # @param value [String, Symbol (a Vocabulary::LegendPosition value)]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def legend_position(value)
            set('legendPosition', value)
          end

          # How the legend is aligned along its side. Default: "left".
          #
          # @param value [String, Symbol (a Vocabulary::LegendAlign value)]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def legend_align(value)
            set('legendAlign', value)
          end

          # The border drawn around the legend.
          #
          # @param value [Hash]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def legend_border(value)
            set('legendBorder', value)
          end

          # Space between the plot and the legend, in points. Default: 6. Range 0 to inf when kind=chart.
          #
          # @param value [Numeric]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def legend_gap(value)
            set('legendGap', value)
          end

          # Space inside the legend's border, in points. Default: 5. Range 0 to inf when kind=chart.
          #
          # @param value [Numeric]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def legend_padding(value)
            set('legendPadding', value)
          end

          # What happens when the legend does not fit its side. Default: "ellipsis".
          #
          # @param value [String, Symbol (a Vocabulary::LegendOverflow value)]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def legend_overflow(value)
            set('legendOverflow', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def filter(value)
            set('filter', value)
          end

          # Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
          #
          # @param value [Array]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def sort_fields(value)
            set('sortFields', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Titles docked to the chart's edges, in order (DevExpress Titles). At most MAX_REPORT_CHART_TITLES items.
          #
          # @param value [Array]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def titles(value)
            set('titles', value)
          end

          # Title, range and grid lines of the category axis (DevExpress AxisX).
          #
          # @param value [Hash]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def category_axis(value)
            set('categoryAxis', value)
          end

          # Title, range and grid lines of the value axis (DevExpress AxisY).
          #
          # @param value [Hash]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def value_axis(value)
            set('valueAxis', value)
          end

          # Colours handed to series and slices in order, replacing the engine's six; a series or slice past the last takes the muted ink as before (DevExpress custom palette). At most MAX_REPORT_CHART_PALETTE items.
          #
          # @param value [Array]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def palette(value)
            set('palette', value)
          end

          # Expression over each row whose value names the series the row belongs to: one series is generated per distinct value (DevExpress SeriesDataMember). Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def series_by(value)
            set('seriesBy', value)
          end

          # How each generated series is drawn and named.
          #
          # @param value [Hash]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def series_template(value)
            set('seriesTemplate', value)
          end

          # Order of the generated series by name; none keeps the order of first appearance (DevExpress SeriesSorting). Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::SortOrder value)]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def series_sorting(value)
            set('seriesSorting', value)
          end

          # A named palette whose colours go to the series and slices in order (DevExpress PaletteName). Absent: the engine's own six, which is the palette named default. A custom palette and a named one are alternatives. Default: "default".
          #
          # @param value [String, Symbol (a Vocabulary::ChartPaletteName value)]
          # @return [ChartElementDraft] a new draft; this one is unchanged
          def palette_name(value)
            set('paletteName', value)
          end
        end

        # An immutable barcode element under construction.
        class BarcodeElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('barcode', 'ReportBarcodeElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def text(value)
            set('text', value)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
          #
          # @param value [String]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def font(value)
            set('font', value)
          end

          # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
          #
          # @param value [Numeric]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def size(value)
            set('size', value)
          end

          # Bold weight.
          #
          # @param value [Boolean]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def bold(value)
            set('bold', value)
          end

          # Italic style.
          #
          # @param value [Boolean]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def italic(value)
            set('italic', value)
          end

          # Where the image sits inside its frame when it does not fill it. Default: "center".
          #
          # @param value [String, Symbol (a Vocabulary::ImageAnchor value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def anchor(value)
            set('anchor', value)
          end

          # The symbology the value is encoded in.
          #
          # @param value [String, Symbol (a Vocabulary::BarcodeKind value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def barcode_kind(value)
            set('barcodeKind', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAlign value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def vertical_align(value)
            set('verticalAlign', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::TextAlign value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def align(value)
            set('align', value)
          end

          # How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave".
          #
          # @param value [String, Symbol (a Vocabulary::ProcessDuplicatesMode value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def process_duplicates(value)
            set('processDuplicates', value)
          end

          # What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value".
          #
          # @param value [String, Symbol (a Vocabulary::ProcessDuplicatesTarget value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def process_duplicates_target(value)
            set('processDuplicatesTarget', value)
          end

          # Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def tag(value)
            set('tag', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Print the value under the symbol, in the barcode's font (DevExpress ShowText). Default: true.
          #
          # @param value [Boolean]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def show_text(value)
            set('showText', value)
          end

          # Width in points of the narrowest bar or space (DevExpress Module). Absent: the symbol is sized to fill the frame. Greater than zero when kind=barcode.
          #
          # @param value [Numeric]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def module_width(value)
            set('moduleWidth', value)
          end

          # Error-correction level of a QR symbol. Default: "auto".
          #
          # @param value [String, Symbol (a Vocabulary::QrErrorCorrection value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def qr_error_correction(value)
            set('qrErrorCorrection', value)
          end

          # Check-digit scheme appended to the payload of a symbology that defines one. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::CheckDigit value)]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def check_digit(value)
            set('checkDigit', value)
          end

          # Encode the text as Code 39 Extended or Code 93 Extended: every ASCII character becomes one or two symbols through the base symbology's published shift table, and the caption stays the text as written. Meaningful only on a Code 39 or Code 93 symbol.
          #
          # @param value [Boolean]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def full_ascii(value)
            set('fullAscii', value)
          end

          # Makes this QR symbol a payment code: its payload is built from these fields (EPC069-12, error-correction level M) instead of from text or expression.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def payment(value)
            set('payment', value)
          end

          # Makes this GS1 Composite symbol carry a 2D component: the component type and the GS1 element string it encodes. The element's own text or expression is the GS1-128 linear component.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def composite(value)
            set('composite', value)
          end

          # Makes this Code 39 symbol a Pharmazentralnummer: its payload is built from the number and the chosen PZN form instead of from text or expression, with the leading minus sign and the modulo-11 check digit added.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def pzn(value)
            set('pzn', value)
          end

          # Makes this Code 39 symbol a Vehicle Identification Number: the number is validated against ISO 3779 instead of being taken as free text, and its position-9 check character can be verified.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def vin(value)
            set('vin', value)
          end

          # Makes this EAN-13 symbol a publication number: its payload is built from the number and its form instead of from text or expression, and its caption is printed with the hyphens the official ranges place.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def publication(value)
            set('publication', value)
          end

          # Makes this Interleaved 2 of 5 symbol a Deutsche Post Identcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def identcode(value)
            set('identcode', value)
          end

          # Makes this Interleaved 2 of 5 symbol a Deutsche Post Leitcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def leitcode(value)
            set('leitcode', value)
          end

          # Makes this GS1-128 symbol a Serial Shipping Container Code: its payload is built from the number instead of from text or expression, as AI (00) and the eighteen digits with the GS1 modulo-10 check digit added.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def sscc(value)
            set('sscc', value)
          end

          # Makes this POSTNET symbol a CEPNet: its payload is the eight-digit CEP instead of text or expression, and Correios' modulo-10 check digit is added by the POSTNET encoder.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def cepnet(value)
            set('cepnet', value)
          end

          # Makes this symbol an HIBC Primary Data Structure: its payload is built from the LIC, PCN and U/M instead of from text or expression, with the modulo-43 check character added.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def hibc(value)
            set('hibc', value)
          end

          # Makes this QR Code or Data Matrix a GS1 Digital Link: its payload is the URI built from the base URL and the GS1 element string, not from text or expression.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def gs1_digital_link(value)
            set('gs1DigitalLink', value)
          end

          # Makes this Code 128 symbol a Swiss Post PostPac item barcode: its payload is 99, the franking licence and the item number instead of text or expression, drawn in character set C with the encoder's modulo-103 check digit.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def postpac(value)
            set('postpac', value)
          end

          # Makes this Swiss QR Code a Swiss QR-bill: its payload is the 31-element Swiss Payments Code built from these fields instead of text or expression.
          #
          # @param value [Hash]
          # @return [BarcodeElementDraft] a new draft; this one is unchanged
          def swiss_qr_bill(value)
            set('swissQrBill', value)
          end
        end

        # An immutable pageNumber element under construction.
        class PageNumberElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('pageNumber', 'ReportPageNumberElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def text(value)
            set('text', value)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
          #
          # @param value [String]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def font(value)
            set('font', value)
          end

          # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
          #
          # @param value [Numeric]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def size(value)
            set('size', value)
          end

          # Bold weight.
          #
          # @param value [Boolean]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def bold(value)
            set('bold', value)
          end

          # Italic style.
          #
          # @param value [Boolean]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def italic(value)
            set('italic', value)
          end

          # Underlined text.
          #
          # @param value [Boolean]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def underline(value)
            set('underline', value)
          end

          # Struck-through text.
          #
          # @param value [Boolean]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def strikethrough(value)
            set('strikethrough', value)
          end

          # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
          #
          # @param value [String, Symbol (a Vocabulary::TextDirection value)]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def text_direction(value)
            set('textDirection', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Numeric]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def line_spacing(value)
            set('lineSpacing', value)
          end

          # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAlign value)]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def vertical_align(value)
            set('verticalAlign', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::TextAlign value)]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def align(value)
            set('align', value)
          end

          # Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true.
          #
          # @param value [Boolean]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def wrap(value)
            set('wrap', value)
          end

          # The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Integer]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def max_lines(value)
            set('maxLines', value)
          end

          # What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::TextTrimming value)]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def trimming(value)
            set('trimming', value)
          end

          # Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::TextFit value)]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def text_fit(value)
            set('textFit', value)
          end

          # The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Numeric]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def min_size(value)
            set('minSize', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move.
          #
          # @param value [Boolean]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def auto_width(value)
            set('autoWidth', value)
          end

          # The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295.
          #
          # @param value [Integer]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def start_page_number(value)
            set('startPageNumber', value)
          end

          # A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF.
          #
          # @param value [String]
          # @return [PageNumberElementDraft] a new draft; this one is unchanged
          def running_band(value)
            set('runningBand', value)
          end
        end

        # An immutable pageCount element under construction.
        class PageCountElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('pageCount', 'ReportPageCountElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def text(value)
            set('text', value)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
          #
          # @param value [String]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def font(value)
            set('font', value)
          end

          # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
          #
          # @param value [Numeric]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def size(value)
            set('size', value)
          end

          # Bold weight.
          #
          # @param value [Boolean]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def bold(value)
            set('bold', value)
          end

          # Italic style.
          #
          # @param value [Boolean]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def italic(value)
            set('italic', value)
          end

          # Underlined text.
          #
          # @param value [Boolean]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def underline(value)
            set('underline', value)
          end

          # Struck-through text.
          #
          # @param value [Boolean]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def strikethrough(value)
            set('strikethrough', value)
          end

          # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
          #
          # @param value [String, Symbol (a Vocabulary::TextDirection value)]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def text_direction(value)
            set('textDirection', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Numeric]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def line_spacing(value)
            set('lineSpacing', value)
          end

          # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAlign value)]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def vertical_align(value)
            set('verticalAlign', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::TextAlign value)]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def align(value)
            set('align', value)
          end

          # Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true.
          #
          # @param value [Boolean]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def wrap(value)
            set('wrap', value)
          end

          # The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Integer]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def max_lines(value)
            set('maxLines', value)
          end

          # What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::TextTrimming value)]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def trimming(value)
            set('trimming', value)
          end

          # Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::TextFit value)]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def text_fit(value)
            set('textFit', value)
          end

          # The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount.
          #
          # @param value [Numeric]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def min_size(value)
            set('minSize', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move.
          #
          # @param value [Boolean]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def auto_width(value)
            set('autoWidth', value)
          end

          # The number report.pageNumber() returns on the first page of the scope, in this element's expressions. Absent: 1 (DevExpress StartPageNumber). Range 1 to 4294967295.
          #
          # @param value [Integer]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def start_page_number(value)
            set('startPageNumber', value)
          end

          # A group header or detail report band: report.pageNumber() and report.pageCount() count the pages of that group, in this element's expressions (DevExpress RunningBand). Flags: REF.
          #
          # @param value [String]
          # @return [PageCountElementDraft] a new draft; this one is unchanged
          def running_band(value)
            set('runningBand', value)
          end
        end

        # An immutable note element under construction.
        class NoteElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('note', 'ReportNoteElement', members)
          end

          # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [NoteElementDraft] a new draft; this one is unchanged
          def text(value)
            set('text', value)
          end
        end

        # An immutable subreport element under construction.
        class SubreportElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('subreport', 'ReportSubreportElement', members)
          end

          # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
          #
          # @param value [Boolean]
          # @return [SubreportElementDraft] a new draft; this one is unchanged
          def can_grow(value)
            set('canGrow', value)
          end

          # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
          #
          # @param value [Boolean]
          # @return [SubreportElementDraft] a new draft; this one is unchanged
          def can_shrink(value)
            set('canShrink', value)
          end

          # Name of the report this element prints, resolved by the host when the report is rendered. It is not embedded in this template.
          #
          # @param value [String]
          # @return [SubreportElementDraft] a new draft; this one is unchanged
          def report_ref(value)
            set('reportRef', value)
          end

          # The values handed to the subreport: each name becomes a root identifier of the subreport's data, evaluated in the scope of the band that holds this element.
          #
          # @param value [Array]
          # @return [SubreportElementDraft] a new draft; this one is unchanged
          def parameters(value)
            set('parameters', value)
          end

          # Whether the subreport prints on pages of its own, with its own page size, instead of flowing into this report's pages.
          #
          # @param value [Boolean]
          # @return [SubreportElementDraft] a new draft; this one is unchanged
          def generate_own_pages(value)
            set('generateOwnPages', value)
          end
        end

        # An immutable crossBandLine element under construction.
        class CrossBandLineElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('crossBandLine', 'ReportCrossBandLineElement', members)
          end

          # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
          #
          # @param value [Numeric]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def thickness(value)
            set('thickness', value)
          end

          # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
          #
          # @param value [String, Symbol (a Vocabulary::StrokeStyle value)]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def style(value)
            set('style', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # The band the line or box starts in, by id. Flags: REF.
          #
          # @param value [String]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def start_band(value)
            set('startBand', value)
          end

          # The band the line or box ends in, by id. Flags: REF.
          #
          # @param value [String]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def end_band(value)
            set('endBand', value)
          end

          # Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE.
          #
          # @param value [Numeric]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def start_offset(value)
            set('startOffset', value)
          end

          # Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE.
          #
          # @param value [Numeric]
          # @return [CrossBandLineElementDraft] a new draft; this one is unchanged
          def end_offset(value)
            set('endOffset', value)
          end
        end

        # An immutable crossBandBox element under construction.
        class CrossBandBoxElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('crossBandBox', 'ReportCrossBandBoxElement', members)
          end

          # Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox.
          #
          # @param value [Numeric]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def thickness(value)
            set('thickness', value)
          end

          # Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid".
          #
          # @param value [String, Symbol (a Vocabulary::StrokeStyle value)]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def style(value)
            set('style', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # The band the line or box starts in, by id. Flags: REF.
          #
          # @param value [String]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def start_band(value)
            set('startBand', value)
          end

          # The band the line or box ends in, by id. Flags: REF.
          #
          # @param value [String]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def end_band(value)
            set('endBand', value)
          end

          # Where it starts, in points from the top of the start band. Absent: the top of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE.
          #
          # @param value [Numeric]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def start_offset(value)
            set('startOffset', value)
          end

          # Where it ends, in points from the top of the end band. Absent: the bottom of the band. Finite when kind=crossBandLine|crossBandBox. Flags: PRESENCE.
          #
          # @param value [Numeric]
          # @return [CrossBandBoxElementDraft] a new draft; this one is unchanged
          def end_offset(value)
            set('endOffset', value)
          end
        end

        # An immutable checkbox element under construction.
        class CheckboxElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('checkbox', 'ReportCheckboxElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def text(value)
            set('text', value)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
          #
          # @param value [String]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def font(value)
            set('font', value)
          end

          # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
          #
          # @param value [Numeric]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def size(value)
            set('size', value)
          end

          # Bold weight.
          #
          # @param value [Boolean]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def bold(value)
            set('bold', value)
          end

          # Italic style.
          #
          # @param value [Boolean]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def italic(value)
            set('italic', value)
          end

          # Underlined text.
          #
          # @param value [Boolean]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def underline(value)
            set('underline', value)
          end

          # Struck-through text.
          #
          # @param value [Boolean]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def strikethrough(value)
            set('strikethrough', value)
          end

          # Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr".
          #
          # @param value [String, Symbol (a Vocabulary::TextDirection value)]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def text_direction(value)
            set('textDirection', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAlign value)]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def vertical_align(value)
            set('verticalAlign', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::TextAlign value)]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def align(value)
            set('align', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # The state the check box shows when it has no expression: unchecked, checked or indeterminate. Default: "unchecked".
          #
          # @param value [String, Symbol (a Vocabulary::CheckState value)]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def check_state(value)
            set('checkState', value)
          end

          # Expression over the report data whose result is the caption instead of text (DevExpress binds Text beside CheckBoxState). Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def caption_expression(value)
            set('captionExpression', value)
          end

          # The predefined glyph the states are drawn with. Default: "standardBox1".
          #
          # @param value [String, Symbol (a Vocabulary::GlyphStyle value)]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def glyph_style(value)
            set('glyphStyle', value)
          end

          # Where the glyph sits in the frame; the caption takes the rest. Default: "start".
          #
          # @param value [String, Symbol (a Vocabulary::GlyphAlignment value)]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def glyph_alignment(value)
            set('glyphAlignment', value)
          end

          # Width and height of the glyph in points. Absent: a square the height of one line of the caption's font.
          #
          # @param value [Hash]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def glyph_size(value)
            set('glyphSize', value)
          end

          # A glyph image for each state, replacing glyphStyle for the states it names.
          #
          # @param value [Hash]
          # @return [CheckboxElementDraft] a new draft; this one is unchanged
          def custom_glyphs(value)
            set('customGlyphs', value)
          end
        end

        # An immutable pageBreak element under construction.
        class PageBreakElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('pageBreak', 'ReportPageBreakElement', members)
          end

        end

        # An immutable tableOfContents element under construction.
        class TableOfContentsElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('tableOfContents', 'ReportTableOfContentsElement', members)
          end

          # The title printed above the entries. Absent: no title.
          #
          # @param value [Hash]
          # @return [TableOfContentsElementDraft] a new draft; this one is unchanged
          def toc_title(value)
            set('tocTitle', value)
          end

          # How entries print that have no level of their own (DevExpress LevelDefault).
          #
          # @param value [Hash]
          # @return [TableOfContentsElementDraft] a new draft; this one is unchanged
          def level_default(value)
            set('levelDefault', value)
          end

          # How the entries of nesting level 1, 2, ... print, in order; a level the list does not reach uses levelDefault. At most MAX_REPORT_TOC_LEVELS items.
          #
          # @param value [Array]
          # @return [TableOfContentsElementDraft] a new draft; this one is unchanged
          def levels(value)
            set('levels', value)
          end

          # The deepest nesting level listed. Absent: no limit (DevExpress 0). Range 1 to 4294967295.
          #
          # @param value [Integer]
          # @return [TableOfContentsElementDraft] a new draft; this one is unchanged
          def max_nesting_level(value)
            set('maxNestingLevel', value)
          end
        end

        # An immutable crossTab element under construction.
        class CrossTabElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('crossTab', 'ReportCrossTabElement', members)
          end

          # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def data_source(value)
            set('dataSource', value)
          end

          # Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab.
          #
          # @param value [Numeric]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def cell_padding(value)
            set('cellPadding', value)
          end

          # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def filter(value)
            set('filter', value)
          end

          # Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab.
          #
          # @param value [Numeric]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def row_height(value)
            set('rowHeight', value)
          end

          # The fields whose values become row headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items.
          #
          # @param value [Array]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def row_fields(value)
            set('rowFields', value)
          end

          # The fields whose values become column headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items.
          #
          # @param value [Array]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def column_fields(value)
            set('columnFields', value)
          end

          # The fields summarised where a row and a column meet. At least 1 item(s) when kind=crossTab. At most MAX_REPORT_CROSSTAB_FIELDS items.
          #
          # @param value [Array]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def data_fields(value)
            set('dataFields', value)
          end

          # Where totals and headers sit.
          #
          # @param value [Hash]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def cross_tab_layout(value)
            set('crossTabLayout', value)
          end

          # How a cross-tab wider or taller than the page is cut.
          #
          # @param value [Hash]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def cross_tab_print(value)
            set('crossTabPrint', value)
          end

          # Print a total row for each outer row field value. Default: true.
          #
          # @param value [Boolean]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def show_row_totals(value)
            set('showRowTotals', value)
          end

          # Print a total column for each outer column field value. Default: true.
          #
          # @param value [Boolean]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def show_column_totals(value)
            set('showColumnTotals', value)
          end

          # Print the grand total row. Default: true.
          #
          # @param value [Boolean]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def show_row_grand_totals(value)
            set('showRowGrandTotals', value)
          end

          # Print the grand total column. Default: true.
          #
          # @param value [Boolean]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def show_column_grand_totals(value)
            set('showColumnGrandTotals', value)
          end

          # The text of a total header (the header of the total of one value of an outer field). Absent: Total (CROSSTAB_TOTAL_TEXT); empty prints an empty header. Default: "Total". Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def total_text(value)
            set('totalText', value)
          end

          # The text of a grand total header. Absent: Grand Total (CROSSTAB_GRAND_TOTAL_TEXT); empty prints an empty header. Default: "Grand Total". Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def grand_total_text(value)
            set('grandTotalText', value)
          end

          # Width in points of each row-header column. Default: 80. Greater than zero when kind=crossTab.
          #
          # @param value [Numeric]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def row_header_width(value)
            set('rowHeaderWidth', value)
          end

          # Width in points of each data column. Default: 60. Greater than zero when kind=crossTab.
          #
          # @param value [Numeric]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def column_width(value)
            set('columnWidth', value)
          end

          # Whether a data column follows the width of its content (DevExpress ColumnAutoWidthMode). Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::CrossTabAutoWidth value)]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def column_auto_width(value)
            set('columnAutoWidth', value)
          end

          # Style of the header cells; absent: the element's styleName (DevExpress HeaderAreaStyle). Flags: REF.
          #
          # @param value [String]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def header_area_style_name(value)
            set('headerAreaStyleName', value)
          end

          # Style of the data cells; absent: the element's styleName. Flags: REF.
          #
          # @param value [String]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def data_area_style_name(value)
            set('dataAreaStyleName', value)
          end

          # Style of the total and grand total cells; absent: the element's styleName. Flags: REF.
          #
          # @param value [String]
          # @return [CrossTabElementDraft] a new draft; this one is unchanged
          def total_area_style_name(value)
            set('totalAreaStyleName', value)
          end
        end

        # An immutable sparkline element under construction.
        class SparklineElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('sparkline', 'ReportSparklineElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # Expression that yields the rows this node repeats over. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def data_source(value)
            set('dataSource', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def filter(value)
            set('filter', value)
          end

          # Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items.
          #
          # @param value [Array]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def sort_fields(value)
            set('sortFields', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # How the sparkline draws its values.
          #
          # @param value [Hash]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def sparkline(value)
            set('sparkline', value)
          end

          # Expression over each row of dataSource whose result is one point (DevExpress ValueMember). Required on a sparkline. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [SparklineElementDraft] a new draft; this one is unchanged
          def value_expression(value)
            set('valueExpression', value)
          end
        end

        # An immutable characterComb element under construction.
        class CharacterCombElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('characterComb', 'ReportCharacterCombElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def text(value)
            set('text', value)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF.
          #
          # @param value [String]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def font(value)
            set('font', value)
          end

          # Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL.
          #
          # @param value [Numeric]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def size(value)
            set('size', value)
          end

          # Bold weight.
          #
          # @param value [Boolean]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def bold(value)
            set('bold', value)
          end

          # Italic style.
          #
          # @param value [Boolean]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def italic(value)
            set('italic', value)
          end

          # Underlined text.
          #
          # @param value [Boolean]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def underline(value)
            set('underline', value)
          end

          # Struck-through text.
          #
          # @param value [Boolean]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def strikethrough(value)
            set('strikethrough', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAlign value)]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def vertical_align(value)
            set('verticalAlign', value)
          end

          # Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE.
          #
          # @param value [String, Symbol (a Vocabulary::TextAlign value)]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def align(value)
            set('align', value)
          end

          # Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING.
          #
          # @param value [String]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def format(value)
            set('format', value)
          end

          # The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format.
          #
          # @param value [String]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def xlsx_format(value)
            set('xlsxFormat', value)
          end

          # Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText).
          #
          # @param value [String]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def null_value_text(value)
            set('nullValueText', value)
          end

          # Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true.
          #
          # @param value [Boolean]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def can_grow(value)
            set('canGrow', value)
          end

          # Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both.
          #
          # @param value [Boolean]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def can_shrink(value)
            set('canShrink', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move.
          #
          # @param value [Boolean]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def auto_width(value)
            set('autoWidth', value)
          end

          # Whether the cell size follows the font. Default: "custom".
          #
          # @param value [String, Symbol (a Vocabulary::CombSizeMode value)]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def cell_size_mode(value)
            set('cellSizeMode', value)
          end

          # Cell width in points; read when cellSizeMode is custom or autoHeight. Default: 14. Greater than zero when kind=characterComb.
          #
          # @param value [Numeric]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def cell_width(value)
            set('cellWidth', value)
          end

          # Cell height in points; read when cellSizeMode is custom or autoWidth. Default: 18. Greater than zero when kind=characterComb.
          #
          # @param value [Numeric]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def cell_height(value)
            set('cellHeight', value)
          end

          # Space between two cells of a row, in points. Default: 0. Range 0 to inf when kind=characterComb.
          #
          # @param value [Numeric]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def cell_horizontal_spacing(value)
            set('cellHorizontalSpacing', value)
          end

          # Space between two rows of cells, in points. Default: 0. Range 0 to inf when kind=characterComb.
          #
          # @param value [Numeric]
          # @return [CharacterCombElementDraft] a new draft; this one is unchanged
          def cell_vertical_spacing(value)
            set('cellVerticalSpacing', value)
          end
        end

        # An immutable zipCode element under construction.
        class ZipCodeElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('zipCode', 'ReportZipCodeElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK.
          #
          # @param value [String]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def text(value)
            set('text', value)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink.
          #
          # @param value [String]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def color(value)
            set('color', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # Stroke width in points of the segments the digits are drawn with. Default: 1. Greater than zero when kind=zipCode.
          #
          # @param value [Numeric]
          # @return [ZipCodeElementDraft] a new draft; this one is unchanged
          def segment_width(value)
            set('segmentWidth', value)
          end
        end

        # An immutable pdfContent element under construction.
        class PdfContentElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('pdfContent', 'ReportPdfContentElement', members)
          end

          # Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION.
          #
          # @param value [String]
          # @return [PdfContentElementDraft] a new draft; this one is unchanged
          def expression(value)
            set('expression', value)
          end

          # The asset this image shows, by the id declared under the template's assets. Flags: REF.
          #
          # @param value [String]
          # @return [PdfContentElementDraft] a new draft; this one is unchanged
          def asset_id(value)
            set('assetId', value)
          end

          # Where the image sits inside its frame when it does not fill it. Default: "center".
          #
          # @param value [String, Symbol (a Vocabulary::ImageAnchor value)]
          # @return [PdfContentElementDraft] a new draft; this one is unchanged
          def anchor(value)
            set('anchor', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [PdfContentElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [PdfContentElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # The pages of the PDF to print, as 1,3-5,8- ; absent: every page (DevExpress PageRange). Flags: PAGE_RANGE.
          #
          # @param value [String]
          # @return [PdfContentElementDraft] a new draft; this one is unchanged
          def page_range(value)
            set('pageRange', value)
          end

          # Embed the one selected page in the frame. Absent: print each selected page as a page of this report (DevExpress GenerateOwnPages, true by default, inverted so that absent is the default).
          #
          # @param value [Boolean]
          # @return [PdfContentElementDraft] a new draft; this one is unchanged
          def embed(value)
            set('embed', value)
          end
        end

        # An immutable pdfSignature element under construction.
        class PdfSignatureElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('pdfSignature', 'ReportPdfSignatureElement', members)
          end

          # Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf.
          #
          # @param value [Numeric]
          # @return [PdfSignatureElementDraft] a new draft; this one is unchanged
          def corner_radius(value)
            set('cornerRadius', value)
          end

          # Colour the frame is filled with, behind the content and the border. Absent means no fill.
          #
          # @param value [String]
          # @return [PdfSignatureElementDraft] a new draft; this one is unchanged
          def background(value)
            set('background', value)
          end

          # How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1.
          #
          # @param value [Numeric]
          # @return [PdfSignatureElementDraft] a new draft; this one is unchanged
          def opacity(value)
            set('opacity', value)
          end

          # Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side.
          #
          # @param value [Hash]
          # @return [PdfSignatureElementDraft] a new draft; this one is unchanged
          def padding(value)
            set('padding', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [PdfSignatureElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [PdfSignatureElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end

          # What the signature field shows.
          #
          # @param value [Hash]
          # @return [PdfSignatureElementDraft] a new draft; this one is unchanged
          def signature_options(value)
            set('signatureOptions', value)
          end
        end

        # An immutable model3d element under construction.
        class Model3dElementDraft < ElementDraftBase
          # @param members [Hash] the members written so far
          def initialize(members = {})
            super('model3d', 'ReportModel3dElement', members)
          end

          # The asset this image shows, by the id declared under the template's assets. Flags: REF.
          #
          # @param value [String]
          # @return [Model3dElementDraft] a new draft; this one is unchanged
          def asset_id(value)
            set('assetId', value)
          end

          # The image a model3d element shows in every output that cannot carry a 3D annotation, and under the annotation (drawn as page content) until it is activated, by the id declared under the template's assets. Flags: REF.
          #
          # @param value [String]
          # @return [Model3dElementDraft] a new draft; this one is unchanged
          def poster_asset_id(value)
            set('posterAssetId', value)
          end

          # How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::VerticalAnchor value)]
          # @return [Model3dElementDraft] a new draft; this one is unchanged
          def anchor_vertical(value)
            set('anchorVertical', value)
          end

          # How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none".
          #
          # @param value [String, Symbol (a Vocabulary::HorizontalAnchor value)]
          # @return [Model3dElementDraft] a new draft; this one is unchanged
          def anchor_horizontal(value)
            set('anchorHorizontal', value)
          end
        end

      end
    end
  end
end
