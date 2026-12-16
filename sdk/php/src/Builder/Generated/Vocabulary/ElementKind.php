<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ElementKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ElementKind. */
enum ElementKind: string
{
    /** Plain or data-bound text element. */
    case Text = 'text';

    /** Structured rich-text span element. */
    case RichText = 'richText';

    /** Image asset element. */
    case Image = 'image';

    /** Shape element. */
    case Shape = 'shape';

    /** Straight line element. */
    case Line = 'line';

    /** SVG path element. */
    case Path = 'path';

    /** Child-element group. */
    case Group = 'group';

    /** Data-bound table element. */
    case Table = 'table';

    /** Declarative chart element. */
    case Chart = 'chart';

    /** Barcode element. */
    case Barcode = 'barcode';

    /** Current page number. */
    case PageNumber = 'pageNumber';

    /** Total page count. */
    case PageCount = 'pageCount';

    /** Design-time note: shown in the designer, never rendered. */
    case Note = 'note';

    /** Another report printed in place of this element: its bands flow through the pages of this report. */
    case Subreport = 'subreport';

    /** A vertical line drawn through several bands of the page. */
    case CrossBandLine = 'crossBandLine';

    /** A rectangle drawn through several bands of the page. */
    case CrossBandBox = 'crossBandBox';

    /** A check box: a glyph in one of three states with an optional caption (DevExpress XRCheckBox). */
    case Checkbox = 'checkbox';

    /** A forced page break at the element's position: everything below it in the band prints on a new page (DevExpress XRPageBreak). */
    case PageBreak = 'pageBreak';

    /** A table of contents generated from the bookmarks of the report, on pages of its own (DevExpress XRTableOfContents). */
    case TableOfContents = 'tableOfContents';

    /** A cross-tab: row, column and data fields summarised into a grid with totals (DevExpress XRCrossTab). */
    case CrossTab = 'crossTab';

    /** A word-sized chart of one series of values: line, area, bar or win-loss (DevExpress XRSparkline). */
    case Sparkline = 'sparkline';

    /** Text printed one character to a cell (DevExpress XRCharacterComb). */
    case CharacterComb = 'characterComb';

    /** A numeric postal code drawn as segmented digits (DevExpress XRZipCode). */
    case ZipCode = 'zipCode';

    /** The pages of a PDF document, printed as pages of this report or embedded in the frame (DevExpress XRPdfContent). */
    case PdfContent = 'pdfContent';

    /** A signature field: shows the document signature, or becomes a PDF signature form field a reader signs (DevExpress XRPdfSignature). */
    case PdfSignature = 'pdfSignature';

    /** A 3D model (U3D or PRC): an interactive 3D annotation in a plain PDF or a PDF/A-4e document, and its poster image in every other output (ISO 32000-2, 13.6; ISO 19005-4 6.3.1 and Annex B). */
    case Model3d = 'model3d';
}
