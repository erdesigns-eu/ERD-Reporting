<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/SummaryRunning.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of SummaryRunning. */
enum SummaryRunning: string
{
    /** The summary covers the rows of the current group instance. */
    case Group = 'group';

    /** The summary covers the detail rows laid out on the current physical page. */
    case Page = 'page';

    /** The summary covers the rows of the whole report. */
    case Report = 'report';

    /** The rows of the table the cell belongs to, after its filter and sort; the region of a total row's cells (Phase 3 vocabulary, one entry appended). */
    case Table = 'table';
}
