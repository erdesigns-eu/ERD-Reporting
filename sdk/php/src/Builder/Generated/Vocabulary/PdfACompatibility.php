<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PdfACompatibility.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PdfACompatibility. */
enum PdfACompatibility: string
{
    /** The document is not PDF/A. */
    case None = 'none';

    /** PDF/A-2a (ISO 19005-2, level A): tagged, with the logical structure the level requires. */
    case PdfA2a = 'pdfA2a';

    /** PDF/A-2b (ISO 19005-2, level B): the visual appearance is preserved. */
    case PdfA2b = 'pdfA2b';

    /** PDF/A-2u (ISO 19005-2, level U): level B plus a Unicode equivalent for all text. */
    case PdfA2u = 'pdfA2u';

    /** PDF/A-3b (ISO 19005-3, level B): level B of part 3, which allows an associated file such as a Factur-X invoice. */
    case PdfA3b = 'pdfA3b';

    /** PDF/A-1b (ISO 19005-1, level B): PDF 1.4, the visual appearance is preserved. */
    case PdfA1b = 'pdfA1b';

    /** PDF/A-3a (ISO 19005-3, level A): tagged, with the logical structure the level requires, and embedded files allowed. */
    case PdfA3a = 'pdfA3a';

    /** PDF/A-1a (ISO 19005-1, level A): PDF 1.4, tagged, with the Unicode and logical structure the level requires. */
    case PdfA1a = 'pdfA1a';

    /** PDF/A-3u (ISO 19005-3, level U): level B plus a Unicode equivalent for all text, and embedded files allowed. */
    case PdfA3u = 'pdfA3u';

    /** PDF/A-4 (ISO 19005-4): PDF 2.0, the base profile with no conformance level. */
    case PdfA4 = 'pdfA4';

    /** PDF/A-4f (ISO 19005-4, conformance F): PDF/A-4 with at least one embedded file. */
    case PdfA4f = 'pdfA4f';

    /** PDF/A-4e (ISO 19005-4, conformance E): PDF/A-4 for engineering documents, with 3D and RichMedia allowed. */
    case PdfA4e = 'pdfA4e';
}
