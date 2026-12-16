# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: python), output vocabularies.py.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

"""The vocabularies of the report template: the wire values each enumerated member accepts."""

from __future__ import annotations

from typing import Final, Literal

class ElementKind:
    """The wire values of ElementKind."""

    # Plain or data-bound text element.
    TEXT: Final = 'text'
    # Structured rich-text span element.
    RICH_TEXT: Final = 'richText'
    # Image asset element.
    IMAGE: Final = 'image'
    # Shape element.
    SHAPE: Final = 'shape'
    # Straight line element.
    LINE: Final = 'line'
    # SVG path element.
    PATH: Final = 'path'
    # Child-element group.
    GROUP: Final = 'group'
    # Data-bound table element.
    TABLE: Final = 'table'
    # Declarative chart element.
    CHART: Final = 'chart'
    # Barcode element.
    BARCODE: Final = 'barcode'
    # Current page number.
    PAGE_NUMBER: Final = 'pageNumber'
    # Total page count.
    PAGE_COUNT: Final = 'pageCount'
    # Design-time note: shown in the designer, never rendered.
    NOTE: Final = 'note'
    # Another report printed in place of this element: its bands flow through the pages of this report.
    SUBREPORT: Final = 'subreport'
    # A vertical line drawn through several bands of the page.
    CROSS_BAND_LINE: Final = 'crossBandLine'
    # A rectangle drawn through several bands of the page.
    CROSS_BAND_BOX: Final = 'crossBandBox'
    # A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox).
    CHECKBOX: Final = 'checkbox'
    # A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak).
    PAGE_BREAK: Final = 'pageBreak'
    # A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents).
    TABLE_OF_CONTENTS: Final = 'tableOfContents'
    # A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab).
    CROSS_TAB: Final = 'crossTab'
    # A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline).
    SPARKLINE: Final = 'sparkline'
    # Text printed one character to a cell (DevExpress XRCharacterComb).
    CHARACTER_COMB: Final = 'characterComb'
    # A numeric postal code drawn as segmented digits (DevExpress XRZipCode).
    ZIP_CODE: Final = 'zipCode'
    # The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent).
    PDF_CONTENT: Final = 'pdfContent'
    # A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature).
    PDF_SIGNATURE: Final = 'pdfSignature'
    # A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B).
    MODEL3D: Final = 'model3d'


ElementKindValue = Literal['text', 'richText', 'image', 'shape', 'line', 'path', 'group', 'table', 'chart', 'barcode', 'pageNumber', 'pageCount', 'note', 'subreport', 'crossBandLine', 'crossBandBox', 'checkbox', 'pageBreak', 'tableOfContents', 'crossTab', 'sparkline', 'characterComb', 'zipCode', 'pdfContent', 'pdfSignature', 'model3d']
"""One wire value of ElementKind."""


class BandKind:
    """The wire values of BandKind."""

    # Report header band.
    REPORT_HEADER: Final = 'reportHeader'
    # Report footer band.
    REPORT_FOOTER: Final = 'reportFooter'
    # Page header band.
    PAGE_HEADER: Final = 'pageHeader'
    # Page footer band.
    PAGE_FOOTER: Final = 'pageFooter'
    # Group header band.
    GROUP_HEADER: Final = 'groupHeader'
    # Group footer band.
    GROUP_FOOTER: Final = 'groupFooter'
    # Repeating detail band.
    DETAIL: Final = 'detail'
    # Master-detail: a nested set of bands printed once for each row of the band above it.
    DETAIL_REPORT: Final = 'detailReport'
    # A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility.
    SUB_BAND: Final = 'subBand'
    # Vertical report: the column before the records, such as the field names.
    VERTICAL_HEADER: Final = 'verticalHeader'
    # Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right.
    VERTICAL_DETAIL: Final = 'verticalDetail'
    # Vertical report: the column after the records, such as the totals.
    VERTICAL_TOTAL: Final = 'verticalTotal'


BandKindValue = Literal['reportHeader', 'reportFooter', 'pageHeader', 'pageFooter', 'groupHeader', 'groupFooter', 'detail', 'detailReport', 'subBand', 'verticalHeader', 'verticalDetail', 'verticalTotal']
"""One wire value of BandKind."""


class GuideOrientation:
    """The wire values of GuideOrientation."""

    # A vertical line, dragged out from the horizontal ruler.
    VERTICAL: Final = 'vertical'
    # A horizontal line, dragged out from the vertical ruler.
    HORIZONTAL: Final = 'horizontal'


GuideOrientationValue = Literal['vertical', 'horizontal']
"""One wire value of GuideOrientation."""


class TargetKind:
    """The wire values of TargetKind."""

    # A report for paper: pages of any size, rendered to PDF or a raster.
    PAPER: Final = 'paper'
    # A label for a thermal printer: every page is one label of the target media's size, rendered to the printer's language or to a proof.
    LABEL: Final = 'label'
    # A receipt for a roll printer: a fixed width and a height that grows with the data, one continuous strip ending in an optional cut (RECEIPT_OUTPUT.md).
    RECEIPT: Final = 'receipt'


TargetKindValue = Literal['paper', 'label', 'receipt']
"""One wire value of TargetKind."""


class LabelLanguage:
    """The wire values of LabelLanguage."""

    # Zebra Programming Language II: field commands, native barcodes, downloaded TrueType.
    ZPL: Final = 'zpl'
    # TSC Printer Language (TSPL/TSPL2): the same shape of drawing intent as ZPL, TSC's commands.
    TSPL: Final = 'tspl'
    # DYMO LabelWriter 550-series protocol: one host-rendered 1-bit bitmap per label inside an ESC D header.
    DYMO: Final = 'dymo'
    # Eltron Programming Language II page mode: boxes, native barcodes and raster blocks; text is drawn into the raster, so no font is written to the printer.
    EPL2: Final = 'epl2'
    # Comtec Printer Control Language: the label language of Zebra's mobile and desktop label printers; boxes, native barcodes and hex raster blocks, with text drawn into the raster (CPCL_OUTPUT.md).
    CPCL: Final = 'cpcl'


LabelLanguageValue = Literal['zpl', 'tspl', 'dymo', 'epl2', 'cpcl']
"""One wire value of LabelLanguage."""


class ReceiptLanguage:
    """The wire values of ReceiptLanguage."""

    # Epson ESC/POS: native text and barcodes, raster images, the cutter; a drawer pulse is never part of a job (RECEIPT_OUTPUT.md).
    ESCPOS: Final = 'escpos'


ReceiptLanguageValue = Literal['escpos']
"""One wire value of ReceiptLanguage."""


class ReceiptPaperWidth:
    """The wire values of ReceiptPaperWidth."""

    # A 58 mm roll.
    MM58: Final = '58mm'
    # An 80 mm roll.
    MM80: Final = '80mm'


ReceiptPaperWidthValue = Literal['58mm', '80mm']
"""One wire value of ReceiptPaperWidth."""


class ReceiptCut:
    """The wire values of ReceiptCut."""

    # No cut: the strip is fed out and torn off by hand.
    NONE: Final = 'none'
    # A partial cut: the cutter leaves one point of paper uncut, so the receipt hangs until torn off.
    PARTIAL: Final = 'partial'
    # A full cut: the receipt drops free.
    FULL: Final = 'full'


ReceiptCutValue = Literal['none', 'partial', 'full']
"""One wire value of ReceiptCut."""


class ReceiptCutCommand:
    """The wire values of ReceiptCutCommand."""

    # GS V function B: the printer feeds the paper to the cutting position and then cuts.
    FUNCTION_B: Final = 'functionB'
    # GS V function A: the printer cuts where the paper stands; the feed to the cutter is the template's feedBeforeCut.
    FUNCTION_A: Final = 'functionA'


ReceiptCutCommandValue = Literal['functionB', 'functionA']
"""One wire value of ReceiptCutCommand."""


class ReceiptCodePage:
    """The wire values of ReceiptCodePage."""

    # Code page 437: USA, standard Europe. The printer's power-on page on Epson-class units.
    PC437: Final = 'PC437'
    # Code page 850: multilingual Latin 1.
    PC850: Final = 'PC850'
    # Code page 858: PC850 with the euro sign in place of the dotless i. The default.
    PC858: Final = 'PC858'
    # Code page 860: Portuguese.
    PC860: Final = 'PC860'
    # Code page 863: Canadian French.
    PC863: Final = 'PC863'
    # Code page 865: Nordic.
    PC865: Final = 'PC865'
    # Code page 852: Latin 2, Central European.
    PC852: Final = 'PC852'
    # Windows 1252: Western European, with the euro sign at 0x80.
    WPC1252: Final = 'WPC1252'


ReceiptCodePageValue = Literal['PC437', 'PC850', 'PC858', 'PC860', 'PC863', 'PC865', 'PC852', 'WPC1252']
"""One wire value of ReceiptCodePage."""


class BitmapInk:
    """The wire values of BitmapInk."""

    # A clear bit prints a dot: the TSPL convention, and this member's default.
    CLEAR: Final = 'clear'
    # A set bit prints a dot, as ZPL's ^GF does: for a TSC-language printer that reads a block the other way round.
    SET: Final = 'set'


BitmapInkValue = Literal['clear', 'set']
"""One wire value of BitmapInk."""


class MediaTracking:
    """The wire values of MediaTracking."""

    # Leave media tracking to the printer's own configuration and calibration: the job says nothing about it. The default, because the command that would say it on ZPL rewrites a setting that outlives the job.
    PRINTER: Final = 'printer'
    # Let the job state the sensing mode the template declares, accepting that on ZPL this writes the printer's saved media-type setting for every later job too.
    JOB: Final = 'job'


MediaTrackingValue = Literal['printer', 'job']
"""One wire value of MediaTracking."""


class ShapeKind:
    """The wire values of ShapeKind."""

    # Axis-aligned rectangle.
    RECTANGLE: Final = 'rectangle'
    # Ellipse inscribed in the frame.
    ELLIPSE: Final = 'ellipse'
    # Regular polygon inscribed in the frame: sides of them, six when the element declares none.
    POLYGON: Final = 'polygon'
    # An arrow pointing up: a triangular head on a shaft; turn it with the frame's rotation.
    ARROW: Final = 'arrow'
    # A star with starPoints points and a concavity.
    STAR: Final = 'star'
    # A plus sign: a horizontal and a vertical bar.
    CROSS: Final = 'cross'
    # A curly brace { with a tip and two tails.
    BRACE: Final = 'brace'
    # A square bracket [ with two tips.
    BRACKET: Final = 'bracket'


ShapeKindValue = Literal['rectangle', 'ellipse', 'polygon', 'arrow', 'star', 'cross', 'brace', 'bracket']
"""One wire value of ShapeKind."""


class LineDirection:
    """The wire values of LineDirection."""

    # Left to right through the middle of the frame.
    HORIZONTAL: Final = 'horizontal'
    # Top to bottom through the middle of the frame.
    VERTICAL: Final = 'vertical'
    # Top-left corner to bottom-right corner.
    SLANT: Final = 'slant'
    # Bottom-left corner to top-right corner.
    BACK_SLANT: Final = 'backSlant'


LineDirectionValue = Literal['horizontal', 'vertical', 'slant', 'backSlant']
"""One wire value of LineDirection."""


class TextAlign:
    """The wire values of TextAlign."""

    # Align to the leading edge of the resolved text direction.
    START: Final = 'start'
    # Centre within the available width.
    CENTER: Final = 'center'
    # Align to the trailing edge of the resolved text direction.
    END: Final = 'end'
    # Stretch each line to both edges of the available width; the last line of a paragraph, and a value that fits one line, align to the leading edge of the resolved text direction.
    JUSTIFY: Final = 'justify'


TextAlignValue = Literal['start', 'center', 'end', 'justify']
"""One wire value of TextAlign."""


class TextDirection:
    """The wire values of TextDirection."""

    # Left to right, always.
    LTR: Final = 'ltr'
    # Right to left, always.
    RTL: Final = 'rtl'
    # Resolved per rendered value from its own text, with UAX #9 P2-P3.
    AUTO: Final = 'auto'


TextDirectionValue = Literal['ltr', 'rtl', 'auto']
"""One wire value of TextDirection."""


class VerticalAlign:
    """The wire values of VerticalAlign."""

    # The content starts at the top of the frame.
    TOP: Final = 'top'
    # Centred vertically within the frame.
    MIDDLE: Final = 'middle'
    # The content ends at the bottom of the frame.
    BOTTOM: Final = 'bottom'


VerticalAlignValue = Literal['top', 'middle', 'bottom']
"""One wire value of VerticalAlign."""


class TextTrimming:
    """The wire values of TextTrimming."""

    # Cut the text where the line limit or the frame ends it, with no mark.
    NONE: Final = 'none'
    # End the last visible line with an ellipsis in place of the text that was cut.
    ELLIPSIS: Final = 'ellipsis'


TextTrimmingValue = Literal['none', 'ellipsis']
"""One wire value of TextTrimming."""


class TextFit:
    """The wire values of TextFit."""

    # Draw the text at its declared size, however much room it needs.
    NONE: Final = 'none'
    # Reduce the size, no lower than minSize, until the text fits the content box.
    SHRINK: Final = 'shrink'


TextFitValue = Literal['none', 'shrink']
"""One wire value of TextFit."""


class OverflowBehavior:
    """The wire values of OverflowBehavior."""

    # Refuse the render when the content does not fit the frame.
    REFUSE: Final = 'refuse'
    # Clip the content to the frame exactly.
    CLIP: Final = 'clip'


OverflowBehaviorValue = Literal['refuse', 'clip']
"""One wire value of OverflowBehavior."""


class LegendPosition:
    """The wire values of LegendPosition."""

    # Legend band on the left edge; rows stack downward.
    LEFT: Final = 'left'
    # Legend band across the top edge; rows stack downward.
    TOP: Final = 'top'
    # Legend band on the right edge; rows stack downward.
    RIGHT: Final = 'right'
    # Legend band across the bottom edge; rows stack downward.
    BOTTOM: Final = 'bottom'


LegendPositionValue = Literal['left', 'top', 'right', 'bottom']
"""One wire value of LegendPosition."""


class LegendAlign:
    """The wire values of LegendAlign."""

    # Block of rows at the start of the band's axis: its left edge, or its top for a side band.
    LEFT: Final = 'left'
    # Block of rows centred along the band's axis.
    CENTER: Final = 'center'
    # Block of rows at the end of the band's axis: its right edge, or its bottom for a side band.
    RIGHT: Final = 'right'


