# frozen_string_literal: true

# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: ruby), output tables.rb.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

module ERDesigns
  module ReportClient
    module Builder
      # Starts a Page draft from its members.
      module Page
        # @param init [Hash] the members of the Page
        # @return [Drafts::PageDraft]
        def self.of(init = {})
          Drafts::PageDraft.new(init)
        end
      end

      # One helper per BandKind value: `Band.report_header(...)`.
      module Band
        # Report header band.
        #
        # @param init [Hash] the members of the reportHeader band
        # @return [Drafts::ReportHeaderBandDraft]
        def self.report_header(init = {})
          Drafts::ReportHeaderBandDraft.new(init)
        end

        # Report footer band.
        #
        # @param init [Hash] the members of the reportFooter band
        # @return [Drafts::ReportFooterBandDraft]
        def self.report_footer(init = {})
          Drafts::ReportFooterBandDraft.new(init)
        end

        # Page header band.
        #
        # @param init [Hash] the members of the pageHeader band
        # @return [Drafts::PageHeaderBandDraft]
        def self.page_header(init = {})
          Drafts::PageHeaderBandDraft.new(init)
        end

        # Page footer band.
        #
        # @param init [Hash] the members of the pageFooter band
        # @return [Drafts::PageFooterBandDraft]
        def self.page_footer(init = {})
          Drafts::PageFooterBandDraft.new(init)
        end

        # Group header band.
        #
        # @param init [Hash] the members of the groupHeader band
        # @return [Drafts::GroupHeaderBandDraft]
        def self.group_header(init = {})
          Drafts::GroupHeaderBandDraft.new(init)
        end

        # Group footer band.
        #
        # @param init [Hash] the members of the groupFooter band
        # @return [Drafts::GroupFooterBandDraft]
        def self.group_footer(init = {})
          Drafts::GroupFooterBandDraft.new(init)
        end

        # Repeating detail band.
        #
        # @param init [Hash] the members of the detail band
        # @return [Drafts::DetailBandDraft]
        def self.detail(init = {})
          Drafts::DetailBandDraft.new(init)
        end

        # Master-detail: a nested set of bands printed once for each row of the band above it.
        #
        # @param init [Hash] the members of the detailReport band
        # @return [Drafts::DetailReportBandDraft]
        def self.detail_report(init = {})
          Drafts::DetailReportBandDraft.new(init)
        end

        # A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility.
        #
        # @param init [Hash] the members of the subBand band
        # @return [Drafts::SubBandBandDraft]
        def self.sub_band(init = {})
          Drafts::SubBandBandDraft.new(init)
        end

        # Vertical report: the column before the records, such as the field names.
        #
        # @param init [Hash] the members of the verticalHeader band
        # @return [Drafts::VerticalHeaderBandDraft]
        def self.vertical_header(init = {})
          Drafts::VerticalHeaderBandDraft.new(init)
        end

        # Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right.
        #
        # @param init [Hash] the members of the verticalDetail band
        # @return [Drafts::VerticalDetailBandDraft]
        def self.vertical_detail(init = {})
          Drafts::VerticalDetailBandDraft.new(init)
        end

        # Vertical report: the column after the records, such as the totals.
        #
        # @param init [Hash] the members of the verticalTotal band
        # @return [Drafts::VerticalTotalBandDraft]
        def self.vertical_total(init = {})
          Drafts::VerticalTotalBandDraft.new(init)
        end
      end

      # One helper per ElementKind value: `El.text(...)`.
      module El
        # Plain or data-bound text element.
        #
        # @param init [Hash] the members of the text element
        # @return [Drafts::TextElementDraft]
        def self.text(init = {})
          Drafts::TextElementDraft.new(init)
        end

        # Structured rich-text span element.
        #
        # @param init [Hash] the members of the richText element
        # @return [Drafts::RichTextElementDraft]
        def self.rich_text(init = {})
          Drafts::RichTextElementDraft.new(init)
        end

        # Image asset element.
        #
        # @param init [Hash] the members of the image element
        # @return [Drafts::ImageElementDraft]
        def self.image(init = {})
          Drafts::ImageElementDraft.new(init)
        end

        # Shape element.
        #
        # @param init [Hash] the members of the shape element
        # @return [Drafts::ShapeElementDraft]
        def self.shape(init = {})
          Drafts::ShapeElementDraft.new(init)
        end

        # Straight line element.
        #
        # @param init [Hash] the members of the line element
        # @return [Drafts::LineElementDraft]
        def self.line(init = {})
          Drafts::LineElementDraft.new(init)
        end

        # SVG path element.
        #
        # @param init [Hash] the members of the path element
        # @return [Drafts::PathElementDraft]
        def self.path(init = {})
          Drafts::PathElementDraft.new(init)
        end

        # Child-element group.
        #
        # @param init [Hash] the members of the group element
        # @return [Drafts::GroupElementDraft]
        def self.group(init = {})
          Drafts::GroupElementDraft.new(init)
        end

        # Data-bound table element.
        #
        # @param init [Hash] the members of the table element
        # @return [Drafts::TableElementDraft]
        def self.table(init = {})
          Drafts::TableElementDraft.new(init)
        end

        # Declarative chart element.
        #
        # @param init [Hash] the members of the chart element
        # @return [Drafts::ChartElementDraft]
        def self.chart(init = {})
          Drafts::ChartElementDraft.new(init)
        end

        # Barcode element.
        #
        # @param init [Hash] the members of the barcode element
        # @return [Drafts::BarcodeElementDraft]
        def self.barcode(init = {})
          Drafts::BarcodeElementDraft.new(init)
        end

        # Current page number.
        #
        # @param init [Hash] the members of the pageNumber element
        # @return [Drafts::PageNumberElementDraft]
        def self.page_number(init = {})
          Drafts::PageNumberElementDraft.new(init)
        end

        # Total page count.
        #
        # @param init [Hash] the members of the pageCount element
        # @return [Drafts::PageCountElementDraft]
        def self.page_count(init = {})
          Drafts::PageCountElementDraft.new(init)
        end

        # Design-time note: shown in the designer, never rendered.
        #
        # @param init [Hash] the members of the note element
        # @return [Drafts::NoteElementDraft]
        def self.note(init = {})
          Drafts::NoteElementDraft.new(init)
        end

        # Another report printed in place of this element: its bands flow through the pages of this report.
        #
        # @param init [Hash] the members of the subreport element
        # @return [Drafts::SubreportElementDraft]
        def self.subreport(init = {})
          Drafts::SubreportElementDraft.new(init)
        end

        # A vertical line drawn through several bands of the page.
        #
        # @param init [Hash] the members of the crossBandLine element
        # @return [Drafts::CrossBandLineElementDraft]
        def self.cross_band_line(init = {})
          Drafts::CrossBandLineElementDraft.new(init)
        end

        # A rectangle drawn through several bands of the page.
        #
        # @param init [Hash] the members of the crossBandBox element
        # @return [Drafts::CrossBandBoxElementDraft]
        def self.cross_band_box(init = {})
          Drafts::CrossBandBoxElementDraft.new(init)
        end

        # A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox).
        #
        # @param init [Hash] the members of the checkbox element
        # @return [Drafts::CheckboxElementDraft]
        def self.checkbox(init = {})
          Drafts::CheckboxElementDraft.new(init)
        end

        # A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak).
        #
        # @param init [Hash] the members of the pageBreak element
        # @return [Drafts::PageBreakElementDraft]
        def self.page_break(init = {})
          Drafts::PageBreakElementDraft.new(init)
        end

        # A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents).
        #
        # @param init [Hash] the members of the tableOfContents element
        # @return [Drafts::TableOfContentsElementDraft]
        def self.table_of_contents(init = {})
          Drafts::TableOfContentsElementDraft.new(init)
        end

        # A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab).
        #
        # @param init [Hash] the members of the crossTab element
        # @return [Drafts::CrossTabElementDraft]
        def self.cross_tab(init = {})
          Drafts::CrossTabElementDraft.new(init)
        end

        # A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline).
        #
        # @param init [Hash] the members of the sparkline element
        # @return [Drafts::SparklineElementDraft]
        def self.sparkline(init = {})
          Drafts::SparklineElementDraft.new(init)
        end

        # Text printed one character to a cell (DevExpress XRCharacterComb).
        #
        # @param init [Hash] the members of the characterComb element
        # @return [Drafts::CharacterCombElementDraft]
        def self.character_comb(init = {})
          Drafts::CharacterCombElementDraft.new(init)
        end

        # A numeric postal code drawn as segmented digits (DevExpress XRZipCode).
        #
        # @param init [Hash] the members of the zipCode element
        # @return [Drafts::ZipCodeElementDraft]
        def self.zip_code(init = {})
          Drafts::ZipCodeElementDraft.new(init)
        end

        # The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent).
        #
        # @param init [Hash] the members of the pdfContent element
        # @return [Drafts::PdfContentElementDraft]
        def self.pdf_content(init = {})
          Drafts::PdfContentElementDraft.new(init)
        end

        # A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature).
        #
        # @param init [Hash] the members of the pdfSignature element
        # @return [Drafts::PdfSignatureElementDraft]
        def self.pdf_signature(init = {})
          Drafts::PdfSignatureElementDraft.new(init)
        end

        # A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B).
        #
        # @param init [Hash] the members of the model3d element
        # @return [Drafts::Model3dElementDraft]
        def self.model3d(init = {})
          Drafts::Model3dElementDraft.new(init)
        end
      end

      # One constructor per TargetKind value: `Target.paper(...)`.
      module Target
        # A report for paper: pages of any size, rendered to PDF or a raster.
        #
        # @param init [Hash] the members of the paper target
        # @return [Hash]
        def self.paper(init = {})
          init.merge(kind: 'paper')
        end

        # A label for a thermal printer: every page is one label of the target media's size, rendered to the printer's language or to a proof.
        #
        # @param init [Hash] the members of the label target
        # @return [Hash]
        def self.label(init = {})
          init.merge(kind: 'label')
        end

        # A receipt for a roll printer: a fixed width and a height that grows with the data, one continuous strip ending in an optional cut (RECEIPT_OUTPUT.md).
        #
        # @param init [Hash] the members of the receipt target
        # @return [Hash]
        def self.receipt(init = {})
          init.merge(kind: 'receipt')
        end
      end

      # One constructor per WatermarkKind value: `Watermark.text(...)`.
      module Watermark
        # A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre.
        #
        # @param init [Hash] the members of the text watermark
        # @return [Hash]
        def self.text(init = {})
          init.merge(kind: 'text')
        end

        # An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page.
        #
        # @param init [Hash] the members of the image watermark
        # @return [Hash]
        def self.image(init = {})
          init.merge(kind: 'image')
        end
      end

      # One constructor per SparklineKind value: `Sparkline.line(...)`.
      module Sparkline
        # A line through the points.
        #
        # @param init [Hash] the members of the line sparkline
        # @return [Hash]
        def self.line(init = {})
          init.merge(kind: 'line')
        end

        # A line with the area under it filled.
        #
        # @param init [Hash] the members of the area sparkline
        # @return [Hash]
        def self.area(init = {})
          init.merge(kind: 'area')
        end

        # One bar per point.
        #
        # @param init [Hash] the members of the bar sparkline
        # @return [Hash]
        def self.bar(init = {})
          init.merge(kind: 'bar')
        end

        # One equal bar per point, up for a positive value and down for a negative one.
        #
        # @param init [Hash] the members of the winLoss sparkline
        # @return [Hash]
        def self.win_loss(init = {})
          init.merge(kind: 'winLoss')
        end
      end

    end
  end
end
