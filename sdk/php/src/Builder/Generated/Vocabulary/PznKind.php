<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PznKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PznKind. */
enum PznKind: string
{
    /** PZN7: six information digits plus a modulo-11 check digit, the seven-digit form issued until 2012. */
    case Pzn7 = 'pzn7';

    /** PZN8: seven information digits plus a modulo-11 check digit, the eight-digit form issued since 2013. */
    case Pzn8 = 'pzn8';
}
