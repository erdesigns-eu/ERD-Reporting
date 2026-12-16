<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Band.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** One helper per BandKind value: `Band::reportHeader([...])`. */
final class Band
{
    /**
     * Report header band.
     *
     * @param array<string, mixed> $init The members of the reportHeader band.
     */
    public static function reportHeader(array $init = []): ReportHeaderBandDraft
    {
        return new ReportHeaderBandDraft($init);
    }

    /**
     * Report footer band.
     *
     * @param array<string, mixed> $init The members of the reportFooter band.
     */
    public static function reportFooter(array $init = []): ReportFooterBandDraft
    {
        return new ReportFooterBandDraft($init);
    }

    /**
     * Page header band.
     *
     * @param array<string, mixed> $init The members of the pageHeader band.
     */
    public static function pageHeader(array $init = []): PageHeaderBandDraft
    {
        return new PageHeaderBandDraft($init);
    }

    /**
     * Page footer band.
     *
     * @param array<string, mixed> $init The members of the pageFooter band.
     */
    public static function pageFooter(array $init = []): PageFooterBandDraft
    {
        return new PageFooterBandDraft($init);
    }

    /**
     * Group header band.
     *
     * @param array<string, mixed> $init The members of the groupHeader band.
     */
    public static function groupHeader(array $init = []): GroupHeaderBandDraft
    {
        return new GroupHeaderBandDraft($init);
    }

    /**
     * Group footer band.
     *
     * @param array<string, mixed> $init The members of the groupFooter band.
     */
    public static function groupFooter(array $init = []): GroupFooterBandDraft
    {
        return new GroupFooterBandDraft($init);
    }

    /**
     * Repeating detail band.
     *
     * @param array<string, mixed> $init The members of the detail band.
     */
    public static function detail(array $init = []): DetailBandDraft
    {
        return new DetailBandDraft($init);
    }

    /**
     * Master-detail: a nested set of bands printed once for each row of the band above it.
     *
     * @param array<string, mixed> $init The members of the detailReport band.
     */
    public static function detailReport(array $init = []): DetailReportBandDraft
    {
        return new DetailReportBandDraft($init);
    }

    /**
     * A copy of the band it belongs to, printed straight after it in the same scope: its own height, elements and visibility.
     *
     * @param array<string, mixed> $init The members of the subBand band.
     */
    public static function subBand(array $init = []): SubBandBandDraft
    {
        return new SubBandBandDraft($init);
    }

    /**
     * Vertical report: the column before the records, such as the field names.
     *
     * @param array<string, mixed> $init The members of the verticalHeader band.
     */
    public static function verticalHeader(array $init = []): VerticalHeaderBandDraft
    {
        return new VerticalHeaderBandDraft($init);
    }

    /**
     * Vertical report: one column per data row, fields arranged top to bottom, rows printed left to right.
     *
     * @param array<string, mixed> $init The members of the verticalDetail band.
     */
    public static function verticalDetail(array $init = []): VerticalDetailBandDraft
    {
        return new VerticalDetailBandDraft($init);
    }

    /**
     * Vertical report: the column after the records, such as the totals.
     *
     * @param array<string, mixed> $init The members of the verticalTotal band.
     */
    public static function verticalTotal(array $init = []): VerticalTotalBandDraft
    {
        return new VerticalTotalBandDraft($init);
    }
}
