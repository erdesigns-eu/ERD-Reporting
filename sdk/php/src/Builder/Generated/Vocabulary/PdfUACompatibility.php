<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PdfUACompatibility.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PdfUACompatibility. */
enum PdfUACompatibility: string
{
    /** The document is not PDF/UA. */
    case None = 'none';

    /** PDF/UA-1 (ISO 14289-1, PDF 1.7): tagged, with the structure the standard requires. */
    case PdfUA1 = 'pdfUA1';

    /** PDF/UA-2 (ISO 14289-2, PDF 2.0): tagged, with the structure and reading order the standard requires. */
    case PdfUA2 = 'pdfUA2';
}
