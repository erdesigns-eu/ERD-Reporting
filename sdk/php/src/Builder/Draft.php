<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder;

/**
 * The root of every generated draft.
 *
 * A draft is an immutable record of the members an author has written so far. The generated
 * subclasses add one setter per property; each setter calls {@see Draft::with()}, which returns a
 * new draft and leaves this one unchanged.
 */
abstract readonly class Draft
{
    /** @var array<string, mixed> The members the author wrote, keyed by wire name. */
    public array $members;

    /**
     * @param array<string, mixed> $members The members written so far.
     * @param string $block The block this draft is: `Page`, `Band` or `Element`.
     * @param string|null $kind The discriminating `kind` value, or null for a block with none.
     * @param string $schema The schema name of the object, in `Generated\Schema::OBJECTS`.
     *
     * @throws \InvalidArgumentException A member the object does not have.
     */
    protected function __construct(array $members, public string $block, public ?string $kind, public string $schema)
    {
        Wire::assertKnownMembers($schema, $members);
        $this->members = $members;
    }

    /**
     * A copy of this draft with one member replaced.
     *
     * @param string $key The wire key.
     * @param mixed $value The new value.
     * @return static The new draft; this one is unchanged.
     */
    protected function with(string $key, mixed $value): static
    {
        return new static([...$this->members, $key => $value]);
    }
}
