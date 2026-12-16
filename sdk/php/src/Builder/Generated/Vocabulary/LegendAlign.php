<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/LegendAlign.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of LegendAlign. */
enum LegendAlign: string
{
    /** Block of rows at the start of the band's axis: its left edge, or its top for a side band. */
    case Left = 'left';

    /** Block of rows centred along the band's axis. */
    case Center = 'center';

    /** Block of rows at the end of the band's axis: its right edge, or its bottom for a side band. */
    case Right = 'right';
}
