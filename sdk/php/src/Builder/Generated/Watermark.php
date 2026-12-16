<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Watermark.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** One constructor per WatermarkKind value: `Watermark::text([...])`. */
final class Watermark
{
    /**
     * A text watermark: a literal text or an expression, drawn in a page-sized box rotated about the page centre.
     *
     * @param array<string, mixed> $init The members of the text watermark.
     * @return array<string, mixed>
     */
    public static function text(array $init = []): array
    {
        return [...$init, 'kind' => 'text'];
    }

    /**
     * An image watermark: an asset sized into the page by fit and anchor, like an image element whose frame is the whole page.
     *
     * @param array<string, mixed> $init The members of the image watermark.
     * @return array<string, mixed>
     */
    public static function image(array $init = []): array
    {
        return [...$init, 'kind' => 'image'];
    }
}