LegendAlignValue = Literal['left', 'center', 'right']
"""One wire value of LegendAlign."""


class LegendOverflow:
    """The wire values of LegendOverflow."""

    # Cut the label to the longest prefix that fits its row plus an ellipsis, measured against the real face.
    ELLIPSIS: Final = 'ellipsis'
    # Break the label onto more than one line, up to the band's reserved line count.
    WRAP: Final = 'wrap'
    # Scale the font down to fit, per the HTML fillText maxWidth algorithm; the format's original behaviour.
    CONDENSE: Final = 'condense'


LegendOverflowValue = Literal['ellipsis', 'wrap', 'condense']
"""One wire value of LegendOverflow."""


class BorderStyle:
    """The wire values of BorderStyle."""

    # Unbroken stroke.
    SOLID: Final = 'solid'
    # Dashed stroke; the dash and gap scale with the border width.
    DASHED: Final = 'dashed'
    # Dotted stroke; round dots that scale with the border width.
    DOTTED: Final = 'dotted'
    # Two solid lines with a gap between them; the lines and the gap together are the border width, a third each. CSS 2.1 section 8.5.3, quoted: "The border is two solid lines. The sum of the two lines and the space between them equals the value of border-width."
    DOUBLE: Final = 'double'


BorderStyleValue = Literal['solid', 'dashed', 'dotted', 'double']
"""One wire value of BorderStyle."""


class StrokeStyle:
    """The wire values of StrokeStyle."""

    # Unbroken stroke.
    SOLID: Final = 'solid'
    # Dashed stroke; the dash and gap scale with the stroke width.
    DASHED: Final = 'dashed'
    # Dotted stroke; round dots that scale with the stroke width.
    DOTTED: Final = 'dotted'


StrokeStyleValue = Literal['solid', 'dashed', 'dotted']
"""One wire value of StrokeStyle."""


class FillRule:
    """The wire values of FillRule."""

    # Net winding count decides insideness: left-to-right path crossings count +1, right-to-left count -1; zero is outside.
    NON_ZERO: Final = 'nonzero'
    # Crossing parity decides insideness, regardless of direction: an odd number of crossings is inside, an even number is outside.
    EVEN_ODD: Final = 'evenodd'


FillRuleValue = Literal['nonzero', 'evenodd']
"""One wire value of FillRule."""


class ChartKind:
    """The wire values of ChartKind."""

    # Bar chart.
    BAR: Final = 'bar'
    # Line chart.
    LINE: Final = 'line'
    # Area chart.
    AREA: Final = 'area'
    # Pie chart.
    PIE: Final = 'pie'
    # Donut chart.
    DONUT: Final = 'donut'
    # Scatter chart.
    SCATTER: Final = 'scatter'
    # Stacked chart.
    STACKED: Final = 'stacked'
    # 100-percent stacked chart.
    PERCENT_STACKED: Final = 'percentStacked'
    # Combined chart.
    COMBO: Final = 'combo'
    # Gauge chart.
    GAUGE: Final = 'gauge'


ChartKindValue = Literal['bar', 'line', 'area', 'pie', 'donut', 'scatter', 'stacked', 'percentStacked', 'combo', 'gauge']
"""One wire value of ChartKind."""


class SeriesType:
    """The wire values of SeriesType."""

    # Draw the series as bars.
    BAR: Final = 'bar'
    # Draw the series as a line.
    LINE: Final = 'line'
    # Draw the series as a filled area.
    AREA: Final = 'area'


SeriesTypeValue = Literal['bar', 'line', 'area']
"""One wire value of SeriesType."""


class ImageFit:
    """The wire values of ImageFit."""

    # Stretch the asset to the frame exactly; aspect ratio is not preserved.
    FILL: Final = 'fill'
    # Largest aspect-preserving size that fits inside the frame, placed per anchor (centred by default); the frame's remainder stays unpainted.
    CONTAIN: Final = 'contain'
    # Smallest aspect-preserving size that covers the frame, placed per anchor (centred by default); the overflow is cropped to the frame.
    COVER: Final = 'cover'


ImageFitValue = Literal['fill', 'contain', 'cover']
"""One wire value of ImageFit."""


class ImageAnchor:
    """The wire values of ImageAnchor."""

    # Top-left corner of the frame.
    TOP_LEFT: Final = 'topLeft'
    # Top edge of the frame, centred horizontally.
    TOP: Final = 'top'
    # Top-right corner of the frame.
    TOP_RIGHT: Final = 'topRight'
    # Left edge of the frame, centred vertically.
    LEFT: Final = 'left'
    # Centre of the frame on both axes.
    CENTER: Final = 'center'
    # Right edge of the frame, centred vertically.
    RIGHT: Final = 'right'
    # Bottom-left corner of the frame.
    BOTTOM_LEFT: Final = 'bottomLeft'
    # Bottom edge of the frame, centred horizontally.
    BOTTOM: Final = 'bottom'
    # Bottom-right corner of the frame.
    BOTTOM_RIGHT: Final = 'bottomRight'


ImageAnchorValue = Literal['topLeft', 'top', 'topRight', 'left', 'center', 'right', 'bottomLeft', 'bottom', 'bottomRight']
"""One wire value of ImageAnchor."""


class AssetMediaType:
    """The wire values of AssetMediaType."""

    # Portable Network Graphics raster asset.
    PNG: Final = 'image/png'
    # JPEG raster asset.
    JPEG: Final = 'image/jpeg'
    # WebP raster asset.
    WEBP: Final = 'image/webp'
    # GIF raster asset.
    GIF: Final = 'image/gif'
    # SVG vector asset.
    SVG_XML: Final = 'image/svg+xml'
    # A PDF document; admitted only for a pdfContent element.
    APPLICATION_PDF: Final = 'application/pdf'
    # A Universal 3D (ECMA-363) model; admitted only for a model3d element. The bytes are held to the U3D file header and no further: the engine does not read the scene.
    MODEL_U3D: Final = 'model/u3d'
    # A PRC (ISO 14739-1) model; admitted only for a model3d element. The bytes are held to the PRC file header and no further: the engine does not read the scene.
    MODEL_PRC: Final = 'model/prc'


AssetMediaTypeValue = Literal['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml', 'application/pdf', 'model/u3d', 'model/prc']
"""One wire value of AssetMediaType."""


class CheckDigit:
    """The wire values of CheckDigit."""

    # No optional check digit: the payload is encoded exactly as written. A symbology with a mandatory check element still applies it.
    NONE: Final = 'none'
    # One modulo-10 check digit (MSI Mod 10).
    MOD10: Final = 'mod10'
    # One modulo-11 check digit, weighted 2 to 7 from the right (MSI Mod 11).
    MOD11: Final = 'mod11'
    # Two modulo-10 check digits: the second is calculated over the data plus the first.
    MOD1010: Final = 'mod1010'
    # A modulo-11 check digit followed by a modulo-10 one calculated over the data plus it.
    MOD1110: Final = 'mod1110'
    # Code 11's C check digit: weights 1 to 10 from the right, modulo 11.
    CODE11_C: Final = 'code11c'
    # Code 11's C and K check digits: K adds weights 1 to 9 from the right over the data plus C, modulo 11.
    CODE11_CK: Final = 'code11ck'
    # Channel Code's optional modulo-23 check bars, appended to the data in the channel's element order.
    CHANNEL_CODE: Final = 'channelCode'
    # Interleaved 2 of 5's optional modulo-10 check digit, computed with the EAN-14 weights 3 and 1 from the right.
    ITF_MOD10: Final = 'itfMod10'


CheckDigitValue = Literal['none', 'mod10', 'mod11', 'mod1010', 'mod1110', 'code11c', 'code11ck', 'channelCode', 'itfMod10']
"""One wire value of CheckDigit."""


class PznKind:
    """The wire values of PznKind."""

    # PZN7: six information digits plus a modulo-11 check digit, the seven-digit form issued until 2012.
    PZN7: Final = 'pzn7'
    # PZN8: seven information digits plus a modulo-11 check digit, the eight-digit form issued since 2013.
    PZN8: Final = 'pzn8'


PznKindValue = Literal['pzn7', 'pzn8']
"""One wire value of PznKind."""


class PublicationKind:
    """The wire values of PublicationKind."""

    # ISBN-13: the thirteen-digit Bookland EAN-13 whose prefix is 978 or 979.
    ISBN13: Final = 'isbn13'
    # ISMN: the thirteen-digit EAN-13 whose registration group is 979-0 (ISO 10957).
    ISMN: Final = 'ismn'
    # ISSN: eight characters, built into an EAN-13 with the 977 prefix and a 00 publisher element.
    ISSN: Final = 'issn'


PublicationKindValue = Literal['isbn13', 'ismn', 'issn']
"""One wire value of PublicationKind."""


class BarcodeKind:
    """The wire values of BarcodeKind."""

    # QR Code.
    QR: Final = 'qr'
    # Code 128.
    CODE128: Final = 'code128'
    # EAN-13.
    EAN13: Final = 'ean13'
    # EAN-8.
    EAN8: Final = 'ean8'
    # UPC-A.
    UPC_A: Final = 'upcA'
    # Code 39.
    CODE39: Final = 'code39'
    # Data Matrix.
    DATA_MATRIX: Final = 'dataMatrix'
    # PDF417.
    PDF417: Final = 'pdf417'
    # Aztec Code.
    AZTEC: Final = 'aztec'
    # GS1-128.
    GS1128: Final = 'gs1_128'
    # ITF-14.
    ITF14: Final = 'itf14'
    # POSTNET.
    POSTNET: Final = 'postnet'
    # USPS Intelligent Mail Barcode.
    INTELLIGENT_MAIL: Final = 'intelligentMail'
    # Royal Mail 4-State Customer Code.
    ROYAL_MAIL4_STATE: Final = 'royalMail4State'
    # Australia Post barcode.
    AUSTRALIA_POST: Final = 'australiaPost'
    # Japan Post barcode.
    JAPAN_POST: Final = 'japanPost'
    # KIX postal barcode.
    KIX: Final = 'kix'
    # UPC-E: the zero-suppressed UPC-A, eight printed digits from six encoded ones.
    UPC_E: Final = 'upcE'
    # Code 93: nine-module characters with two modulo-47 check characters.
    CODE93: Final = 'code93'
    # Codabar (NW-7): four bars and three spaces, framed by two start/stop characters.
    CODABAR: Final = 'codabar'
    # EAN/UPC two-digit add-on: the supplementary symbol drawn beside an EAN or UPC one.
    EAN_UPC_ADDON2: Final = 'eanUpcAddon2'
    # EAN/UPC five-digit add-on: five data digits whose checksum rides on their parity.
    EAN_UPC_ADDON5: Final = 'eanUpcAddon5'
    # GS1 DataBar Omnidirectional (RSS-14): the paired-half symbol for a GTIN-14.
    GS1_DATA_BAR_OMNI: Final = 'gs1DataBarOmni'
    # GS1 DataBar Truncated: the omnidirectional row at thirteen modules of bar height.
    GS1_DATA_BAR_TRUNCATED: Final = 'gs1DataBarTruncated'
    # GS1 DataBar Stacked: the omnidirectional symbol split over two rows.
    GS1_DATA_BAR_STACKED: Final = 'gs1DataBarStacked'
    # GS1 DataBar Stacked Omnidirectional: two full-height rows, readable from any direction.
    GS1_DATA_BAR_STACKED_OMNI: Final = 'gs1DataBarStackedOmni'
    # GS1 DataBar Limited: the GTIN variant whose first digit must be 0 or 1.
    GS1_DATA_BAR_LIMITED: Final = 'gs1DataBarLimited'
    # GS1 DataBar Expanded: the variable-length symbol carrying a GTIN with additional element data.
    GS1_DATA_BAR_EXPANDED: Final = 'gs1DataBarExpanded'
    # GS1 DataBar Expanded Stacked: rows of four segments carrying the linear symbol's bit stream.
    GS1_DATA_BAR_EXPANDED_STACKED: Final = 'gs1DataBarExpandedStacked'
    # Micro QR Code (M1 to M4): one finder pattern and a single Reed-Solomon block.
    MICRO_QR: Final = 'microQr'
    # Pharmacode One-Track: binary bar widths read from the right.
    PHARMACODE_ONE_TRACK: Final = 'pharmacodeOneTrack'
    # Pharmacode Two-Track: base-three bar positions across an upper and a lower track.
    PHARMACODE_TWO_TRACK: Final = 'pharmacodeTwoTrack'
    # Standard 2 of 5 (Industrial 2 of 5): five bars per digit with two wide bars.
    STANDARD2_OF5: Final = 'standard2Of5'
    # Matrix 2 of 5: three bars per digit with two wide bars.
    MATRIX2_OF5: Final = 'matrix2Of5'
    # IATA 2 of 5: the airline-industry two-of-five symbol.
    IATA2_OF5: Final = 'iata2Of5'
    # Rectangular Micro QR Code (rMQR): ISO/IEC 23941, seven to seventeen rows.
    RMQR: Final = 'rmqr'
    # MSI Plessey: four bars and four spaces per digit, with an optional check-digit scheme.
    MSI_PLESSEY: Final = 'msiPlessey'
    # Datalogic 2 of 5: three bars and three spaces per digit, with its own start and stop.
    DATALOGIC2_OF5: Final = 'datalogic2Of5'
    # COOP 2 of 5: the COOP pattern set and its own start and stop.
    COOP2_OF5: Final = 'coop2Of5'
    # Code 11 (USD-8): digits and dashes, with an optional C or C and K check digit.
    CODE11: Final = 'code11'
    # UK Plessey: hexadecimal characters with a mandatory two-digit CRC pair.
    PLESSEY: Final = 'plessey'
    # Telepen: full ASCII with even parity per character and a mandatory modulo-127 check character.
    TELEPEN: Final = 'telepen'
    # Channel Code: two to seven digits in one of six channels, with optional modulo-23 check bars.
    CHANNEL_CODE: Final = 'channelCode'
    # BC412: SEMI T1-95's 35-character industrial code with a mandatory check character.
    BC412: Final = 'bc412'
    # USPS PLANET: the eleven- or thirteen-digit Confirm code, POSTNET's bars inverted with the same modulo-ten check.
    PLANET: Final = 'planet'
    # DAFT: a raw four-state bar stream, one bar per D, A, F or T character.
    DAFT: Final = 'daft'
    # Korea Post: a six-digit postcode in the 3-of-5 position code, with its modulo-ten check digit.
    KOREA_POST: Final = 'koreaPost'
    # Singapore Post 4-State: the six-digit postcode as RM4SCC, with its check character.
    SINGAPORE_POST: Final = 'singaporePost'
    # Flattermarken (collating marks): each digit places one bar one position further along a nine-position segment.
    FLATTERMARKEN: Final = 'flattermarken'
    # MicroPDF417: a compact PDF417 variant with one to four data columns and a fixed error-correction count per size.
    MICRO_PDF417: Final = 'microPdf417'
    # Compact PDF417: PDF417 with the right row indicators and stop pattern omitted.
    COMPACT_PDF417: Final = 'compactPdf417'
    # Aztec Runes: an eleven-by-eleven Aztec symbol carrying one value from 0 to 255.
    AZTEC_RUNES: Final = 'aztecRunes'
    # Code 16K: a stacked symbology with 2 to 16 rows of 81 modules and two modulo-107 check characters.
    CODE16_K: Final = 'code16K'
    # Code 49: a stacked symbology with 2 to 8 rows of 81 modules and three modulo-2401 check characters.
    CODE49: Final = 'code49'
    # Han Xin Code: an 84-version matrix symbology with four error-correction levels and a 13-codeword interleave.
    HAN_XIN: Final = 'hanXin'
    # Code One: eight square matrix versions A to H with an artifact pattern, risers and Reed-Solomon error correction.
    CODE_ONE: Final = 'codeOne'
    # Grid Matrix: thirteen square macro-module versions with five Reed-Solomon levels and a layer identifier.
    GRID_MATRIX: Final = 'gridMatrix'
    # GS1 Composite: a GS1-128 linear component above a CC-A, CC-B or CC-C 2D component.
    GS1_COMPOSITE: Final = 'gs1Composite'
    # DotCode: a grid of round data dots with four optional masks and GF(113) Reed-Solomon check words.
    DOT_CODE: Final = 'dotCode'
    # MaxiCode: a 30 by 33 grid of hexagonal modules around a bullseye, with structured carrier message modes.
    MAXI_CODE: Final = 'maxiCode'
    # Interleaved 2 of 5: digits encoded in pairs, one in five bars and one in five spaces, with any even length and an optional modulo-10 check digit.
    INTERLEAVED2_OF5: Final = 'interleaved2Of5'
    # Swiss QR Code: a QR Code at error-correction level M with SIX's black-and-white Swiss cross over its centre, as the Swiss QR-bill prints it.
    SWISS_QR: Final = 'swissQr'
    # GS1 Data Matrix: a Data Matrix whose first codeword is FNC1 and whose variable-length fields are FNC1-terminated.
    GS1_DATA_MATRIX: Final = 'gs1DataMatrix'
    # GS1 QR Code: a QR Code with FNC1 in the first position, carrying a GS1 element string.
    GS1_QR: Final = 'gs1Qr'


