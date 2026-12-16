<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder;

/** Proposes identifiers for nodes whose author wrote none, in document order. */
final class IdentifierScope
{
    /** @var array<string, true> */
    private array $used = [];

    /** @var array<string, int> */
    private array $counters = [];

    /** @param list<string> $used Identifiers the author wrote; they are never proposed. */
    public function __construct(array $used = [])
    {
        foreach ($used as $id) {
            $this->used[$id] = true;
        }
    }

    /**
     * The next free `<prefix>-<n>`.
     *
     * @param string $prefix A prefix that starts with a letter.
     * @return string An identifier no node of the scope uses.
     */
    public function next(string $prefix): string
    {
        $count = $this->counters[$prefix] ?? 0;
        do {
            $count++;
            $id = $prefix . '-' . $count;
        } while (isset($this->used[$id]));
        $this->counters[$prefix] = $count;
        $this->used[$id] = true;

        return $id;
    }
}
