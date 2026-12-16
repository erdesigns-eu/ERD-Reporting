<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/HtmlExportMode.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of HtmlExportMode. */
enum HtmlExportMode: string
{
    /** Each page is drawn as a page: its real size, a page look (a backdrop, a border and a shadow around it) and print CSS at the real size. */
    case Paged = 'paged';

    /** No page frame, so the content can be placed in the caller's own page: exact positions are kept, and the page headers and footers repeat as the PDF repeats them. */
    case Flat = 'flat';
}
