<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/VerticalAlign.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of VerticalAlign. */
enum VerticalAlign: string
{
    /** The content starts at the top of the frame. */
    case Top = 'top';

    /** Centred vertically within the frame. */
    case Middle = 'middle';

    /** The content ends at the bottom of the frame. */
    case Bottom = 'bottom';
}
