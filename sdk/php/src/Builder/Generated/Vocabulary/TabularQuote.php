<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/TabularQuote.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of TabularQuote. */
enum TabularQuote: string
{
    /** Quote a CSV field only when it holds a comma, a double quote, a carriage return or a line feed. */
    case Minimal = 'minimal';

    /** Quote every CSV field, whether or not it needs quoting. */
    case All = 'all';
}
