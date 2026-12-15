/**
 * `labelPage` and `receiptPage`: a page whose size the report's target fixes.
 *
 * The engine refuses a label page that is not its media's size and a receipt page that is not the
 * printable strip of its roll (`LabelPageMatchesMedia`, `ReceiptPageMatchesPaper`). So the author
 * of such a page states no size: `defineReport` derives it from the target with the generated
 * `labelPageSize` and `receiptPageWidth`, and refuses a size the author states, since two sources
 * for one number can only disagree. A receipt page states its design height, which the engine
 * leaves free. A DYMO label page is sized from the engine's roll catalogue by the media's sku.
 */

import { PageDraft } from './generated/drafts.ts';
import type { ReportPageInit } from './generated/drafts.ts';

/** Members a label or receipt page never takes: the size is not a free choice, and a named paper size is for paper. */
type SizedByTarget = 'width' | 'height' | 'paperKind' | 'landscape';

/** A label page: the size comes from the target (the media's millimetres, or the DYMO roll's printable rectangle). */
export type LabelPageInit = Omit<ReportPageInit, SizedByTarget>;

/** A receipt page: the width comes from the target's roll and density; the height is the design height, in points. */
export type ReceiptPageInit = Omit<ReportPageInit, SizedByTarget> & {
  /** The design height in points; the strip grows to the length of its data when the receipt renders. */
  readonly height: number;
};

/** A page that is a label's: `defineReport` fills its size from the target. */
export class LabelPageDraft extends PageDraft {}

/** A page that is a receipt's: `defineReport` fills its width from the target. */
export class ReceiptPageDraft extends PageDraft {}

/**
 * A label page.
 *
 * @param init Members of the page; no `width` or `height`.
 * @returns The page draft.
 */
export function labelPage(init: LabelPageInit): LabelPageDraft {
  return new LabelPageDraft(init);
}

/**
 * A receipt page.
 *
 * @param init Members of the page: its design `height`, and no `width`.
 * @returns The page draft.
 */
export function receiptPage(init: ReceiptPageInit): ReceiptPageDraft {
  return new ReceiptPageDraft(init);
}
