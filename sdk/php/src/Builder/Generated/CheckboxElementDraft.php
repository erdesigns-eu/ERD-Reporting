<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output CheckboxElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable checkbox element under construction. */
final readonly class CheckboxElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('checkbox', 'ReportCheckboxElement', $members);
    }

    /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
    public function cornerRadius(int|float $value): static
    {
        return $this->with('cornerRadius', $value);
    }

    /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
    public function text(string $value): static
    {
        return $this->with('text', $value);
    }

    /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
    public function expression(string $value): static
    {
        return $this->with('expression', $value);
    }

    /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
    public function font(string $value): static
    {
        return $this->with('font', $value);
    }

    /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
    public function size(int|float $value): static
    {
        return $this->with('size', $value);
    }

    /** Bold weight. */
    public function bold(bool $value): static
    {
        return $this->with('bold', $value);
    }

    /** Italic style. */
    public function italic(bool $value): static
    {
        return $this->with('italic', $value);
    }

    /** Underlined text. */
    public function underline(bool $value): static
    {
        return $this->with('underline', $value);
    }

    /** Struck-through text. */
    public function strikethrough(bool $value): static
    {
        return $this->with('strikethrough', $value);
    }

    /** Base direction the text resolves under: ltr, rtl, or auto (decided per rendered value from its own text, UAX #9 P2-P3). Default: "ltr". */
    public function textDirection(Vocabulary\TextDirection|string $value): static
    {
        return $this->with('textDirection', $value);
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

    /** The state the check box shows when it has no expression: unchecked, checked or indeterminate. Default: "unchecked". */
    public function checkState(Vocabulary\CheckState|string $value): static
    {
        return $this->with('checkState', $value);
    }

    /** Expression over the report data whose result is the caption instead of text (DevExpress binds Text beside CheckBoxState). Flags: EXPRESSION. */
    public function captionExpression(string $value): static
    {
        return $this->with('captionExpression', $value);
    }

    /** The predefined glyph the states are drawn with. Default: "standardBox1". */
    public function glyphStyle(Vocabulary\GlyphStyle|string $value): static
    {
        return $this->with('glyphStyle', $value);
    }

    /** Where the glyph sits in the frame; the caption takes the rest. Default: "start". */
    public function glyphAlignment(Vocabulary\GlyphAlignment|string $value): static
    {
        return $this->with('glyphAlignment', $value);
    }

    /** Width and height of the glyph in points. Absent: a square the height of one line of the caption's font. */
    public function glyphSize(array $value): static
    {
        return $this->with('glyphSize', $value);
    }

    /** A glyph image for each state, replacing glyphStyle for the states it names. */
    public function customGlyphs(array $value): static
    {
        return $this->with('customGlyphs', $value);
    }
}
