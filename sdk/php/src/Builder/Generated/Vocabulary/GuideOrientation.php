<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/GuideOrientation.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of GuideOrientation. */
enum GuideOrientation: string
{
    /** A vertical line, dragged out from the horizontal ruler. */
    case Vertical = 'vertical';

    /** A horizontal line, dragged out from the vertical ruler. */
    case Horizontal = 'horizontal';
}
