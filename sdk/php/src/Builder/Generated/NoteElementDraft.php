<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output NoteElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable note element under construction. */
final readonly class NoteElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('note', 'ReportNoteElement', $members);
    }

    /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
    public function text(string $value): static
    {
        return $this->with('text', $value);
    }
}
