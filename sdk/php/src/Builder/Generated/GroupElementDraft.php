<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output GroupElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable group element under construction. */
final readonly class GroupElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('group', 'ReportGroupElement', $members);
    }

    /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
    public function cornerRadius(int|float $value): static
    {
        return $this->with('cornerRadius', $value);
    }

    /** The elements grouped inside this group; their frames are relative to the group. At least 1 item(s) when kind=group. Nesting depth limited by MAX_REPORT_TEMPLATE_GROUP_DEPTH when kind=group. */
    public function children(array $value): static
    {
        return $this->with('children', $value);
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
}
