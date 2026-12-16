<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ChartDock.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ChartDock. */
enum ChartDock: string
{
    /** Docked to the top edge of the chart. */
    case Top = 'top';

    /** Docked to the bottom edge. */
    case Bottom = 'bottom';

    /** Docked to the left edge. */
    case Left = 'left';

    /** Docked to the right edge. */
    case Right = 'right';
}
