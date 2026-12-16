<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output VerticalHeaderBandDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable verticalHeader band under construction. */
final readonly class VerticalHeaderBandDraft extends BandDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('verticalHeader', 'ReportVerticalHeaderBand', $members);
    }

    /** Group header, group footer or vertical header: print this band on every page its group (or its records) continues onto: a header again at the top of each such page, a footer at the end of each such page that the group does not end on, a vertical header in front of the records of each page. (DevExpress GroupBand.RepeatEveryPage and VerticalHeaderBand.RepeatEveryPage.) */
    public function repeatEveryPage(bool $value): static
    {
        return $this->with('repeatEveryPage', $value);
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
}
