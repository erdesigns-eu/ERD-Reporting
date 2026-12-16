<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output CrossTabElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable crossTab element under construction. */
final readonly class CrossTabElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('crossTab', 'ReportCrossTabElement', $members);
    }

    /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
    public function dataSource(string $value): static
    {
        return $this->with('dataSource', $value);
    }

    /** Space between a cell's border and its content, in points. Default: 2. Range 0 to inf when kind=table|crossTab. */
    public function cellPadding(int|float $value): static
    {
        return $this->with('cellPadding', $value);
    }

    /** Expression over the row; only rows for which it is truthy are kept (DevExpress FilterString). Flags: EXPRESSION. */
    public function filter(string $value): static
    {
        return $this->with('filter', $value);
    }

    /** Height of one table row in points. Absent: the frame's height is divided evenly between the header row and the data rows. Present: each data row is this tall, or as tall as its tallest cell when canGrow is on, and the table is as tall as its rows, so it may run onto further pages. Greater than zero when kind=table|crossTab. */
    public function rowHeight(int|float $value): static
    {
        return $this->with('rowHeight', $value);
    }

    /** The fields whose values become row headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items. */
    public function rowFields(array $value): static
    {
        return $this->with('rowFields', $value);
    }

    /** The fields whose values become column headers, outermost first. At most MAX_REPORT_CROSSTAB_FIELDS items. */
    public function columnFields(array $value): static
    {
        return $this->with('columnFields', $value);
    }

    /** The fields summarised where a row and a column meet. At least 1 item(s) when kind=crossTab. At most MAX_REPORT_CROSSTAB_FIELDS items. */
    public function dataFields(array $value): static
    {
        return $this->with('dataFields', $value);
    }

    /** Where totals and headers sit. */
    public function crossTabLayout(array $value): static
    {
        return $this->with('crossTabLayout', $value);
    }

    /** How a cross-tab wider or taller than the page is cut. */
    public function crossTabPrint(array $value): static
    {
        return $this->with('crossTabPrint', $value);
    }

    /** Print a total row for each outer row field value. Default: true. */
    public function showRowTotals(bool $value): static
    {
        return $this->with('showRowTotals', $value);
    }

    /** Print a total column for each outer column field value. Default: true. */
    public function showColumnTotals(bool $value): static
    {
        return $this->with('showColumnTotals', $value);
    }

    /** Print the grand total row. Default: true. */
    public function showRowGrandTotals(bool $value): static
    {
        return $this->with('showRowGrandTotals', $value);
    }

    /** Print the grand total column. Default: true. */
    public function showColumnGrandTotals(bool $value): static
    {
        return $this->with('showColumnGrandTotals', $value);
    }

    /** The text of a total header (the header of the total of one value of an outer field). Absent: Total (CROSSTAB_TOTAL_TEXT); empty prints an empty header. Default: "Total". Flags: EMPTY_OK. */
    public function totalText(string $value): static
    {
        return $this->with('totalText', $value);
    }

    /** The text of a grand total header. Absent: Grand Total (CROSSTAB_GRAND_TOTAL_TEXT); empty prints an empty header. Default: "Grand Total". Flags: EMPTY_OK. */
    public function grandTotalText(string $value): static
    {
        return $this->with('grandTotalText', $value);
    }

    /** Width in points of each row-header column. Default: 80. Greater than zero when kind=crossTab. */
    public function rowHeaderWidth(int|float $value): static
    {
        return $this->with('rowHeaderWidth', $value);
    }

    /** Width in points of each data column. Default: 60. Greater than zero when kind=crossTab. */
    public function columnWidth(int|float $value): static
    {
        return $this->with('columnWidth', $value);
    }

    /** Whether a data column follows the width of its content (DevExpress ColumnAutoWidthMode). Default: "none". */
    public function columnAutoWidth(Vocabulary\CrossTabAutoWidth|string $value): static
    {
        return $this->with('columnAutoWidth', $value);
    }

    /** Style of the header cells; absent: the element's styleName (DevExpress HeaderAreaStyle). Flags: REF. */
    public function headerAreaStyleName(string $value): static
    {
        return $this->with('headerAreaStyleName', $value);
    }

    /** Style of the data cells; absent: the element's styleName. Flags: REF. */
    public function dataAreaStyleName(string $value): static
    {
        return $this->with('dataAreaStyleName', $value);
    }

    /** Style of the total and grand total cells; absent: the element's styleName. Flags: REF. */
    public function totalAreaStyleName(string $value): static
    {
        return $this->with('totalAreaStyleName', $value);
    }
}
