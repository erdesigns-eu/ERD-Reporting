<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ColumnLayout.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ColumnLayout. */
enum ColumnLayout: string
{
    /** Rows fill the first column down the page, then the next column. */
    case DownThenAcross = 'downThenAcross';

    /** Rows fill a line across the columns, then the next line. */
    case AcrossThenDown = 'acrossThenDown';
}
