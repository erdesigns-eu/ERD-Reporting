<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ProcessDuplicatesMode.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ProcessDuplicatesMode. */
enum ProcessDuplicatesMode: string
{
    /** Identical consecutive values print as they are. */
    case Leave = 'leave';

    /** A run of consecutive identical values prints once, in one frame spanning the run. */
    case Merge = 'merge';

    /** Every value of a run after the first is left blank. */
    case Suppress = 'suppress';

    /** Does what suppress does and then gives the blank space back: the element's height shrinks to nothing and the elements below it move up. Refused on an element that intersects another and in a vertical band (DevExpress: "this mode cannot be used for intersecting controls and vertical bands"). */
    case SuppressAndShrink = 'suppressAndShrink';
}
