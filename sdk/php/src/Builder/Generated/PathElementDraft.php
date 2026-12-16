<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output PathElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable path element under construction. */
final readonly class PathElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('path', 'ReportPathElement', $members);
    }

    /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
    public function cornerRadius(int|float $value): static
    {
        return $this->with('cornerRadius', $value);
    }

    /** Stroke width of the line, shape or path, in points: how heavy the frame's edge, or a shape/path's outline, prints. On a shape or path, 0 means no outline at all. Default: 1. Greater than zero when kind=line|crossBandLine. Range 0 to inf when kind=shape|path|crossBandBox. */
    public function thickness(int|float $value): static
    {
        return $this->with('thickness', $value);
    }

    /** Stroke pattern of the line, shape or path: solid, dashed or dotted, with the dash scaled to the thickness. Default: "solid". */
    public function style(Vocabulary\StrokeStyle|string $value): static
    {
        return $this->with('style', $value);
    }

    /** The path to draw, in SVG path syntax, in the frame's own coordinates. */
    public function pathData(string $value): static
    {
        return $this->with('pathData', $value);
    }

    /** Colour the inside of a shape or path is filled with. Absent means no fill. */
    public function fill(string $value): static
    {
        return $this->with('fill', $value);
    }

    /** Which winding rule decides what is inside a path's fill: nonzero (the default) or evenodd. Default: "nonzero". */
    public function fillRule(Vocabulary\FillRule|string $value): static
    {
        return $this->with('fillRule', $value);
    }

    /** Ink: the colour a text, page-number or page-count element's run is drawn in, and the stroke of a line, shape or path. Absent means the default ink. */
    public function color(string $value): static
    {
        return $this->with('color', $value);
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
}
