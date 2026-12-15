/**
 * `defineReport`: a template as typed values, ending in the exact JSON document a render request
 * carries.
 *
 * The thin layer does five things: it writes the fixed members, defaults the target to paper,
 * proposes identifiers the author left out, drops members set to `undefined`, and freezes the
 * result. It does not rename a member, nest differently from the wire, or invent a member: the
 * member names, types and vocabularies all come from the generated files.
 */

import { Draft } from './draft.ts';
import { ReportClientConfigError } from '../errors.ts';
import { BLOCKS, TEMPLATE_CONSTANTS } from './generated/drafts.ts';
import type { BlockName, PageDraft, ReportTemplateInit } from './generated/drafts.ts';
import type { ReportPage, ReportTarget, ReportTemplate } from './generated/model.ts';
import { CATALOGUE_LABEL_LANGUAGE, labelPageSize, receiptPageWidth } from './generated/pagesize.ts';
import { IdentifierScope } from './identifiers.ts';
import { LabelPageDraft, ReceiptPageDraft } from './pages.ts';

/** What `defineReport` accepts: the generated template init, with the target optional (paper). */
export type ReportInit = Omit<ReportTemplateInit, 'target' | 'pages'> & {
  /** What the report renders for. Defaults to `{ kind: 'paper' }`. */
  readonly target?: ReportTarget;
  /** The pages: drafts from `page(...)` or plain pages. */
  readonly pages: readonly (PageDraft | ReportPage)[];
};

/** A plain JSON object. */
type Json = Record<string, unknown>;

/**
 * @param value Any value.
 * @returns Whether it is a plain object.
 */
function isRecord(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Copies a JSON value, dropping members that are `undefined`, which JSON cannot express.
 *
 * @param value The value.
 * @returns A deep copy.
 */
function plain(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => plain(item));
  }
  if (isRecord(value)) {
    const out: Json = {};
    for (const [key, member] of Object.entries(value)) {
      if (member !== undefined) {
        out[key] = plain(member);
      }
    }

    return out;
  }

  return value;
}

/**
 * The members and kind of a draft or a plain block.
 *
 * @param value A draft or a plain object.
 * @returns Its members and its discriminant.
 */
function parts(value: Draft | Json): { members: Json; kind: string | undefined } {
  if (value instanceof Draft) {
    return { members: value.members as Json, kind: value.kind };
  }

  return { members: value, kind: typeof value['kind'] === 'string' ? value['kind'] : undefined };
}

/**
 * Collects the identifiers the author wrote in a block tree.
 *
 * @param value A draft or plain block.
 * @param block Which block it is.
 * @param into The set to fill.
 */
function collectIds(value: Draft | Json, block: BlockName, into: Set<string>): void {
  const { members } = parts(value);
  if (typeof members['id'] === 'string') {
    into.add(members['id']);
  }
  for (const { member, child } of BLOCKS[block].children) {
    const list = members[member];
    if (Array.isArray(list)) {
      for (const item of list as (Draft | Json)[]) {
        collectIds(item, child as BlockName, into);
      }
    }
  }
}

/**
 * Turns a draft or plain block into its wire object, proposing identifiers and recursing into
 * child blocks.
 *
 * @param value A draft or plain block.
 * @param block Which block it is.
 * @param scope The page's identifier scope.
 * @param fallbackPrefix The prefix for a block with a literal prefix.
 * @returns The wire object.
 */
function materialise(value: Draft | Json, block: BlockName, scope: IdentifierScope): Json {
  const { members, kind } = parts(value);
  const info = BLOCKS[block];
  const out = plain(members) as Json;
  if (kind !== undefined) {
    out['kind'] = kind;
  }
  if (typeof out['id'] !== 'string') {
    const prefix = info.idPrefix === 'kind' ? kind : info.idPrefix;
    if (prefix === undefined) {
      throw new TypeError(`a ${block} without a kind cannot take a proposed identifier`);
    }
    out['id'] = scope.next(prefix);
  }
  for (const { member, child } of info.children) {
    const list = members[member];
    if (Array.isArray(list)) {
      out[member] = list.map((item) => materialise(item as Draft | Json, child as BlockName, scope));
    }
  }

  return out;
}

/**
 * Freezes a value and everything reachable through plain objects and arrays.
 *
 * @param value The value.
 * @returns The same value, frozen.
 */
function deepFreeze<T>(value: T): T {
  if (typeof value === 'object' && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const member of Object.values(value)) {
      deepFreeze(member);
    }
  }

  return value;
}

/** A built template: the wire document, frozen. */
export class BuiltReport {
  /** The wire document: exactly what a render request's `template` carries. */
  public readonly template: ReportTemplate;

  /** @param template The finished document. */
  public constructor(template: ReportTemplate) {
    this.template = deepFreeze(template);
  }