BarcodeKindValue = Literal['qr', 'code128', 'ean13', 'ean8', 'upcA', 'code39', 'dataMatrix', 'pdf417', 'aztec', 'gs1_128', 'itf14', 'postnet', 'intelligentMail', 'royalMail4State', 'australiaPost', 'japanPost', 'kix', 'upcE', 'code93', 'codabar', 'eanUpcAddon2', 'eanUpcAddon5', 'gs1DataBarOmni', 'gs1DataBarTruncated', 'gs1DataBarStacked', 'gs1DataBarStackedOmni', 'gs1DataBarLimited', 'gs1DataBarExpanded', 'gs1DataBarExpandedStacked', 'microQr', 'pharmacodeOneTrack', 'pharmacodeTwoTrack', 'standard2Of5', 'matrix2Of5', 'iata2Of5', 'rmqr', 'msiPlessey', 'datalogic2Of5', 'coop2Of5', 'code11', 'plessey', 'telepen', 'channelCode', 'bc412', 'planet', 'daft', 'koreaPost', 'singaporePost', 'flattermarken', 'microPdf417', 'compactPdf417', 'aztecRunes', 'code16K', 'code49', 'hanXin', 'codeOne', 'gridMatrix', 'gs1Composite', 'dotCode', 'maxiCode', 'interleaved2Of5', 'swissQr', 'gs1DataMatrix', 'gs1Qr']
"""One wire value of BarcodeKind."""


class PaymentQrKind:
    """The wire values of PaymentQrKind."""

    # SEPA Credit Transfer QR code (EPC069-12, "GiroCode"): beneficiary, IBAN, amount in euro and a remittance, read by the payer's banking app.
    EPC: Final = 'epc'


PaymentQrKindValue = Literal['epc']
"""One wire value of PaymentQrKind."""


class CompositeKind:
    """The wire values of CompositeKind."""

    # CC-A: the compact 2D component for a GS1-128 linear part.
    CC_A: Final = 'ccA'
    # CC-B: the MicroPDF417-based 2D component for a GS1-128 linear part.
    CC_B: Final = 'ccB'
    # CC-C: the PDF417-based 2D component, available only with a GS1-128 linear part.
    CC_C: Final = 'ccC'


CompositeKindValue = Literal['ccA', 'ccB', 'ccC']
"""One wire value of CompositeKind."""


class SwissQrReferenceType:
    """The wire values of SwissQrReferenceType."""

    # QR reference: 27 digits whose last is the modulo-10 recursive check digit; requires a QR-IBAN and CHF.
    QRR: Final = 'QRR'
    # Creditor Reference (ISO 11649): RF and two check digits, then up to 21 alphanumeric characters; requires an IBAN.
    SCOR: Final = 'SCOR'
    # No reference: the payment carries the unstructured message alone.
    NON: Final = 'NON'


SwissQrReferenceTypeValue = Literal['QRR', 'SCOR', 'NON']
"""One wire value of SwissQrReferenceType."""


class Gs1PrimaryKey:
    """The wire values of Gs1PrimaryKey."""

    # GTIN: the trade item's fourteen-digit Global Trade Item Number.
    GTIN: Final = '01'
    # ITIP: the fourteen-digit GTIN plus the piece count and total count of a trade item grouping.
    ITIP: Final = '8006'
    # GMN: the Global Model Number of a medical device model.
    GMN: Final = '8013'
    # CPID: the Component/Part Identifier of a component.
    CPID: Final = '8010'
    # Physical location GLN: the thirteen-digit Global Location Number of a place.
    GLN: Final = '414'
    # GLN of the invoicing party: thirteen digits, always followed by a payment reference number (8020).
    PAY_TO: Final = '415'
    # Party GLN: the thirteen-digit Global Location Number of a legal entity.
    PARTY_GLN: Final = '417'
    # GSRN of the provider: the eighteen-digit Global Service Relation Number of a service provider.
    GSRN_PROVIDER: Final = '8017'
    # GSRN of the recipient: the eighteen-digit Global Service Relation Number of a service recipient.
    GSRN_RECIPIENT: Final = '8018'
    # GCN: the thirteen-digit Global Coupon Number plus its optional serial component.
    GCN: Final = '255'
    # SSCC: the eighteen-digit Serial Shipping Container Code of a logistic unit.
    SSCC: Final = '00'
    # GDTI: the thirteen-digit Global Document Type Identifier plus its optional serial component.
    GDTI: Final = '253'
    # GINC: the Global Identification Number for Consignment.
    GINC: Final = '401'
    # GSIN: the seventeen-digit Global Shipment Identification Number.
    GSIN: Final = '402'
    # GRAI: the thirteen-digit Global Returnable Asset Identifier plus its optional serial component.
    GRAI: Final = '8003'
    # GIAI: the Global Individual Asset Identifier.
    GIAI: Final = '8004'


Gs1PrimaryKeyValue = Literal['01', '8006', '8013', '8010', '414', '415', '417', '8017', '8018', '255', '00', '253', '401', '402', '8003', '8004']
"""One wire value of Gs1PrimaryKey."""


class ExpressionNodeKind:
    """The wire values of ExpressionNodeKind."""

    # Literal expression node.
    LITERAL: Final = 'literal'
    # Data or report-context reference node.
    REFERENCE: Final = 'reference'
    # Built-in function call node.
    CALL: Final = 'call'
    # Unary operator node.
    UNARY: Final = 'unary'
    # Binary operator node.
    BINARY: Final = 'binary'
    # Conditional operator node.
    CONDITIONAL: Final = 'conditional'
    # Postfix property-access node.
    MEMBER: Final = 'member'
    # Postfix computed-index node.
    INDEX: Final = 'index'


ExpressionNodeKindValue = Literal['literal', 'reference', 'call', 'unary', 'binary', 'conditional', 'member', 'index']
"""One wire value of ExpressionNodeKind."""


class WatermarkKind:
    """The wire values of WatermarkKind."""

    # A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre.
    TEXT: Final = 'text'
    # An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page.
    IMAGE: Final = 'image'


WatermarkKindValue = Literal['text', 'image']
"""One wire value of WatermarkKind."""


class WatermarkPosition:
    """The wire values of WatermarkPosition."""

    # Drawn before the page's own content, so the content paints over it.
    BEHIND: Final = 'behind'
    # Drawn after the page's own content, so it paints over the content.
    FRONT: Final = 'front'


WatermarkPositionValue = Literal['behind', 'front']
"""One wire value of WatermarkPosition."""


class BindableProperty:
    """The wire values of BindableProperty."""

    # Ink colour (a text run, or a line/shape/path stroke).
    COLOR: Final = 'color'
    # Frame fill colour.
    BACKGROUND: Final = 'background'
    # Font family or font-resource id.
    FONT: Final = 'font'
    # Font size in points.
    SIZE: Final = 'size'
    # Bold weight.
    BOLD: Final = 'bold'
    # Italic style.
    ITALIC: Final = 'italic'
    # Underline.
    UNDERLINE: Final = 'underline'
    # Strike-through.
    STRIKETHROUGH: Final = 'strikethrough'
    # Horizontal alignment.
    ALIGN: Final = 'align'
    # Vertical alignment.
    VERTICAL_ALIGN: Final = 'verticalAlign'
    # Colour of every border side.
    BORDER_COLOR: Final = 'borderColor'
    # Stroke width of every border side.
    BORDER_WIDTH: Final = 'borderWidth'
    # Stroke pattern of every border side.
    BORDER_STYLE: Final = 'borderStyle'
    # Whether every border side is drawn.
    BORDER_VISIBLE: Final = 'borderVisible'
    # The name of the style to apply (DevExpress: Iif(..., 'styleA', 'styleB')).
    STYLE_NAME: Final = 'styleName'
    # The text of the bookmark (DevExpress XRControl.Bookmark is bindable).
    BOOKMARK: Final = 'bookmark'
    # The link target: a URL, or the name of an element when target is _self (DevExpress XRControl.NavigateUrl is bindable).
    NAVIGATE_URL: Final = 'navigateUrl'
    # The text a screen reader reads for the element (DevExpress XRControl.AccessibleDescription is bindable).
    ACCESSIBLE_DESCRIPTION: Final = 'accessibleDescription'


BindablePropertyValue = Literal['color', 'background', 'font', 'size', 'bold', 'italic', 'underline', 'strikethrough', 'align', 'verticalAlign', 'borderColor', 'borderWidth', 'borderStyle', 'borderVisible', 'styleName', 'bookmark', 'navigateUrl', 'accessibleDescription']
"""One wire value of BindableProperty."""


class SortOrder:
    """The wire values of SortOrder."""

    # Smallest first.
    ASCENDING: Final = 'ascending'
    # Largest first.
    DESCENDING: Final = 'descending'
    # Not sorted: the order the data arrived in. For a group, a new group opens wherever the key changes between adjacent rows.
    NONE: Final = 'none'


SortOrderValue = Literal['ascending', 'descending', 'none']
"""One wire value of SortOrder."""


class SummaryRunning:
    """The wire values of SummaryRunning."""

    # The summary covers the rows of the current group instance.
    GROUP: Final = 'group'
    # The summary covers the detail rows laid out on the current physical page.
    PAGE: Final = 'page'
    # The summary covers the rows of the whole report.
    REPORT: Final = 'report'
    # The rows of the table the cell belongs to, after its filter and sort; the region of a total row's cells (Phase 3 vocabulary, one entry appended).
    TABLE: Final = 'table'


SummaryRunningValue = Literal['group', 'page', 'report', 'table']
"""One wire value of SummaryRunning."""


class SortingSummaryFunction:
    """The wire values of SortingSummaryFunction."""

    # Total of the argument over the group's rows.
    SUM: Final = 'sum'
    # Mean of the argument over the group's rows.
    AVERAGE: Final = 'average'
    # Number of rows in the group (non-null values when ignoreNullValues is set).
    COUNT: Final = 'count'
    # Smallest value in the group.
    MIN: Final = 'min'
    # Largest value in the group.
    MAX: Final = 'max'
    # Middle value; the mean of the two middle values when the count is even.
    MEDIAN: Final = 'median'
    # Number of distinct values in the group.
    DISTINCT_COUNT: Final = 'distinctCount'
    # Sample variance of the group's values (divisor n - 1).
    VAR: Final = 'var'
    # Population variance of the group's values (divisor n).
    VAR_P: Final = 'varP'
    # Sample standard deviation: the square root of var.
    STD_DEV: Final = 'stdDev'
    # Population standard deviation: the square root of varP.
    STD_DEV_P: Final = 'stdDevP'
    # Mean of the group's distinct values.
    DISTINCT_AVERAGE: Final = 'distinctAverage'
    # Total of the group's distinct values.
    DISTINCT_SUM: Final = 'distinctSum'
    # Sample variance of the group's distinct values.
    DISTINCT_VAR: Final = 'distinctVar'
    # Population variance of the group's distinct values.
    DISTINCT_VAR_P: Final = 'distinctVarP'
    # Sample standard deviation of the group's distinct values.
    DISTINCT_STD_DEV: Final = 'distinctStdDev'
    # Population standard deviation of the group's distinct values.
    DISTINCT_STD_DEV_P: Final = 'distinctStdDevP'


SortingSummaryFunctionValue = Literal['sum', 'average', 'count', 'min', 'max', 'median', 'distinctCount', 'var', 'varP', 'stdDev', 'stdDevP', 'distinctAverage', 'distinctSum', 'distinctVar', 'distinctVarP', 'distinctStdDev', 'distinctStdDevP']
"""One wire value of SortingSummaryFunction."""


