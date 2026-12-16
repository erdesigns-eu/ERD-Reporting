<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ReceiptCutCommand.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ReceiptCutCommand. */
enum ReceiptCutCommand: string
{
    /** GS V function B: the printer feeds the paper to the cutting position and then cuts. */
    case FunctionB = 'functionB';

    /** GS V function A: the printer cuts where the paper stands; the feed to the cutter is the template's feedBeforeCut. */
    case FunctionA = 'functionA';
}
