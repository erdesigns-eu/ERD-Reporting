<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/LineDirection.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of LineDirection. */
enum LineDirection: string
{
    /** Left to right through the middle of the frame. */
    case Horizontal = 'horizontal';

    /** Top to bottom through the middle of the frame. */
    case Vertical = 'vertical';

    /** Top-left corner to bottom-right corner. */
    case Slant = 'slant';

    /** Bottom-left corner to top-right corner. */
    case BackSlant = 'backSlant';
}