class ProcessDuplicatesMode:
    """The wire values of ProcessDuplicatesMode."""

    # Identical consecutive values print as they are.
    LEAVE: Final = 'leave'
    # A run of consecutive identical values prints once, in one frame spanning the run.
    MERGE: Final = 'merge'
    # Every value of a run after the first is left blank.
    SUPPRESS: Final = 'suppress'
    # Does what suppress does and then gives the blank space back: the element's height shrinks to nothing and the elements below it move up. Refused on an element that intersects another and in a vertical band (DevExpress: "this mode cannot be used for intersecting controls and vertical bands").
    SUPPRESS_AND_SHRINK: Final = 'suppressAndShrink'


ProcessDuplicatesModeValue = Literal['leave', 'merge', 'suppress', 'suppressAndShrink']
"""One wire value of ProcessDuplicatesMode."""


class ProcessDuplicatesTarget:
    """The wire values of ProcessDuplicatesTarget."""

    # The printed value is compared: a text's text, a barcode's encoded value, an image's asset id.
    VALUE: Final = 'value'
    # The element's tag expression is compared instead of the printed value.
    TAG: Final = 'tag'


ProcessDuplicatesTargetValue = Literal['value', 'tag']
"""One wire value of ProcessDuplicatesTarget."""


class ParameterType:
    """The wire values of ParameterType."""

    # Text.
    STRING: Final = 'string'
    # A finite number.
    NUMBER: Final = 'number'
    # True or false.
    BOOLEAN: Final = 'boolean'
    # A calendar date, YYYY-MM-DD, taken as UTC midnight.
    DATE: Final = 'date'
    # A time of day, HH:mm[:ss[.sss]], as milliseconds since midnight.
    TIME: Final = 'time'
    # An instant: epoch milliseconds or a strict ISO-8601 string.
    DATE_TIME: Final = 'dateTime'
    # A canonical 8-4-4-4-12 hexadecimal string, stored lower case.
    GUID: Final = 'guid'


ParameterTypeValue = Literal['string', 'number', 'boolean', 'date', 'time', 'dateTime', 'guid']
"""One wire value of ParameterType."""


class PrintOnPages:
    """The wire values of PrintOnPages."""

    # The band prints on every page.
    ALL_PAGES: Final = 'allPages'
    # The band is hidden on a page that contains the report header.
    NOT_WITH_REPORT_HEADER: Final = 'notWithReportHeader'
    # The band is hidden on a page that contains the report footer.
    NOT_WITH_REPORT_FOOTER: Final = 'notWithReportFooter'
    # The band is hidden on a page that contains the report header or the report footer.
    NOT_WITH_REPORT_HEADER_AND_REPORT_FOOTER: Final = 'notWithReportHeaderAndReportFooter'


PrintOnPagesValue = Literal['allPages', 'notWithReportHeader', 'notWithReportFooter', 'notWithReportHeaderAndReportFooter']
"""One wire value of PrintOnPages."""


class VerticalAnchor:
    """The wire values of VerticalAnchor."""

    # Not tied to the edges of its container.
    NONE: Final = 'none'
    # Keeps its distance to the top edge of its container.
    TOP: Final = 'top'
    # Keeps its distance to the bottom edge of its container: moves when the container grows or shrinks.
    BOTTOM: Final = 'bottom'
    # Keeps its distance to the top and bottom edges: stretches when the container grows or shrinks.
    BOTH: Final = 'both'


VerticalAnchorValue = Literal['none', 'top', 'bottom', 'both']
"""One wire value of VerticalAnchor."""


class HorizontalAnchor:
    """The wire values of HorizontalAnchor."""

    # Identical to left.
    NONE: Final = 'none'
    # Keeps its distance to the left edge of its container.
    LEFT: Final = 'left'
    # Keeps its distance to the right edge of its container.
    RIGHT: Final = 'right'
    # Keeps its distance to the left and right edges: widens or narrows with the container.
    BOTH: Final = 'both'


HorizontalAnchorValue = Literal['none', 'left', 'right', 'both']
"""One wire value of HorizontalAnchor."""


class MultiColumnMode:
    """The wire values of MultiColumnMode."""

    # Single column.
    NONE: Final = 'none'
    # The width of a column follows from columnCount and the page width.
    USE_COLUMN_COUNT: Final = 'useColumnCount'
    # The number of columns follows from columnWidth and the page width.
    USE_COLUMN_WIDTH: Final = 'useColumnWidth'


MultiColumnModeValue = Literal['none', 'useColumnCount', 'useColumnWidth']
"""One wire value of MultiColumnMode."""


class ColumnLayout:
    """The wire values of ColumnLayout."""

    # Rows fill the first column down the page, then the next column.
    DOWN_THEN_ACROSS: Final = 'downThenAcross'
    # Rows fill a line across the columns, then the next line.
    ACROSS_THEN_DOWN: Final = 'acrossThenDown'


ColumnLayoutValue = Literal['downThenAcross', 'acrossThenDown']
"""One wire value of ColumnLayout."""


class VerticalBandLayout:
    """The wire values of VerticalBandLayout."""

    # Records that do not fit across the page continue on the next page.
    ACROSS_ONLY: Final = 'acrossOnly'
    # Records that do not fit across the page continue on the same page, in a strip below the previous one.
    ACROSS_THEN_DOWN: Final = 'acrossThenDown'


VerticalBandLayoutValue = Literal['acrossOnly', 'acrossThenDown']
"""One wire value of VerticalBandLayout."""


class CheckState:
    """The wire values of CheckState."""

    # Empty box.
    UNCHECKED: Final = 'unchecked'
    # Box with a check mark.
    CHECKED: Final = 'checked'
    # Box with a shaded check mark: the state cannot be determined.
    INDETERMINATE: Final = 'indeterminate'


CheckStateValue = Literal['unchecked', 'checked', 'indeterminate']
"""One wire value of CheckState."""


class GlyphStyle:
    """The wire values of GlyphStyle."""

    # Plain square box.
    STANDARD_BOX1: Final = 'standardBox1'
    # Square box with a heavier frame.
    STANDARD_BOX2: Final = 'standardBox2'
    # Box with a tick for checked and a cross for unchecked.
    YES_NO_BOX: Final = 'yesNoBox'
    # Filled box with a tick or a cross.
    YES_NO_SOLID_BOX: Final = 'yesNoSolidBox'
    # A tick for checked and a cross for unchecked, without a box.
    YES_NO: Final = 'yesNo'
    # Round button with a dot when checked.
    RADIO_BUTTON: Final = 'radioButton'
    # A smiling face for checked, a neutral face for unchecked.
    SMILEY: Final = 'smiley'
    # Thumb up for checked, thumb down for unchecked.
    THUMB: Final = 'thumb'
    # A switch: knob right when checked, left when unchecked.
    TOGGLE: Final = 'toggle'
    # A filled star for checked, an outlined star for unchecked.
    STAR: Final = 'star'
    # A filled heart for checked, an outlined heart for unchecked.
    HEART: Final = 'heart'


GlyphStyleValue = Literal['standardBox1', 'standardBox2', 'yesNoBox', 'yesNoSolidBox', 'yesNo', 'radioButton', 'smiley', 'thumb', 'toggle', 'star', 'heart']
"""One wire value of GlyphStyle."""


class GlyphAlignment:
    """The wire values of GlyphAlignment."""

    # Glyph at the leading edge of the frame; the caption follows.
    START: Final = 'start'
    # Glyph centred; the caption goes below it.
    CENTER: Final = 'center'
    # Glyph at the trailing edge; the caption precedes it.
    END: Final = 'end'


GlyphAlignmentValue = Literal['start', 'center', 'end']
"""One wire value of GlyphAlignment."""


class CombSizeMode:
    """The wire values of CombSizeMode."""

    # The cell size is cellWidth by cellHeight, whatever the font.
    CUSTOM: Final = 'custom'
    # Both cell sizes follow the font.
    AUTO_SIZE: Final = 'autoSize'
    # The height follows the font; the width is cellWidth.
    AUTO_HEIGHT: Final = 'autoHeight'
    # The width follows the font; the height is cellHeight.
    AUTO_WIDTH: Final = 'autoWidth'


CombSizeModeValue = Literal['custom', 'autoSize', 'autoHeight', 'autoWidth']
"""One wire value of CombSizeMode."""


class SparklineKind:
    """The wire values of SparklineKind."""

    # A line through the points.
    LINE: Final = 'line'
    # A line with the area under it filled.
    AREA: Final = 'area'
    # One bar per point.
    BAR: Final = 'bar'
    # One equal bar per point, up for a positive value and down for a negative one.
    WIN_LOSS: Final = 'winLoss'


SparklineKindValue = Literal['line', 'area', 'bar', 'winLoss']
"""One wire value of SparklineKind."""


class CrossTabSummaryType:
    """The wire values of CrossTabSummaryType."""

    # The number of values.
    COUNT: Final = 'count'
    # The sum of the values.
    SUM: Final = 'sum'
    # The smallest value.
    MIN: Final = 'min'
    # The largest value.
    MAX: Final = 'max'
    # The mean of the values.
    AVERAGE: Final = 'average'
    # The sample standard deviation.
    STD_DEV: Final = 'stdDev'
    # The population standard deviation.
    STD_DEV_P: Final = 'stdDevP'
    # The sample variance.
    VAR: Final = 'var'
    # The population variance.
    VAR_P: Final = 'varP'
    # The number of distinct values.
    DISTINCT_COUNT: Final = 'distinctCount'
    # The middle value of the ordered values.
    MEDIAN: Final = 'median'
    # The value that appears most often; the first of the tied values to appear.
    MODE: Final = 'mode'


CrossTabSummaryTypeValue = Literal['count', 'sum', 'min', 'max', 'average', 'stdDev', 'stdDevP', 'var', 'varP', 'distinctCount', 'median', 'mode']
"""One wire value of CrossTabSummaryType."""


class CrossTabSummaryDisplay:
    """The wire values of CrossTabSummaryDisplay."""

    # The summary as calculated.
    DEFAULT: Final = 'default'
    # The difference from the previous value of the same field in the row.
    ABSOLUTE_VARIATION: Final = 'absoluteVariation'
    # The difference from the previous value of the same field in the row, as a fraction of that value.
    PERCENT_VARIATION: Final = 'percentVariation'
    # A data cell as a fraction of its column's total; a total cell as a fraction of the column grand total.
    PERCENT_OF_COLUMN: Final = 'percentOfColumn'
    # A data cell as a fraction of its row's total; a total cell as a fraction of the row grand total.
    PERCENT_OF_ROW: Final = 'percentOfRow'
    # As a fraction of the column grand total.
    PERCENT_OF_COLUMN_GRAND_TOTAL: Final = 'percentOfColumnGrandTotal'
    # As a fraction of the row grand total.
    PERCENT_OF_ROW_GRAND_TOTAL: Final = 'percentOfRowGrandTotal'
    # As a fraction of the grand total.
    PERCENT_OF_GRAND_TOTAL: Final = 'percentOfGrandTotal'
    # The rank in its column, the smallest value being 1.
    RANK_IN_COLUMN_SMALLEST_TO_LARGEST: Final = 'rankInColumnSmallestToLargest'
    # The rank in its row, the smallest value being 1.
    RANK_IN_ROW_SMALLEST_TO_LARGEST: Final = 'rankInRowSmallestToLargest'
    # The rank in its column, the largest value being 1.
    RANK_IN_COLUMN_LARGEST_TO_SMALLEST: Final = 'rankInColumnLargestToSmallest'
    # The rank in its row, the largest value being 1.
    RANK_IN_ROW_LARGEST_TO_SMALLEST: Final = 'rankInRowLargestToSmallest'
    # (cell value x grand total of grand totals) / (row grand total x column grand total).
    INDEX: Final = 'index'


CrossTabSummaryDisplayValue = Literal['default', 'absoluteVariation', 'percentVariation', 'percentOfColumn', 'percentOfRow', 'percentOfColumnGrandTotal', 'percentOfRowGrandTotal', 'percentOfGrandTotal', 'rankInColumnSmallestToLargest', 'rankInRowSmallestToLargest', 'rankInColumnLargestToSmallest', 'rankInRowLargestToSmallest', 'index']
"""One wire value of CrossTabSummaryDisplay."""


class CrossTabGroupInterval:
    """The wire values of CrossTabGroupInterval."""

    # Unique values.
    DEFAULT: Final = 'default'
    # The date part of an instant.
    DATE: Final = 'date'
    # Day of the month, 1 to 31.
    DATE_DAY: Final = 'dateDay'
    # Day of the week, named in the effective locale.
    DATE_DAY_OF_WEEK: Final = 'dateDayOfWeek'
    # Day of the year, 1 to 366.
    DATE_DAY_OF_YEAR: Final = 'dateDayOfYear'
    # Week of the month, 1 to 6.
    DATE_WEEK_OF_MONTH: Final = 'dateWeekOfMonth'
    # Week of the year, 1 to 53.
    DATE_WEEK_OF_YEAR: Final = 'dateWeekOfYear'
    # Month, named in the effective locale.
    DATE_MONTH: Final = 'dateMonth'
    # Quarter, 1 to 4.
    DATE_QUARTER: Final = 'dateQuarter'
    # Year.
    DATE_YEAR: Final = 'dateYear'
    # Full years elapsed up to the print instant, in groups of groupIntervalRange.
    YEAR_AGE: Final = 'yearAge'
    # Full months elapsed up to the print instant, in groups of groupIntervalRange.
    MONTH_AGE: Final = 'monthAge'
    # Full weeks elapsed up to the print instant, in groups of groupIntervalRange.
    WEEK_AGE: Final = 'weekAge'
    # Full days elapsed up to the print instant, in groups of groupIntervalRange.
    DAY_AGE: Final = 'dayAge'
    # The first character of the value.
    ALPHABETICAL: Final = 'alphabetical'
    # Intervals of groupIntervalRange.
    NUMERIC: Final = 'numeric'
    # Hour of the day, whatever the date.
    HOUR: Final = 'hour'
    # Minute of the hour, whatever the date.
    MINUTE: Final = 'minute'
    # Second of the minute, whatever the date.
    SECOND: Final = 'second'
    # Month and year.
    DATE_MONTH_YEAR: Final = 'dateMonthYear'
    # Quarter and year.
    DATE_QUARTER_YEAR: Final = 'dateQuarterYear'
    # The date with the hour.
    DATE_HOUR: Final = 'dateHour'


CrossTabGroupIntervalValue = Literal['default', 'date', 'dateDay', 'dateDayOfWeek', 'dateDayOfYear', 'dateWeekOfMonth', 'dateWeekOfYear', 'dateMonth', 'dateQuarter', 'dateYear', 'yearAge', 'monthAge', 'weekAge', 'dayAge', 'alphabetical', 'numeric', 'hour', 'minute', 'second', 'dateMonthYear', 'dateQuarterYear', 'dateHour']
"""One wire value of CrossTabGroupInterval."""


