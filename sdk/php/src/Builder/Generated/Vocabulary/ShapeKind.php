<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ShapeKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ShapeKind. */
enum ShapeKind: string
{
    /** Axis-aligned rectangle. */
    case Rectangle = 'rectangle';

    /** Ellipse inscribed in the frame. */
    case Ellipse = 'ellipse';

    /** Regular polygon inscribed in the frame: sides of them, six when the element declares none. */
    case Polygon = 'polygon';

    /** An arrow pointing up: a triangular head on a shaft; turn it with the frame's rotation. */
    case Arrow = 'arrow';

    /** A star with starPoints points and a concavity. */
    case Star = 'star';

    /** A plus sign: a horizontal and a vertical bar. */
    case Cross = 'cross';

    /** A curly brace { with a tip and two tails. */
    case Brace = 'brace';

    /** A square bracket [ with two tips. */
    case Bracket = 'bracket';
}
