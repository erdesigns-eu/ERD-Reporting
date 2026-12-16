<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output GroupFooterBandDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable groupFooter band under construction. */
final readonly class GroupFooterBandDraft extends BandDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('groupFooter', 'ReportGroupFooterBand', $members);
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

    /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
    public function repeatEveryPage(bool $value): static
    {
        return $this->with('repeatEveryPage', $value);
    }

    /** Print this footer at the bottom of the page instead of straight after the band above it. On a group footer it applies only while every outer group footer and the report footer also print at the bottom. */
    public function printAtBottom(bool $value): static
    {
        return $this->with('printAtBottom', $value);
    }

    /** Group footer only: never print this footer alone on a page. When no row of the group is above it on the page, the last row of the group moves to the next page with it. (DevExpress GroupFooterUnion.WithLastDetail.) */
    public function keepWithPrevious(bool $value): static
    {
        return $this->with('keepWithPrevious', $value);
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
