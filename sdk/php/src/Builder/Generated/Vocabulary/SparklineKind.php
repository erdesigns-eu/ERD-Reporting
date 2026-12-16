<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/SparklineKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of SparklineKind. */
enum SparklineKind: string
{
    /** A line through the points. */
    case Line = 'line';

    /** A line with the area under it filled. */
    case Area = 'area';

    /** One bar per point. */
    case Bar = 'bar';

    /** One equal bar per point, up for a positive value and down for a negative one. */
    case WinLoss = 'winLoss';
}
