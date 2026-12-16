<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CrossTabSummaryType.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CrossTabSummaryType. */
enum CrossTabSummaryType: string
{
    /** The number of values. */
    case Count = 'count';

    /** The sum of the values. */
    case Sum = 'sum';

    /** The smallest value. */
    case Min = 'min';

    /** The largest value. */
    case Max = 'max';

    /** The mean of the values. */
    case Average = 'average';

    /** The sample standard deviation. */
    case StdDev = 'stdDev';

    /** The population standard deviation. */
    case StdDevP = 'stdDevP';

    /** The sample variance. */
    case Var = 'var';

    /** The population variance. */
    case VarP = 'varP';

    /** The number of distinct values. */
    case DistinctCount = 'distinctCount';

    /** The middle value of the ordered values. */
    case Median = 'median';

    /** The value that appears most often; the first of the tied values to appear. */
    case Mode = 'mode';
}
