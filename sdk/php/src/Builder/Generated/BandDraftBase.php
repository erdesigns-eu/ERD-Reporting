<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output BandDraftBase.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

use ERDesigns\ReportClient\Builder\Draft;

/** Setters of the members every Band carries, whatever its kind. */
abstract readonly class BandDraftBase extends Draft
{
    /**
     * @param string $kind The BandKind wire value.
     * @param string $schema The schema name of the variant.
     * @param array<string, mixed> $members The members written so far.
     */
    protected function __construct(string $kind, string $schema, array $members)
    {
        parent::__construct($members, 'Band', $kind, $schema);
    }

    /** Identifier of this node, unique on its page. Letters, digits, underscore and hyphen; starts with a letter. */
    public function id(string $value): static
    {
        return $this->with('id', $value);
    }

    /** Height of the band's content in points; the header bar on the canvas is not part of it. Finite. Greater than zero. */
    public function height(int|float $value): static
    {
        return $this->with('height', $value);
    }

    /** Expression that yields the rows this node repeats over. Flags: EXPRESSION. */
    public function dataSource(string $value): static
    {
        return $this->with('dataSource', $value);
    }

    /** Expression whose value starts a new group when it changes between rows. Flags: EXPRESSION. */
    public function groupExpression(string $value): static
    {
        return $this->with('groupExpression', $value);
    }

    /** Expression over the report data; the band prints only when it is true. Empty means always. May not read report.pageNumber or report.pageCount: they depend on the pagination this expression decides. Flags: EXPRESSION. */
    public function visibleWhen(string $value): static
    {
        return $this->with('visibleWhen', $value);
    }

    /** Style the band's elements inherit: a band paints nothing itself, and every member of its style (colour, background, the font group, padding, alignment and borders) passes to the elements directly in it, under each element's own members and style (DevExpress: a band's appearance propagates to its child controls; owner decision D-083). Flags: REF. */
    public function styleName(string $value): static
    {
        return $this->with('styleName', $value);
    }

    /** Which properties the band's style wins over values inherited from above it. */
    public function stylePriority(array $value): static
    {
        return $this->with('stylePriority', $value);
    }

    /** Appearance properties set by expression (colour, the font group, align, verticalAlign and styleName); they propagate to the band's elements like the band's style. */
    public function expressionBindings(array $value): static
    {
        return $this->with('expressionBindings', $value);
    }

    /** Formatting rules this band applies, in order: the last rule that is true wins. A rule's text-ish members propagate to the band's elements like the band's style; its visible hides or shows the whole band occurrence. At most MAX_REPORT_FORMATTING_RULES_PER_NODE items. */
    public function formattingRules(array $value): static
    {
        return $this->with('formattingRules', $value);
    }

    /** The elements placed directly on this node. */
    public function elements(array $value): static
    {
        return $this->with('elements', $value);
    }

    /** A description of the band for a screen reader (DevExpress: a band takes AccessibleDescription; it takes no link and no bookmark). */
    public function accessibleDescription(string $value): static
    {
        return $this->with('accessibleDescription', $value);
    }
}
