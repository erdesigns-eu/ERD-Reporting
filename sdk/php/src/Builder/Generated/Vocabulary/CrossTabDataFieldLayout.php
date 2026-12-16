<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CrossTabDataFieldLayout.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CrossTabDataFieldLayout. */
enum CrossTabDataFieldLayout: string
{
    /** Data fields one after the other in a row; their headers are column headers. */
    case InRow = 'inRow';

    /** Data fields one below the other; their headers are row headers. */
    case InColumn = 'inColumn';
}
