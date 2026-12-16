<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PdfJpegImageQuality.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PdfJpegImageQuality. */
enum PdfJpegImageQuality: string
{
    /** The JPEG quality is the lowest (the PDF is the smallest). */
    case Lowest = 'lowest';

    /** The JPEG quality is low (the PDF is small). */
    case Low = 'low';

    /** The JPEG quality is medium (the PDF is medium). */
    case Medium = 'medium';

    /** The JPEG quality is high (the PDF is large). */
    case High = 'high';

    /** The JPEG quality is the highest (the PDF is the largest). */
    case Highest = 'highest';
}
