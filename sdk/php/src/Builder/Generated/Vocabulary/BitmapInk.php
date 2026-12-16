<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/BitmapInk.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of BitmapInk. */
enum BitmapInk: string
{
    /** A clear bit prints a dot: the TSPL convention, and this member's default. */
    case Clear = 'clear';

    /** A set bit prints a dot, as ZPL's ^GF does: for a TSC-language printer that reads a block the other way round. */
    case Set = 'set';
}
