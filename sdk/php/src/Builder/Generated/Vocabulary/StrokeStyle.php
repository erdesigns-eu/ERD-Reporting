<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/StrokeStyle.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of StrokeStyle. */
enum StrokeStyle: string
{
    /** Unbroken stroke. */
    case Solid = 'solid';

    /** Dashed stroke; the dash and gap scale with the stroke width. */
    case Dashed = 'dashed';

    /** Dotted stroke; round dots that scale with the stroke width. */
    case Dotted = 'dotted';
}
