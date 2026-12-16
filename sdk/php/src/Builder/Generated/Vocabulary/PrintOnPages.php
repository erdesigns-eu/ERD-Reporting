<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PrintOnPages.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PrintOnPages. */
enum PrintOnPages: string
{
    /** The band prints on every page. */
    case AllPages = 'allPages';

    /** The band is hidden on a page that contains the report header. */
    case NotWithReportHeader = 'notWithReportHeader';

    /** The band is hidden on a page that contains the report footer. */
    case NotWithReportFooter = 'notWithReportFooter';

    /** The band is hidden on a page that contains the report header or the report footer. */
    case NotWithReportHeaderAndReportFooter = 'notWithReportHeaderAndReportFooter';
}
