<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CrossTabCornerHeader.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CrossTabCornerHeader. */
enum CrossTabCornerHeader: string
{
    /** The corner splits into columns and shows the row field headers. */
    case RowFieldNames = 'rowFieldNames';

    /** The corner splits into rows and shows the column field headers. */
    case ColumnFieldNames = 'columnFieldNames';

    /** The corner is empty. */
    case None = 'none';
}
