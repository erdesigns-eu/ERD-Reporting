<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/XlsxTextExportMode.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of XlsxTextExportMode. */
enum XlsxTextExportMode: string
{
    /** A cell holds the typed value it prints: a number, a date or a boolean, with an Excel number format (DevExpress TextExportMode.Value). */
    case Value = 'value';

    /** A cell holds the text it prints, as a string (DevExpress TextExportMode.Text). */
    case Text = 'text';
}
