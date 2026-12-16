<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/BorderStyle.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of BorderStyle. */
enum BorderStyle: string
{
    /** Unbroken stroke. */
    case Solid = 'solid';

    /** Dashed stroke; the dash and gap scale with the border width. */
    case Dashed = 'dashed';

    /** Dotted stroke; round dots that scale with the border width. */
    case Dotted = 'dotted';

    /** Two solid lines with a gap between them; the lines and the gap together are the border width, a third each. CSS 2.1 section 8.5.3, quoted: "The border is two solid lines. The sum of the two lines and the space between them equals the value of border-width." */
    case Double = 'double';
}
