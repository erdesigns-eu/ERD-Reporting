<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ParameterType.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ParameterType. */
enum ParameterType: string
{
    /** Text. */
    case String = 'string';

    /** A finite number. */
    case Number = 'number';

    /** True or false. */
    case Boolean = 'boolean';

    /** A calendar date, YYYY-MM-DD, taken as UTC midnight. */
    case Date = 'date';

    /** A time of day, HH:mm[:ss[.sss]], as milliseconds since midnight. */
    case Time = 'time';

    /** An instant: epoch milliseconds or a strict ISO-8601 string. */
    case DateTime = 'dateTime';

    /** A canonical 8-4-4-4-12 hexadecimal string, stored lower case. */
    case Guid = 'guid';
}
