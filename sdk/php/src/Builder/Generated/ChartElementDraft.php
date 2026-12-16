<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output ChartElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable chart element under construction. */
final readonly class ChartElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('chart', 'ReportChartElement', $members);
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

    /** The chart drawn from the series. */
    public function chartKind(Vocabulary\ChartKind|string $value): static
    {
        return $this->with('chartKind', $value);
    }

    /** The data series the chart draws, each with an expression per row. At least 1 item(s) when kind=chart. */
    public function series(array $value): static
    {
        return $this->with('series', $value);
    }

    /** Where the legend sits relative to the plot. Default: "bottom". */
    public function legendPosition(Vocabulary\LegendPosition|string $value): static
    {
        return $this->with('legendPosition', $value);
    }

    /** How the legend is aligned along its side. Default: "left". */
    public function legendAlign(Vocabulary\LegendAlign|string $value): static
    {
        return $this->with('legendAlign', $value);
    }

    /** The border drawn around the legend. */
    public function legendBorder(array $value): static
    {
        return $this->with('legendBorder', $value);
    }

    /** Space between the plot and the legend, in points. Default: 6. Range 0 to inf when kind=chart. */
    public function legendGap(int|float $value): static
    {
        return $this->with('legendGap', $value);
    }

    /** Space inside the legend's border, in points. Default: 5. Range 0 to inf when kind=chart. */
    public function legendPadding(int|float $value): static
    {
        return $this->with('legendPadding', $value);
    }

    /** What happens when the legend does not fit its side. Default: "ellipsis". */
    public function legendOverflow(Vocabulary\LegendOverflow|string $value): static
    {
        return $this->with('legendOverflow', $value);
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

    /** Titles docked to the chart's edges, in order (DevExpress Titles). At most MAX_REPORT_CHART_TITLES items. */
    public function titles(array $value): static
    {
        return $this->with('titles', $value);
    }

    /** Title, range and grid lines of the category axis (DevExpress AxisX). */
    public function categoryAxis(array $value): static
    {
        return $this->with('categoryAxis', $value);
    }

    /** Title, range and grid lines of the value axis (DevExpress AxisY). */
    public function valueAxis(array $value): static
    {
        return $this->with('valueAxis', $value);
    }

    /** Colours handed to series and slices in order, replacing the engine's six; a series or slice past the last takes the muted ink as before (DevExpress custom palette). At most MAX_REPORT_CHART_PALETTE items. */
    public function palette(array $value): static
    {
        return $this->with('palette', $value);
    }

    /** Expression over each row whose value names the series the row belongs to: one series is generated per distinct value (DevExpress SeriesDataMember). Flags: EXPRESSION. */
    public function seriesBy(string $value): static
    {
        return $this->with('seriesBy', $value);
    }

    /** How each generated series is drawn and named. */
    public function seriesTemplate(array $value): static
    {
        return $this->with('seriesTemplate', $value);
    }

    /** Order of the generated series by name; none keeps the order of first appearance (DevExpress SeriesSorting). Default: "none". */
    public function seriesSorting(Vocabulary\SortOrder|string $value): static
    {
        return $this->with('seriesSorting', $value);
    }

    /** A named palette whose colours go to the series and slices in order (DevExpress PaletteName). Absent: the engine's own six, which is the palette named default. A custom palette and a named one are alternatives. Default: "default". */
    public function paletteName(Vocabulary\ChartPaletteName|string $value): static
    {
        return $this->with('paletteName', $value);
    }
}
