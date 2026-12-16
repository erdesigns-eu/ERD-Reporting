<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output CharacterCombElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable characterComb element under construction. */
final readonly class CharacterCombElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('characterComb', 'ReportCharacterCombElement', $members);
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

    /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
    public function align(Vocabulary\TextAlign|string $value): static
    {
        return $this->with('align', $value);
    }

    /** Output format of the printed value: a .NET composite format string such as Total: {0:#,##0.00} EUR (DevExpress XRLabel.TextFormatString). Flags: FORMAT_STRING. */
    public function format(string $value): static
    {
        return $this->with('format', $value);
    }

    /** The Excel number format of the cell this value is written to, such as #,##0.00 or dd-mm-yyyy, written as is (DevExpress XRControl.XlsxFormatString). Read only by the XLSX output, and only when textExportMode is value; absent translates format. */
    public function xlsxFormat(string $value): static
    {
        return $this->with('xlsxFormat', $value);
    }

    /** Text printed when the bound value is null. Absent means a blank (DevExpress XRLabel.NullValueText). */
    public function nullValueText(string $value): static
    {
        return $this->with('nullValueText', $value);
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

    /** Whether the width follows the text: the edge the text is aligned to stays where it is and the other edge moves. With wrap on the width can only decrease; with wrap off it can also increase. Other elements do not move. */
    public function autoWidth(bool $value): static
    {
        return $this->with('autoWidth', $value);
    }

    /** Whether the cell size follows the font. Default: "custom". */
    public function cellSizeMode(Vocabulary\CombSizeMode|string $value): static
    {
        return $this->with('cellSizeMode', $value);
    }

    /** Cell width in points; read when cellSizeMode is custom or autoHeight. Default: 14. Greater than zero when kind=characterComb. */
    public function cellWidth(int|float $value): static
    {
        return $this->with('cellWidth', $value);
    }

    /** Cell height in points; read when cellSizeMode is custom or autoWidth. Default: 18. Greater than zero when kind=characterComb. */
    public function cellHeight(int|float $value): static
    {
        return $this->with('cellHeight', $value);
    }

    /** Space between two cells of a row, in points. Default: 0. Range 0 to inf when kind=characterComb. */
    public function cellHorizontalSpacing(int|float $value): static
    {
        return $this->with('cellHorizontalSpacing', $value);
    }

    /** Space between two rows of cells, in points. Default: 0. Range 0 to inf when kind=characterComb. */
    public function cellVerticalSpacing(int|float $value): static
    {
        return $this->with('cellVerticalSpacing', $value);
    }
}
