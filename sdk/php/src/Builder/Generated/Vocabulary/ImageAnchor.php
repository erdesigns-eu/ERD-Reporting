<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ImageAnchor.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ImageAnchor. */
enum ImageAnchor: string
{
    /** Top-left corner of the frame. */
    case TopLeft = 'topLeft';

    /** Top edge of the frame, centred horizontally. */
    case Top = 'top';

    /** Top-right corner of the frame. */
    case TopRight = 'topRight';

    /** Left edge of the frame, centred vertically. */
    case Left = 'left';

    /** Centre of the frame on both axes. */
    case Center = 'center';

    /** Right edge of the frame, centred vertically. */
    case Right = 'right';

    /** Bottom-left corner of the frame. */
    case BottomLeft = 'bottomLeft';

    /** Bottom edge of the frame, centred horizontally. */
    case Bottom = 'bottom';

    /** Bottom-right corner of the frame. */
    case BottomRight = 'bottomRight';
}
