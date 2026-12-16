<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/FillRule.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of FillRule. */
enum FillRule: string
{
    /** Net winding count decides insideness: left-to-right path crossings count +1, right-to-left count -1; zero is outside. */
    case NonZero = 'nonzero';

    /** Crossing parity decides insideness, regardless of direction: an odd number of crossings is inside, an even number is outside. */
    case EvenOdd = 'evenodd';
}