  /** The target kind: `paper`, `label` or `receipt`. */
  public get kind(): ReportTarget['kind'] {
    return this.template.target.kind;
  }

  /**
   * The wire document, so that `JSON.stringify(report)` is the template text.
   *
   * @returns The document.
   */
  public toJSON(): ReportTemplate {
    return this.template;
  }

  /**
   * A new report with top-level members replaced.
   *
   * @param patch Members to replace; pages must be plain pages.
   * @returns The new report; this one is unchanged.
   */
  public with(patch: Partial<Omit<ReportTemplate, 'format' | 'templateVersion'>>): BuiltReport {
    return new BuiltReport({ ...(plain({ ...this.template, ...patch }) as ReportTemplate) });
  }
}

/**
 * Fills the size of a page written with `labelPage` or `receiptPage` from the report's target.
 * A size the author stated is refused, not overridden: two sources for one number can only
 * disagree. A DYMO label page is sized from the engine's roll catalogue by the media's sku.
 *
 * @param draft The page as the author wrote it.
 * @param page The page's wire object, which this fills.
 * @param target The report's target.
 * @throws ReportClientConfigError When the page does not fit the target.
 */
function sizeFromTarget(draft: Draft | Json, page: Json, target: ReportTarget): void {
  const isLabel = draft instanceof LabelPageDraft;
  if (!isLabel && !(draft instanceof ReceiptPageDraft)) {
    return;
  }
  const refuse = (message: string): never => {
    throw new ReportClientConfigError(message);
  };
  if (target.kind !== (isLabel ? 'label' : 'receipt')) {
    refuse(`${isLabel ? 'labelPage' : 'receiptPage'} needs a ${isLabel ? 'label' : 'receipt'} target, and this report's target is ${target.kind}`);
  }
  for (const member of ['paperKind', 'landscape']) {
    if (page[member] !== undefined) {
      refuse(`${isLabel ? 'labelPage' : 'receiptPage'} takes no ${member}: it is for paper pages`);
    }
  }
  const { width, height } = page;
  if (isLabel && target.kind === 'label') {
    if (width !== undefined || height !== undefined) {
      refuse(`a ${target.language} label page takes its size from the target's media: omit width and height`);
    }
    const size = labelPageSize(target);
    if (size === undefined) {
      refuse(
        target.language === CATALOGUE_LABEL_LANGUAGE
          ? `the roll catalogue has no media.sku ${JSON.stringify(target.media.sku)}, so a ${target.language} label page cannot be sized`
          : `a ${target.language} label needs a positive target.media.width and target.media.height to derive its page size`,
      );

      return;
    }
    page['width'] = size.width;
    page['height'] = size.height;

    return;
  }
  if (width !== undefined) {
    refuse('a receipt page takes its width from the roll: omit width and state the design height');
  }
  if (typeof height !== 'number') {
    refuse('a receipt page states its design height');
  }
  const derived = receiptPageWidth(target);
  if (derived === undefined) {
    refuse('a receipt needs target.paperWidth (58mm or 80mm) and a positive target.density to derive its page width');

    return;
  }
  page['width'] = derived;
}

/**
 * Defines a report template.
 *
 * A page written with `labelPage` or `receiptPage` takes its size from the target; see
 * {@link sizeFromTarget}.
 *
 * @param init The template members.
 * @returns The built report.
 * @throws ReportClientConfigError When a label or receipt page does not fit the target.
 */
export function defineReport(init: ReportInit): BuiltReport {
  const { pages: drafts, target, ...rest } = init;
  const pageScope = new IdentifierScope(new Set(drafts.flatMap((p) => {
    const id = parts(p as Draft | Json).members['id'];

    return typeof id === 'string' ? [id] : [];
  })));
  const resolvedTarget = (target ?? { kind: 'paper' }) as ReportTarget;
  const pages = drafts.map((draft) => {
    const used = new Set<string>();
    collectIds(draft as Draft | Json, 'page', used);
    const scope = new IdentifierScope(used);
    const hasId = typeof parts(draft as Draft | Json).members['id'] === 'string';
    const page = materialise(draft as Draft | Json, 'page', scope);
    sizeFromTarget(draft as Draft | Json, page, resolvedTarget);
    if (!hasId) {
      page['id'] = pageScope.next('page');
    }

    return page;
  });
  const template = {
    ...TEMPLATE_CONSTANTS,
    ...(plain(rest) as Json),
    target: plain(resolvedTarget),
    pages,
  } as unknown as ReportTemplate;

  return new BuiltReport(template);
}

/**
 * Pairs a literal with its expression, the two members of an element that prints data. The
 * engine prints the expression's value; the text is only the design-time preview.
 *
 * @param expression The expression the engine evaluates.
 * @param preview The design-time text; defaults to the empty string.
 * @returns The two members, to spread into an element.
 */
export function bind(expression: string, preview = ''): { readonly text: string; readonly expression: string } {
  return { text: preview, expression };
}
