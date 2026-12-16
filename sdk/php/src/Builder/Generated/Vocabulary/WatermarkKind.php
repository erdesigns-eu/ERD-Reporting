<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/WatermarkKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of WatermarkKind. */
enum WatermarkKind: string
{
    /** A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre. */
    case Text = 'text';

    /** An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page. */
    case Image = 'image';
}