class CrossTabTotalHeaderPosition:
    """The wire values of CrossTabTotalHeaderPosition."""

    # In the row or column of the values the totals are calculated over.
    INNER: Final = 'inner'
    # Spanned across two rows or columns.
    OUTER: Final = 'outer'


CrossTabTotalHeaderPositionValue = Literal['inner', 'outer']
"""One wire value of CrossTabTotalHeaderPosition."""


class CrossTabTotalsPosition:
    """The wire values of CrossTabTotalsPosition."""

    # After the field values.
    AFTER_DATA: Final = 'afterData'
    # Before the field values.
    BEFORE_DATA: Final = 'beforeData'


CrossTabTotalsPositionValue = Literal['afterData', 'beforeData']
"""One wire value of CrossTabTotalsPosition."""


class CrossTabCornerHeader:
    """The wire values of CrossTabCornerHeader."""

    # The corner splits into columns and shows the row field headers.
    ROW_FIELD_NAMES: Final = 'rowFieldNames'
    # The corner splits into rows and shows the column field headers.
    COLUMN_FIELD_NAMES: Final = 'columnFieldNames'
    # The corner is empty.
    NONE: Final = 'none'


CrossTabCornerHeaderValue = Literal['rowFieldNames', 'columnFieldNames', 'none']
"""One wire value of CrossTabCornerHeader."""


class CrossTabDataFieldLayout:
    """The wire values of CrossTabDataFieldLayout."""

    # Data fields one after the other in a row; their headers are column headers.
    IN_ROW: Final = 'inRow'
    # Data fields one below the other; their headers are row headers.
    IN_COLUMN: Final = 'inColumn'


CrossTabDataFieldLayoutValue = Literal['inRow', 'inColumn']
"""One wire value of CrossTabDataFieldLayout."""


class CrossTabPrintLayout:
    """The wire values of CrossTabPrintLayout."""

    # Content wider than the frame continues on the next page.
    ACROSS_ONLY: Final = 'acrossOnly'
    # Content wider than the frame continues on the same page, below the previous content.
    ACROSS_THEN_DOWN: Final = 'acrossThenDown'


CrossTabPrintLayoutValue = Literal['acrossOnly', 'acrossThenDown']
"""One wire value of CrossTabPrintLayout."""


class CrossTabAutoWidth:
    """The wire values of CrossTabAutoWidth."""

    # The column keeps the declared width.
    NONE: Final = 'none'
    # The column widens to fit its content, never narrows.
    GROW_ONLY: Final = 'growOnly'
    # The column narrows to fit its content, never widens.
    SHRINK_ONLY: Final = 'shrinkOnly'
    # The column takes the width of its content.
    GROW_AND_SHRINK: Final = 'growAndShrink'


CrossTabAutoWidthValue = Literal['none', 'growOnly', 'shrinkOnly', 'growAndShrink']
"""One wire value of CrossTabAutoWidth."""


class PdfSignatureImage:
    """The wire values of PdfSignatureImage."""

    # The field shows a sample signature image.
    SHOW: Final = 'show'
    # The field shows no signature image.
    HIDE: Final = 'hide'
    # The field shows the certificate name in place of an image.
    SHOW_CERTIFICATE_NAME: Final = 'showCertificateName'


PdfSignatureImageValue = Literal['show', 'hide', 'showCertificateName']
"""One wire value of PdfSignatureImage."""


class PdfHashAlgorithm:
    """The wire values of PdfHashAlgorithm."""

    # SHA-256.
    SHA256: Final = 'sha256'
    # SHA-384.
    SHA384: Final = 'sha384'
    # SHA-512.
    SHA512: Final = 'sha512'


PdfHashAlgorithmValue = Literal['sha256', 'sha384', 'sha512']
"""One wire value of PdfHashAlgorithm."""


class PdfSignatureFormat:
    """The wire values of PdfSignatureFormat."""

    # A detached PKCS#7 (CMS) signature, sub-filter adbe.pkcs7.detached (ISO 32000-1, 12.8.3.3).
    PKCS7_DETACHED: Final = 'adbe.pkcs7.detached'
    # A detached CAdES signature, sub-filter ETSI.CAdES.detached: a PAdES baseline B-B signature (ETSI EN 319 142-1).
    CADES_DETACHED: Final = 'ETSI.CAdES.detached'


PdfSignatureFormatValue = Literal['adbe.pkcs7.detached', 'ETSI.CAdES.detached']
"""One wire value of PdfSignatureFormat."""


class QrErrorCorrection:
    """The wire values of QrErrorCorrection."""

    # The smallest symbol that holds the value, at the highest level that symbol allows (today's behaviour).
    AUTO: Final = 'auto'
    # Level L: 7 % of codewords can be restored.
    L: Final = 'l'
    # Level M: 15 % of codewords can be restored.
    M: Final = 'm'
    # Level Q: 25 % of codewords can be restored.
    Q: Final = 'q'
    # Level H: 30 % of codewords can be restored.
    H: Final = 'h'


QrErrorCorrectionValue = Literal['auto', 'l', 'm', 'q', 'h']
"""One wire value of QrErrorCorrection."""


class ChartDock:
    """The wire values of ChartDock."""

    # Docked to the top edge of the chart.
    TOP: Final = 'top'
    # Docked to the bottom edge.
    BOTTOM: Final = 'bottom'
    # Docked to the left edge.
    LEFT: Final = 'left'
    # Docked to the right edge.
    RIGHT: Final = 'right'


ChartDockValue = Literal['top', 'bottom', 'left', 'right']
"""One wire value of ChartDock."""


class ChartTitleAlignment:
    """The wire values of ChartTitleAlignment."""

    # Along the leading end of the edge it is docked to.
    START: Final = 'start'
    # Centred along the edge.
    CENTER: Final = 'center'
    # Along the trailing end.
    END: Final = 'end'


ChartTitleAlignmentValue = Literal['start', 'center', 'end']
"""One wire value of ChartTitleAlignment."""


class ChartPaletteName:
    """The wire values of ChartPaletteName."""

    # The engine's own six categorical hues, in the order a chart without a palette uses them.
    DEFAULT: Final = 'default'
    # Six blues, dark to light.
    BLUE: Final = 'blue'
    # Six greens, dark to light.
    GREEN: Final = 'green'
    # Six yellows, dark to light.
    YELLOW: Final = 'yellow'
    # Six oranges, dark to light.
    ORANGE: Final = 'orange'
    # Six reds, dark to light.
    RED: Final = 'red'
    # Six violets, dark to light.
    VIOLET: Final = 'violet'
    # Six steps from blue to green.
    BLUE_GREEN: Final = 'blueGreen'
    # Six steps from green to yellow.
    GREEN_YELLOW: Final = 'greenYellow'
    # Six steps from yellow to orange.
    YELLOW_ORANGE: Final = 'yellowOrange'
    # Six steps from orange to red.
    ORANGE_RED: Final = 'orangeRed'
    # Six steps from red to violet.
    RED_VIOLET: Final = 'redViolet'
    # Six grays, dark to light.
    GRAYSCALE: Final = 'grayscale'


ChartPaletteNameValue = Literal['default', 'blue', 'green', 'yellow', 'orange', 'red', 'violet', 'blueGreen', 'greenYellow', 'yellowOrange', 'orangeRed', 'redViolet', 'grayscale']
"""One wire value of ChartPaletteName."""


class AccessibleRole:
    """The wire values of AccessibleRole."""

    # The default meaning for the element's kind.
    DEFAULT: Final = 'default'
    # A level one heading (a text element).
    HEADING1: Final = 'heading1'
    # A level two heading (a text element).
    HEADING2: Final = 'heading2'
    # A level three heading (a text element).
    HEADING3: Final = 'heading3'
    # A level four heading (a text element).
    HEADING4: Final = 'heading4'
    # A level five heading (a text element).
    HEADING5: Final = 'heading5'
    # A level six heading (a text element).
    HEADING6: Final = 'heading6'
    # A table.
    TABLE: Final = 'table'
    # The header row of a table.
    TABLE_HEADER_ROW: Final = 'tableHeaderRow'
    # A header cell of a table.
    TABLE_HEADER_CELL: Final = 'tableHeaderCell'
    # Decoration: left out of the document structure, so a screen reader skips it.
    DECORATIVE: Final = 'decorative'
    # A figure that carries information: it needs a description.
    FIGURE: Final = 'figure'
    # A paragraph of text.
    PARAGRAPH: Final = 'paragraph'


AccessibleRoleValue = Literal['default', 'heading1', 'heading2', 'heading3', 'heading4', 'heading5', 'heading6', 'table', 'tableHeaderRow', 'tableHeaderCell', 'decorative', 'figure', 'paragraph']
"""One wire value of AccessibleRole."""


class FacturXSource:
    """The wire values of FacturXSource."""

    # The mapping object over the report data supplies the business-term model.
    MAPPING: Final = 'mapping'
    # The mapping object is already the canonical business-term model, read as literals.
    MODEL: Final = 'model'


FacturXSourceValue = Literal['mapping', 'model']
"""One wire value of FacturXSource."""


class FacturXProfile:
    """The wire values of FacturXProfile."""

    # EN 16931 (Factur-X 1.09.2 / ZUGFeRD 2.5.2): the complete EN 16931 business-term set. The default.
    EN16931: Final = 'en16931'
    # MINIMUM: header, seller, buyer and totals, no lines and no VAT breakdown. A template without invoice lines states BT-109 (and BT-110) itself; a template with lines is derived in full and projected onto the MINIMUM schema.
    MINIMUM: Final = 'minimum'
    # BASIC WL: MINIMUM plus the VAT breakdown, payment means and references, without invoice lines. A template without lines states BT-106, BT-109 and BG-23 itself; a template with lines is derived in full and projected onto the BASIC WL schema.
    BASIC_WL: Final = 'basicwl'
    # BASIC: BASIC WL plus the invoice lines; a business term the BASIC schema does not carry is left out of the XML.
    BASIC: Final = 'basic'
    # EXTENDED: the EN 16931 business terms inside the EXTENDED schema and guideline. The EXTENDED-only elements have no business term in the model and are not written.
    EXTENDED: Final = 'extended'
    # XRECHNUNG (ZUGFeRD): the EN 16931 content under the XRechnung 3.0 customization identifier, attached as xrechnung.xml.
    XRECHNUNG: Final = 'xrechnung'


FacturXProfileValue = Literal['en16931', 'minimum', 'basicwl', 'basic', 'extended', 'xrechnung']
"""One wire value of FacturXProfile."""


class Iso20022Message:
    """The wire values of Iso20022Message."""

    # pain.001.001.09: credit transfer initiation (EPC SCT 2025 rulebook for the sepa scheme, ISO 20022 only for generic).
    PAIN001: Final = 'pain001'
    # pain.008.001.08: direct debit initiation (EPC SDD Core and B2B 2025 rulebooks for the sepa scheme, ISO 20022 only for generic).
    PAIN008: Final = 'pain008'
    # camt.053.001.08: bank-to-customer account statement.
    CAMT053: Final = 'camt053'
    # camt.054.001.08: bank-to-customer debit/credit notification.
    CAMT054: Final = 'camt054'


Iso20022MessageValue = Literal['pain001', 'pain008', 'camt053', 'camt054']
"""One wire value of Iso20022Message."""


class FacturXCiiProfile:
    """The wire values of FacturXCiiProfile."""

    # The Factur-X EN 16931 profile schema (Factur-X_EN16931.xsd): a CII document may carry any number of ram:InvoiceReferencedDocument elements, one per BG-3 group and one for a document-level BT-25. The default.
    FACTUR_X: Final = 'facturx'
    # The CEN EN 16931 CII D16B SCRDM subset schema, whose ApplicableHeaderTradeSettlement admits one ram:InvoiceReferencedDocument: a document with more than one (BG-3 repeated, or BG-3 beside a document-level BT-25) is refused with EFACTURX_LIMIT and nothing is dropped.
    CEN_D16_B: Final = 'cend16b'


FacturXCiiProfileValue = Literal['facturx', 'cend16b']
"""One wire value of FacturXCiiProfile."""


class PdfACompatibility:
    """The wire values of PdfACompatibility."""

    # The document is not PDF/A.
    NONE: Final = 'none'
    # PDF/A-2a (ISO 19005-2, level A): tagged, with the logical structure the level requires.
    PDF_A2A: Final = 'pdfA2a'
    # PDF/A-2b (ISO 19005-2, level B): the visual appearance is preserved.
    PDF_A2B: Final = 'pdfA2b'
    # PDF/A-2u (ISO 19005-2, level U): level B plus a Unicode equivalent for all text.
    PDF_A2U: Final = 'pdfA2u'
    # PDF/A-3b (ISO 19005-3, level B): level B of part 3, which allows an associated file such as a Factur-X invoice.
    PDF_A3B: Final = 'pdfA3b'
    # PDF/A-1b (ISO 19005-1, level B): PDF 1.4, the visual appearance is preserved.
    PDF_A1B: Final = 'pdfA1b'
    # PDF/A-3a (ISO 19005-3, level A): tagged, with the logical structure the level requires, and embedded files allowed.
    PDF_A3A: Final = 'pdfA3a'
    # PDF/A-1a (ISO 19005-1, level A): PDF 1.4, tagged, with the Unicode and logical structure the level requires.
    PDF_A1A: Final = 'pdfA1a'
    # PDF/A-3u (ISO 19005-3, level U): level B plus a Unicode equivalent for all text, and embedded files allowed.
    PDF_A3U: Final = 'pdfA3u'
    # PDF/A-4 (ISO 19005-4): PDF 2.0, the base profile with no conformance level.
    PDF_A4: Final = 'pdfA4'
    # PDF/A-4f (ISO 19005-4, conformance F): PDF/A-4 with at least one embedded file.
    PDF_A4F: Final = 'pdfA4f'
    # PDF/A-4e (ISO 19005-4, conformance E): PDF/A-4 for engineering documents, with 3D and RichMedia allowed.
    PDF_A4E: Final = 'pdfA4e'


PdfACompatibilityValue = Literal['none', 'pdfA2a', 'pdfA2b', 'pdfA2u', 'pdfA3b', 'pdfA1b', 'pdfA3a', 'pdfA1a', 'pdfA3u', 'pdfA4', 'pdfA4f', 'pdfA4e']
"""One wire value of PdfACompatibility."""


