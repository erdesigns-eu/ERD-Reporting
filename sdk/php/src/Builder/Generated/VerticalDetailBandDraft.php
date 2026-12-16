<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output VerticalDetailBandDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable verticalDetail band under construction. */
final readonly class VerticalDetailBandDraft extends BandDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('verticalDetail', 'ReportVerticalDetailBand', $members);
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

    /** The sub-bands of this band, printed straight after it in order. Each is a band of kind subBand with its own height, elements and visibleWhen, printed in the same row and group scope as this band. At most MAX_REPORT_SUB_BANDS_PER_BAND items. */
    public function subBands(array $value): static
    {
        return $this->with('subBands', $value);
    }

    /** Vertical bands: the width of the band's column in points; every vertical band declares it, and a record of a vertical detail band is this wide. Greater than zero. */
    public function width(int|float $value): static
    {
        return $this->with('width', $value);
    }

    /** Vertical detail band: whether records that do not fit across the page continue on the next page or in a strip below on the same page. Default: "acrossOnly". */
    public function bandLayout(Vocabulary\VerticalBandLayout|string $value): static
    {
        return $this->with('bandLayout', $value);
    }

    /** Vertical detail band: print the records from right to left; the vertical header band then sits at the right end and the vertical total band at the left end. (DevExpress follows the report's right-to-left setting.) */
    public function rightToLeft(bool $value): static
    {
        return $this->with('rightToLeft', $value);
    }
}
