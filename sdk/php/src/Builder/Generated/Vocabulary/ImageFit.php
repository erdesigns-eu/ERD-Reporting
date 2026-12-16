<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ImageFit.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ImageFit. */
enum ImageFit: string
{
    /** Stretch the asset to the frame exactly; aspect ratio is not preserved. */
    case Fill = 'fill';

    /** Largest aspect-preserving size that fits inside the frame, placed per anchor (centred by default); the frame's remainder stays unpainted. */
    case Contain = 'contain';

    /** Smallest aspect-preserving size that covers the frame, placed per anchor (centred by default); the overflow is cropped to the frame. */
    case Cover = 'cover';
}
