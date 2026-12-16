<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/TextDirection.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of TextDirection. */
enum TextDirection: string
{
    /** Left to right, always. */
    case Ltr = 'ltr';

    /** Right to left, always. */
    case Rtl = 'rtl';

    /** Resolved per rendered value from its own text, with UAX #9 P2-P3. */
    case Auto = 'auto';
}
