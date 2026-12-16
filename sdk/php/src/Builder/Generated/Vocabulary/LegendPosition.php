<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/LegendPosition.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of LegendPosition. */
enum LegendPosition: string
{
    /** Legend band on the left edge; rows stack downward. */
    case Left = 'left';

    /** Legend band across the top edge; rows stack downward. */
    case Top = 'top';

    /** Legend band on the right edge; rows stack downward. */
    case Right = 'right';

    /** Legend band across the bottom edge; rows stack downward. */
    case Bottom = 'bottom';
}
