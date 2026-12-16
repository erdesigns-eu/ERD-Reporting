<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output PageDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

use ERDesigns\ReportClient\Builder\Draft;

/** An immutable Page under construction: one setter per property. Not final: the hand-written layer marks a label's and a receipt's page by subclassing it. */
readonly class PageDraft extends Draft
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct($members, 'Page', null, 'Page');
    }

    /** Identifier of this page, unique across the whole template. Letters, digits, underscore and hyphen; starts with a letter. */
    public function id(string $value): static
    {
        return $this->with('id', $value);
    }

    /** Page width in points (A4 is 595). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom. */
    public function width(int|float $value): static
    {
        return $this->with('width', $value);
    }

    /** Page height in points (A4 is 842). Required when paperKind is custom, which is the default; a named paper size states its own. Finite. Greater than zero when paperKind=custom. */
    public function height(int|float $value): static
    {
        return $this->with('height', $value);
    }

    /** A named paper size; custom, the default, takes the width and height the page states (DevExpress XtraReport.PaperKind). Default: "custom". */
    public function paperKind(Vocabulary\PaperKind|string $value): static
    {
        return $this->with('paperKind', $value);
    }

    /** Turn a named paper size on its side: its width and height swap (DevExpress XtraReport.Landscape). A custom page states the extent it means, so it takes no landscape. Default: false. */
    public function landscape(bool $value): static
    {
        return $this->with('landscape', $value);
    }

    /** The unprinted margin on each side of the page, in points. Open the row to edit each side. */
    public function margins(array $value): static
    {
        return $this->with('margins', $value);
    }

    /** The elements placed directly on this node. */
    public function elements(array $value): static
    {
        return $this->with('elements', $value);
    }

    /** The bands of the page, stacked from the top in the order given. */
    public function bands(array $value): static
    {
        return $this->with('bands', $value);
    }

    /** The guide lines the author placed, saved with the design. */
    public function guides(array $value): static
    {
        return $this->with('guides', $value);
    }

    /** Colour the whole page is filled with before anything else is drawn. Absent means no fill. */
    public function background(string $value): static
    {
        return $this->with('background', $value);
    }
}
