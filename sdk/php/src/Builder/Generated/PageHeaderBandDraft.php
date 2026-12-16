<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output PageHeaderBandDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable pageHeader band under construction. */
final readonly class PageHeaderBandDraft extends BandDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('pageHeader', 'ReportPageHeaderBand', $members);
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

    /** Which pages this page header or page footer prints on, counted against the pages that carry the report header and the report footer. A page it does not print on keeps its height blank, so the pages around it paginate the same. Default: "allPages". */
    public function printOn(Vocabulary\PrintOnPages|string $value): static
    {
        return $this->with('printOn', $value);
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

    /** Print this band as a background layer across the other bands of its group (a group header) or page (a page header): it takes no height of its own, and its elements are drawn from where it would start down the height of those bands. A sub-band applies it to the bands that follow it. (DevExpress PrintAcrossBands.) */
    public function printAcrossBands(bool $value): static
    {
        return $this->with('printAcrossBands', $value);
    }
}
