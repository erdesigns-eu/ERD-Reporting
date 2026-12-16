<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/SortOrder.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of SortOrder. */
enum SortOrder: string
{
    /** Smallest first. */
    case Ascending = 'ascending';

    /** Largest first. */
    case Descending = 'descending';

    /** Not sorted: the order the data arrived in. For a group, a new group opens wherever the key changes between adjacent rows. */
    case None = 'none';
}
