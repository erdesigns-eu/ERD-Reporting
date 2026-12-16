<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/XlsxExportMode.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of XlsxExportMode. */
enum XlsxExportMode: string
{
    /** The document is one sheet of one workbook; page headers and footers are written once, at the start and at the end (DevExpress XlsxExportMode.SingleFile). */
    case SingleFile = 'singleFile';

    /** Each page is a sheet of its own in one workbook (DevExpress XlsxExportMode.SingleFilePageByPage). */
    case SingleFilePageByPage = 'singleFilePageByPage';
}
