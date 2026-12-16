<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output ElementDraftBase.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

use ERDesigns\ReportClient\Builder\Draft;

/** Setters of the members every Element carries, whatever its kind. */
abstract readonly class ElementDraftBase extends Draft
{
    /**
     * @param string $kind The ElementKind wire value.
     * @param string $schema The schema name of the variant.
     * @param array<string, mixed> $members The members written so far.
     */
    protected function __construct(string $kind, string $schema, array $members)
    {
        parent::__construct($members, 'Element', $kind, $schema);
    }

    /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
    public function id(string $value): static
    {
        return $this->with('id', $value);
    }

    /** Position and size inside the band or page, in points. Open the row to edit each side. */
    public function frame(array $value): static
    {
        return $this->with('frame', $value);
    }

    /** Expression over the report data; the element prints only when it is true. Empty means always. Flags: EXPRESSION. */
    public function visibleWhen(string $value): static
    {
        return $this->with('visibleWhen', $value);
    }

    /** Stacking order among the elements of the same container: a higher value paints on top. Range 0 to 4294967295. */
    public function zIndex(int $value): static
    {
        return $this->with('zIndex', $value);
    }

    /** A locked element cannot be moved, resized or rotated on the canvas until it is unlocked. */
    public function locked(bool $value): static
    {
        return $this->with('locked', $value);
    }

    /** What happens to content that does not fit the frame: refuse the render, or clip it at the frame. Default: "refuse". */
    public function overflow(Vocabulary\OverflowBehavior|string $value): static
    {
        return $this->with('overflow', $value);
    }

    /** The border drawn around the frame. Open the row to set its style, colour, width and visibility. */
    public function border(array $value): static
    {
        return $this->with('border', $value);
    }

    /** Overrides border on the top edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
    public function borderTop(array $value): static
    {
        return $this->with('borderTop', $value);
    }

    /** Overrides border on the right edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
    public function borderRight(array $value): static
    {
        return $this->with('borderRight', $value);
    }

    /** Overrides border on the bottom edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
    public function borderBottom(array $value): static
    {
        return $this->with('borderBottom', $value);
    }

    /** Overrides border on the left edge only; a declared member here replaces border's on this side, and visible: false hides just this side. */
    public function borderLeft(array $value): static
    {
        return $this->with('borderLeft', $value);
    }

    /** The style of the style sheet this element applies. Flags: REF. */
    public function styleName(string $value): static
    {
        return $this->with('styleName', $value);
    }

    /** Which properties the style wins over this element's own values. */
    public function stylePriority(array $value): static
    {
        return $this->with('stylePriority', $value);
    }

    /** Appearance properties set by expression. */
    public function expressionBindings(array $value): static
    {
        return $this->with('expressionBindings', $value);
    }

    /** Formatting rules this element applies, in order: the last rule that is true wins (DevExpress XRControl.FormattingRules). On a table the rules are evaluated per record and style that record's cells. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
    public function formattingRules(array $value): static
    {
        return $this->with('formattingRules', $value);
    }

    /** The name a bookmark parent refers to, unique across the whole template (DevExpress XRControl.Name). An element that prints once per record is reached at its first print. */
    public function name(string $value): static
    {
        return $this->with('name', $value);
    }

    /** The text of this element's entry in the table of contents (DevExpress XRControl.Bookmark). Data-driven through expressionBindings. */
    public function bookmark(string $value): static
    {
        return $this->with('bookmark', $value);
    }

    /** The name of the element whose bookmark is this bookmark's parent; absent attaches it to the root (DevExpress XRControl.BookmarkParent). Flags: REF. */
    public function bookmarkParent(string $value): static
    {
        return $this->with('bookmarkParent', $value);
    }

    /** Where a click goes (DevExpress NavigateUrl): an http, https or mailto URL, or with target _self the name of an element of this report. Data-driven through expressionBindings. */
    public function navigateUrl(string $value): static
    {
        return $this->with('navigateUrl', $value);
    }

    /** The window or frame the link opens in (DevExpress Target): _self links to an element of this report, so navigateUrl is that element's name; absent, _blank, _parent, _search, _top or a frame name link to an address outside the report. A document has no frames, so only _self changes what is written. */
    public function target(string $value): static
    {
        return $this->with('target', $value);
    }

    /** What a screen reader reads for the element: the alternative text of a figure (DevExpress AccessibleDescription). Data-driven through expressionBindings. */
    public function accessibleDescription(string $value): static
    {
        return $this->with('accessibleDescription', $value);
    }

    /** The meaning of the element in a tagged PDF (DevExpress AccessibleRole); decorative leaves it out of the document structure. Default: "default". */
    public function accessibleRole(Vocabulary\AccessibleRole|string $value): static
    {
        return $this->with('accessibleRole', $value);
    }
}
