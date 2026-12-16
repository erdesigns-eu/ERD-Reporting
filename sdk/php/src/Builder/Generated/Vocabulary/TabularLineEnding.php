<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/TabularLineEnding.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of TabularLineEnding. */
enum TabularLineEnding: string
{
    /** Rows end with a carriage return and a line feed (RFC 4180's CRLF). */
    case Crlf = 'crlf';

    /** Rows end with a line feed only. */
    case Lf = 'lf';
}
