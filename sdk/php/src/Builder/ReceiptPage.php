<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder;

/**
 * `ReceiptPage::of`: a receipt page, whose width the report's target fixes.
 *
 * The engine refuses a receipt page that is not the printable strip of its roll, so the author
 * states no `width`: `Report::define` derives it from the target's `paperWidth` and `density` and
 * refuses a width the author states. The `height` is the design height in points, which the engine
 * leaves free, and is required. `paperKind` and `landscape` are for paper and are refused.
 */
final class ReceiptPage
{
    /**
     * @param array<string, mixed> $init The members of the page, including its design `height`; no `width`, `paperKind` or `landscape`.
     * @return ReceiptPageDraft The page draft.
     *
     * @throws \InvalidArgumentException A member the page does not have.
     */
    public static function of(array $init = []): ReceiptPageDraft
    {
        return new ReceiptPageDraft($init);
    }
}
