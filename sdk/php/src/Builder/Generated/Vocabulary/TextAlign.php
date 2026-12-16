<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/TextAlign.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of TextAlign. */
enum TextAlign: string
{
    /** Align to the leading edge of the resolved text direction. */
    case Start = 'start';

    /** Centre within the available width. */
    case Center = 'center';

    /** Align to the trailing edge of the resolved text direction. */
    case End = 'end';

    /** Stretch each line to both edges of the available width; the last line of a paragraph, and a value that fits one line, align to the leading edge of the resolved text direction. */
    case Justify = 'justify';
}
