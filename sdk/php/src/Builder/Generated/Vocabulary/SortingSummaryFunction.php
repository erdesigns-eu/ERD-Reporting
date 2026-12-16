<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/SortingSummaryFunction.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of SortingSummaryFunction. */
enum SortingSummaryFunction: string
{
    /** Total of the argument over the group's rows. */
    case Sum = 'sum';

    /** Mean of the argument over the group's rows. */
    case Average = 'average';

    /** Number of rows in the group (non-null values when ignoreNullValues is set). */
    case Count = 'count';

    /** Smallest value in the group. */
    case Min = 'min';

    /** Largest value in the group. */
    case Max = 'max';

    /** Middle value; the mean of the two middle values when the count is even. */
    case Median = 'median';

    /** Number of distinct values in the group. */
    case DistinctCount = 'distinctCount';

    /** Sample variance of the group's values (divisor n - 1). */
    case Var = 'var';

    /** Population variance of the group's values (divisor n). */
    case VarP = 'varP';

    /** Sample standard deviation: the square root of var. */
    case StdDev = 'stdDev';

    /** Population standard deviation: the square root of varP. */
    case StdDevP = 'stdDevP';

    /** Mean of the group's distinct values. */
    case DistinctAverage = 'distinctAverage';

    /** Total of the group's distinct values. */
    case DistinctSum = 'distinctSum';

    /** Sample variance of the group's distinct values. */
    case DistinctVar = 'distinctVar';

    /** Population variance of the group's distinct values. */
    case DistinctVarP = 'distinctVarP';

    /** Sample standard deviation of the group's distinct values. */
    case DistinctStdDev = 'distinctStdDev';

    /** Population standard deviation of the group's distinct values. */
    case DistinctStdDevP = 'distinctStdDevP';
}
