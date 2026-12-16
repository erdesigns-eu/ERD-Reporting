<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Sparkline.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** One constructor per SparklineKind value: `Sparkline::line([...])`. */
final class Sparkline
{
    /**
     * A line through the points.
     *
     * @param array<string, mixed> $init The members of the line sparkline.
     * @return array<string, mixed>
     */
    public static function line(array $init = []): array
    {
        return [...$init, 'kind' => 'line'];
    }

    /**
     * A line with the area under it filled.
     *
     * @param array<string, mixed> $init The members of the area sparkline.
     * @return array<string, mixed>
     */
    public static function area(array $init = []): array
    {
        return [...$init, 'kind' => 'area'];
    }

    /**
     * One bar per point.
     *
     * @param array<string, mixed> $init The members of the bar sparkline.
     * @return array<string, mixed>
     */
    public static function bar(array $init = []): array
    {
        return [...$init, 'kind' => 'bar'];
    }

    /**
     * One equal bar per point, up for a positive value and down for a negative one.
     *
     * @param array<string, mixed> $init The members of the winLoss sparkline.
     * @return array<string, mixed>
     */
    public static function winLoss(array $init = []): array
    {
        return [...$init, 'kind' => 'winLoss'];
    }
}
