<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CrossTabSummaryDisplay.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CrossTabSummaryDisplay. */
enum CrossTabSummaryDisplay: string
{
    /** The summary as calculated. */
    case Default = 'default';

    /** The difference from the previous value of the same field in the row. */
    case AbsoluteVariation = 'absoluteVariation';

    /** The difference from the previous value of the same field in the row, as a fraction of that value. */
    case PercentVariation = 'percentVariation';

    /** A data cell as a fraction of its column's total; a total cell as a fraction of the column grand total. */
    case PercentOfColumn = 'percentOfColumn';

    /** A data cell as a fraction of its row's total; a total cell as a fraction of the row grand total. */
    case PercentOfRow = 'percentOfRow';

    /** As a fraction of the column grand total. */
    case PercentOfColumnGrandTotal = 'percentOfColumnGrandTotal';

    /** As a fraction of the row grand total. */
    case PercentOfRowGrandTotal = 'percentOfRowGrandTotal';

    /** As a fraction of the grand total. */
    case PercentOfGrandTotal = 'percentOfGrandTotal';

    /** The rank in its column, the smallest value being 1. */
    case RankInColumnSmallestToLargest = 'rankInColumnSmallestToLargest';

    /** The rank in its row, the smallest value being 1. */
    case RankInRowSmallestToLargest = 'rankInRowSmallestToLargest';

    /** The rank in its column, the largest value being 1. */
    case RankInColumnLargestToSmallest = 'rankInColumnLargestToSmallest';

    /** The rank in its row, the largest value being 1. */
    case RankInRowLargestToSmallest = 'rankInRowLargestToSmallest';

    /** (cell value x grand total of grand totals) / (row grand total x column grand total). */
    case Index = 'index';
}
