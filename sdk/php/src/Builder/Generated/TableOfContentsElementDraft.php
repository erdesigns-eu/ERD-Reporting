<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output TableOfContentsElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable tableOfContents element under construction. */
final readonly class TableOfContentsElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('tableOfContents', 'ReportTableOfContentsElement', $members);
    }

    /** The title printed above the entries. Absent: no title. */
    public function tocTitle(array $value): static
    {
        return $this->with('tocTitle', $value);
    }

    /** How entries print that have no level of their own (DevExpress LevelDefault). */
    public function levelDefault(array $value): static
    {
        return $this->with('levelDefault', $value);
    }

    /** How the entries of nesting level 1, 2, ... print, in order; a level the list does not reach uses levelDefault. At most MAX_REPORT_TOC_LEVELS items. */
    public function levels(array $value): static
    {
        return $this->with('levels', $value);
    }

    /** The deepest nesting level listed. Absent: no limit (DevExpress 0). Range 1 to 4294967295. */
    public function maxNestingLevel(int $value): static
    {
        return $this->with('maxNestingLevel', $value);
    }
}
