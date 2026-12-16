<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/BandKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of BandKind. */
enum BandKind: string
{
    /** Report header band. */
    case ReportHeader = 'reportHeader';

    /** Report footer band. */
    case ReportFooter = 'reportFooter';

    /** Page header band. */
    case PageHeader = 'pageHeader';

    /** Page footer band. */
    case PageFooter = 'pageFooter';

    /** Group header band. */
    case GroupHeader = 'groupHeader';

    /** Group footer band. */
    case GroupFooter = 'groupFooter';

    /** Repeating detail band. */
    case Detail = 'detail';

    /** Master-detail: a nested set of bands printed once for each row of the band above it. */
    case DetailReport = 'detailReport';

    /** A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility. */
    case SubBand = 'subBand';

    /** Vertical report: the column before the records, such as the field names. */
    case VerticalHeader = 'verticalHeader';

    /** Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right. */
    case VerticalDetail = 'verticalDetail';

    /** Vertical report: the column after the records, such as the totals. */
    case VerticalTotal = 'verticalTotal';
}
