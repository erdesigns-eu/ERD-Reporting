<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/MultiColumnMode.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of MultiColumnMode. */
enum MultiColumnMode: string
{
    /** Single column. */
    case None = 'none';

    /** The width of a column follows from columnCount and the page width. */
    case UseColumnCount = 'useColumnCount';

    /** The number of columns follows from columnWidth and the page width. */
    case UseColumnWidth = 'useColumnWidth';
}
