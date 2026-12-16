<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CombSizeMode.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CombSizeMode. */
enum CombSizeMode: string
{
    /** The cell size is cellWidth by cellHeight, whatever the font. */
    case Custom = 'custom';

    /** Both cell sizes follow the font. */
    case AutoSize = 'autoSize';

    /** The height follows the font; the width is cellWidth. */
    case AutoHeight = 'autoHeight';

    /** The width follows the font; the height is cellHeight. */
    case AutoWidth = 'autoWidth';
}
