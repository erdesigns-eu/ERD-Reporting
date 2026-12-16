<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/HorizontalAnchor.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of HorizontalAnchor. */
enum HorizontalAnchor: string
{
    /** Identical to left. */
    case None = 'none';

    /** Keeps its distance to the left edge of its container. */
    case Left = 'left';

    /** Keeps its distance to the right edge of its container. */
    case Right = 'right';

    /** Keeps its distance to the left and right edges: widens or narrows with the container. */
    case Both = 'both';
}
