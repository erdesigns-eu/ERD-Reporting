<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CrossTabAutoWidth.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CrossTabAutoWidth. */
enum CrossTabAutoWidth: string
{
    /** The column keeps the declared width. */
    case None = 'none';

    /** The column widens to fit its content, never narrows. */
    case GrowOnly = 'growOnly';

    /** The column narrows to fit its content, never widens. */
    case ShrinkOnly = 'shrinkOnly';

    /** The column takes the width of its content. */
    case GrowAndShrink = 'growAndShrink';
}
