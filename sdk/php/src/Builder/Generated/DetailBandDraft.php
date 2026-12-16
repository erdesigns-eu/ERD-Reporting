<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output DetailBandDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable detail band under construction. */
final readonly class DetailBandDraft extends BandDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('detail', 'ReportDetailBand', $members);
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

    /** Detail band only: style of the odd rows, over styleName; the elements of an odd row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
    public function oddStyleName(string $value): static
    {
        return $this->with('oddStyleName', $value);
    }

    /** Detail band only: style of the even rows (the first row is even), over styleName; the elements of an even row inherit it, so its background and borders stripe those elements' frames. Flags: REF. */
    public function evenStyleName(string $value): static
    {
        return $this->with('evenStyleName', $value);
    }

    /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
    public function filter(string $value): static
    {
        return $this->with('filter', $value);
    }

    /** Sort keys applied to the detail rows within each group, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
    public function sortFields(array $value): static
    {
        return $this->with('sortFields', $value);
    }

    /** Print the rows of this detail band in several columns. Open the row to edit the mode, the column count or width, the spacing and the fill order. */
    public function multiColumn(array $value): static
    {
        return $this->with('multiColumn', $value);
    }

    /** After the last row of this detail band, fill the gap down to the next band or the page bottom with copies of the band that print no data: an element shows its literal text and evaluates no expression. */
    public function fillEmptySpace(bool $value): static
    {
        return $this->with('fillEmptySpace', $value);
    }

    /** Print this detail band and the detail report below it on one page when they fit; start both on the next page when they do not fit the rest of this one. */
    public function keepTogetherWithDetailReports(bool $value): static
    {
        return $this->with('keepTogetherWithDetailReports', $value);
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
