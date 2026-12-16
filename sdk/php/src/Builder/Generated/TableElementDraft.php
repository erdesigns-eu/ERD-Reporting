<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output TableElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable table element under construction. */
final readonly class TableElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('table', 'ReportTableElement', $members);
    }

    /** Table: style of the odd rows (DevExpress OddStyleName; the first row is EVEN, decision 2.4). Flags: REF. */
    public function oddStyleName(string $value): static
    {
        return $this->with('oddStyleName', $value);
    }

    /** Table: style of the even rows. Flags: REF. */
    public function evenStyleName(string $value): static
    {
        return $this->with('evenStyleName', $value);
    }

    /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
    public function cornerRadius(int|float $value): static
    {
        return $this->with('cornerRadius', $value);
    }

    /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
    public function dataSource(string $value): static
    {
        return $this->with('dataSource', $value);
    }

    /** The columns of the table, in print order. At least 1 item(s) when kind=table. */
    public function columns(array $value): static
    {
        return $this->with('columns', $value);
    }

    /** Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab. */
    public function cellPadding(int|float $value): static
    {
        return $this->with('cellPadding', $value);
    }

    /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
    public function background(string $value): static
    {
        return $this->with('background', $value);
    }

    /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
    public function opacity(int|float $value): static
    {
        return $this->with('opacity', $value);
    }

    /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
    public function filter(string $value): static
    {
        return $this->with('filter', $value);
    }

    /** Sort keys applied to the rows, first key first (DevExpress DetailBand.SortFields). At most MAX_REPORT_SORT_FIELDS items. */
    public function sortFields(array $value): static
    {
        return $this->with('sortFields', $value);
    }

    /** Whether the element's height may grow so that all its content shows. Elements entirely below it move down by the growth, and the band grows with them; an element that overlaps it does not move. Ignored while anchorVertical is bottom or both. On a table it lets a row grow to its tallest cell; on a group it lets the group grow to its lowest child. Default: true. */
    public function canGrow(bool $value): static
    {
        return $this->with('canGrow', $value);
    }

    /** Whether the element's height may shrink to its content when the content is shorter than the frame. Elements entirely below it move up only as far as everything above them allows, so a neighbour beside it that does not shrink holds them in place. Ignored while anchorVertical is bottom or both. */
    public function canShrink(bool $value): static
    {
        return $this->with('canShrink', $value);
    }

    /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
    public function anchorVertical(Vocabulary\VerticalAnchor|string $value): static
    {
        return $this->with('anchorVertical', $value);
    }

    /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
    public function anchorHorizontal(Vocabulary\HorizontalAnchor|string $value): static
    {
        return $this->with('anchorHorizontal', $value);
    }

    /** Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab. */
    public function rowHeight(int|float $value): static
    {
        return $this->with('rowHeight', $value);
    }

    /** Whether the header row prints again at the top of every page the table continues onto. Default: true. */
    public function repeatHeader(bool $value): static
    {
        return $this->with('repeatHeader', $value);
    }

    /** Static rows printed above the data, repeating with repeatHeader. Absent: one header row from the columns' header members, as before. At most MAX_REPORT_TABLE_STATIC_ROWS items. */
    public function headerRows(array $value): static
    {
        return $this->with('headerRows', $value);
    }

    /** Static rows printed once, after the last data row. Their cells' summary.* calls total the table's rows. At most MAX_REPORT_TABLE_STATIC_ROWS items. */
    public function totalRows(array $value): static
    {
        return $this->with('totalRows', $value);
    }
}
