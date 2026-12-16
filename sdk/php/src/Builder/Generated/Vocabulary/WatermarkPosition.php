<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/WatermarkPosition.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of WatermarkPosition. */
enum WatermarkPosition: string
{
    /** Drawn before the page's own content, so the content paints over it. */
    case Behind = 'behind';

    /** Drawn after the page's own content, so it paints over the content. */
    case Front = 'front';
}
