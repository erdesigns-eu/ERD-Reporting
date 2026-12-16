<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/QrErrorCorrection.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of QrErrorCorrection. */
enum QrErrorCorrection: string
{
    /** The smallest symbol that holds the value, at the highest level that symbol allows (today's behaviour). */
    case Auto = 'auto';

    /** Level L: 7 % of codewords can be restored. */
    case L = 'l';

    /** Level M: 15 % of codewords can be restored. */
    case M = 'm';

    /** Level Q: 25 % of codewords can be restored. */
    case Q = 'q';

    /** Level H: 30 % of codewords can be restored. */
    case H = 'h';
}