class PdfUACompatibility:
    """The wire values of PdfUACompatibility."""

    # The document is not PDF/UA.
    NONE: Final = 'none'
    # PDF/UA-1 (ISO 14289-1, PDF 1.7): tagged, with the structure the standard requires.
    PDF_UA1: Final = 'pdfUA1'
    # PDF/UA-2 (ISO 14289-2, PDF 2.0): tagged, with the structure and reading order the standard requires.
    PDF_UA2: Final = 'pdfUA2'


PdfUACompatibilityValue = Literal['none', 'pdfUA1', 'pdfUA2']
"""One wire value of PdfUACompatibility."""


class PdfTransparencyHandling:
    """The wire values of PdfTransparencyHandling."""

    # Preserve transparency where the target profile permits it. Refuse a PDF/A-1 export that contains transparency.
    PRESERVE: Final = 'preserve'
    # Flatten each transparent paint range of a PDF/A-1 export to an opaque image, in paint order against its backdrop.
    FLATTEN: Final = 'flatten'


PdfTransparencyHandlingValue = Literal['preserve', 'flatten']
"""One wire value of PdfTransparencyHandling."""


class PdfAttachmentRelationship:
    """The wire values of PdfAttachmentRelationship."""

    # The embedded file is the source material of the document (`/Source`).
    SOURCE: Final = 'source'
    # The embedded file is data the document presents, such as a Factur-X XML (`/Data`).
    DATA: Final = 'data'
    # The embedded file is an alternative representation of the document (`/Alternative`).
    ALTERNATIVE: Final = 'alternative'
    # The embedded file supplements the document (`/Supplement`).
    SUPPLEMENT: Final = 'supplement'
    # The embedded file is an encrypted payload (PDF 2.0 `/EncryptedPayload`); PDF/A-4 and later only.
    ENCRYPTED_PAYLOAD: Final = 'encryptedPayload'
    # The embedded file is form data (PDF 2.0 `/FormData`); PDF/A-4 and later only.
    FORM_DATA: Final = 'formData'
    # The embedded file is a schema for the document (PDF 2.0 `/Schema`); PDF/A-4 and later only.
    SCHEMA: Final = 'schema'
    # The relationship is not stated (`/Unspecified`).
    UNSPECIFIED: Final = 'unspecified'


PdfAttachmentRelationshipValue = Literal['source', 'data', 'alternative', 'supplement', 'encryptedPayload', 'formData', 'schema', 'unspecified']
"""One wire value of PdfAttachmentRelationship."""


class PdfJpegImageQuality:
    """The wire values of PdfJpegImageQuality."""

    # The JPEG quality is the lowest (the PDF is the smallest).
    LOWEST: Final = 'lowest'
    # The JPEG quality is low (the PDF is small).
    LOW: Final = 'low'
    # The JPEG quality is medium (the PDF is medium).
    MEDIUM: Final = 'medium'
    # The JPEG quality is high (the PDF is large).
    HIGH: Final = 'high'
    # The JPEG quality is the highest (the PDF is the largest).
    HIGHEST: Final = 'highest'


PdfJpegImageQualityValue = Literal['lowest', 'low', 'medium', 'high', 'highest']
"""One wire value of PdfJpegImageQuality."""


class XlsxExportMode:
    """The wire values of XlsxExportMode."""

    # The document is one sheet of one workbook; page headers and footers are written once, at the start and at the end (DevExpress XlsxExportMode.SingleFile).
    SINGLE_FILE: Final = 'singleFile'
    # Each page is a sheet of its own in one workbook (DevExpress XlsxExportMode.SingleFilePageByPage).
    SINGLE_FILE_PAGE_BY_PAGE: Final = 'singleFilePageByPage'


XlsxExportModeValue = Literal['singleFile', 'singleFilePageByPage']
"""One wire value of XlsxExportMode."""


class XlsxTextExportMode:
    """The wire values of XlsxTextExportMode."""

    # A cell holds the typed value it prints: a number, a date or a boolean, with an Excel number format (DevExpress TextExportMode.Value).
    VALUE: Final = 'value'
    # A cell holds the text it prints, as a string (DevExpress TextExportMode.Text).
    TEXT: Final = 'text'


XlsxTextExportModeValue = Literal['value', 'text']
"""One wire value of XlsxTextExportMode."""


class OoxmlEncryptionType:
    """The wire values of OoxmlEncryptionType."""

    # Agile encryption, [MS-OFFCRYPTO] ECMA-376 Agile Encryption: AES-256-CBC, SHA-512 (DevExpress EncryptionType.Strong). The default.
    STRONG: Final = 'strong'
    # Standard encryption, [MS-OFFCRYPTO] ECMA-376 Standard Encryption, the Excel 2007 variant (DevExpress EncryptionType.Compatible).
    COMPATIBLE: Final = 'compatible'


OoxmlEncryptionTypeValue = Literal['strong', 'compatible']
"""One wire value of OoxmlEncryptionType."""


class HtmlExportMode:
    """The wire values of HtmlExportMode."""

    # Each page is drawn as a page: its real size, a page look (a backdrop, a border and a shadow around it) and print CSS at the real size.
    PAGED: Final = 'paged'
    # No page frame, so the content can be placed in the caller's own page: exact positions are kept, and the page headers and footers repeat as the PDF repeats them.
    FLAT: Final = 'flat'


HtmlExportModeValue = Literal['paged', 'flat']
"""One wire value of HtmlExportMode."""


class TabularLineEnding:
    """The wire values of TabularLineEnding."""

    # Rows end with a carriage return and a line feed (RFC 4180's CRLF).
    CRLF: Final = 'crlf'
    # Rows end with a line feed only.
    LF: Final = 'lf'


TabularLineEndingValue = Literal['crlf', 'lf']
"""One wire value of TabularLineEnding."""


class TabularQuote:
    """The wire values of TabularQuote."""

    # Quote a CSV field only when it holds a comma, a double quote, a carriage return or a line feed.
    MINIMAL: Final = 'minimal'
    # Quote every CSV field, whether or not it needs quoting.
    ALL: Final = 'all'


TabularQuoteValue = Literal['minimal', 'all']
"""One wire value of TabularQuote."""


class PeppolSource:
    """The wire values of PeppolSource."""

    # The business terms are built from exportOptions.peppol.mapping, evaluated over the report data (D-095 Q1).
    MAPPING: Final = 'mapping'
    # exportOptions.peppol.mapping is already the canonical BT/BG model: its keys are business-term identifiers and its values are literals or expressions (D-095 Q1).
    MODEL: Final = 'model'


PeppolSourceValue = Literal['mapping', 'model']
"""One wire value of PeppolSource."""


class PeppolCustomization:
    """The wire values of PeppolCustomization."""

    # Peppol BIS Billing 3.0 as UBL 2.1: the Peppol rules and the national rule sets apply.
    PEPPOL: Final = 'peppol'
    # XRechnung 3.0 as UBL 2.1 (customization urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0): the EN 16931 rules, the whitelisted Peppol rules and the BR-DE rules apply.
    XRECHNUNG_UBL: Final = 'xrechnung-ubl'
    # XRechnung 3.0 as UN/CEFACT CII D16B, the same rules as xrechnung-ubl; a preceding-invoice reference (BG-3) beyond the first is refused because the D16B CEN subset carries one.
    XRECHNUNG_CII: Final = 'xrechnung-cii'


PeppolCustomizationValue = Literal['peppol', 'xrechnung-ubl', 'xrechnung-cii']
"""One wire value of PeppolCustomization."""


class PaperKind:
    """The wire values of PaperKind."""

    # The size is stated by width and height.
    CUSTOM: Final = 'custom'
    # Letter paper (8.5 in. by 11 in.).
    LETTER: Final = 'letter'
    # Legal paper (8.5 in. by 14 in.).
    LEGAL: Final = 'legal'
    # A4 paper (210 mm by 297 mm).
    A4: Final = 'a4'
    # C paper (17 in. by 22 in.).
    CSHEET: Final = 'cSheet'
    # D paper (22 in. by 34 in.).
    DSHEET: Final = 'dSheet'
    # E paper (34 in. by 44 in.).
    ESHEET: Final = 'eSheet'
    # Tabloid paper (11 in. by 17 in.).
    TABLOID: Final = 'tabloid'
    # Ledger paper (17 in. by 11 in.).
    LEDGER: Final = 'ledger'
    # Statement paper (5.5 in. by 8.5 in.).
    STATEMENT: Final = 'statement'
    # Executive paper (7.25 in. by 10.5 in.).
    EXECUTIVE: Final = 'executive'
    # A3 paper (297 mm by 420 mm).
    A3: Final = 'a3'
    # A5 paper (148 mm by 210 mm).
    A5: Final = 'a5'
    # B4 paper (250 mm by 353 mm).
    B4: Final = 'b4'
    # B5 paper (176 mm by 250 mm).
    B5: Final = 'b5'
    # Folio paper (8.5 in. by 13 in.).
    FOLIO: Final = 'folio'
    # Quarto paper (215 mm by 275 mm).
    QUARTO: Final = 'quarto'
    # Standard paper (10 in. by 14 in.).
    STANDARD10X14: Final = 'standard10x14'
    # Standard paper (11 in. by 17 in.).
    STANDARD11X17: Final = 'standard11x17'
    # Note paper (8.5 in. by 11 in.).
    NOTE: Final = 'note'
    # #9 envelope (3.875 in. by 8.875 in.).
    NUMBER9_ENVELOPE: Final = 'number9Envelope'
    # #10 envelope (4.125 in. by 9.5 in.).
    NUMBER10_ENVELOPE: Final = 'number10Envelope'
    # #11 envelope (4.5 in. by 10.375 in.).
    NUMBER11_ENVELOPE: Final = 'number11Envelope'
    # #12 envelope (4.75 in. by 11 in.).
    NUMBER12_ENVELOPE: Final = 'number12Envelope'
    # #14 envelope (5 in. by 11.5 in.).
    NUMBER14_ENVELOPE: Final = 'number14Envelope'
    # DL envelope (110 mm by 220 mm).
    DLENVELOPE: Final = 'dlEnvelope'
    # C5 envelope (162 mm by 229 mm).
    C5_ENVELOPE: Final = 'c5Envelope'
    # C3 envelope (324 mm by 458 mm).
    C3_ENVELOPE: Final = 'c3Envelope'
    # C4 envelope (229 mm by 324 mm).
    C4_ENVELOPE: Final = 'c4Envelope'
    # C6 envelope (114 mm by 162 mm).
    C6_ENVELOPE: Final = 'c6Envelope'
    # C65 envelope (114 mm by 229 mm).
    C65_ENVELOPE: Final = 'c65Envelope'
    # B4 envelope (250 mm by 353 mm).
    B4_ENVELOPE: Final = 'b4Envelope'
    # B5 envelope (176 mm by 250 mm).
    B5_ENVELOPE: Final = 'b5Envelope'
    # B6 envelope (176 mm by 125 mm).
    B6_ENVELOPE: Final = 'b6Envelope'
    # Italy envelope (110 mm by 230 mm).
    ITALY_ENVELOPE: Final = 'italyEnvelope'
    # Monarch envelope (3.875 in. by 7.5 in.).
    MONARCH_ENVELOPE: Final = 'monarchEnvelope'
    # 6 3/4 envelope (3.625 in. by 6.5 in.).
    PERSONAL_ENVELOPE: Final = 'personalEnvelope'
    # US standard fanfold (14.875 in. by 11 in.).
    USSTANDARD_FANFOLD: Final = 'usStandardFanfold'
    # German standard fanfold (8.5 in. by 12 in.).
    GERMAN_STANDARD_FANFOLD: Final = 'germanStandardFanfold'
    # German legal fanfold (8.5 in. by 13 in.).
    GERMAN_LEGAL_FANFOLD: Final = 'germanLegalFanfold'
    # ISO B4 (250 mm by 353 mm).
    ISO_B4: Final = 'isoB4'
    # Japanese postcard (100 mm by 148 mm).
    JAPANESE_POSTCARD: Final = 'japanesePostcard'
    # Standard paper (9 in. by 11 in.).
    STANDARD9X11: Final = 'standard9x11'
    # Standard paper (10 in. by 11 in.).
    STANDARD10X11: Final = 'standard10x11'
    # Standard paper (15 in. by 11 in.).
    STANDARD15X11: Final = 'standard15x11'
    # Invitation envelope (220 mm by 220 mm).
    INVITE_ENVELOPE: Final = 'inviteEnvelope'
    # A2 paper (420 mm by 594 mm).
    A2: Final = 'a2'
    # Japanese double postcard (200 mm by 148 mm). Requires Windows NT 4.0 or later.
    JAPANESE_DOUBLE_POSTCARD: Final = 'japaneseDoublePostcard'
    # A6 paper (105 mm by 148 mm). Requires Windows NT 4.0 or later.
    A6: Final = 'a6'
    # JIS B6 paper (128 mm by 182 mm). Requires Windows NT 4.0 or later.
    B6_JIS: Final = 'b6Jis'
    # Standard paper (12 in. by 11 in.). Requires Windows NT 4.0 or later.
    STANDARD12X11: Final = 'standard12x11'
    # 16K paper (146 mm by 215 mm). Requires Windows NT 4.0 or later.
    PRC16_K: Final = 'prc16K'
    # 32K paper (97 mm by 151 mm). Requires Windows NT 4.0 or later.
    PRC32_K: Final = 'prc32K'
    # 32K big paper (97 mm by 151 mm). Requires Windows NT 4.0 or later.
    PRC32_KBIG: Final = 'prc32KBig'
    # PRC #1 envelope (102 mm by 165 mm).
    PRC_ENVELOPE_NUMBER1: Final = 'prcEnvelopeNumber1'
    # #2 envelope (102 mm by 176 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER2: Final = 'prcEnvelopeNumber2'
    # #3 envelope (125 mm by 176 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER3: Final = 'prcEnvelopeNumber3'
    # #4 envelope (110 mm by 208 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER4: Final = 'prcEnvelopeNumber4'
    # #5 envelope (110 mm by 220 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER5: Final = 'prcEnvelopeNumber5'
    # #6 envelope (120 mm by 230 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER6: Final = 'prcEnvelopeNumber6'
    # #7 envelope (160 mm by 230 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER7: Final = 'prcEnvelopeNumber7'
    # #8 envelope (120 mm by 309 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER8: Final = 'prcEnvelopeNumber8'
    # #9 envelope (229 mm by 324 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER9: Final = 'prcEnvelopeNumber9'
    # #10 envelope (324 mm by 458 mm). Requires Windows NT 4.0 or later.
    PRC_ENVELOPE_NUMBER10: Final = 'prcEnvelopeNumber10'


