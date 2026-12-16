<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ProcessDuplicatesTarget.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ProcessDuplicatesTarget. */
enum ProcessDuplicatesTarget: string
{
    /** The printed value is compared: a text's text, a barcode's encoded value, an image's asset id. */
    case Value = 'value';

    /** The element's tag expression is compared instead of the printed value. */
    case Tag = 'tag';
}
