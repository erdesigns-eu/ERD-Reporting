<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PdfTransparencyHandling.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PdfTransparencyHandling. */
enum PdfTransparencyHandling: string
{
    /** Preserve transparency where the target profile permits it. Refuse a PDF/A-1 export that contains transparency. */
    case Preserve = 'preserve';

    /** Flatten each transparent paint range of a PDF/A-1 export to an opaque image, in paint order against its backdrop. */
    case Flatten = 'flatten';
}