PaperKindValue = Literal['custom', 'letter', 'legal', 'a4', 'cSheet', 'dSheet', 'eSheet', 'tabloid', 'ledger', 'statement', 'executive', 'a3', 'a5', 'b4', 'b5', 'folio', 'quarto', 'standard10x14', 'standard11x17', 'note', 'number9Envelope', 'number10Envelope', 'number11Envelope', 'number12Envelope', 'number14Envelope', 'dlEnvelope', 'c5Envelope', 'c3Envelope', 'c4Envelope', 'c6Envelope', 'c65Envelope', 'b4Envelope', 'b5Envelope', 'b6Envelope', 'italyEnvelope', 'monarchEnvelope', 'personalEnvelope', 'usStandardFanfold', 'germanStandardFanfold', 'germanLegalFanfold', 'isoB4', 'japanesePostcard', 'standard9x11', 'standard10x11', 'standard15x11', 'inviteEnvelope', 'a2', 'japaneseDoublePostcard', 'a6', 'b6Jis', 'standard12x11', 'prc16K', 'prc32K', 'prc32KBig', 'prcEnvelopeNumber1', 'prcEnvelopeNumber2', 'prcEnvelopeNumber3', 'prcEnvelopeNumber4', 'prcEnvelopeNumber5', 'prcEnvelopeNumber6', 'prcEnvelopeNumber7', 'prcEnvelopeNumber8', 'prcEnvelopeNumber9', 'prcEnvelopeNumber10']
"""One wire value of PaperKind."""


class DiagnosticCode:
    """The wire values of DiagnosticCode."""

    # Template violates the report schema.
    TEMPLATE_SCHEMA: Final = 'ETEMPLATE_SCHEMA'
    # Expression syntax is invalid.
    EXPRESSION_SYNTAX: Final = 'EEXPR_SYNTAX'
    # Expression operand or argument type is invalid.
    EXPRESSION_TYPE: Final = 'EEXPR_TYPE'
    # Expression evaluation exceeded a limit.
    EXPRESSION_LIMIT: Final = 'EEXPR_LIMIT'
    # Asset or font resolution failed.
    ASSET_RESOLVE: Final = 'EASSET_RESOLVE'
    # Expression references an unknown function.
    EXPRESSION_UNKNOWN_FUNCTION: Final = 'EEXPR_UNKNOWN_FUNCTION'
    # Expression function arity is invalid.
    EXPRESSION_ARITY: Final = 'EEXPR_ARITY'
    # Expression indexing is invalid.
    EXPRESSION_INDEX: Final = 'EEXPR_INDEX'
    # JSON5 input is invalid.
    TEMPLATE_JSON5: Final = 'ETEMPLATE_JSON5'
    # Template migration failed.
    TEMPLATE_MIGRATION: Final = 'ETEMPLATE_MIGRATION'
    # Report pagination failed.
    PAGINATION: Final = 'EPAGINATION'
    # Asset resolution exceeded a limit.
    ASSET_LIMIT: Final = 'EASSET_LIMIT'
    # Render data violates a dataSchema.
    DATA_SCHEMA: Final = 'EDATA_SCHEMA'
    # Page string table exceeded the wire format's index width.
    RENDER_STRING_TABLE: Final = 'ERENDER_STRING_TABLE'
    # Element kind has no renderer.
    RENDER_UNSUPPORTED_ELEMENT: Final = 'ERENDER_UNSUPPORTED_ELEMENT'
    # Path element's pathData is not valid SVG path syntax.
    RENDER_PATH_DATA: Final = 'ERENDER_PATH_DATA'
    # One string exceeded the byte length a side-table row can express.
    RENDER_STRING_TOO_LONG: Final = 'ERENDER_STRING_TOO_LONG'
    # Image element named an asset the drawing backend did not adopt.
    RENDER_MISSING_ASSET: Final = 'ERENDER_MISSING_ASSET'
    # This build ships no drawing backend.
    SINK_UNAVAILABLE: Final = 'ESINK_UNAVAILABLE'
    # Drawing backend could not allocate the document's surface.
    SINK_SURFACE: Final = 'ESINK_SURFACE'
    # Drawing backend could not decode or hold an asset's bytes.
    SINK_BITMAP: Final = 'ESINK_BITMAP'
    # Drawing backend could not build a typeface from a resolved face.
    SINK_FONT: Final = 'ESINK_FONT'
    # Drawing backend refused the page's geometry.
    SINK_PAGE_GEOMETRY: Final = 'ESINK_PAGE_GEOMETRY'
    # Drawing backend could not replay the page's command buffer.
    SINK_PAGE_DRAW: Final = 'ESINK_PAGE_DRAW'
    # Drawing backend could not close and encode the document.
    SINK_DOCUMENT: Final = 'ESINK_DOCUMENT'
    # Drawing backend resolved no typeface for a text draw, so the document would carry no glyphs.
    SINK_NO_TYPEFACE: Final = 'ESINK_NO_TYPEFACE'
    # Element content does not fit its frame and the element did not ask to be clipped.
    RENDER_OVERFLOW: Final = 'ERENDER_OVERFLOW'
    # The engine could not measure a run's real advance because no typeface manager is available at all.
    RENDER_TYPEFACE_UNAVAILABLE: Final = 'ERENDER_TYPEFACE_UNAVAILABLE'
    # A Pie or Donut series declared a color, which a radial chart cannot honour: it colours one hue per slice, not per series.
    RENDER_SERIES_COLOR: Final = 'ERENDER_SERIES_COLOR'
    # A raster render asked for a page number the paginated document does not have.
    RENDER_PAGE_RANGE: Final = 'ERENDER_PAGE_RANGE'
    # Template content, or a render request, disagrees with the template's target profile: bands or colour on a label, a page that is not the declared media's size, a job asked for in another language.
    TEMPLATE_TARGET: Final = 'ETEMPLATE_TARGET'
    # The OOXML package could not be assembled: a ZIP entry the archive writer refused, an XML part that failed to build, or a part whose bytes exceed what the container can express. Named for the container rather than for Word, because the package writer is the part a spreadsheet emitter would share.
    OOXML_PACKAGE: Final = 'EOOXML_PACKAGE'
    # A laid-out item could not be expressed in WordprocessingML: a path whose command list is empty after parsing, a table with no columns, or a chart kind with no mapping.
    DOCX_ELEMENT: Final = 'EDOCX_ELEMENT'
    # A resolved face could not be embedded in a DOCX: the bytes are not an individual Open Font Structure face, or the obfuscation could not read the first 32 bytes because the face is shorter than that.
    DOCX_FONT_EMBED: Final = 'EDOCX_FONT_EMBED'
    # A resolved asset's media type reaches no DOCX media part: an SVG or a WebP for which the host published no PNG companion. It names the page, the element and the asset identifier.
    DOCX_ASSET_MEDIA_TYPE: Final = 'EDOCX_ASSET_MEDIA_TYPE'
    # Drawing backend could not shape a right-to-left or bidi text draw, so it refused the draw rather than paint the run unshaped.
    SINK_SHAPING: Final = 'ESINK_SHAPING'
    # A host-supplied style sheet is not a valid style sheet: a style is malformed, repeats an id, or a style of the merged sheet breaks a rule of the template's target.
    STYLE_SHEET: Final = 'ESTYLE_SHEET'
    # A render request's parameters do not satisfy the template's declaration: `parameters` is not an object, a member names no declared parameter (a misspelt name is refused, not ignored), a declared parameter with no default and no allowNull was not supplied, a null was supplied without allowNull, or a value does not coerce to its parameter's type.
    PARAMETER: Final = 'EPARAMETER'
    # A subreport element could not be printed: the report it references is not supplied or does not validate, it is not a report a subreport may be (one paper page that declares no page header, no page footer and no page-level element, no vertical band, and reads no pagination), it names a report already being printed or sits deeper than the subreport depth limit, or the render would instantiate more subreports than the instance limit allows. Reported at the subreport element.
    SUBREPORT_RESOLVE: Final = 'ESUBREPORT_RESOLVE'
    # A pdfContent element could not be printed: the PDF it names is not a PDF document, is encrypted, is damaged past what the reader can follow, uses a construct the importer does not read, holds more objects or pages than the render limits allow, has no page its pageRange selects, selects more than one page while embed is true, or is printed into a PDF/A export whose profile does not carry the imported document's own PDF/A identification (or the document states none). Reported at the pdfContent element.
    PDF_CONTENT: Final = 'EPDF_CONTENT'
    # The document could not be signed, or a signing request could not be honoured: the certificate or the private key of the request's `signing` is not a PEM the engine can read, the key is encrypted and the passphrase is absent or wrong, the key does not belong to the certificate, the signature does not fit the space reserved for it, this build ships no signing library, or the render is not a PDF (an image, a label or a DOCX cannot carry a signature). Reported without a pointer: the request, not a template node, is at fault.
    PDF_SIGNATURE: Final = 'EPDF_SIGNATURE'
    # A render request's export options are not valid export options: a member is malformed or unknown, or the template with the request's options merged in breaks a rule of the export options (the pointer names the member of the request, under /exportOptions).
    EXPORT_OPTIONS: Final = 'EEXPORT_OPTIONS'
    # A workbook would exceed a limit Excel publishes: a sheet of more than 1,048,576 rows or 16,384 columns, or a cell of more than 32,767 characters. It names the limit and the sheet; nothing is truncated.
    XLSX_LIMIT: Final = 'EXLSX_LIMIT'
    # The laid-out document could not be expressed in SpreadsheetML: a drawing element the scene builder cannot express (an element kind it refuses, an asset media type it cannot carry, a typeface or text shaping it cannot get, a text layout that is incomplete, a vocabulary value it does not know), a floating text box the drawing part cannot carry, a font name or number format code a cell cannot carry, a document with no pages, a page selection the document lacks or that is not ascending, a frame that is not finite or has a negative size, an item with no element, or a sheet name that cannot be made. Where a sheet is at fault it names the sheet by the page it starts at.
    XLSX_ELEMENT: Final = 'EXLSX_ELEMENT'
    # A render request's password cannot protect the document: it is empty, it is longer than 255 Unicode code points (MS-OFFCRYPTO), it is not well-formed UTF-8 (a JavaScript string holding a lone surrogate arrives as such bytes), `encryptionType` is given without a password, or the format cannot carry a password (only an XLSX can). Reported without a pointer: the request, not a template node, is at fault. The detail never holds the password.
    OOXML_PASSWORD: Final = 'EOOXML_PASSWORD'
    # The password-protected package could not be produced: the cryptographic library failed, or the compound-file container could not hold the encrypted package. Reported without a pointer. The detail never holds the password.
    OOXML_ENCRYPTION: Final = 'EOOXML_ENCRYPTION'
    # The laid-out document could not be expressed as HTML: a pdfContent item (another document's page is not drawn), a canvas opcode outside the translated set, or a colour kind other than a plain colour. A link whose address the writer's URL check refuses is dropped, not an error.
    HTML_ELEMENT: Final = 'EHTML_ELEMENT'
    # A resolved face could not be embedded in an HTML file: the backend has no bytes for it, it does not subset or the subset does not verify, it is not a single face, or one of its ascender or descender metrics exceeds the bound the baseline construction needs. It names the face.
    HTML_FONT_EMBED: Final = 'EHTML_FONT_EMBED'
    # A resolved face's OS/2 fsType forbids embedding it in a web page: restricted-license embedding is set, or bitmap-only embedding is. It names the face; there is no bypass.
    HTML_FONT_LICENSE: Final = 'EHTML_FONT_LICENSE'
    # An HTML file would exceed a limit of this engine: the finished file is over MAX_HTML_OUTPUT_BYTES, or one data URI (an image or an embedded face) is over MAX_HTML_DATA_URI_BYTES. It names the limit and, for a data URI, the asset or face; nothing is truncated or re-encoded.
    HTML_LIMIT: Final = 'EHTML_LIMIT'
    # A receipt would be longer than its target's maxLengthMm: the laid-out strip is taller than the limit, and the job is refused rather than cut short. Reported at the target, with the strip's length and the limit in the detail.
    RECEIPT_LENGTH: Final = 'ERECEIPT_LENGTH'
    # A receipt prints text in one of the printer's own fonts (font: "printer:A" or "printer:B") and a character of that text is not in the target's code page. The page cannot encode it, and the job is refused rather than printing a substitute. Reported at /target/codePage, the member to change, with the element or table column that holds the text, the character (U+XXXX) and the code page in the detail; choose another codePage on the target, or draw the text as dots by using a font family instead of a printer font.
    RECEIPT_CHARSET: Final = 'ERECEIPT_CHARSET'
    # A barcode element's payment object could not be turned into a payload: a required field is empty, the IBAN fails its length or MOD 97-10 check, the amount is not a decimal euro amount with at most two decimals within 0.01 to 999999999.99, the BIC is missing where EPC069-12 makes it mandatory, the reference is not a valid ISO 11649 RF Creditor Reference or Belgian structured communication, a field is over its length, or the payload is over 331 bytes. Reported at the failing member of the payment object; the detail sentence says which rule.
    PAYMENT_QR: Final = 'EPAYMENT_QR'
    # A block the engine needed could not be allocated, so the document was refused rather than truncated.
    OUT_OF_MEMORY: Final = 'EREPORT_OUT_OF_MEMORY'
    # A barcode element's vin object could not be turned into a payload: the number is not exactly 17 characters, it holds a character outside the VIN alphabet (the capital letters and digits, never I, O or Q), or requireCheckDigit is set and position 9 is not the ISO 3779 check character. Reported at the failing member of the vin object; the detail sentence says which rule.
    VIN: Final = 'EVIN'
    # A barcode element's publication object could not be turned into a payload: the number is not the character count of its form, it holds a character outside the digits (or an ISSN's X), an ISBN does not start with 978 or 979, an ISMN with 9790, a check digit disagrees with the EAN-13 or ISSN rule, or the ISBN range message defines no registration group or registrant range for the number. Reported at the failing member of the publication object; the detail sentence says which rule.
    PUBLICATION: Final = 'EPUBLICATION'
    # A barcode element's pzn object could not be turned into a payload: the number is not the digit count of the chosen PZN form, it holds a character that is not a digit, it carries a check digit that disagrees with the modulo-11 rule, or the rule leaves a remainder of 10, which IFA never issues. Reported at the failing member of the pzn object; the detail sentence says which rule.
    PZN: Final = 'EPZN'
    # A barcode element's identcode or leitcode object could not be turned into a payload: the number is not the digit count of its form (eleven for an Identcode, thirteen for a Leitcode, each with or without its check digit), it holds a character that is not a digit, or its check digit disagrees with the modulo-10 rule. Reported at the number member of the failed object; the detail sentence says which rule.
    DEUTSCHE_POST: Final = 'EDEUTSCHE_POST'
    # A barcode element's sscc object could not be turned into a payload: the number is not the seventeen allocated digits (or eighteen with its check digit), it holds a character that is not a digit, or its check digit disagrees with the GS1 modulo-10 rule. Reported at the number member of the sscc object; the detail sentence says which rule.
    SSCC: Final = 'ESSCC'
    # A barcode element's cepnet object could not be turned into a payload: the number is not the eight CEP digits (or nine with its check digit), it holds a character that is not a digit, or its check digit disagrees with the Correios modulo-10 rule. Reported at the number member of the cepnet object; the detail sentence says which rule.
    CEPNET: Final = 'ECEPNET'
    # A Code 39 element's fullAscii text could not be turned into a Code 39 Extended payload: it holds a byte outside the 128 ASCII characters the extension defines. Reported at the fullAscii member of the element; the detail sentence says the rule.
    CODE39_EXTENDED: Final = 'ECODE39EXT'
    # A Code 93 element's fullAscii text could not be turned into a Code 93 Extended payload: it holds a byte outside the 128 ASCII characters the extension defines. Reported at the fullAscii member of the element; the detail sentence says the rule.
    CODE93_EXTENDED: Final = 'ECODE93EXT'
    # A barcode element's hibc object could not be turned into a HIBC Primary Data Structure: the LIC is not four characters, its first is not a capital letter, or a later one is not alphanumeric; the PCN is empty, longer than eighteen characters, or holds something other than capital letters and digits; or the U/M is not exactly one digit. Reported at the failing member of the hibc object; the detail sentence says which rule.
    HIBC: Final = 'EHIBC'
    # A barcode element's gs1DigitalLink object could not be turned into a GS1 Digital Link URI: the base URL is not an HTTPS origin, the element string is malformed, it has no AI 01, its GTIN's check digit is wrong, or an AI appears twice. Reported at the failing member of the gs1DigitalLink object; the detail sentence says which rule.
    GS1_DIGITAL_LINK: Final = 'EGS1DL'
    # A barcode element's postpac object could not be turned into a Swiss Post item barcode: the franking licence is not exactly eight digits, or the item number is not exactly eight digits or is the unused 00000000. Reported at the failing member of the postpac object; the detail sentence says which rule.
    POST_PAC: Final = 'EPOSTPAC'
    # A barcode element's swissQrBill object could not be turned into a Swiss Payments Code payload: the IBAN is not a CH or LI IBAN with a good MOD 97-10 check, a required creditor or debtor address field is empty or over its length, the country is not an ISO 3166-1 alpha-2 code, the amount is not a decimal from 0.00 to 999999999.99 with two decimals, the currency is neither CHF nor EUR, the reference type does not match the account (QRR needs a QR-IBAN and CHF, SCOR needs an IBAN, NON carries no reference), the QR reference is not 27 digits with a good modulo-10 recursive check, the Creditor Reference is not ISO 11649, a text field holds a character outside the QR-bill's Latin set or is over its length, or the finished payload is over 997 bytes. Reported at the failing member of the swissQrBill object; the detail sentence says which rule.
    SWISS_QR_BILL: Final = 'ESWISSQR'
    # A Peppol export's mapping is not an object, names a term the SSoT does not know, names a fixed term the engine owns (BT-23 or BT-24), opens a repeated group without a source, or holds a member whose shape the mapping grammar does not admit. Reported at the offending member under /exportOptions/peppol/mapping; the detail sentence says which rule.
    PEPPOL_MAPPING: Final = 'EPEPPOL_MAPPING'
    # A Peppol mapping or the derived document is missing a mandatory business term or group, or a mandatory member of a group it opened. Reported with the missing BT-/BG- identifier as the term and the pinned rule identifier in the detail.
    PEPPOL_MANDATORY: Final = 'EPEPPOL_MANDATORY'
    # A Peppol amount the data supplied disagrees with the amount the engine derived from the line, allowance, charge or VAT values, or an arithmetic rule (R040, R046, BR-CO-10 and the other totals) failed. The detail names the supplied and computed exact decimals.
    PEPPOL_ARITHMETIC: Final = 'EPEPPOL_ARITHMETIC'
    # A Peppol cross-field business rule failed: a VAT category family, a document or line period, an allowance or charge shape, a payment instruction, or a preceding-invoice reference. The term names the BT-/BG- identifier and the detail the pinned rule identifier and sentence.
    PEPPOL_RULE: Final = 'EPEPPOL_RULE'
    # A mapped Peppol value has the wrong shape or spelling: an empty string, an array or object where a scalar is required, a date that is not YYYY-MM-DD, a code outside its list, a number with more than fifteen significant digits, or text outside the XML character set. Reported at the term's mapping member.
    PEPPOL_VALUE: Final = 'EPEPPOL_VALUE'
    # A Peppol model limit was exceeded: more invoice lines, allowance groups, VAT breakdowns or document bytes than the engine bounds admit. Nothing is truncated; the detail names the limit.
    PEPPOL_LIMIT: Final = 'EPEPPOL_LIMIT'
    # embedPdf requested a PDF rendition that the report renderer refused, or the attachment's file name, description or base64 payload could not be formed. The detail carries the renderer's own diagnostic code or the offending name.
    PEPPOL_ATTACHMENT: Final = 'EPEPPOL_ATTACHMENT'
    # A PDF/A conformance level the document cannot meet: an impossible combination of level and structure, or a level that contradicts the attachment the file carries. Reported before composition; nothing is written with a conformance claim it does not meet.
    PDF_ACONFORMANCE: Final = 'EPDF_A_CONFORMANCE'
    # An embedded file specification is invalid: its name is empty or repeated, its MIME type is empty, or its relationship is not one PDF/A-3 allows. Reported with the offending attachment name.
    PDF_EMBEDDED_FILE: Final = 'EPDF_EMBEDDED_FILE'
    # The embedded files exceed a PDF limit: more than MAX_PDF_EMBEDDED_FILES, one file over MAX_PDF_EMBEDDED_FILE_BYTES, or their total over MAX_PDF_EMBEDDED_TOTAL_BYTES. Nothing is truncated.
    PDF_EMBEDDED_LIMIT: Final = 'EPDF_EMBEDDED_LIMIT'
    # A Factur-X mapping is not an object, names a term the SSoT does not know, names a fixed term the engine owns, opens a repeated group without a source, or holds a member whose shape the mapping grammar does not admit. Reported under /exportOptions/facturX/mapping; the detail says which rule.
    FACTUR_XMAPPING: Final = 'EFACTURX_MAPPING'
    # The Factur-X profile cannot carry the invoice: an element its schema requires has no source in the business-term model.
    FACTUR_XPROFILE: Final = 'EFACTURX_PROFILE'
    # A Factur-X request fixes exportOptions.pdf.pdfACompatibility at a level other than pdfA3b, or the template cannot be carried as PDF/A-3b. The format supplies pdfA3b and never writes a different claim.
    FACTUR_XCONFORMANCE: Final = 'EFACTURX_CONFORMANCE'
    # The Factur-X CII D22B document could not be written: a business term has no CII path or a group is not one CII admits, or the derivation or EN 16931 validation stage refused the document. Reported with the term and, when the stage has one, its rule.
    FACTUR_XCII: Final = 'EFACTURX_CII'
    # The PDF rendition failed, the factur-x.xml attachment could not be formed, or its relationship, MIME type or name is invalid. The detail carries the renderer code or the offending name.
    FACTUR_XATTACHMENT: Final = 'EFACTURX_ATTACHMENT'
    # A Factur-X limit was exceeded: the CII XML is over MAX_FACTURX_XML_BYTES, or the derivation stage refused a model over a Peppol model limit (lines, allowances and charges, VAT breakdowns, decimal size). A PDF embedded-file limit arrives as EFACTURX_ATTACHMENT with (EPDF_EMBEDDED_LIMIT) in the detail. Nothing is truncated.
    FACTUR_XLIMIT: Final = 'EFACTURX_LIMIT'
    # A tabular export names no table, names one the laid-out document does not contain, names an element that is not a table or a cross-tab (which is a matrix, not a record set), names a table with no columns, or names an id that more than one element of the template and its subreports carries, so the projection would be ambiguous; or a JSON value cannot be represented (NaN or an infinity, a string that is not well-formed UTF-8, a value nested deeper than the serializer allows).
    TABULAR_SOURCE: Final = 'ETABULAR_SOURCE'
    # A tabular export would exceed a limit of this engine: the selected table has more than MAX_TABULAR_COLUMNS columns or more than MAX_TABULAR_ROWS data, header and total rows, a cell is longer than MAX_TABULAR_CELL_BYTES, or the finished file is over MAX_TABULAR_OUTPUT_BYTES. Nothing is truncated.
    TABULAR_LIMIT: Final = 'ETABULAR_LIMIT'
    # A tab-separated cell contains a tab, a carriage return or a line feed. TSV is unquoted, so the character cannot be represented without changing the row; the render is refused rather than silently corrupting the table.
    CSV_CELL: Final = 'ECSV_CELL'
    # The exportOptions.tabular block states a member that does not apply to the requested delimited format: quote on TSV or JSON, nullText, lineEnding, bom or formulaGuard on JSON, header on JSON, or typedValues or pretty on CSV or TSV.
    CSV_FORMAT: Final = 'ECSV_FORMAT'
    # A JSON tabular export cannot name its columns as object members: a column id is empty, or two columns of the selected table have the same id.
    JSON_COLUMN: Final = 'EJSON_COLUMN'
    # A PDF export cannot be made to conform to the profile its export options name: this build does not write that profile yet, or the document holds a construct the profile forbids and the export asked to refuse it. Reported before anything is written; the detail names the profile or the construct.
    PDF_CONFORMANCE: Final = 'EPDF_CONFORMANCE'
    # An ISO 20022 mapping is missing, is not an object, names a member the message does not have, or holds a member whose shape the mapping grammar does not admit (a group without a source, a value that is neither a string nor a number). Reported under /exportOptions/iso20022/mapping; the detail says which rule.
    ISO20022_MAPPING: Final = 'EISO20022_MAPPING'
    # The payment data breaks a rule of the message: a mandatory value is absent, a value has the wrong format, length, character set or code, or a cross-field rule failed (an amount outside 0.01 to 999999999.99 EUR, an invalid IBAN, BIC, RF reference or creditor identifier, a mandate without its signing date, a structured and an unstructured remittance together). The pointer names the offending member; nothing is written.
    ISO20022_VALUE: Final = 'EISO20022_VALUE'
    # An ISO 20022 limit was exceeded: the written message is over its byte limit or a control sum exceeds the decimal budget. Nothing is truncated.
    ISO20022_LIMIT: Final = 'EISO20022_LIMIT'


