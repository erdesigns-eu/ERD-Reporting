<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ChartKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ChartKind. */
enum ChartKind: string
{
    /** Bar chart. */
    case Bar = 'bar';

    /** Line chart. */
    case Line = 'line';

    /** Area chart. */
    case Area = 'area';

    /** Pie chart. */
    case Pie = 'pie';

    /** Donut chart. */
    case Donut = 'donut';

    /** Scatter chart. */
    case Scatter = 'scatter';

    /** Stacked chart. */
    case Stacked = 'stacked';

    /** 100-percent stacked chart. */
    case PercentStacked = 'percentStacked';

    /** Combined chart. */
    case Combo = 'combo';

    /** Gauge chart. */
    case Gauge = 'gauge';
}
