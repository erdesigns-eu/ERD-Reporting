<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output El.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** One helper per ElementKind value: `El::text([...])`. */
final class El
{
    /**
     * Plain or data-bound text element.
     *
     * @param array<string, mixed> $init The members of the text element.
     */
    public static function text(array $init = []): TextElementDraft
    {
        return new TextElementDraft($init);
    }

    /**
     * Structured rich-text span element.
     *
     * @param array<string, mixed> $init The members of the richText element.
     */
    public static function richText(array $init = []): RichTextElementDraft
    {
        return new RichTextElementDraft($init);
    }

    /**
     * Image asset element.
     *
     * @param array<string, mixed> $init The members of the image element.
     */
    public static function image(array $init = []): ImageElementDraft
    {
        return new ImageElementDraft($init);
    }

    /**
     * Shape element.
     *
     * @param array<string, mixed> $init The members of the shape element.
     */
    public static function shape(array $init = []): ShapeElementDraft
    {
        return new ShapeElementDraft($init);
    }

    /**
     * Straight line element.
     *
     * @param array<string, mixed> $init The members of the line element.
     */
    public static function line(array $init = []): LineElementDraft
    {
        return new LineElementDraft($init);
    }

    /**
     * SVG path element.
     *
     * @param array<string, mixed> $init The members of the path element.
     */
    public static function path(array $init = []): PathElementDraft
    {
        return new PathElementDraft($init);
    }

    /**
     * Child-element group.
     *
     * @param array<string, mixed> $init The members of the group element.
     */
    public static function group(array $init = []): GroupElementDraft
    {
        return new GroupElementDraft($init);
    }

    /**
     * Data-bound table element.
     *
     * @param array<string, mixed> $init The members of the table element.
     */
    public static function table(array $init = []): TableElementDraft
    {
        return new TableElementDraft($init);
    }

    /**
     * Declarative chart element.
     *
     * @param array<string, mixed> $init The members of the chart element.
     */
    public static function chart(array $init = []): ChartElementDraft
    {
        return new ChartElementDraft($init);
    }

    /**
     * Barcode element.
     *
     * @param array<string, mixed> $init The members of the barcode element.
     */
    public static function barcode(array $init = []): BarcodeElementDraft
    {
        return new BarcodeElementDraft($init);
    }

    /**
     * Current page number.
     *
     * @param array<string, mixed> $init The members of the pageNumber element.
     */
    public static function pageNumber(array $init = []): PageNumberElementDraft
    {
        return new PageNumberElementDraft($init);
    }

    /**
     * Total page count.
     *
     * @param array<string, mixed> $init The members of the pageCount element.
     */
    public static function pageCount(array $init = []): PageCountElementDraft
    {
        return new PageCountElementDraft($init);
    }

    /**
     * Design-time note: shown in the designer, never rendered.
     *
     * @param array<string, mixed> $init The members of the note element.
     */
    public static function note(array $init = []): NoteElementDraft
    {
        return new NoteElementDraft($init);
    }

    /**
     * Another report printed in place of this element: its bands flow through the pages of this report.
     *
     * @param array<string, mixed> $init The members of the subreport element.
     */
    public static function subreport(array $init = []): SubreportElementDraft
    {
        return new SubreportElementDraft($init);
    }

    /**
     * A vertical line drawn through several bands of the page.
     *
     * @param array<string, mixed> $init The members of the crossBandLine element.
     */
    public static function crossBandLine(array $init = []): CrossBandLineElementDraft
    {
        return new CrossBandLineElementDraft($init);
    }

    /**
     * A rectangle drawn through several bands of the page.
     *
     * @param array<string, mixed> $init The members of the crossBandBox element.
     */
    public static function crossBandBox(array $init = []): CrossBandBoxElementDraft
    {
        return new CrossBandBoxElementDraft($init);
    }

    /**
     * A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox).
     *
     * @param array<string, mixed> $init The members of the checkbox element.
     */
    public static function checkbox(array $init = []): CheckboxElementDraft
    {
        return new CheckboxElementDraft($init);
    }

    /**
     * A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak).
     *
     * @param array<string, mixed> $init The members of the pageBreak element.
     */
    public static function pageBreak(array $init = []): PageBreakElementDraft
    {
        return new PageBreakElementDraft($init);
    }

    /**
     * A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents).
     *
     * @param array<string, mixed> $init The members of the tableOfContents element.
     */
    public static function tableOfContents(array $init = []): TableOfContentsElementDraft
    {
        return new TableOfContentsElementDraft($init);
    }

    /**
     * A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab).
     *
     * @param array<string, mixed> $init The members of the crossTab element.
     */
    public static function crossTab(array $init = []): CrossTabElementDraft
    {
        return new CrossTabElementDraft($init);
    }

    /**
     * A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline).
     *
     * @param array<string, mixed> $init The members of the sparkline element.
     */
    public static function sparkline(array $init = []): SparklineElementDraft
    {
        return new SparklineElementDraft($init);
    }

    /**
     * Text printed one character to a cell (DevExpress XRCharacterComb).
     *
     * @param array<string, mixed> $init The members of the characterComb element.
     */
    public static function characterComb(array $init = []): CharacterCombElementDraft
    {
        return new CharacterCombElementDraft($init);
    }

    /**
     * A numeric postal code drawn as segmented digits (DevExpress XRZipCode).
     *
     * @param array<string, mixed> $init The members of the zipCode element.
     */
    public static function zipCode(array $init = []): ZipCodeElementDraft
    {
        return new ZipCodeElementDraft($init);
    }

    /**
     * The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent).
     *
     * @param array<string, mixed> $init The members of the pdfContent element.
     */
    public static function pdfContent(array $init = []): PdfContentElementDraft
    {
        return new PdfContentElementDraft($init);
    }

    /**
     * A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature).
     *
     * @param array<string, mixed> $init The members of the pdfSignature element.
     */
    public static function pdfSignature(array $init = []): PdfSignatureElementDraft
    {
        return new PdfSignatureElementDraft($init);
    }

    /**
     * A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B).
     *
     * @param array<string, mixed> $init The members of the model3d element.
     */
    public static function model3d(array $init = []): Model3dElementDraft
    {
        return new Model3dElementDraft($init);
    }
}
