/**
 * The typed report builder.
 *
 * `defineReport` takes pages built with `page(...)`, bands with `band.<kind>(...)` and elements
 * with `el.<kind>(...)`. The result's `template` is the document a render request carries. Every
 * type, vocabulary, helper and setter comes from `./generated/`, which is written from the
 * template SSoT; this file and its siblings are the hand-written layer.
 */

export { BuiltReport, bind, defineReport } from './define.ts';
export type { ReportInit } from './define.ts';
export { Draft } from './draft.ts';
export { band, el, page, target } from './generated/drafts.ts';
export type { ElementDraft, BandDraft, PageDraft } from './generated/drafts.ts';
export * as ReportModel from './generated/model.ts';
export * as ReportVocabulary from './generated/vocabularies.ts';
export { labelPage, receiptPage } from './pages.ts';
export type { LabelPageInit, ReceiptPageInit } from './pages.ts';
export { inch, mm } from './units.ts';