DiagnosticCodeValue = Literal['ETEMPLATE_SCHEMA', 'EEXPR_SYNTAX', 'EEXPR_TYPE', 'EEXPR_LIMIT', 'EASSET_RESOLVE', 'EEXPR_UNKNOWN_FUNCTION', 'EEXPR_ARITY', 'EEXPR_INDEX', 'ETEMPLATE_JSON5', 'ETEMPLATE_MIGRATION', 'EPAGINATION', 'EASSET_LIMIT', 'EDATA_SCHEMA', 'ERENDER_STRING_TABLE', 'ERENDER_UNSUPPORTED_ELEMENT', 'ERENDER_PATH_DATA', 'ERENDER_STRING_TOO_LONG', 'ERENDER_MISSING_ASSET', 'ESINK_UNAVAILABLE', 'ESINK_SURFACE', 'ESINK_BITMAP', 'ESINK_FONT', 'ESINK_PAGE_GEOMETRY', 'ESINK_PAGE_DRAW', 'ESINK_DOCUMENT', 'ESINK_NO_TYPEFACE', 'ERENDER_OVERFLOW', 'ERENDER_TYPEFACE_UNAVAILABLE', 'ERENDER_SERIES_COLOR', 'ERENDER_PAGE_RANGE', 'ETEMPLATE_TARGET', 'EOOXML_PACKAGE', 'EDOCX_ELEMENT', 'EDOCX_FONT_EMBED', 'EDOCX_ASSET_MEDIA_TYPE', 'ESINK_SHAPING', 'ESTYLE_SHEET', 'EPARAMETER', 'ESUBREPORT_RESOLVE', 'EPDF_CONTENT', 'EPDF_SIGNATURE', 'EEXPORT_OPTIONS', 'EXLSX_LIMIT', 'EXLSX_ELEMENT', 'EOOXML_PASSWORD', 'EOOXML_ENCRYPTION', 'EHTML_ELEMENT', 'EHTML_FONT_EMBED', 'EHTML_FONT_LICENSE', 'EHTML_LIMIT', 'ERECEIPT_LENGTH', 'ERECEIPT_CHARSET', 'EPAYMENT_QR', 'EREPORT_OUT_OF_MEMORY', 'EVIN', 'EPUBLICATION', 'EPZN', 'EDEUTSCHE_POST', 'ESSCC', 'ECEPNET', 'ECODE39EXT', 'ECODE93EXT', 'EHIBC', 'EGS1DL', 'EPOSTPAC', 'ESWISSQR', 'EPEPPOL_MAPPING', 'EPEPPOL_MANDATORY', 'EPEPPOL_ARITHMETIC', 'EPEPPOL_RULE', 'EPEPPOL_VALUE', 'EPEPPOL_LIMIT', 'EPEPPOL_ATTACHMENT', 'EPDF_A_CONFORMANCE', 'EPDF_EMBEDDED_FILE', 'EPDF_EMBEDDED_LIMIT', 'EFACTURX_MAPPING', 'EFACTURX_PROFILE', 'EFACTURX_CONFORMANCE', 'EFACTURX_CII', 'EFACTURX_ATTACHMENT', 'EFACTURX_LIMIT', 'ETABULAR_SOURCE', 'ETABULAR_LIMIT', 'ECSV_CELL', 'ECSV_FORMAT', 'EJSON_COLUMN', 'EPDF_CONFORMANCE', 'EISO20022_MAPPING', 'EISO20022_VALUE', 'EISO20022_LIMIT']
"""One wire value of DiagnosticCode."""
