<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output ImageElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable image element under construction. */
final readonly class ImageElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('image', 'ReportImageElement', $members);
    }

    /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
    public function cornerRadius(int|float $value): static
    {
        return $this->with('cornerRadius', $value);
    }

    /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
    public function expression(string $value): static
    {
        return $this->with('expression', $value);
    }

    /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
    public function assetId(string $value): static
    {
        return $this->with('assetId', $value);
    }

    /** How the image is scaled into its frame. Default: "fill". */
    public function fit(Vocabulary\ImageFit|string $value): static
    {
        return $this->with('fit', $value);
    }

    /** Where the image sits inside its frame when it does not fill it. Default: "center". */
    public function anchor(Vocabulary\ImageAnchor|string $value): static
    {
        return $this->with('anchor', $value);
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

    /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
    public function padding(array $value): static
    {
        return $this->with('padding', $value);
    }

    /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
    public function processDuplicates(Vocabulary\ProcessDuplicatesMode|string $value): static
    {
        return $this->with('processDuplicates', $value);
    }

    /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
    public function processDuplicatesTarget(Vocabulary\ProcessDuplicatesTarget|string $value): static
    {
        return $this->with('processDuplicatesTarget', $value);
    }

    /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
    public function tag(string $value): static
    {
        return $this->with('tag', $value);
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
