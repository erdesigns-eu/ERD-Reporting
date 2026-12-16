<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output SubreportElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable subreport element under construction. */
final readonly class SubreportElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('subreport', 'ReportSubreportElement', $members);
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

    /** Name of the report this element prints, resolved by the host when the report is rendered. It is not embedded in this template. */
    public function reportRef(string $value): static
    {
        return $this->with('reportRef', $value);
    }

    /** The values handed to the subreport: each name becomes a root identifier of the subreport's data, evaluated in the scope of the band that holds this element. */
    public function parameters(array $value): static
    {
        return $this->with('parameters', $value);
    }

    /** Whether the subreport prints on pages of its own, with its own page size, instead of flowing into this report's pages. */
    public function generateOwnPages(bool $value): static
    {
        return $this->with('generateOwnPages', $value);
    }
}
