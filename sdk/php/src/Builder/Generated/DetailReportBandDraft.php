<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output DetailReportBandDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable detailReport band under construction. */
final readonly class DetailReportBandDraft extends BandDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('detailReport', 'ReportDetailReportBand', $members);
    }

    /** Start a new page before this band prints. */
    public function pageBreakBefore(bool $value): static
    {
        return $this->with('pageBreakBefore', $value);
    }

    /** Start a new page after this band prints. */
    public function pageBreakAfter(bool $value): static
    {
        return $this->with('pageBreakAfter', $value);
    }

    /** When the band does not fit the rest of the page, move all of it to the next page instead of cutting it between elements; a band taller than a page is cut anyway (DevExpress Band.KeepTogether). */
    public function keepTogether(bool $value): static
    {
        return $this->with('keepTogether', $value);
    }

    /** Keep this band on the same page as the band after it. */
    public function keepWithNext(bool $value): static
    {
        return $this->with('keepWithNext', $value);
    }

    /** The bands a detail report prints for each row of the band above it: report header, group header, detail, group footer, report footer, or a further detail report. At least 1 item(s) when kind=detailReport. Nesting depth limited by MAX_REPORT_DETAIL_REPORT_DEPTH when kind=detailReport. */
    public function bands(array $value): static
    {
        return $this->with('bands', $value);
    }

    /** Whether a detail report prints its report header and report footer when its dataSource yields no rows. Default: true. */
    public function printOnEmptyDataSource(bool $value): static
    {
        return $this->with('printOnEmptyDataSource', $value);
    }

    /** Start a new page before this band prints, except before the first time it prints in the report. (DevExpress PageBreak.BeforeBandExceptFirstEntry.) */
    public function pageBreakBeforeExceptFirst(bool $value): static
    {
        return $this->with('pageBreakBeforeExceptFirst', $value);
    }

    /** Start a new page after this band prints, except after the last time it prints in the report. (DevExpress PageBreak.AfterBandExceptLastEntry.) */
    public function pageBreakAfterExceptLast(bool $value): static
    {
        return $this->with('pageBreakAfterExceptLast', $value);
    }

    /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
    public function subBands(array $value): static
    {
        return $this->with('subBands', $value);
    }
}
