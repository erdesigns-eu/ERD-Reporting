<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/VerticalBandLayout.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of VerticalBandLayout. */
enum VerticalBandLayout: string
{
    /** Records that do not fit across the page continue on the next page. */
    case AcrossOnly = 'acrossOnly';

    /** Records that do not fit across the page continue on the same page, in a strip below the previous one. */
    case AcrossThenDown = 'acrossThenDown';
}
