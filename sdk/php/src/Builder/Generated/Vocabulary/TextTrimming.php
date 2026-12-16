<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/TextTrimming.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of TextTrimming. */
enum TextTrimming: string
{
    /** Cut the text where the line limit or the frame ends it, with no mark. */
    case None = 'none';

    /** End the last visible line with an ellipsis in place of the text that was cut. */
    case Ellipsis = 'ellipsis';
}
