<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/AssetMediaType.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of AssetMediaType. */
enum AssetMediaType: string
{
    /** Portable Network Graphics raster asset. */
    case Png = 'image/png';

    /** JPEG raster asset. */
    case Jpeg = 'image/jpeg';

    /** WebP raster asset. */
    case Webp = 'image/webp';

    /** GIF raster asset. */
    case Gif = 'image/gif';

    /** SVG vector asset. */
    case SvgXml = 'image/svg+xml';

    /** A PDF document; admitted only for a pdfContent element. */
    case ApplicationPdf = 'application/pdf';

    /** A Universal 3D (ECMA-363) model; admitted only for a model3d element. The bytes are held to the U3D file header and no further: the engine does not read the scene. */
    case ModelU3d = 'model/u3d';

    /** A PRC (ISO 14739-1) model; admitted only for a model3d element. The bytes are held to the PRC file header and no further: the engine does not read the scene. */
    case ModelPrc = 'model/prc';
}
