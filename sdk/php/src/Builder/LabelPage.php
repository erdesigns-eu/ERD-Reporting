<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder;

/**
 * `LabelPage::of`: a label page, whose size the report's target fixes.
 *
 * The engine refuses a label page that is not its media's size, so the author states no `width` or
 * `height`: `Report::define` derives them from the target (the media's millimetres, or the DYMO
 * roll's printable rectangle by `media.sku`) and refuses a size the author states anyway, since two
 * sources for one number can only disagree. `paperKind` and `landscape` are for paper and are refused too.
 */
final class LabelPage
{
    /**
     * @param array<string, mixed> $init The members of the page; no `width`, `height`, `paperKind` or `landscape`.
     * @return LabelPageDraft The page draft.
     *
     * @throws \InvalidArgumentException A member the page does not have.
     */
    public static function of(array $init = []): LabelPageDraft
    {
        return new LabelPageDraft($init);
    }
}
