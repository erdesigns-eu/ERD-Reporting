<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/LegendOverflow.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of LegendOverflow. */
enum LegendOverflow: string
{
    /** Cut the label to the longest prefix that fits its row plus an ellipsis, measured against the real face. */
    case Ellipsis = 'ellipsis';

    /** Break the label onto more than one line, up to the band's reserved line count. */
    case Wrap = 'wrap';

    /** Scale the font down to fit, per the HTML fillText maxWidth algorithm; the format's original behaviour. */
    case Condense = 'condense';
}
