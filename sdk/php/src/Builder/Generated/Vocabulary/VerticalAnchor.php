<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/VerticalAnchor.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of VerticalAnchor. */
enum VerticalAnchor: string
{
    /** Not tied to the edges of its container. */
    case None = 'none';

    /** Keeps its distance to the top edge of its container. */
    case Top = 'top';

    /** Keeps its distance to the bottom edge of its container: moves when the container grows or shrinks. */
    case Bottom = 'bottom';

    /** Keeps its distance to the top and bottom edges: stretches when the container grows or shrinks. */
    case Both = 'both';
}
