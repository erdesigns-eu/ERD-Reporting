# frozen_string_literal: true

# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: ruby), output vocabularies.rb.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

module ERDesigns
  module ReportClient
    module Builder
      # The wire values of every vocabulary, one module each.
      module Vocabulary
        # The wire values of ElementKind.
        module ElementKind
          # Plain or data-bound text element.
          Text = 'text'

          # Structured rich-text span element.
          RichText = 'richText'

          # Image asset element.
          Image = 'image'

          # Shape element.
          Shape = 'shape'

          # Straight line element.
          Line = 'line'

          # SVG path element.
          Path = 'path'

          # Child-element group.
          Group = 'group'

          # Data-bound table element.
          Table = 'table'

          # Declarative chart element.
          Chart = 'chart'

          # Barcode element.
          Barcode = 'barcode'

          # Current page number.
          PageNumber = 'pageNumber'

          # Total page count.
          PageCount = 'pageCount'

          # Design-time note: shown in the designer, never rendered.
          Note = 'note'

          # Another report printed in place of this element: its bands flow through the pages of this report.
          Subreport = 'subreport'

          # A vertical line drawn through several bands of the page.
          CrossBandLine = 'crossBandLine'

          # A rectangle drawn through several bands of the page.
          CrossBandBox = 'crossBandBox'

          # A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox).
          Checkbox = 'checkbox'

          # A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak).
          PageBreak = 'pageBreak'

          # A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents).
          TableOfContents = 'tableOfContents'

          # A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab).
          CrossTab = 'crossTab'

          # A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline).
          Sparkline = 'sparkline'

          # Text printed one character to a cell (DevExpress XRCharacterComb).
          CharacterComb = 'characterComb'

          # A numeric postal code drawn as segmented digits (DevExpress XRZipCode).
          ZipCode = 'zipCode'

          # The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent).
          PdfContent = 'pdfContent'

          # A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature).
          PdfSignature = 'pdfSignature'

          # A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B).
          Model3d = 'model3d'

          # Every wire value of ElementKind, in model order.
          VALUES = [
            Text,
            RichText,
            Image,
            Shape,
            Line,
            Path,
            Group,
            Table,
            Chart,
            Barcode,
            PageNumber,
            PageCount,
            Note,
            Subreport,
            CrossBandLine,
            CrossBandBox,
            Checkbox,
            PageBreak,
            TableOfContents,
            CrossTab,
            Sparkline,
            CharacterComb,
            ZipCode,
            PdfContent,
            PdfSignature,
            Model3d,
          ].freeze
        end

        # The wire values of BandKind.
        module BandKind
          # Report header band.
          ReportHeader = 'reportHeader'

          # Report footer band.
          ReportFooter = 'reportFooter'

          # Page header band.
          PageHeader = 'pageHeader'

          # Page footer band.
          PageFooter = 'pageFooter'

          # Group header band.
          GroupHeader = 'groupHeader'

          # Group footer band.
          GroupFooter = 'groupFooter'

          # Repeating detail band.
          Detail = 'detail'

          # Master-detail: a nested set of bands printed once for each row of the band above it.
          DetailReport = 'detailReport'

          # A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility.
          SubBand = 'subBand'

          # Vertical report: the column before the records, such as the field names.
          VerticalHeader = 'verticalHeader'

          # Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right.
          VerticalDetail = 'verticalDetail'

          # Vertical report: the column after the records, such as the totals.
          VerticalTotal = 'verticalTotal'

          # Every wire value of BandKind, in model order.
          VALUES = [
            ReportHeader,
            ReportFooter,
            PageHeader,
            PageFooter,
            GroupHeader,
            GroupFooter,
            Detail,
            DetailReport,
            SubBand,
            VerticalHeader,
            VerticalDetail,
            VerticalTotal,
          ].freeze
        end

        # The wire values of GuideOrientation.
        module GuideOrientation
          # A vertical line, dragged out from the horizontal ruler.
          Vertical = 'vertical'

          # A horizontal line, dragged out from the vertical ruler.
          Horizontal = 'horizontal'

          # Every wire value of GuideOrientation, in model order.
          VALUES = [
            Vertical,
            Horizontal,
          ].freeze
        end

        # The wire values of TargetKind.
        module TargetKind
          # A report for paper: pages of any size, rendered to PDF or a raster.
          Paper = 'paper'

          # A label for a thermal printer: every page is one label of the target media's size, rendered to the printer's language or to a proof.
          Label = 'label'

          # A receipt for a roll printer: a fixed width and a height that grows with the data, one continuous strip ending in an optional cut (RECEIPT_OUTPUT.md).
          Receipt = 'receipt'

          # Every wire value of TargetKind, in model order.
          VALUES = [
            Paper,
            Label,
            Receipt,
          ].freeze
        end

        # The wire values of LabelLanguage.
        module LabelLanguage
          # Zebra Programming Language II: field commands, native barcodes, downloaded TrueType.
          Zpl = 'zpl'

          # TSC Printer Language (TSPL/TSPL2): the same shape of drawing intent as ZPL, TSC's commands.
          Tspl = 'tspl'

          # DYMO LabelWriter 550-series protocol: one host-rendered 1-bit bitmap per label inside an ESC D header.
          Dymo = 'dymo'

          # Eltron Programming Language II page mode: boxes, native barcodes and raster blocks; text is drawn into the raster, so no font is written to the printer.
          Epl2 = 'epl2'

          # Comtec Printer Control Language: the label language of Zebra's mobile and desktop label printers; boxes, native barcodes and hex raster blocks, with text drawn into the raster (CPCL_OUTPUT.md).
          Cpcl = 'cpcl'

          # Every wire value of LabelLanguage, in model order.
          VALUES = [
            Zpl,
            Tspl,
            Dymo,
            Epl2,
            Cpcl,
          ].freeze
        end

        # The wire values of ReceiptLanguage.
        module ReceiptLanguage
          # Epson ESC/POS: native text and barcodes, raster images, the cutter; a drawer pulse is never part of a job (RECEIPT_OUTPUT.md).
          Escpos = 'escpos'

          # Every wire value of ReceiptLanguage, in model order.
          VALUES = [
            Escpos,
          ].freeze
        end

        # The wire values of ReceiptPaperWidth.
        module ReceiptPaperWidth
          # A 58 mm roll.
          Mm58 = '58mm'

          # An 80 mm roll.
          Mm80 = '80mm'

          # Every wire value of ReceiptPaperWidth, in model order.
          VALUES = [
            Mm58,
            Mm80,
          ].freeze
        end

        # The wire values of ReceiptCut.
        module ReceiptCut
          # No cut: the strip is fed out and torn off by hand.
          None = 'none'

          # A partial cut: the cutter leaves one point of paper uncut, so the receipt hangs until torn off.
          Partial = 'partial'

          # A full cut: the receipt drops free.
          Full = 'full'

          # Every wire value of ReceiptCut, in model order.
          VALUES = [
            None,
            Partial,
            Full,
          ].freeze
        end

        # The wire values of ReceiptCutCommand.
        module ReceiptCutCommand
          # GS V function B: the printer feeds the paper to the cutting position and then cuts.
          FunctionB = 'functionB'

          # GS V function A: the printer cuts where the paper stands; the feed to the cutter is the template's feedBeforeCut.
          FunctionA = 'functionA'

          # Every wire value of ReceiptCutCommand, in model order.
          VALUES = [
            FunctionB,
            FunctionA,
          ].freeze
        end

        # The wire values of ReceiptCodePage.
        module ReceiptCodePage
          # Code page 437: USA, standard Europe. The printer's power-on page on Epson-class units.
          Pc437 = 'PC437'

          # Code page 850: multilingual Latin 1.
          Pc850 = 'PC850'

          # Code page 858: PC850 with the euro sign in place of the dotless i. The default.
          Pc858 = 'PC858'

          # Code page 860: Portuguese.
          Pc860 = 'PC860'

          # Code page 863: Canadian French.
          Pc863 = 'PC863'

          # Code page 865: Nordic.
          Pc865 = 'PC865'

          # Code page 852: Latin 2, Central European.
          Pc852 = 'PC852'

          # Windows 1252: Western European, with the euro sign at 0x80.
          Wpc1252 = 'WPC1252'

          # Every wire value of ReceiptCodePage, in model order.
          VALUES = [
            Pc437,
            Pc850,
            Pc858,
            Pc860,
            Pc863,
            Pc865,
            Pc852,
            Wpc1252,
          ].freeze
        end

        # The wire values of BitmapInk.
        module BitmapInk
          # A clear bit prints a dot: the TSPL convention, and this member's default.
          Clear = 'clear'

          # A set bit prints a dot, as ZPL's ^GF does: for a TSC-language printer that reads a block the other way round.
          Set = 'set'

          # Every wire value of BitmapInk, in model order.
          VALUES = [
            Clear,
            Set,
          ].freeze
        end

        # The wire values of MediaTracking.
        module MediaTracking
          # Leave media tracking to the printer's own configuration and calibration: the job says nothing about it. The default, because the command that would say it on ZPL rewrites a setting that outlives the job.
          Printer = 'printer'

          # Let the job state the sensing mode the template declares, accepting that on ZPL this writes the printer's saved media-type setting for every later job too.
          Job = 'job'

          # Every wire value of MediaTracking, in model order.
          VALUES = [
            Printer,
            Job,
          ].freeze
        end

        # The wire values of ShapeKind.
        module ShapeKind
          # Axis-aligned rectangle.
          Rectangle = 'rectangle'

          # Ellipse inscribed in the frame.
          Ellipse = 'ellipse'

          # Regular polygon inscribed in the frame: sides of them, six when the element declares none.
          Polygon = 'polygon'

          # An arrow pointing up: a triangular head on a shaft; turn it with the frame's rotation.
          Arrow = 'arrow'

          # A star with starPoints points and a concavity.
          Star = 'star'

          # A plus sign: a horizontal and a vertical bar.
          Cross = 'cross'

          # A curly brace { with a tip and two tails.
          Brace = 'brace'

          # A square bracket [ with two tips.
          Bracket = 'bracket'

          # Every wire value of ShapeKind, in model order.
          VALUES = [
            Rectangle,
            Ellipse,
            Polygon,
            Arrow,
            Star,
            Cross,
            Brace,
            Bracket,
          ].freeze
        end

        # The wire values of LineDirection.
        module LineDirection
          # Left to right through the middle of the frame.
          Horizontal = 'horizontal'

          # Top to bottom through the middle of the frame.
          Vertical = 'vertical'

          # Top-left corner to bottom-right corner.
          Slant = 'slant'

          # Bottom-left corner to top-right corner.
          BackSlant = 'backSlant'

          # Every wire value of LineDirection, in model order.
          VALUES = [
            Horizontal,
            Vertical,
            Slant,
            BackSlant,
          ].freeze
        end

        # The wire values of TextAlign.
        module TextAlign
          # Align to the leading edge of the resolved text direction.
          Start = 'start'

          # Centre within the available width.
          Center = 'center'

          # Align to the trailing edge of the resolved text direction.
          End = 'end'

          # Stretch each line to both edges of the available width; the last line of a paragraph, and a value that fits one line, align to the leading edge of the resolved text direction.
          Justify = 'justify'

          # Every wire value of TextAlign, in model order.
          VALUES = [
            Start,
            Center,
            End,
            Justify,
          ].freeze
        end

        # The wire values of TextDirection.
        module TextDirection
          # Left to right, always.
          Ltr = 'ltr'

          # Right to left, always.
          Rtl = 'rtl'

          # Resolved per rendered value from its own text, with UAX #9 P2-P3.
          Auto = 'auto'

          # Every wire value of TextDirection, in model order.
          VALUES = [
            Ltr,
            Rtl,
            Auto,
          ].freeze
        end

        # The wire values of VerticalAlign.
        module VerticalAlign
          # The content starts at the top of the frame.
          Top = 'top'

          # Centred vertically within the frame.
          Middle = 'middle'

          # The content ends at the bottom of the frame.
          Bottom = 'bottom'

          # Every wire value of VerticalAlign, in model order.
          VALUES = [
            Top,
            Middle,
            Bottom,
          ].freeze
        end

        # The wire values of TextTrimming.
        module TextTrimming
          # Cut the text where the line limit or the frame ends it, with no mark.
          None = 'none'

          # End the last visible line with an ellipsis in place of the text that was cut.
          Ellipsis = 'ellipsis'

          # Every wire value of TextTrimming, in model order.
          VALUES = [
            None,
            Ellipsis,
          ].freeze
        end

        # The wire values of TextFit.
        module TextFit
          # Draw the text at its declared size, however much room it needs.
          None = 'none'

          # Reduce the size, no lower than minSize, until the text fits the content box.
          Shrink = 'shrink'

          # Every wire value of TextFit, in model order.
          VALUES = [
            None,
            Shrink,
          ].freeze
        end

        # The wire values of OverflowBehavior.
        module OverflowBehavior
          # Refuse the render when the content does not fit the frame.
          Refuse = 'refuse'

          # Clip the content to the frame exactly.
          Clip = 'clip'

          # Every wire value of OverflowBehavior, in model order.
          VALUES = [
            Refuse,
            Clip,
          ].freeze
        end

        # The wire values of LegendPosition.
        module LegendPosition
          # Legend band on the left edge; rows stack downward.
          Left = 'left'

          # Legend band across the top edge; rows stack downward.
          Top = 'top'

          # Legend band on the right edge; rows stack downward.
          Right = 'right'

          # Legend band across the bottom edge; rows stack downward.
          Bottom = 'bottom'

          # Every wire value of LegendPosition, in model order.
          VALUES = [
            Left,
            Top,
            Right,
            Bottom,
          ].freeze
        end

        # The wire values of LegendAlign.
        module LegendAlign
          # Block of rows at the start of the band's axis: its left edge, or its top for a side band.
          Left = 'left'

          # Block of rows centred along the band's axis.
          Center = 'center'

          # Block of rows at the end of the band's axis: its right edge, or its bottom for a side band.
          Right = 'right'

          # Every wire value of LegendAlign, in model order.
          VALUES = [
            Left,
            Center,
            Right,
          ].freeze
        end

        # The wire values of LegendOverflow.
        module LegendOverflow
          # Cut the label to the longest prefix that fits its row plus an ellipsis, measured against the real face.
          Ellipsis = 'ellipsis'

          # Break the label onto more than one line, up to the band's reserved line count.
          Wrap = 'wrap'

          # Scale the font down to fit, per the HTML fillText maxWidth algorithm; the format's original behaviour.
          Condense = 'condense'

          # Every wire value of LegendOverflow, in model order.
          VALUES = [
            Ellipsis,
            Wrap,
            Condense,
          ].freeze
        end

        # The wire values of BorderStyle.
        module BorderStyle
          # Unbroken stroke.
          Solid = 'solid'

          # Dashed stroke; the dash and gap scale with the border width.
          Dashed = 'dashed'

          # Dotted stroke; round dots that scale with the border width.
          Dotted = 'dotted'

          # Two solid lines with a gap between them; the lines and the gap together are the border width, a third each. CSS 2.1 section 8.5.3, quoted: "The border is two solid lines. The sum of the two lines and the space between them equals the value of border-width."
          Double = 'double'

          # Every wire value of BorderStyle, in model order.
          VALUES = [
            Solid,
            Dashed,
            Dotted,
            Double,
          ].freeze
        end

        # The wire values of StrokeStyle.
        module StrokeStyle
          # Unbroken stroke.
          Solid = 'solid'

          # Dashed stroke; the dash and gap scale with the stroke width.
          Dashed = 'dashed'

          # Dotted stroke; round dots that scale with the stroke width.
          Dotted = 'dotted'

          # Every wire value of StrokeStyle, in model order.
          VALUES = [
            Solid,
            Dashed,
            Dotted,
          ].freeze
        end

        # The wire values of FillRule.
        module FillRule
          # Net winding count decides insideness: left-to-right path crossings count +1, right-to-left count -1; zero is outside.
          NonZero = 'nonzero'

          # Crossing parity decides insideness, regardless of direction: an odd number of crossings is inside, an even number is outside.
          EvenOdd = 'evenodd'

          # Every wire value of FillRule, in model order.
          VALUES = [
            NonZero,
            EvenOdd,
          ].freeze
        end

        # The wire values of ChartKind.
        module ChartKind
          # Bar chart.
          Bar = 'bar'

          # Line chart.
          Line = 'line'

          # Area chart.
          Area = 'area'

          # Pie chart.
          Pie = 'pie'

          # Donut chart.
          Donut = 'donut'

          # Scatter chart.
          Scatter = 'scatter'

          # Stacked chart.
          Stacked = 'stacked'

          # 100-percent stacked chart.
          PercentStacked = 'percentStacked'

          # Combined chart.
          Combo = 'combo'

          # Gauge chart.
          Gauge = 'gauge'

          # Every wire value of ChartKind, in model order.
          VALUES = [
            Bar,
            Line,
            Area,
            Pie,
            Donut,
            Scatter,
            Stacked,
            PercentStacked,
            Combo,
            Gauge,
          ].freeze
        end

        # The wire values of SeriesType.
        module SeriesType
          # Draw the series as bars.
          Bar = 'bar'

          # Draw the series as a line.
          Line = 'line'

          # Draw the series as a filled area.
          Area = 'area'

          # Every wire value of SeriesType, in model order.
          VALUES = [
            Bar,
            Line,
            Area,
          ].freeze
        end

        # The wire values of ImageFit.
        module ImageFit
          # Stretch the asset to the frame exactly; aspect ratio is not preserved.
          Fill = 'fill'

          # Largest aspect-preserving size that fits inside the frame, placed per anchor (centred by default); the frame's remainder stays unpainted.
          Contain = 'contain'

          # Smallest aspect-preserving size that covers the frame, placed per anchor (centred by default); the overflow is cropped to the frame.
          Cover = 'cover'

          # Every wire value of ImageFit, in model order.
          VALUES = [
            Fill,
            Contain,
            Cover,
          ].freeze
        end

        # The wire values of ImageAnchor.
        module ImageAnchor
          # Top-left corner of the frame.
          TopLeft = 'topLeft'

          # Top edge of the frame, centred horizontally.
          Top = 'top'

          # Top-right corner of the frame.
          TopRight = 'topRight'

          # Left edge of the frame, centred vertically.
          Left = 'left'

          # Centre of the frame on both axes.
          Center = 'center'

          # Right edge of the frame, centred vertically.
          Right = 'right'

          # Bottom-left corner of the frame.
          BottomLeft = 'bottomLeft'

          # Bottom edge of the frame, centred horizontally.
          Bottom = 'bottom'

          # Bottom-right corner of the frame.
          BottomRight = 'bottomRight'

          # Every wire value of ImageAnchor, in model order.
          VALUES = [
            TopLeft,
            Top,
            TopRight,
            Left,
            Center,
            Right,
            BottomLeft,
            Bottom,
            BottomRight,
          ].freeze
        end

        # The wire values of AssetMediaType.
        module AssetMediaType
          # Portable Network Graphics raster asset.
          Png = 'image/png'

          # JPEG raster asset.
          Jpeg = 'image/jpeg'

          # WebP raster asset.
          Webp = 'image/webp'

          # GIF raster asset.
          Gif = 'image/gif'

          # SVG vector asset.
          SvgXml = 'image/svg+xml'

          # A PDF document; admitted only for a pdfContent element.
          ApplicationPdf = 'application/pdf'

          # A Universal 3D (ECMA-363) model; admitted only for a model3d element. The bytes are held to the U3D file header and no further: the engine does not read the scene.
          ModelU3d = 'model/u3d'

          # A PRC (ISO 14739-1) model; admitted only for a model3d element. The bytes are held to the PRC file header and no further: the engine does not read the scene.
          ModelPrc = 'model/prc'

          # Every wire value of AssetMediaType, in model order.
          VALUES = [
            Png,
            Jpeg,
            Webp,
            Gif,
            SvgXml,
            ApplicationPdf,
            ModelU3d,
            ModelPrc,
          ].freeze
        end

        # The wire values of CheckDigit.
        module CheckDigit
          # No optional check digit: the payload is encoded exactly as written. A symbology with a mandatory check element still applies it.
          None = 'none'

          # One modulo-10 check digit (MSI Mod 10).
          Mod10 = 'mod10'

          # One modulo-11 check digit, weighted 2 to 7 from the right (MSI Mod 11).
          Mod11 = 'mod11'

          # Two modulo-10 check digits: the second is calculated over the data plus the first.
          Mod1010 = 'mod1010'

          # A modulo-11 check digit followed by a modulo-10 one calculated over the data plus it.
          Mod1110 = 'mod1110'

          # Code 11's C check digit: weights 1 to 10 from the right, modulo 11.
          Code11C = 'code11c'

          # Code 11's C and K check digits: K adds weights 1 to 9 from the right over the data plus C, modulo 11.
          Code11CK = 'code11ck'

          # Channel Code's optional modulo-23 check bars, appended to the data in the channel's element order.
          ChannelCode = 'channelCode'

          # Interleaved 2 of 5's optional modulo-10 check digit, computed with the EAN-14 weights 3 and 1 from the right.
          ItfMod10 = 'itfMod10'

          # Every wire value of CheckDigit, in model order.
          VALUES = [
            None,
            Mod10,
            Mod11,
            Mod1010,
            Mod1110,
            Code11C,
            Code11CK,
            ChannelCode,
            ItfMod10,
          ].freeze
        end

        # The wire values of PznKind.
        module PznKind
          # PZN7: six information digits plus a modulo-11 check digit, the seven-digit form issued until 2012.
          Pzn7 = 'pzn7'

          # PZN8: seven information digits plus a modulo-11 check digit, the eight-digit form issued since 2013.
          Pzn8 = 'pzn8'

          # Every wire value of PznKind, in model order.
          VALUES = [
            Pzn7,
            Pzn8,
          ].freeze
        end

        # The wire values of PublicationKind.
        module PublicationKind
          # ISBN-13: the thirteen-digit Bookland EAN-13 whose prefix is 978 or 979.
          Isbn13 = 'isbn13'

          # ISMN: the thirteen-digit EAN-13 whose registration group is 979-0 (ISO 10957).
          Ismn = 'ismn'

          # ISSN: eight characters, built into an EAN-13 with the 977 prefix and a 00 publisher element.
          Issn = 'issn'

          # Every wire value of PublicationKind, in model order.
          VALUES = [
            Isbn13,
            Ismn,
            Issn,
          ].freeze
        end

        # The wire values of BarcodeKind.
        module BarcodeKind
          # QR Code.
          Qr = 'qr'

          # Code 128.
          Code128 = 'code128'

          # EAN-13.
          Ean13 = 'ean13'

          # EAN-8.
          Ean8 = 'ean8'

          # UPC-A.
          UpcA = 'upcA'

          # Code 39.
          Code39 = 'code39'

          # Data Matrix.
          DataMatrix = 'dataMatrix'

          # PDF417.
          Pdf417 = 'pdf417'

          # Aztec Code.
          Aztec = 'aztec'

          # GS1-128.
          Gs1128 = 'gs1_128'

          # ITF-14.
          Itf14 = 'itf14'

          # POSTNET.
          Postnet = 'postnet'

          # USPS Intelligent Mail Barcode.
          IntelligentMail = 'intelligentMail'

          # Royal Mail 4-State Customer Code.
          RoyalMail4State = 'royalMail4State'

          # Australia Post barcode.
          AustraliaPost = 'australiaPost'

          # Japan Post barcode.
          JapanPost = 'japanPost'

          # KIX postal barcode.
          Kix = 'kix'

          # UPC-E: the zero-suppressed UPC-A, eight printed digits from six encoded ones.
          UpcE = 'upcE'

          # Code 93: nine-module characters with two modulo-47 check characters.
          Code93 = 'code93'

          # Codabar (NW-7): four bars and three spaces, framed by two start/stop characters.
          Codabar = 'codabar'

          # EAN/UPC two-digit add-on: the supplementary symbol drawn beside an EAN or UPC one.
          EanUpcAddon2 = 'eanUpcAddon2'

          # EAN/UPC five-digit add-on: five data digits whose checksum rides on their parity.
          EanUpcAddon5 = 'eanUpcAddon5'

          # GS1 DataBar Omnidirectional (RSS-14): the paired-half symbol for a GTIN-14.
          Gs1DataBarOmni = 'gs1DataBarOmni'

          # GS1 DataBar Truncated: the omnidirectional row at thirteen modules of bar height.
          Gs1DataBarTruncated = 'gs1DataBarTruncated'

          # GS1 DataBar Stacked: the omnidirectional symbol split over two rows.
          Gs1DataBarStacked = 'gs1DataBarStacked'

          # GS1 DataBar Stacked Omnidirectional: two full-height rows, readable from any direction.
          Gs1DataBarStackedOmni = 'gs1DataBarStackedOmni'

          # GS1 DataBar Limited: the GTIN variant whose first digit must be 0 or 1.
          Gs1DataBarLimited = 'gs1DataBarLimited'

          # GS1 DataBar Expanded: the variable-length symbol carrying a GTIN with additional element data.
          Gs1DataBarExpanded = 'gs1DataBarExpanded'

          # GS1 DataBar Expanded Stacked: rows of four segments carrying the linear symbol's bit stream.
          Gs1DataBarExpandedStacked = 'gs1DataBarExpandedStacked'

          # Micro QR Code (M1 to M4): one finder pattern and a single Reed-Solomon block.
          MicroQr = 'microQr'

          # Pharmacode One-Track: binary bar widths read from the right.
          PharmacodeOneTrack = 'pharmacodeOneTrack'

          # Pharmacode Two-Track: base-three bar positions across an upper and a lower track.
          PharmacodeTwoTrack = 'pharmacodeTwoTrack'

          # Standard 2 of 5 (Industrial 2 of 5): five bars per digit with two wide bars.
          Standard2Of5 = 'standard2Of5'

          # Matrix 2 of 5: three bars per digit with two wide bars.
          Matrix2Of5 = 'matrix2Of5'

          # IATA 2 of 5: the airline-industry two-of-five symbol.
          Iata2Of5 = 'iata2Of5'

          # Rectangular Micro QR Code (rMQR): ISO/IEC 23941, seven to seventeen rows.
          Rmqr = 'rmqr'

          # MSI Plessey: four bars and four spaces per digit, with an optional check-digit scheme.
          MsiPlessey = 'msiPlessey'

          # Datalogic 2 of 5: three bars and three spaces per digit, with its own start and stop.
          Datalogic2Of5 = 'datalogic2Of5'

          # COOP 2 of 5: the COOP pattern set and its own start and stop.
          Coop2Of5 = 'coop2Of5'

          # Code 11 (USD-8): digits and dashes, with an optional C or C and K check digit.
          Code11 = 'code11'

          # UK Plessey: hexadecimal characters with a mandatory two-digit CRC pair.
          Plessey = 'plessey'

          # Telepen: full ASCII with even parity per character and a mandatory modulo-127 check character.
          Telepen = 'telepen'

          # Channel Code: two to seven digits in one of six channels, with optional modulo-23 check bars.
          ChannelCode = 'channelCode'

          # BC412: SEMI T1-95's 35-character industrial code with a mandatory check character.
          Bc412 = 'bc412'

          # USPS PLANET: the eleven- or thirteen-digit Confirm code, POSTNET's bars inverted with the same modulo-ten check.
          Planet = 'planet'

          # DAFT: a raw four-state bar stream, one bar per D, A, F or T character.
          Daft = 'daft'

          # Korea Post: a six-digit postcode in the 3-of-5 position code, with its modulo-ten check digit.
          KoreaPost = 'koreaPost'

          # Singapore Post 4-State: the six-digit postcode as RM4SCC, with its check character.
          SingaporePost = 'singaporePost'

          # Flattermarken (collating marks): each digit places one bar one position further along a nine-position segment.
          Flattermarken = 'flattermarken'

          # MicroPDF417: a compact PDF417 variant with one to four data columns and a fixed error-correction count per size.
          MicroPdf417 = 'microPdf417'

          # Compact PDF417: PDF417 with the right row indicators and stop pattern omitted.
          CompactPdf417 = 'compactPdf417'

          # Aztec Runes: an eleven-by-eleven Aztec symbol carrying one value from 0 to 255.
          AztecRunes = 'aztecRunes'

          # Code 16K: a stacked symbology with 2 to 16 rows of 81 modules and two modulo-107 check characters.
          Code16K = 'code16K'

          # Code 49: a stacked symbology with 2 to 8 rows of 81 modules and three modulo-2401 check characters.
          Code49 = 'code49'

          # Han Xin Code: an 84-version matrix symbology with four error-correction levels and a 13-codeword interleave.
          HanXin = 'hanXin'

          # Code One: eight square matrix versions A to H with an artifact pattern, risers and Reed-Solomon error correction.
          CodeOne = 'codeOne'

          # Grid Matrix: thirteen square macro-module versions with five Reed-Solomon levels and a layer identifier.
          GridMatrix = 'gridMatrix'

          # GS1 Composite: a GS1-128 linear component above a CC-A, CC-B or CC-C 2D component.
          Gs1Composite = 'gs1Composite'

          # DotCode: a grid of round data dots with four optional masks and GF(113) Reed-Solomon check words.
          DotCode = 'dotCode'

          # MaxiCode: a 30 by 33 grid of hexagonal modules around a bullseye, with structured carrier message modes.
          MaxiCode = 'maxiCode'

          # Interleaved 2 of 5: digits encoded in pairs, one in five bars and one in five spaces, with any even length and an optional modulo-10 check digit.
          Interleaved2Of5 = 'interleaved2Of5'

          # Swiss QR Code: a QR Code at error-correction level M with SIX's black-and-white Swiss cross over its centre, as the Swiss QR-bill prints it.
          SwissQr = 'swissQr'

          # GS1 Data Matrix: a Data Matrix whose first codeword is FNC1 and whose variable-length fields are FNC1-terminated.
          Gs1DataMatrix = 'gs1DataMatrix'

          # GS1 QR Code: a QR Code with FNC1 in the first position, carrying a GS1 element string.
          Gs1Qr = 'gs1Qr'

          # Every wire value of BarcodeKind, in model order.
          VALUES = [
            Qr,
            Code128,
            Ean13,
            Ean8,
            UpcA,
            Code39,
            DataMatrix,
            Pdf417,
            Aztec,
            Gs1128,
            Itf14,
            Postnet,
            IntelligentMail,
            RoyalMail4State,
            AustraliaPost,
            JapanPost,
            Kix,
            UpcE,
            Code93,
            Codabar,
            EanUpcAddon2,
            EanUpcAddon5,
            Gs1DataBarOmni,
            Gs1DataBarTruncated,
            Gs1DataBarStacked,
            Gs1DataBarStackedOmni,
            Gs1DataBarLimited,
            Gs1DataBarExpanded,
            Gs1DataBarExpandedStacked,
            MicroQr,
            PharmacodeOneTrack,
            PharmacodeTwoTrack,
            Standard2Of5,
            Matrix2Of5,
            Iata2Of5,
            Rmqr,
            MsiPlessey,
            Datalogic2Of5,
            Coop2Of5,
            Code11,
            Plessey,
            Telepen,
            ChannelCode,
            Bc412,
            Planet,
            Daft,
            KoreaPost,
            SingaporePost,
            Flattermarken,
            MicroPdf417,
            CompactPdf417,
            AztecRunes,
            Code16K,
            Code49,
            HanXin,
            CodeOne,
            GridMatrix,
            Gs1Composite,
            DotCode,
            MaxiCode,
            Interleaved2Of5,
            SwissQr,
            Gs1DataMatrix,
            Gs1Qr,
          ].freeze
        end

        # The wire values of PaymentQrKind.
        module PaymentQrKind
          # SEPA Credit Transfer QR code (EPC069-12, "GiroCode"): beneficiary, IBAN, amount in euro and a remittance, read by the payer's banking app.
          Epc = 'epc'

          # Every wire value of PaymentQrKind, in model order.
          VALUES = [
            Epc,
          ].freeze
        end

        # The wire values of CompositeKind.
        module CompositeKind
          # CC-A: the compact 2D component for a GS1-128 linear part.
          CcA = 'ccA'

          # CC-B: the MicroPDF417-based 2D component for a GS1-128 linear part.
          CcB = 'ccB'

          # CC-C: the PDF417-based 2D component, available only with a GS1-128 linear part.
          CcC = 'ccC'

          # Every wire value of CompositeKind, in model order.
          VALUES = [
            CcA,
            CcB,
            CcC,
          ].freeze
        end

        # The wire values of SwissQrReferenceType.
        module SwissQrReferenceType
          # QR reference: 27 digits whose last is the modulo-10 recursive check digit; requires a QR-IBAN and CHF.
          Qrr = 'QRR'

          # Creditor Reference (ISO 11649): RF and two check digits, then up to 21 alphanumeric characters; requires an IBAN.
          Scor = 'SCOR'

          # No reference: the payment carries the unstructured message alone.
          Non = 'NON'

          # Every wire value of SwissQrReferenceType, in model order.
          VALUES = [
            Qrr,
            Scor,
            Non,
          ].freeze
        end

        # The wire values of Gs1PrimaryKey.
        module Gs1PrimaryKey
          # GTIN: the trade item's fourteen-digit Global Trade Item Number.
          Gtin = '01'

          # ITIP: the fourteen-digit GTIN plus the piece count and total count of a trade item grouping.
          Itip = '8006'

          # GMN: the Global Model Number of a medical device model.
          Gmn = '8013'

          # CPID: the Component/Part Identifier of a component.
          Cpid = '8010'

          # Physical location GLN: the thirteen-digit Global Location Number of a place.
          Gln = '414'

          # GLN of the invoicing party: thirteen digits, always followed by a payment reference number (8020).
          PayTo = '415'

          # Party GLN: the thirteen-digit Global Location Number of a legal entity.
          PartyGln = '417'

          # GSRN of the provider: the eighteen-digit Global Service Relation Number of a service provider.
          GsrnProvider = '8017'

          # GSRN of the recipient: the eighteen-digit Global Service Relation Number of a service recipient.
          GsrnRecipient = '8018'

          # GCN: the thirteen-digit Global Coupon Number plus its optional serial component.
          Gcn = '255'

          # SSCC: the eighteen-digit Serial Shipping Container Code of a logistic unit.
          Sscc = '00'

          # GDTI: the thirteen-digit Global Document Type Identifier plus its optional serial component.
          Gdti = '253'

          # GINC: the Global Identification Number for Consignment.
          Ginc = '401'

          # GSIN: the seventeen-digit Global Shipment Identification Number.
          Gsin = '402'

          # GRAI: the thirteen-digit Global Returnable Asset Identifier plus its optional serial component.
          Grai = '8003'

          # GIAI: the Global Individual Asset Identifier.
          Giai = '8004'

          # Every wire value of Gs1PrimaryKey, in model order.
          VALUES = [
            Gtin,
            Itip,
            Gmn,
            Cpid,
            Gln,
            PayTo,
            PartyGln,
            GsrnProvider,
            GsrnRecipient,
            Gcn,
            Sscc,
            Gdti,
            Ginc,
            Gsin,
            Grai,
            Giai,
          ].freeze
        end

        # The wire values of ExpressionNodeKind.
        module ExpressionNodeKind
          # Literal expression node.
          Literal = 'literal'

          # Data or report-context reference node.
          Reference = 'reference'

          # Built-in function call node.
          Call = 'call'

          # Unary operator node.
          Unary = 'unary'

          # Binary operator node.
          Binary = 'binary'

          # Conditional operator node.
          Conditional = 'conditional'

          # Postfix property-access node.
          Member = 'member'

          # Postfix computed-index node.
          Index = 'index'

          # Every wire value of ExpressionNodeKind, in model order.
          VALUES = [
            Literal,
            Reference,
            Call,
            Unary,
            Binary,
            Conditional,
            Member,
            Index,
          ].freeze
        end

        # The wire values of WatermarkKind.
        module WatermarkKind
          # A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre.
          Text = 'text'

          # An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page.
          Image = 'image'

          # Every wire value of WatermarkKind, in model order.
          VALUES = [
            Text,
            Image,
          ].freeze
        end

        # The wire values of WatermarkPosition.
        module WatermarkPosition
          # Drawn before the page's own content, so the content paints over it.
          Behind = 'behind'

          # Drawn after the page's own content, so it paints over the content.
          Front = 'front'

          # Every wire value of WatermarkPosition, in model order.
          VALUES = [
            Behind,
            Front,
          ].freeze
        end

        # The wire values of BindableProperty.
        module BindableProperty
          # Ink colour (a text run, or a line/shape/path stroke).
          Color = 'color'

          # Frame fill colour.
          Background = 'background'

          # Font family or font-resource id.
          Font = 'font'

          # Font size in points.
          Size = 'size'

          # Bold weight.
          Bold = 'bold'

          # Italic style.
          Italic = 'italic'

          # Underline.
          Underline = 'underline'

          # Strike-through.
          Strikethrough = 'strikethrough'

          # Horizontal alignment.
          Align = 'align'

          # Vertical alignment.
          VerticalAlign = 'verticalAlign'

          # Colour of every border side.
          BorderColor = 'borderColor'

          # Stroke width of every border side.
          BorderWidth = 'borderWidth'

          # Stroke pattern of every border side.
          BorderStyle = 'borderStyle'

          # Whether every border side is drawn.
          BorderVisible = 'borderVisible'

          # The name of the style to apply (DevExpress: Iif(..., 'styleA', 'styleB')).
          StyleName = 'styleName'

          # The text of the bookmark (DevExpress XRControl.Bookmark is bindable).
          Bookmark = 'bookmark'

          # The link target: a URL, or the name of an element when target is _self (DevExpress XRControl.NavigateUrl is bindable).
          NavigateUrl = 'navigateUrl'

          # The text a screen reader reads for the element (DevExpress XRControl.AccessibleDescription is bindable).
          AccessibleDescription = 'accessibleDescription'

          # Every wire value of BindableProperty, in model order.
          VALUES = [
            Color,
            Background,
            Font,
            Size,
            Bold,
            Italic,
            Underline,
            Strikethrough,
            Align,
            VerticalAlign,
            BorderColor,
            BorderWidth,
            BorderStyle,
            BorderVisible,
            StyleName,
            Bookmark,
            NavigateUrl,
            AccessibleDescription,
          ].freeze
        end

        # The wire values of SortOrder.
        module SortOrder
          # Smallest first.
          Ascending = 'ascending'

          # Largest first.
          Descending = 'descending'

          # Not sorted: the order the data arrived in. For a group, a new group opens wherever the key changes between adjacent rows.
          None = 'none'

          # Every wire value of SortOrder, in model order.
          VALUES = [
            Ascending,
            Descending,
            None,
          ].freeze
        end

        # The wire values of SummaryRunning.
        module SummaryRunning
          # The summary covers the rows of the current group instance.
          Group = 'group'

          # The summary covers the detail rows laid out on the current physical page.
          Page = 'page'

          # The summary covers the rows of the whole report.
          Report = 'report'

          # The rows of the table the cell belongs to, after its filter and sort; the region of a total row's cells (Phase 3 vocabulary, one entry appended).
          Table = 'table'

          # Every wire value of SummaryRunning, in model order.
          VALUES = [
            Group,
            Page,
            Report,
            Table,
          ].freeze
        end

        # The wire values of SortingSummaryFunction.
        module SortingSummaryFunction
          # Total of the argument over the group's rows.
          Sum = 'sum'

          # Mean of the argument over the group's rows.
          Average = 'average'

          # Number of rows in the group (non-null values when ignoreNullValues is set).
          Count = 'count'

          # Smallest value in the group.
          Min = 'min'

          # Largest value in the group.
          Max = 'max'

          # Middle value; the mean of the two middle values when the count is even.
          Median = 'median'

          # Number of distinct values in the group.
          DistinctCount = 'distinctCount'

          # Sample variance of the group's values (divisor n - 1).
          Var = 'var'

          # Population variance of the group's values (divisor n).
          VarP = 'varP'

          # Sample standard deviation: the square root of var.
          StdDev = 'stdDev'

          # Population standard deviation: the square root of varP.
          StdDevP = 'stdDevP'

          # Mean of the group's distinct values.
          DistinctAverage = 'distinctAverage'

          # Total of the group's distinct values.
          DistinctSum = 'distinctSum'

          # Sample variance of the group's distinct values.
          DistinctVar = 'distinctVar'

          # Population variance of the group's distinct values.
          DistinctVarP = 'distinctVarP'

          # Sample standard deviation of the group's distinct values.
          DistinctStdDev = 'distinctStdDev'

          # Population standard deviation of the group's distinct values.
          DistinctStdDevP = 'distinctStdDevP'

          # Every wire value of SortingSummaryFunction, in model order.
          VALUES = [
            Sum,
            Average,
            Count,
            Min,
            Max,
            Median,
            DistinctCount,
            Var,
            VarP,
            StdDev,
            StdDevP,
            DistinctAverage,
            DistinctSum,
            DistinctVar,
            DistinctVarP,
            DistinctStdDev,
            DistinctStdDevP,
          ].freeze
        end

        # The wire values of ProcessDuplicatesMode.
        module ProcessDuplicatesMode
          # Identical consecutive values print as they are.
          Leave = 'leave'

          # A run of consecutive identical values prints once, in one frame spanning the run.
          Merge = 'merge'

          # Every value of a run after the first is left blank.
          Suppress = 'suppress'

          # Does what suppress does and then gives the blank space back: the element's height shrinks to nothing and the elements below it move up. Refused on an element that intersects another and in a vertical band (DevExpress: "this mode cannot be used for intersecting controls and vertical bands").
          SuppressAndShrink = 'suppressAndShrink'

          # Every wire value of ProcessDuplicatesMode, in model order.
          VALUES = [
            Leave,
            Merge,
            Suppress,
            SuppressAndShrink,
          ].freeze
        end

        # The wire values of ProcessDuplicatesTarget.
        module ProcessDuplicatesTarget
          # The printed value is compared: a text's text, a barcode's encoded value, an image's asset id.
          Value = 'value'

          # The element's tag expression is compared instead of the printed value.
          Tag = 'tag'

          # Every wire value of ProcessDuplicatesTarget, in model order.
          VALUES = [
            Value,
            Tag,
          ].freeze
        end

        # The wire values of ParameterType.
        module ParameterType
          # Text.
          String = 'string'

          # A finite number.
          Number = 'number'

          # True or false.
          Boolean = 'boolean'

          # A calendar date, YYYY-MM-DD, taken as UTC midnight.
          Date = 'date'

          # A time of day, HH:mm[:ss[.sss]], as milliseconds since midnight.
          Time = 'time'

          # An instant: epoch milliseconds or a strict ISO-8601 string.
          DateTime = 'dateTime'

          # A canonical 8-4-4-4-12 hexadecimal string, stored lower case.
          Guid = 'guid'

          # Every wire value of ParameterType, in model order.
          VALUES = [
            String,
            Number,
            Boolean,
            Date,
            Time,
            DateTime,
            Guid,
          ].freeze
        end

        # The wire values of PrintOnPages.
        module PrintOnPages
          # The band prints on every page.
          AllPages = 'allPages'

          # The band is hidden on a page that contains the report header.
          NotWithReportHeader = 'notWithReportHeader'

          # The band is hidden on a page that contains the report footer.
          NotWithReportFooter = 'notWithReportFooter'

          # The band is hidden on a page that contains the report header or the report footer.
          NotWithReportHeaderAndReportFooter = 'notWithReportHeaderAndReportFooter'

          # Every wire value of PrintOnPages, in model order.
          VALUES = [
            AllPages,
            NotWithReportHeader,
            NotWithReportFooter,
            NotWithReportHeaderAndReportFooter,
          ].freeze
        end

        # The wire values of VerticalAnchor.
        module VerticalAnchor
          # Not tied to the edges of its container.
          None = 'none'

          # Keeps its distance to the top edge of its container.
          Top = 'top'

          # Keeps its distance to the bottom edge of its container: moves when the container grows or shrinks.
          Bottom = 'bottom'

          # Keeps its distance to the top and bottom edges: stretches when the container grows or shrinks.
          Both = 'both'

          # Every wire value of VerticalAnchor, in model order.
          VALUES = [
            None,
            Top,
            Bottom,
            Both,
          ].freeze
        end

        # The wire values of HorizontalAnchor.
        module HorizontalAnchor
          # Identical to left.
          None = 'none'

          # Keeps its distance to the left edge of its container.
          Left = 'left'

          # Keeps its distance to the right edge of its container.
          Right = 'right'

          # Keeps its distance to the left and right edges: widens or narrows with the container.
          Both = 'both'

          # Every wire value of HorizontalAnchor, in model order.
          VALUES = [
            None,
            Left,
            Right,
            Both,
          ].freeze
        end

        # The wire values of MultiColumnMode.
        module MultiColumnMode
          # Single column.
          None = 'none'

          # The width of a column follows from columnCount and the page width.
          UseColumnCount = 'useColumnCount'

          # The number of columns follows from columnWidth and the page width.
          UseColumnWidth = 'useColumnWidth'

          # Every wire value of MultiColumnMode, in model order.
          VALUES = [
            None,
            UseColumnCount,
            UseColumnWidth,
          ].freeze
        end

        # The wire values of ColumnLayout.
        module ColumnLayout
          # Rows fill the first column down the page, then the next column.
          DownThenAcross = 'downThenAcross'

          # Rows fill a line across the columns, then the next line.
          AcrossThenDown = 'acrossThenDown'

          # Every wire value of ColumnLayout, in model order.
          VALUES = [
            DownThenAcross,
            AcrossThenDown,
          ].freeze
        end

        # The wire values of VerticalBandLayout.
        module VerticalBandLayout
          # Records that do not fit across the page continue on the next page.
          AcrossOnly = 'acrossOnly'

          # Records that do not fit across the page continue on the same page, in a strip below the previous one.
          AcrossThenDown = 'acrossThenDown'

          # Every wire value of VerticalBandLayout, in model order.
          VALUES = [
            AcrossOnly,
            AcrossThenDown,
          ].freeze
        end

        # The wire values of CheckState.
        module CheckState
          # Empty box.
          Unchecked = 'unchecked'

          # Box with a check mark.
          Checked = 'checked'

          # Box with a shaded check mark: the state cannot be determined.
          Indeterminate = 'indeterminate'

          # Every wire value of CheckState, in model order.
          VALUES = [
            Unchecked,
            Checked,
            Indeterminate,
          ].freeze
        end

        # The wire values of GlyphStyle.
        module GlyphStyle
          # Plain square box.
          StandardBox1 = 'standardBox1'

          # Square box with a heavier frame.
          StandardBox2 = 'standardBox2'

          # Box with a tick for checked and a cross for unchecked.
          YesNoBox = 'yesNoBox'

          # Filled box with a tick or a cross.
          YesNoSolidBox = 'yesNoSolidBox'

          # A tick for checked and a cross for unchecked, without a box.
          YesNo = 'yesNo'

          # Round button with a dot when checked.
          RadioButton = 'radioButton'

          # A smiling face for checked, a neutral face for unchecked.
          Smiley = 'smiley'

          # Thumb up for checked, thumb down for unchecked.
          Thumb = 'thumb'

          # A switch: knob right when checked, left when unchecked.
          Toggle = 'toggle'

          # A filled star for checked, an outlined star for unchecked.
          Star = 'star'

          # A filled heart for checked, an outlined heart for unchecked.
          Heart = 'heart'

          # Every wire value of GlyphStyle, in model order.
          VALUES = [
            StandardBox1,
            StandardBox2,
            YesNoBox,
            YesNoSolidBox,
            YesNo,
            RadioButton,
            Smiley,
            Thumb,
            Toggle,
            Star,
            Heart,
          ].freeze
        end

        # The wire values of GlyphAlignment.
        module GlyphAlignment
          # Glyph at the leading edge of the frame; the caption follows.
          Start = 'start'

          # Glyph centred; the caption goes below it.
          Center = 'center'

          # Glyph at the trailing edge; the caption precedes it.
          End = 'end'

          # Every wire value of GlyphAlignment, in model order.
          VALUES = [
            Start,
            Center,
            End,
          ].freeze
        end

        # The wire values of CombSizeMode.
        module CombSizeMode
          # The cell size is cellWidth by cellHeight, whatever the font.
          Custom = 'custom'

          # Both cell sizes follow the font.
          AutoSize = 'autoSize'

          # The height follows the font; the width is cellWidth.
          AutoHeight = 'autoHeight'

          # The width follows the font; the height is cellHeight.
          AutoWidth = 'autoWidth'

          # Every wire value of CombSizeMode, in model order.
          VALUES = [
            Custom,
            AutoSize,
            AutoHeight,
            AutoWidth,
          ].freeze
        end

        # The wire values of SparklineKind.
        module SparklineKind
          # A line through the points.
          Line = 'line'

          # A line with the area under it filled.
          Area = 'area'

          # One bar per point.
          Bar = 'bar'

          # One equal bar per point, up for a positive value and down for a negative one.
          WinLoss = 'winLoss'

          # Every wire value of SparklineKind, in model order.
          VALUES = [
            Line,
            Area,
            Bar,
            WinLoss,
          ].freeze
        end

        # The wire values of CrossTabSummaryType.
        module CrossTabSummaryType
          # The number of values.
          Count = 'count'

          # The sum of the values.
          Sum = 'sum'

          # The smallest value.
          Min = 'min'

          # The largest value.
          Max = 'max'

          # The mean of the values.
          Average = 'average'

          # The sample standard deviation.
          StdDev = 'stdDev'

          # The population standard deviation.
          StdDevP = 'stdDevP'

          # The sample variance.
          Var = 'var'

          # The population variance.
          VarP = 'varP'

          # The number of distinct values.
          DistinctCount = 'distinctCount'

          # The middle value of the ordered values.
          Median = 'median'

          # The value that appears most often; the first of the tied values to appear.
          Mode = 'mode'

          # Every wire value of CrossTabSummaryType, in model order.
          VALUES = [
            Count,
            Sum,
            Min,
            Max,
            Average,
            StdDev,
            StdDevP,
            Var,
            VarP,
            DistinctCount,
            Median,
            Mode,
          ].freeze
        end

        # The wire values of CrossTabSummaryDisplay.
        module CrossTabSummaryDisplay
          # The summary as calculated.
          Default = 'default'

          # The difference from the previous value of the same field in the row.
          AbsoluteVariation = 'absoluteVariation'

          # The difference from the previous value of the same field in the row, as a fraction of that value.
          PercentVariation = 'percentVariation'

          # A data cell as a fraction of its column's total; a total cell as a fraction of the column grand total.
          PercentOfColumn = 'percentOfColumn'

          # A data cell as a fraction of its row's total; a total cell as a fraction of the row grand total.
          PercentOfRow = 'percentOfRow'

          # As a fraction of the column grand total.
          PercentOfColumnGrandTotal = 'percentOfColumnGrandTotal'

          # As a fraction of the row grand total.
          PercentOfRowGrandTotal = 'percentOfRowGrandTotal'

          # As a fraction of the grand total.
          PercentOfGrandTotal = 'percentOfGrandTotal'

          # The rank in its column, the smallest value being 1.
          RankInColumnSmallestToLargest = 'rankInColumnSmallestToLargest'

          # The rank in its row, the smallest value being 1.
          RankInRowSmallestToLargest = 'rankInRowSmallestToLargest'

          # The rank in its column, the largest value being 1.
          RankInColumnLargestToSmallest = 'rankInColumnLargestToSmallest'

          # The rank in its row, the largest value being 1.
          RankInRowLargestToSmallest = 'rankInRowLargestToSmallest'

          # (cell value x grand total of grand totals) / (row grand total x column grand total).
          Index = 'index'

          # Every wire value of CrossTabSummaryDisplay, in model order.
          VALUES = [
            Default,
            AbsoluteVariation,
            PercentVariation,
            PercentOfColumn,
            PercentOfRow,
            PercentOfColumnGrandTotal,
            PercentOfRowGrandTotal,
            PercentOfGrandTotal,
            RankInColumnSmallestToLargest,
            RankInRowSmallestToLargest,
            RankInColumnLargestToSmallest,
            RankInRowLargestToSmallest,
            Index,
          ].freeze
        end

        # The wire values of CrossTabGroupInterval.
        module CrossTabGroupInterval
          # Unique values.
          Default = 'default'

          # The date part of an instant.
          Date = 'date'

          # Day of the month, 1 to 31.
          DateDay = 'dateDay'

          # Day of the week, named in the effective locale.
          DateDayOfWeek = 'dateDayOfWeek'

          # Day of the year, 1 to 366.
          DateDayOfYear = 'dateDayOfYear'

          # Week of the month, 1 to 6.
          DateWeekOfMonth = 'dateWeekOfMonth'

          # Week of the year, 1 to 53.
          DateWeekOfYear = 'dateWeekOfYear'

          # Month, named in the effective locale.
          DateMonth = 'dateMonth'

          # Quarter, 1 to 4.
          DateQuarter = 'dateQuarter'

          # Year.
          DateYear = 'dateYear'

          # Full years elapsed up to the print instant, in groups of groupIntervalRange.
          YearAge = 'yearAge'

          # Full months elapsed up to the print instant, in groups of groupIntervalRange.
          MonthAge = 'monthAge'

          # Full weeks elapsed up to the print instant, in groups of groupIntervalRange.
          WeekAge = 'weekAge'

          # Full days elapsed up to the print instant, in groups of groupIntervalRange.
          DayAge = 'dayAge'

          # The first character of the value.
          Alphabetical = 'alphabetical'

          # Intervals of groupIntervalRange.
          Numeric = 'numeric'

          # Hour of the day, whatever the date.
          Hour = 'hour'

          # Minute of the hour, whatever the date.
          Minute = 'minute'

          # Second of the minute, whatever the date.
          Second = 'second'

          # Month and year.
          DateMonthYear = 'dateMonthYear'

          # Quarter and year.
          DateQuarterYear = 'dateQuarterYear'

          # The date with the hour.
          DateHour = 'dateHour'

          # Every wire value of CrossTabGroupInterval, in model order.
          VALUES = [
            Default,
            Date,
            DateDay,
            DateDayOfWeek,
            DateDayOfYear,
            DateWeekOfMonth,
            DateWeekOfYear,
            DateMonth,
            DateQuarter,
            DateYear,
            YearAge,
            MonthAge,
            WeekAge,
            DayAge,
            Alphabetical,
            Numeric,
            Hour,
            Minute,
            Second,
            DateMonthYear,
            DateQuarterYear,
            DateHour,
          ].freeze
        end

        # The wire values of CrossTabTotalHeaderPosition.
        module CrossTabTotalHeaderPosition
          # In the row or column of the values the totals are calculated over.
          Inner = 'inner'

          # Spanned across two rows or columns.
          Outer = 'outer'

          # Every wire value of CrossTabTotalHeaderPosition, in model order.
          VALUES = [
            Inner,
            Outer,
          ].freeze
        end

        # The wire values of CrossTabTotalsPosition.
        module CrossTabTotalsPosition
          # After the field values.
          AfterData = 'afterData'

          # Before the field values.
          BeforeData = 'beforeData'

          # Every wire value of CrossTabTotalsPosition, in model order.
          VALUES = [
            AfterData,
            BeforeData,
          ].freeze
        end

        # The wire values of CrossTabCornerHeader.
        module CrossTabCornerHeader
          # The corner splits into columns and shows the row field headers.
          RowFieldNames = 'rowFieldNames'

          # The corner splits into rows and shows the column field headers.
          ColumnFieldNames = 'columnFieldNames'

          # The corner is empty.
          None = 'none'

          # Every wire value of CrossTabCornerHeader, in model order.
          VALUES = [
            RowFieldNames,
            ColumnFieldNames,
            None,
          ].freeze
        end

        # The wire values of CrossTabDataFieldLayout.
        module CrossTabDataFieldLayout
          # Data fields one after the other in a row; their headers are column headers.
          InRow = 'inRow'

          # Data fields one below the other; their headers are row headers.
          InColumn = 'inColumn'

          # Every wire value of CrossTabDataFieldLayout, in model order.
          VALUES = [
            InRow,
            InColumn,
          ].freeze
        end

        # The wire values of CrossTabPrintLayout.
        module CrossTabPrintLayout
          # Content wider than the frame continues on the next page.
          AcrossOnly = 'acrossOnly'

          # Content wider than the frame continues on the same page, below the previous content.
          AcrossThenDown = 'acrossThenDown'

          # Every wire value of CrossTabPrintLayout, in model order.
          VALUES = [
            AcrossOnly,
            AcrossThenDown,
          ].freeze
        end

        # The wire values of CrossTabAutoWidth.
        module CrossTabAutoWidth
          # The column keeps the declared width.
          None = 'none'

          # The column widens to fit its content, never narrows.
          GrowOnly = 'growOnly'

          # The column narrows to fit its content, never widens.
          ShrinkOnly = 'shrinkOnly'

          # The column takes the width of its content.
          GrowAndShrink = 'growAndShrink'

          # Every wire value of CrossTabAutoWidth, in model order.
          VALUES = [
            None,
            GrowOnly,
            ShrinkOnly,
            GrowAndShrink,
          ].freeze
        end

        # The wire values of PdfSignatureImage.
        module PdfSignatureImage
          # The field shows a sample signature image.
          Show = 'show'

          # The field shows no signature image.
          Hide = 'hide'

          # The field shows the certificate name in place of an image.
          ShowCertificateName = 'showCertificateName'

          # Every wire value of PdfSignatureImage, in model order.
          VALUES = [
            Show,
            Hide,
            ShowCertificateName,
          ].freeze
        end

        # The wire values of PdfHashAlgorithm.
        module PdfHashAlgorithm
          # SHA-256.
          Sha256 = 'sha256'

          # SHA-384.
          Sha384 = 'sha384'

          # SHA-512.
          Sha512 = 'sha512'

          # Every wire value of PdfHashAlgorithm, in model order.
          VALUES = [
            Sha256,
            Sha384,
            Sha512,
          ].freeze
        end

        # The wire values of PdfSignatureFormat.
        module PdfSignatureFormat
          # A detached PKCS#7 (CMS) signature, sub-filter adbe.pkcs7.detached (ISO 32000-1, 12.8.3.3).
          Pkcs7Detached = 'adbe.pkcs7.detached'

          # A detached CAdES signature, sub-filter ETSI.CAdES.detached: a PAdES baseline B-B signature (ETSI EN 319 142-1).
          CadesDetached = 'ETSI.CAdES.detached'

          # Every wire value of PdfSignatureFormat, in model order.
          VALUES = [
            Pkcs7Detached,
            CadesDetached,
          ].freeze
        end

        # The wire values of QrErrorCorrection.
        module QrErrorCorrection
          # The smallest symbol that holds the value, at the highest level that symbol allows (today's behaviour).
          Auto = 'auto'

          # Level L: 7 % of codewords can be restored.
          L = 'l'

          # Level M: 15 % of codewords can be restored.
          M = 'm'

          # Level Q: 25 % of codewords can be restored.
          Q = 'q'

          # Level H: 30 % of codewords can be restored.
          H = 'h'

          # Every wire value of QrErrorCorrection, in model order.
          VALUES = [
            Auto,
            L,
            M,
            Q,
            H,
          ].freeze
        end

        # The wire values of ChartDock.
        module ChartDock
          # Docked to the top edge of the chart.
          Top = 'top'

          # Docked to the bottom edge.
          Bottom = 'bottom'

          # Docked to the left edge.
          Left = 'left'

          # Docked to the right edge.
          Right = 'right'

          # Every wire value of ChartDock, in model order.
          VALUES = [
            Top,
            Bottom,
            Left,
            Right,
          ].freeze
        end

        # The wire values of ChartTitleAlignment.
        module ChartTitleAlignment
          # Along the leading end of the edge it is docked to.
          Start = 'start'

          # Centred along the edge.
          Center = 'center'

          # Along the trailing end.
          End = 'end'

          # Every wire value of ChartTitleAlignment, in model order.
          VALUES = [
            Start,
            Center,
            End,
          ].freeze
        end

        # The wire values of ChartPaletteName.
        module ChartPaletteName
          # The engine's own six categorical hues, in the order a chart without a palette uses them.
          Default = 'default'

          # Six blues, dark to light.
          Blue = 'blue'

          # Six greens, dark to light.
          Green = 'green'

          # Six yellows, dark to light.
          Yellow = 'yellow'

          # Six oranges, dark to light.
          Orange = 'orange'

          # Six reds, dark to light.
          Red = 'red'

          # Six violets, dark to light.
          Violet = 'violet'

          # Six steps from blue to green.
          BlueGreen = 'blueGreen'

          # Six steps from green to yellow.
          GreenYellow = 'greenYellow'

          # Six steps from yellow to orange.
          YellowOrange = 'yellowOrange'

          # Six steps from orange to red.
          OrangeRed = 'orangeRed'

          # Six steps from red to violet.
          RedViolet = 'redViolet'

          # Six grays, dark to light.
          Grayscale = 'grayscale'

          # Every wire value of ChartPaletteName, in model order.
          VALUES = [
            Default,
            Blue,
            Green,
            Yellow,
            Orange,
            Red,
            Violet,
            BlueGreen,
            GreenYellow,
            YellowOrange,
            OrangeRed,
            RedViolet,
            Grayscale,
          ].freeze
        end

        # The wire values of AccessibleRole.
        module AccessibleRole
          # The default meaning for the element's kind.
          Default = 'default'

          # A level one heading (a text element).
          Heading1 = 'heading1'

          # A level two heading (a text element).
          Heading2 = 'heading2'

          # A level three heading (a text element).
          Heading3 = 'heading3'

          # A level four heading (a text element).
          Heading4 = 'heading4'

          # A level five heading (a text element).
          Heading5 = 'heading5'

          # A level six heading (a text element).
          Heading6 = 'heading6'

          # A table.
          Table = 'table'

          # The header row of a table.
          TableHeaderRow = 'tableHeaderRow'

          # A header cell of a table.
          TableHeaderCell = 'tableHeaderCell'

          # Decoration: left out of the document structure, so a screen reader skips it.
          Decorative = 'decorative'

          # A figure that carries information: it needs a description.
          Figure = 'figure'

          # A paragraph of text.
          Paragraph = 'paragraph'

          # Every wire value of AccessibleRole, in model order.
          VALUES = [
            Default,
            Heading1,
            Heading2,
            Heading3,
            Heading4,
            Heading5,
            Heading6,
            Table,
            TableHeaderRow,
            TableHeaderCell,
            Decorative,
            Figure,
            Paragraph,
          ].freeze
        end

        # The wire values of FacturXSource.
        module FacturXSource
          # The mapping object over the report data supplies the business-term model.
          Mapping = 'mapping'

          # The mapping object is already the canonical business-term model, read as literals.
          Model = 'model'

          # Every wire value of FacturXSource, in model order.
          VALUES = [
            Mapping,
            Model,
          ].freeze
        end

        # The wire values of FacturXProfile.
        module FacturXProfile
          # EN 16931 (Factur-X 1.09.2 / ZUGFeRD 2.5.2): the complete EN 16931 business-term set. The default.
          En16931 = 'en16931'

          # MINIMUM: header, seller, buyer and totals, no lines and no VAT breakdown. A template without invoice lines states BT-109 (and BT-110) itself; a template with lines is derived in full and projected onto the MINIMUM schema.
          Minimum = 'minimum'

          # BASIC WL: MINIMUM plus the VAT breakdown, payment means and references, without invoice lines. A template without lines states BT-106, BT-109 and BG-23 itself; a template with lines is derived in full and projected onto the BASIC WL schema.
          BasicWl = 'basicwl'

          # BASIC: BASIC WL plus the invoice lines; a business term the BASIC schema does not carry is left out of the XML.
          Basic = 'basic'

          # EXTENDED: the EN 16931 business terms inside the EXTENDED schema and guideline. The EXTENDED-only elements have no business term in the model and are not written.
          Extended = 'extended'

          # XRECHNUNG (ZUGFeRD): the EN 16931 content under the XRechnung 3.0 customization identifier, attached as xrechnung.xml.
          Xrechnung = 'xrechnung'

          # Every wire value of FacturXProfile, in model order.
          VALUES = [
            En16931,
            Minimum,
            BasicWl,
            Basic,
            Extended,
            Xrechnung,
          ].freeze
        end

        # The wire values of Iso20022Message.
        module Iso20022Message
          # pain.001.001.09: credit transfer initiation (EPC SCT 2025 rulebook for the sepa scheme, ISO 20022 only for generic).
          Pain001 = 'pain001'

          # pain.008.001.08: direct debit initiation (EPC SDD Core and B2B 2025 rulebooks for the sepa scheme, ISO 20022 only for generic).
          Pain008 = 'pain008'

          # camt.053.001.08: bank-to-customer account statement.
          Camt053 = 'camt053'

          # camt.054.001.08: bank-to-customer debit/credit notification.
          Camt054 = 'camt054'

          # Every wire value of Iso20022Message, in model order.
          VALUES = [
            Pain001,
            Pain008,
            Camt053,
            Camt054,
          ].freeze
        end

        # The wire values of FacturXCiiProfile.
        module FacturXCiiProfile
          # The Factur-X EN 16931 profile schema (Factur-X_EN16931.xsd): a CII document may carry any number of ram:InvoiceReferencedDocument elements, one per BG-3 group and one for a document-level BT-25. The default.
          FacturX = 'facturx'

          # The CEN EN 16931 CII D16B SCRDM subset schema, whose ApplicableHeaderTradeSettlement admits one ram:InvoiceReferencedDocument: a document with more than one (BG-3 repeated, or BG-3 beside a document-level BT-25) is refused with EFACTURX_LIMIT and nothing is dropped.
          CenD16B = 'cend16b'

          # Every wire value of FacturXCiiProfile, in model order.
          VALUES = [
            FacturX,
            CenD16B,
          ].freeze
        end

        # The wire values of PdfACompatibility.
        module PdfACompatibility
          # The document is not PDF/A.
          None = 'none'

          # PDF/A-2a (ISO 19005-2, level A): tagged, with the logical structure the level requires.
          PdfA2a = 'pdfA2a'

          # PDF/A-2b (ISO 19005-2, level B): the visual appearance is preserved.
          PdfA2b = 'pdfA2b'

          # PDF/A-2u (ISO 19005-2, level U): level B plus a Unicode equivalent for all text.
          PdfA2u = 'pdfA2u'

          # PDF/A-3b (ISO 19005-3, level B): level B of part 3, which allows an associated file such as a Factur-X invoice.
          PdfA3b = 'pdfA3b'

          # PDF/A-1b (ISO 19005-1, level B): PDF 1.4, the visual appearance is preserved.
          PdfA1b = 'pdfA1b'

          # PDF/A-3a (ISO 19005-3, level A): tagged, with the logical structure the level requires, and embedded files allowed.
          PdfA3a = 'pdfA3a'

          # PDF/A-1a (ISO 19005-1, level A): PDF 1.4, tagged, with the Unicode and logical structure the level requires.
          PdfA1a = 'pdfA1a'

          # PDF/A-3u (ISO 19005-3, level U): level B plus a Unicode equivalent for all text, and embedded files allowed.
          PdfA3u = 'pdfA3u'

          # PDF/A-4 (ISO 19005-4): PDF 2.0, the base profile with no conformance level.
          PdfA4 = 'pdfA4'

          # PDF/A-4f (ISO 19005-4, conformance F): PDF/A-4 with at least one embedded file.
          PdfA4f = 'pdfA4f'

          # PDF/A-4e (ISO 19005-4, conformance E): PDF/A-4 for engineering documents, with 3D and RichMedia allowed.
          PdfA4e = 'pdfA4e'

          # Every wire value of PdfACompatibility, in model order.
          VALUES = [
            None,
            PdfA2a,
            PdfA2b,
            PdfA2u,
            PdfA3b,
            PdfA1b,
            PdfA3a,
            PdfA1a,
            PdfA3u,
            PdfA4,
            PdfA4f,
            PdfA4e,
          ].freeze
        end

        # The wire values of PdfUACompatibility.
        module PdfUACompatibility
          # The document is not PDF/UA.
          None = 'none'

          # PDF/UA-1 (ISO 14289-1, PDF 1.7): tagged, with the structure the standard requires.
          PdfUA1 = 'pdfUA1'

          # PDF/UA-2 (ISO 14289-2, PDF 2.0): tagged, with the structure and reading order the standard requires.
          PdfUA2 = 'pdfUA2'

          # Every wire value of PdfUACompatibility, in model order.
          VALUES = [
            None,
            PdfUA1,
            PdfUA2,
          ].freeze
        end

        # The wire values of PdfTransparencyHandling.
        module PdfTransparencyHandling
          # Preserve transparency where the target profile permits it. Refuse a PDF/A-1 export that contains transparency.
          Preserve = 'preserve'

          # Flatten each transparent paint range of a PDF/A-1 export to an opaque image, in paint order against its backdrop.
          Flatten = 'flatten'

          # Every wire value of PdfTransparencyHandling, in model order.
          VALUES = [
            Preserve,
            Flatten,
          ].freeze
        end

        # The wire values of PdfAttachmentRelationship.
        module PdfAttachmentRelationship
          # The embedded file is the source material of the document (`/Source`).
          Source = 'source'

          # The embedded file is data the document presents, such as a Factur-X XML (`/Data`).
          Data = 'data'

          # The embedded file is an alternative representation of the document (`/Alternative`).
          Alternative = 'alternative'

          # The embedded file supplements the document (`/Supplement`).
          Supplement = 'supplement'

          # The embedded file is an encrypted payload (PDF 2.0 `/EncryptedPayload`); PDF/A-4 and later only.
          EncryptedPayload = 'encryptedPayload'

          # The embedded file is form data (PDF 2.0 `/FormData`); PDF/A-4 and later only.
          FormData = 'formData'

          # The embedded file is a schema for the document (PDF 2.0 `/Schema`); PDF/A-4 and later only.
          Schema = 'schema'

          # The relationship is not stated (`/Unspecified`).
          Unspecified = 'unspecified'

          # Every wire value of PdfAttachmentRelationship, in model order.
          VALUES = [
            Source,
            Data,
            Alternative,
            Supplement,
            EncryptedPayload,
            FormData,
            Schema,
            Unspecified,
          ].freeze
        end

        # The wire values of PdfJpegImageQuality.
        module PdfJpegImageQuality
          # The JPEG quality is the lowest (the PDF is the smallest).
          Lowest = 'lowest'

          # The JPEG quality is low (the PDF is small).
          Low = 'low'

          # The JPEG quality is medium (the PDF is medium).
          Medium = 'medium'

          # The JPEG quality is high (the PDF is large).
          High = 'high'

          # The JPEG quality is the highest (the PDF is the largest).
          Highest = 'highest'

          # Every wire value of PdfJpegImageQuality, in model order.
          VALUES = [
            Lowest,
            Low,
            Medium,
            High,
            Highest,
          ].freeze
        end

        # The wire values of XlsxExportMode.
        module XlsxExportMode
          # The document is one sheet of one workbook; page headers and footers are written once, at the start and at the end (DevExpress XlsxExportMode.SingleFile).
          SingleFile = 'singleFile'

          # Each page is a sheet of its own in one workbook (DevExpress XlsxExportMode.SingleFilePageByPage).
          SingleFilePageByPage = 'singleFilePageByPage'

          # Every wire value of XlsxExportMode, in model order.
          VALUES = [
            SingleFile,
            SingleFilePageByPage,
          ].freeze
        end

        # The wire values of XlsxTextExportMode.
        module XlsxTextExportMode
          # A cell holds the typed value it prints: a number, a date or a boolean, with an Excel number format (DevExpress TextExportMode.Value).
          Value = 'value'

          # A cell holds the text it prints, as a string (DevExpress TextExportMode.Text).
          Text = 'text'

          # Every wire value of XlsxTextExportMode, in model order.
          VALUES = [
            Value,
            Text,
          ].freeze
        end

        # The wire values of OoxmlEncryptionType.
        module OoxmlEncryptionType
          # Agile encryption, [MS-OFFCRYPTO] ECMA-376 Agile Encryption: AES-256-CBC, SHA-512 (DevExpress EncryptionType.Strong). The default.
          Strong = 'strong'

          # Standard encryption, [MS-OFFCRYPTO] ECMA-376 Standard Encryption, the Excel 2007 variant (DevExpress EncryptionType.Compatible).
          Compatible = 'compatible'

          # Every wire value of OoxmlEncryptionType, in model order.
          VALUES = [
            Strong,
            Compatible,
          ].freeze
        end

        # The wire values of HtmlExportMode.
        module HtmlExportMode
          # Each page is drawn as a page: its real size, a page look (a backdrop, a border and a shadow around it) and print CSS at the real size.
          Paged = 'paged'

          # No page frame, so the content can be placed in the caller's own page: exact positions are kept, and the page headers and footers repeat as the PDF repeats them.
          Flat = 'flat'

          # Every wire value of HtmlExportMode, in model order.
          VALUES = [
            Paged,
            Flat,
          ].freeze
        end

        # The wire values of TabularLineEnding.
        module TabularLineEnding
          # Rows end with a carriage return and a line feed (RFC 4180's CRLF).
          Crlf = 'crlf'

          # Rows end with a line feed only.
          Lf = 'lf'

          # Every wire value of TabularLineEnding, in model order.
          VALUES = [
            Crlf,
            Lf,
          ].freeze
        end

        # The wire values of TabularQuote.
        module TabularQuote
          # Quote a CSV field only when it holds a comma, a double quote, a carriage return or a line feed.
          Minimal = 'minimal'

          # Quote every CSV field, whether or not it needs quoting.
          All = 'all'

          # Every wire value of TabularQuote, in model order.
          VALUES = [
            Minimal,
            All,
          ].freeze
        end

        # The wire values of PeppolSource.
        module PeppolSource
          # The business terms are built from exportOptions.peppol.mapping, evaluated over the report data (D-095 Q1).
          Mapping = 'mapping'

          # exportOptions.peppol.mapping is already the canonical BT/BG model: its keys are business-term identifiers and its values are literals or expressions (D-095 Q1).
          Model = 'model'

          # Every wire value of PeppolSource, in model order.
          VALUES = [
            Mapping,
            Model,
          ].freeze
        end

        # The wire values of PeppolCustomization.
        module PeppolCustomization
          # Peppol BIS Billing 3.0 as UBL 2.1: the Peppol rules and the national rule sets apply.
          Peppol = 'peppol'

          # XRechnung 3.0 as UBL 2.1 (customization urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0): the EN 16931 rules, the whitelisted Peppol rules and the BR-DE rules apply.
          XRechnungUbl = 'xrechnung-ubl'

          # XRechnung 3.0 as UN/CEFACT CII D16B, the same rules as xrechnung-ubl; a preceding-invoice reference (BG-3) beyond the first is refused because the D16B CEN subset carries one.
          XRechnungCii = 'xrechnung-cii'

          # Every wire value of PeppolCustomization, in model order.
          VALUES = [
            Peppol,
            XRechnungUbl,
            XRechnungCii,
          ].freeze
        end

        # The wire values of PaperKind.
        module PaperKind
          # The size is stated by width and height.
          Custom = 'custom'

          # Letter paper (8.5 in. by 11 in.).
          Letter = 'letter'

          # Legal paper (8.5 in. by 14 in.).
          Legal = 'legal'

          # A4 paper (210 mm by 297 mm).
          A4 = 'a4'

          # C paper (17 in. by 22 in.).
          CSheet = 'cSheet'

          # D paper (22 in. by 34 in.).
          DSheet = 'dSheet'

          # E paper (34 in. by 44 in.).
          ESheet = 'eSheet'

          # Tabloid paper (11 in. by 17 in.).
          Tabloid = 'tabloid'

          # Ledger paper (17 in. by 11 in.).
          Ledger = 'ledger'

          # Statement paper (5.5 in. by 8.5 in.).
          Statement = 'statement'

          # Executive paper (7.25 in. by 10.5 in.).
          Executive = 'executive'

          # A3 paper (297 mm by 420 mm).
          A3 = 'a3'

          # A5 paper (148 mm by 210 mm).
          A5 = 'a5'

          # B4 paper (250 mm by 353 mm).
          B4 = 'b4'

          # B5 paper (176 mm by 250 mm).
          B5 = 'b5'

          # Folio paper (8.5 in. by 13 in.).
          Folio = 'folio'

          # Quarto paper (215 mm by 275 mm).
          Quarto = 'quarto'

          # Standard paper (10 in. by 14 in.).
          Standard10x14 = 'standard10x14'

          # Standard paper (11 in. by 17 in.).
          Standard11x17 = 'standard11x17'

          # Note paper (8.5 in. by 11 in.).
          Note = 'note'

          # #9 envelope (3.875 in. by 8.875 in.).
          Number9Envelope = 'number9Envelope'

          # #10 envelope (4.125 in. by 9.5 in.).
          Number10Envelope = 'number10Envelope'

          # #11 envelope (4.5 in. by 10.375 in.).
          Number11Envelope = 'number11Envelope'

          # #12 envelope (4.75 in. by 11 in.).
          Number12Envelope = 'number12Envelope'

          # #14 envelope (5 in. by 11.5 in.).
          Number14Envelope = 'number14Envelope'

          # DL envelope (110 mm by 220 mm).
          DLEnvelope = 'dlEnvelope'

          # C5 envelope (162 mm by 229 mm).
          C5Envelope = 'c5Envelope'

          # C3 envelope (324 mm by 458 mm).
          C3Envelope = 'c3Envelope'

          # C4 envelope (229 mm by 324 mm).
          C4Envelope = 'c4Envelope'

          # C6 envelope (114 mm by 162 mm).
          C6Envelope = 'c6Envelope'

          # C65 envelope (114 mm by 229 mm).
          C65Envelope = 'c65Envelope'

          # B4 envelope (250 mm by 353 mm).
          B4Envelope = 'b4Envelope'

          # B5 envelope (176 mm by 250 mm).
          B5Envelope = 'b5Envelope'

          # B6 envelope (176 mm by 125 mm).
          B6Envelope = 'b6Envelope'

          # Italy envelope (110 mm by 230 mm).
          ItalyEnvelope = 'italyEnvelope'

          # Monarch envelope (3.875 in. by 7.5 in.).
          MonarchEnvelope = 'monarchEnvelope'

          # 6 3/4 envelope (3.625 in. by 6.5 in.).
          PersonalEnvelope = 'personalEnvelope'

          # US standard fanfold (14.875 in. by 11 in.).
          USStandardFanfold = 'usStandardFanfold'

          # German standard fanfold (8.5 in. by 12 in.).
          GermanStandardFanfold = 'germanStandardFanfold'

          # German legal fanfold (8.5 in. by 13 in.).
          GermanLegalFanfold = 'germanLegalFanfold'

          # ISO B4 (250 mm by 353 mm).
          IsoB4 = 'isoB4'

          # Japanese postcard (100 mm by 148 mm).
          JapanesePostcard = 'japanesePostcard'

          # Standard paper (9 in. by 11 in.).
          Standard9x11 = 'standard9x11'

          # Standard paper (10 in. by 11 in.).
          Standard10x11 = 'standard10x11'

          # Standard paper (15 in. by 11 in.).
          Standard15x11 = 'standard15x11'

          # Invitation envelope (220 mm by 220 mm).
          InviteEnvelope = 'inviteEnvelope'

          # A2 paper (420 mm by 594 mm).
          A2 = 'a2'

          # Japanese double postcard (200 mm by 148 mm). Requires Windows NT 4.0 or later.
          JapaneseDoublePostcard = 'japaneseDoublePostcard'

          # A6 paper (105 mm by 148 mm). Requires Windows NT 4.0 or later.
          A6 = 'a6'

          # JIS B6 paper (128 mm by 182 mm). Requires Windows NT 4.0 or later.
          B6Jis = 'b6Jis'

          # Standard paper (12 in. by 11 in.). Requires Windows NT 4.0 or later.
          Standard12x11 = 'standard12x11'

          # 16K paper (146 mm by 215 mm). Requires Windows NT 4.0 or later.
          Prc16K = 'prc16K'

          # 32K paper (97 mm by 151 mm). Requires Windows NT 4.0 or later.
          Prc32K = 'prc32K'

          # 32K big paper (97 mm by 151 mm). Requires Windows NT 4.0 or later.
          Prc32KBig = 'prc32KBig'

          # PRC #1 envelope (102 mm by 165 mm).
          PrcEnvelopeNumber1 = 'prcEnvelopeNumber1'

          # #2 envelope (102 mm by 176 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber2 = 'prcEnvelopeNumber2'

          # #3 envelope (125 mm by 176 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber3 = 'prcEnvelopeNumber3'

          # #4 envelope (110 mm by 208 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber4 = 'prcEnvelopeNumber4'

          # #5 envelope (110 mm by 220 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber5 = 'prcEnvelopeNumber5'

          # #6 envelope (120 mm by 230 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber6 = 'prcEnvelopeNumber6'

          # #7 envelope (160 mm by 230 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber7 = 'prcEnvelopeNumber7'

          # #8 envelope (120 mm by 309 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber8 = 'prcEnvelopeNumber8'

          # #9 envelope (229 mm by 324 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber9 = 'prcEnvelopeNumber9'

          # #10 envelope (324 mm by 458 mm). Requires Windows NT 4.0 or later.
          PrcEnvelopeNumber10 = 'prcEnvelopeNumber10'

          # Every wire value of PaperKind, in model order.
          VALUES = [
            Custom,
            Letter,
            Legal,
            A4,
            CSheet,
            DSheet,
            ESheet,
            Tabloid,
            Ledger,
            Statement,
            Executive,
            A3,
            A5,
            B4,
            B5,
            Folio,
            Quarto,
            Standard10x14,
            Standard11x17,
            Note,
            Number9Envelope,
            Number10Envelope,
            Number11Envelope,
            Number12Envelope,
            Number14Envelope,
            DLEnvelope,
            C5Envelope,
            C3Envelope,
            C4Envelope,
            C6Envelope,
            C65Envelope,
            B4Envelope,
            B5Envelope,
            B6Envelope,
            ItalyEnvelope,
            MonarchEnvelope,
            PersonalEnvelope,
            USStandardFanfold,
            GermanStandardFanfold,
            GermanLegalFanfold,
            IsoB4,
            JapanesePostcard,
            Standard9x11,
            Standard10x11,
            Standard15x11,
            InviteEnvelope,
            A2,
            JapaneseDoublePostcard,
            A6,
            B6Jis,
            Standard12x11,
            Prc16K,
            Prc32K,
            Prc32KBig,
            PrcEnvelopeNumber1,
            PrcEnvelopeNumber2,
            PrcEnvelopeNumber3,
            PrcEnvelopeNumber4,
            PrcEnvelopeNumber5,
            PrcEnvelopeNumber6,
            PrcEnvelopeNumber7,
            PrcEnvelopeNumber8,
            PrcEnvelopeNumber9,
            PrcEnvelopeNumber10,
          ].freeze
        end

        # The wire values of DiagnosticCode.
        module DiagnosticCode
          # Template violates the report schema.
          TemplateSchema = 'ETEMPLATE_SCHEMA'

          # Expression syntax is invalid.
          ExpressionSyntax = 'EEXPR_SYNTAX'

          # Expression operand or argument type is invalid.
          ExpressionType = 'EEXPR_TYPE'

          # Expression evaluation exceeded a limit.
          ExpressionLimit = 'EEXPR_LIMIT'

          # Asset or font resolution failed.
          AssetResolve = 'EASSET_RESOLVE'

          # Expression references an unknown function.
          ExpressionUnknownFunction = 'EEXPR_UNKNOWN_FUNCTION'

          # Expression function arity is invalid.
          ExpressionArity = 'EEXPR_ARITY'

          # Expression indexing is invalid.
          ExpressionIndex = 'EEXPR_INDEX'

          # JSON5 input is invalid.
          TemplateJson5 = 'ETEMPLATE_JSON5'

          # Template migration failed.
          TemplateMigration = 'ETEMPLATE_MIGRATION'

          # Report pagination failed.
          Pagination = 'EPAGINATION'

          # Asset resolution exceeded a limit.
          AssetLimit = 'EASSET_LIMIT'

          # Render data violates a dataSchema.
          DataSchema = 'EDATA_SCHEMA'

          # Page string table exceeded the wire format's index width.
          RenderStringTable = 'ERENDER_STRING_TABLE'

          # Element kind has no renderer.
          RenderUnsupportedElement = 'ERENDER_UNSUPPORTED_ELEMENT'

          # Path element's pathData is not valid SVG path syntax.
          RenderPathData = 'ERENDER_PATH_DATA'

          # One string exceeded the byte length a side-table row can express.
          RenderStringTooLong = 'ERENDER_STRING_TOO_LONG'

          # Image element named an asset the drawing backend did not adopt.
          RenderMissingAsset = 'ERENDER_MISSING_ASSET'

          # This build ships no drawing backend.
          SinkUnavailable = 'ESINK_UNAVAILABLE'

          # Drawing backend could not allocate the document's surface.
          SinkSurface = 'ESINK_SURFACE'

          # Drawing backend could not decode or hold an asset's bytes.
          SinkBitmap = 'ESINK_BITMAP'

          # Drawing backend could not build a typeface from a resolved face.
          SinkFont = 'ESINK_FONT'

          # Drawing backend refused the page's geometry.
          SinkPageGeometry = 'ESINK_PAGE_GEOMETRY'

          # Drawing backend could not replay the page's command buffer.
          SinkPageDraw = 'ESINK_PAGE_DRAW'

          # Drawing backend could not close and encode the document.
          SinkDocument = 'ESINK_DOCUMENT'

          # Drawing backend resolved no typeface for a text draw, so the document would carry no glyphs.
          SinkNoTypeface = 'ESINK_NO_TYPEFACE'

          # Element content does not fit its frame and the element did not ask to be clipped.
          RenderOverflow = 'ERENDER_OVERFLOW'

          # The engine could not measure a run's real advance because no typeface manager is available at all.
          RenderTypefaceUnavailable = 'ERENDER_TYPEFACE_UNAVAILABLE'

          # A Pie or Donut series declared a color, which a radial chart cannot honour: it colours one hue per slice, not per series.
          RenderSeriesColor = 'ERENDER_SERIES_COLOR'

          # A raster render asked for a page number the paginated document does not have.
          RenderPageRange = 'ERENDER_PAGE_RANGE'

          # Template content, or a render request, disagrees with the template's target profile: bands or colour on a label, a page that is not the declared media's size, a job asked for in another language.
          TemplateTarget = 'ETEMPLATE_TARGET'

          # The OOXML package could not be assembled: a ZIP entry the archive writer refused, an XML part that failed to build, or a part whose bytes exceed what the container can express. Named for the container rather than for Word, because the package writer is the part a spreadsheet emitter would share.
          OoxmlPackage = 'EOOXML_PACKAGE'

          # A laid-out item could not be expressed in WordprocessingML: a path whose command list is empty after parsing, a table with no columns, or a chart kind with no mapping.
          DocxElement = 'EDOCX_ELEMENT'

          # A resolved face could not be embedded in a DOCX: the bytes are not an individual Open Font Structure face, or the obfuscation could not read the first 32 bytes because the face is shorter than that.
          DocxFontEmbed = 'EDOCX_FONT_EMBED'

          # A resolved asset's media type reaches no DOCX media part: an SVG or a WebP for which the host published no PNG companion. It names the page, the element and the asset identifier.
          DocxAssetMediaType = 'EDOCX_ASSET_MEDIA_TYPE'

          # Drawing backend could not shape a right-to-left or bidi text draw, so it refused the draw rather than paint the run unshaped.
          SinkShaping = 'ESINK_SHAPING'

          # A host-supplied style sheet is not a valid style sheet: a style is malformed, repeats an id, or a style of the merged sheet breaks a rule of the template's target.
          StyleSheet = 'ESTYLE_SHEET'

          # A render request's parameters do not satisfy the template's declaration: `parameters` is not an object, a member names no declared parameter (a misspelt name is refused, not ignored), a declared parameter with no default and no allowNull was not supplied, a null was supplied without allowNull, or a value does not coerce to its parameter's type.
          Parameter = 'EPARAMETER'

          # A subreport element could not be printed: the report it references is not supplied or does not validate, it is not a report a subreport may be (one paper page that declares no page header, no page footer and no page-level element, no vertical band, and reads no pagination), it names a report already being printed or sits deeper than the subreport depth limit, or the render would instantiate more subreports than the instance limit allows. Reported at the subreport element.
          SubreportResolve = 'ESUBREPORT_RESOLVE'

          # A pdfContent element could not be printed: the PDF it names is not a PDF document, is encrypted, is damaged past what the reader can follow, uses a construct the importer does not read, holds more objects or pages than the render limits allow, has no page its pageRange selects, selects more than one page while embed is true, or is printed into a PDF/A export whose profile does not carry the imported document's own PDF/A identification (or the document states none). Reported at the pdfContent element.
          PdfContent = 'EPDF_CONTENT'

          # The document could not be signed, or a signing request could not be honoured: the certificate or the private key of the request's `signing` is not a PEM the engine can read, the key is encrypted and the passphrase is absent or wrong, the key does not belong to the certificate, the signature does not fit the space reserved for it, this build ships no signing library, or the render is not a PDF (an image, a label or a DOCX cannot carry a signature). Reported without a pointer: the request, not a template node, is at fault.
          PdfSignature = 'EPDF_SIGNATURE'

          # A render request's export options are not valid export options: a member is malformed or unknown, or the template with the request's options merged in breaks a rule of the export options (the pointer names the member of the request, under /exportOptions).
          ExportOptions = 'EEXPORT_OPTIONS'

          # A workbook would exceed a limit Excel publishes: a sheet of more than 1,048,576 rows or 16,384 columns, or a cell of more than 32,767 characters. It names the limit and the sheet; nothing is truncated.
          XlsxLimit = 'EXLSX_LIMIT'

          # The laid-out document could not be expressed in SpreadsheetML: a drawing element the scene builder cannot express (an element kind it refuses, an asset media type it cannot carry, a typeface or text shaping it cannot get, a text layout that is incomplete, a vocabulary value it does not know), a floating text box the drawing part cannot carry, a font name or number format code a cell cannot carry, a document with no pages, a page selection the document lacks or that is not ascending, a frame that is not finite or has a negative size, an item with no element, or a sheet name that cannot be made. Where a sheet is at fault it names the sheet by the page it starts at.
          XlsxElement = 'EXLSX_ELEMENT'

          # A render request's password cannot protect the document: it is empty, it is longer than 255 Unicode code points (MS-OFFCRYPTO), it is not well-formed UTF-8 (a JavaScript string holding a lone surrogate arrives as such bytes), `encryptionType` is given without a password, or the format cannot carry a password (only an XLSX can). Reported without a pointer: the request, not a template node, is at fault. The detail never holds the password.
          OoxmlPassword = 'EOOXML_PASSWORD'

          # The password-protected package could not be produced: the cryptographic library failed, or the compound-file container could not hold the encrypted package. Reported without a pointer. The detail never holds the password.
          OoxmlEncryption = 'EOOXML_ENCRYPTION'

          # The laid-out document could not be expressed as HTML: a pdfContent item (another document's page is not drawn), a canvas opcode outside the translated set, or a colour kind other than a plain colour. A link whose address the writer's URL check refuses is dropped, not an error.
          HtmlElement = 'EHTML_ELEMENT'

          # A resolved face could not be embedded in an HTML file: the backend has no bytes for it, it does not subset or the subset does not verify, it is not a single face, or one of its ascender or descender metrics exceeds the bound the baseline construction needs. It names the face.
          HtmlFontEmbed = 'EHTML_FONT_EMBED'

          # A resolved face's OS/2 fsType forbids embedding it in a web page: restricted-license embedding is set, or bitmap-only embedding is. It names the face; there is no bypass.
          HtmlFontLicense = 'EHTML_FONT_LICENSE'

          # An HTML file would exceed a limit of this engine: the finished file is over MAX_HTML_OUTPUT_BYTES, or one data URI (an image or an embedded face) is over MAX_HTML_DATA_URI_BYTES. It names the limit and, for a data URI, the asset or face; nothing is truncated or re-encoded.
          HtmlLimit = 'EHTML_LIMIT'

          # A receipt would be longer than its target's maxLengthMm: the laid-out strip is taller than the limit, and the job is refused rather than cut short. Reported at the target, with the strip's length and the limit in the detail.
          ReceiptLength = 'ERECEIPT_LENGTH'

          # A receipt prints text in one of the printer's own fonts (font: "printer:A" or "printer:B") and a character of that text is not in the target's code page. The page cannot encode it, and the job is refused rather than printing a substitute. Reported at /target/codePage, the member to change, with the element or table column that holds the text, the character (U+XXXX) and the code page in the detail; choose another codePage on the target, or draw the text as dots by using a font family instead of a printer font.
          ReceiptCharset = 'ERECEIPT_CHARSET'

          # A barcode element's payment object could not be turned into a payload: a required field is empty, the IBAN fails its length or MOD 97-10 check, the amount is not a decimal euro amount with at most two decimals within 0.01 to 999999999.99, the BIC is missing where EPC069-12 makes it mandatory, the reference is not a valid ISO 11649 RF Creditor Reference or Belgian structured communication, a field is over its length, or the payload is over 331 bytes. Reported at the failing member of the payment object; the detail sentence says which rule.
          PaymentQr = 'EPAYMENT_QR'

          # A block the engine needed could not be allocated, so the document was refused rather than truncated.
          OutOfMemory = 'EREPORT_OUT_OF_MEMORY'

          # A barcode element's vin object could not be turned into a payload: the number is not exactly 17 characters, it holds a character outside the VIN alphabet (the capital letters and digits, never I, O or Q), or requireCheckDigit is set and position 9 is not the ISO 3779 check character. Reported at the failing member of the vin object; the detail sentence says which rule.
          Vin = 'EVIN'

          # A barcode element's publication object could not be turned into a payload: the number is not the character count of its form, it holds a character outside the digits (or an ISSN's X), an ISBN does not start with 978 or 979, an ISMN with 9790, a check digit disagrees with the EAN-13 or ISSN rule, or the ISBN range message defines no registration group or registrant range for the number. Reported at the failing member of the publication object; the detail sentence says which rule.
          Publication = 'EPUBLICATION'

          # A barcode element's pzn object could not be turned into a payload: the number is not the digit count of the chosen PZN form, it holds a character that is not a digit, it carries a check digit that disagrees with the modulo-11 rule, or the rule leaves a remainder of 10, which IFA never issues. Reported at the failing member of the pzn object; the detail sentence says which rule.
          Pzn = 'EPZN'

          # A barcode element's identcode or leitcode object could not be turned into a payload: the number is not the digit count of its form (eleven for an Identcode, thirteen for a Leitcode, each with or without its check digit), it holds a character that is not a digit, or its check digit disagrees with the modulo-10 rule. Reported at the number member of the failed object; the detail sentence says which rule.
          DeutschePost = 'EDEUTSCHE_POST'

          # A barcode element's sscc object could not be turned into a payload: the number is not the seventeen allocated digits (or eighteen with its check digit), it holds a character that is not a digit, or its check digit disagrees with the GS1 modulo-10 rule. Reported at the number member of the sscc object; the detail sentence says which rule.
          Sscc = 'ESSCC'

          # A barcode element's cepnet object could not be turned into a payload: the number is not the eight CEP digits (or nine with its check digit), it holds a character that is not a digit, or its check digit disagrees with the Correios modulo-10 rule. Reported at the number member of the cepnet object; the detail sentence says which rule.
          Cepnet = 'ECEPNET'

          # A Code 39 element's fullAscii text could not be turned into a Code 39 Extended payload: it holds a byte outside the 128 ASCII characters the extension defines. Reported at the fullAscii member of the element; the detail sentence says the rule.
          Code39Extended = 'ECODE39EXT'

          # A Code 93 element's fullAscii text could not be turned into a Code 93 Extended payload: it holds a byte outside the 128 ASCII characters the extension defines. Reported at the fullAscii member of the element; the detail sentence says the rule.
          Code93Extended = 'ECODE93EXT'

          # A barcode element's hibc object could not be turned into a HIBC Primary Data Structure: the LIC is not four characters, its first is not a capital letter, or a later one is not alphanumeric; the PCN is empty, longer than eighteen characters, or holds something other than capital letters and digits; or the U/M is not exactly one digit. Reported at the failing member of the hibc object; the detail sentence says which rule.
          Hibc = 'EHIBC'

          # A barcode element's gs1DigitalLink object could not be turned into a GS1 Digital Link URI: the base URL is not an HTTPS origin, the element string is malformed, it has no AI 01, its GTIN's check digit is wrong, or an AI appears twice. Reported at the failing member of the gs1DigitalLink object; the detail sentence says which rule.
          Gs1DigitalLink = 'EGS1DL'

          # A barcode element's postpac object could not be turned into a Swiss Post item barcode: the franking licence is not exactly eight digits, or the item number is not exactly eight digits or is the unused 00000000. Reported at the failing member of the postpac object; the detail sentence says which rule.
          PostPac = 'EPOSTPAC'

          # A barcode element's swissQrBill object could not be turned into a Swiss Payments Code payload: the IBAN is not a CH or LI IBAN with a good MOD 97-10 check, a required creditor or debtor address field is empty or over its length, the country is not an ISO 3166-1 alpha-2 code, the amount is not a decimal from 0.00 to 999999999.99 with two decimals, the currency is neither CHF nor EUR, the reference type does not match the account (QRR needs a QR-IBAN and CHF, SCOR needs an IBAN, NON carries no reference), the QR reference is not 27 digits with a good modulo-10 recursive check, the Creditor Reference is not ISO 11649, a text field holds a character outside the QR-bill's Latin set or is over its length, or the finished payload is over 997 bytes. Reported at the failing member of the swissQrBill object; the detail sentence says which rule.
          SwissQrBill = 'ESWISSQR'

          # A Peppol export's mapping is not an object, names a term the SSoT does not know, names a fixed term the engine owns (BT-23 or BT-24), opens a repeated group without a source, or holds a member whose shape the mapping grammar does not admit. Reported at the offending member under /exportOptions/peppol/mapping; the detail sentence says which rule.
          PeppolMapping = 'EPEPPOL_MAPPING'

          # A Peppol mapping or the derived document is missing a mandatory business term or group, or a mandatory member of a group it opened. Reported with the missing BT-/BG- identifier as the term and the pinned rule identifier in the detail.
          PeppolMandatory = 'EPEPPOL_MANDATORY'

          # A Peppol amount the data supplied disagrees with the amount the engine derived from the line, allowance, charge or VAT values, or an arithmetic rule (R040, R046, BR-CO-10 and the other totals) failed. The detail names the supplied and computed exact decimals.
          PeppolArithmetic = 'EPEPPOL_ARITHMETIC'

          # A Peppol cross-field business rule failed: a VAT category family, a document or line period, an allowance or charge shape, a payment instruction, or a preceding-invoice reference. The term names the BT-/BG- identifier and the detail the pinned rule identifier and sentence.
          PeppolRule = 'EPEPPOL_RULE'

          # A mapped Peppol value has the wrong shape or spelling: an empty string, an array or object where a scalar is required, a date that is not YYYY-MM-DD, a code outside its list, a number with more than fifteen significant digits, or text outside the XML character set. Reported at the term's mapping member.
          PeppolValue = 'EPEPPOL_VALUE'

          # A Peppol model limit was exceeded: more invoice lines, allowance groups, VAT breakdowns or document bytes than the engine bounds admit. Nothing is truncated; the detail names the limit.
          PeppolLimit = 'EPEPPOL_LIMIT'

          # embedPdf requested a PDF rendition that the report renderer refused, or the attachment's file name, description or base64 payload could not be formed. The detail carries the renderer's own diagnostic code or the offending name.
          PeppolAttachment = 'EPEPPOL_ATTACHMENT'

          # A PDF/A conformance level the document cannot meet: an impossible combination of level and structure, or a level that contradicts the attachment the file carries. Reported before composition; nothing is written with a conformance claim it does not meet.
          PdfAConformance = 'EPDF_A_CONFORMANCE'

          # An embedded file specification is invalid: its name is empty or repeated, its MIME type is empty, or its relationship is not one PDF/A-3 allows. Reported with the offending attachment name.
          PdfEmbeddedFile = 'EPDF_EMBEDDED_FILE'

          # The embedded files exceed a PDF limit: more than MAX_PDF_EMBEDDED_FILES, one file over MAX_PDF_EMBEDDED_FILE_BYTES, or their total over MAX_PDF_EMBEDDED_TOTAL_BYTES. Nothing is truncated.
          PdfEmbeddedLimit = 'EPDF_EMBEDDED_LIMIT'

          # A Factur-X mapping is not an object, names a term the SSoT does not know, names a fixed term the engine owns, opens a repeated group without a source, or holds a member whose shape the mapping grammar does not admit. Reported under /exportOptions/facturX/mapping; the detail says which rule.
          FacturXMapping = 'EFACTURX_MAPPING'

          # The Factur-X profile cannot carry the invoice: an element its schema requires has no source in the business-term model.
          FacturXProfile = 'EFACTURX_PROFILE'

          # A Factur-X request fixes exportOptions.pdf.pdfACompatibility at a level other than pdfA3b, or the template cannot be carried as PDF/A-3b. The format supplies pdfA3b and never writes a different claim.
          FacturXConformance = 'EFACTURX_CONFORMANCE'

          # The Factur-X CII D22B document could not be written: a business term has no CII path or a group is not one CII admits, or the derivation or EN 16931 validation stage refused the document. Reported with the term and, when the stage has one, its rule.
          FacturXCii = 'EFACTURX_CII'

          # The PDF rendition failed, the factur-x.xml attachment could not be formed, or its relationship, MIME type or name is invalid. The detail carries the renderer code or the offending name.
          FacturXAttachment = 'EFACTURX_ATTACHMENT'

          # A Factur-X limit was exceeded: the CII XML is over MAX_FACTURX_XML_BYTES, or the derivation stage refused a model over a Peppol model limit (lines, allowances and charges, VAT breakdowns, decimal size). A PDF embedded-file limit arrives as EFACTURX_ATTACHMENT with (EPDF_EMBEDDED_LIMIT) in the detail. Nothing is truncated.
          FacturXLimit = 'EFACTURX_LIMIT'

          # A tabular export names no table, names one the laid-out document does not contain, names an element that is not a table or a cross-tab (which is a matrix, not a record set), names a table with no columns, or names an id that more than one element of the template and its subreports carries, so the projection would be ambiguous; or a JSON value cannot be represented (NaN or an infinity, a string that is not well-formed UTF-8, a value nested deeper than the serializer allows).
          TabularSource = 'ETABULAR_SOURCE'

          # A tabular export would exceed a limit of this engine: the selected table has more than MAX_TABULAR_COLUMNS columns or more than MAX_TABULAR_ROWS data, header and total rows, a cell is longer than MAX_TABULAR_CELL_BYTES, or the finished file is over MAX_TABULAR_OUTPUT_BYTES. Nothing is truncated.
          TabularLimit = 'ETABULAR_LIMIT'

          # A tab-separated cell contains a tab, a carriage return or a line feed. TSV is unquoted, so the character cannot be represented without changing the row; the render is refused rather than silently corrupting the table.
          CsvCell = 'ECSV_CELL'

          # The exportOptions.tabular block states a member that does not apply to the requested delimited format: quote on TSV or JSON, nullText, lineEnding, bom or formulaGuard on JSON, header on JSON, or typedValues or pretty on CSV or TSV.
          CsvFormat = 'ECSV_FORMAT'

          # A JSON tabular export cannot name its columns as object members: a column id is empty, or two columns of the selected table have the same id.
          JsonColumn = 'EJSON_COLUMN'

          # A PDF export cannot be made to conform to the profile its export options name: this build does not write that profile yet, or the document holds a construct the profile forbids and the export asked to refuse it. Reported before anything is written; the detail names the profile or the construct.
          PdfConformance = 'EPDF_CONFORMANCE'

          # An ISO 20022 mapping is missing, is not an object, names a member the message does not have, or holds a member whose shape the mapping grammar does not admit (a group without a source, a value that is neither a string nor a number). Reported under /exportOptions/iso20022/mapping; the detail says which rule.
          Iso20022Mapping = 'EISO20022_MAPPING'

          # The payment data breaks a rule of the message: a mandatory value is absent, a value has the wrong format, length, character set or code, or a cross-field rule failed (an amount outside 0.01 to 999999999.99 EUR, an invalid IBAN, BIC, RF reference or creditor identifier, a mandate without its signing date, a structured and an unstructured remittance together). The pointer names the offending member; nothing is written.
          Iso20022Value = 'EISO20022_VALUE'

          # An ISO 20022 limit was exceeded: the written message is over its byte limit or a control sum exceeds the decimal budget. Nothing is truncated.
          Iso20022Limit = 'EISO20022_LIMIT'

          # Every wire value of DiagnosticCode, in model order.
          VALUES = [
            TemplateSchema,
            ExpressionSyntax,
            ExpressionType,
            ExpressionLimit,
            AssetResolve,
            ExpressionUnknownFunction,
            ExpressionArity,
            ExpressionIndex,
            TemplateJson5,
            TemplateMigration,
            Pagination,
            AssetLimit,
            DataSchema,
            RenderStringTable,
            RenderUnsupportedElement,
            RenderPathData,
            RenderStringTooLong,
            RenderMissingAsset,
            SinkUnavailable,
            SinkSurface,
            SinkBitmap,
            SinkFont,
            SinkPageGeometry,
            SinkPageDraw,
            SinkDocument,
            SinkNoTypeface,
            RenderOverflow,
            RenderTypefaceUnavailable,
            RenderSeriesColor,
            RenderPageRange,
            TemplateTarget,
            OoxmlPackage,
            DocxElement,
            DocxFontEmbed,
            DocxAssetMediaType,
            SinkShaping,
            StyleSheet,
            Parameter,
            SubreportResolve,
            PdfContent,
            PdfSignature,
            ExportOptions,
            XlsxLimit,
            XlsxElement,
            OoxmlPassword,
            OoxmlEncryption,
            HtmlElement,
            HtmlFontEmbed,
            HtmlFontLicense,
            HtmlLimit,
            ReceiptLength,
            ReceiptCharset,
            PaymentQr,
            OutOfMemory,
            Vin,
            Publication,
            Pzn,
            DeutschePost,
            Sscc,
            Cepnet,
            Code39Extended,
            Code93Extended,
            Hibc,
            Gs1DigitalLink,
            PostPac,
            SwissQrBill,
            PeppolMapping,
            PeppolMandatory,
            PeppolArithmetic,
            PeppolRule,
            PeppolValue,
            PeppolLimit,
            PeppolAttachment,
            PdfAConformance,
            PdfEmbeddedFile,
            PdfEmbeddedLimit,
            FacturXMapping,
            FacturXProfile,
            FacturXConformance,
            FacturXCii,
            FacturXAttachment,
            FacturXLimit,
            TabularSource,
            TabularLimit,
            CsvCell,
            CsvFormat,
            JsonColumn,
            PdfConformance,
            Iso20022Mapping,
            Iso20022Value,
            Iso20022Limit,
          ].freeze
        end

      end
    end
  end
end
