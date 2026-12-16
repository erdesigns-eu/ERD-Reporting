<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output RichTextElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable richText element under construction. */
final readonly class RichTextElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('richText', 'ReportRichTextElement', $members);
    }

    /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
    public function cornerRadius(int|float $value): static
    {
        return $this->with('cornerRadius', $value);
    }

    /** The styled runs of a rich-text element, in print order. At least 1 item(s) when kind=richText. */
    public function spans(array $value): static
    {
        return $this->with('spans', $value);
    }

    /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
    public function textDirection(Vocabulary\TextDirection|string $value): static
    {
        return $this->with('textDirection', $value);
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

    /** Distance from one line's top to the next, as a multiple of that line's own resolved size (the em box). Line k starts at the previous line's own top plus that line's own size times this factor, so a single-line block never applies it. Default: 1.2. Greater than zero when kind=text|richText|pageNumber|pageCount. */
    public function lineSpacing(int|float $value): static
    {
        return $this->with('lineSpacing', $value);
    }

    /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
    public function verticalAlign(Vocabulary\VerticalAlign|string $value): static
    {
        return $this->with('verticalAlign', $value);
    }

    /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
    public function padding(array $value): static
    {
        return $this->with('padding', $value);
    }

    /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
    public function align(Vocabulary\TextAlign|string $value): static
    {
        return $this->with('align', $value);
    }

    /** Whether text that is wider than the content box breaks onto further lines (true, the default) or stays on one line and is cut by the frame, a maxLines of one, or trimming. A line breaks at the opportunities UAX #14 allows, and a word wider than the box breaks at the last grapheme-cluster boundary that fits. Default: true. */
    public function wrap(bool $value): static
    {
        return $this->with('wrap', $value);
    }

    /** The most lines the text shows; the rest is cut, with trimming deciding whether a mark says so. Absent means no limit. Range 1 to 4294967295 when kind=text|richText|pageNumber|pageCount. */
    public function maxLines(int $value): static
    {
        return $this->with('maxLines', $value);
    }

    /** What the last visible line shows when text is cut short -- by maxLines, or, with wrap off, by a line wider than the content box: nothing (none) or an ellipsis. Applies at the size textFit reached. Default: "none". */
    public function trimming(Vocabulary\TextTrimming|string $value): static
    {
        return $this->with('trimming', $value);
    }

    /** Whether the size shrinks, no lower than minSize, until the text fits the content box (shrink) or the text keeps its declared size (none). Shrinking runs first; maxLines and trimming then apply at the size reached. Default: "none". */
    public function textFit(Vocabulary\TextFit|string $value): static
    {
        return $this->with('textFit', $value);
    }

    /** The smallest font size, in points, that textFit: shrink may reduce the text to. Required when textFit is shrink, and refused when it is not (an absent textFit is none). On a `printer:` font it must be one of the resident font's whole-number magnifications, like size. Greater than zero when kind=text|richText|pageNumber|pageCount. */
    public function minSize(int|float $value): static
    {
        return $this->with('minSize', $value);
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

    /** Whether the element prints whole: when it does not fit the rest of the page it moves to the next page. false lets a text be cut between two of its lines at a page break, the first lines on this page and the rest on the next. A text taller than a page is cut regardless. (DevExpress XRControl.KeepTogether, default true.) Default: true. */
    public function keepTogether(bool $value): static
    {
        return $this->with('keepTogether', $value);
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
