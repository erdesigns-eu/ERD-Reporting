import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import {
  BuiltReport,
  ReportVocabulary,
  band,
  bind,
  defineReport,
  el,
  inch,
  labelPage,
  mm,
  page,
  receiptPage,
  target,
} from '../src/builder/index.ts';
import { DYMO_MEDIA, RECEIPT_PAPER, labelPageSize, receiptPageWidth } from '../src/builder/generated/pagesize.ts';
import { ReportClientConfigError } from '../src/errors.ts';
import type { PageDraft } from '../src/builder/generated/drafts.ts';
import type { ReportTarget } from '../src/builder/generated/model.ts';
import type { RenderRequest } from '../src/types.ts';

const golden = JSON.parse(
  readFileSync(new URL('../../golden/builder-invoice.json', import.meta.url), 'utf8'),
) as unknown;

const readGolden = (name: string): unknown =>
  JSON.parse(readFileSync(new URL(`../../golden/${name}`, import.meta.url), 'utf8')) as unknown;
const labelGolden = readGolden('builder-label.json');
const receiptGolden = readGolden('builder-receipt.json');
const dymoGolden = readGolden('builder-dymo.json');

const { BarcodeKind, ImageFit, TextAlign } = ReportVocabulary;

const LOGO =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAIAAAAmkwkpAAAAEElEQVR42mO4o6EBRwzEcQDzAxLBy9ItygAAAABJRU5ErkJggg==';

/** The invoice every SDK builder rebuilds; its JSON is `clients/golden/builder-invoice.json`. */
function buildInvoice(): BuiltReport {
  return defineReport({
    metadata: { id: 'invoice', name: 'Invoice', description: 'The invoice every SDK builder rebuilds' },
    defaults: { locale: 'nl-BE', timeZone: 'Europe/Brussels' },
    assets: [{ id: 'logo', source: LOGO, mediaType: 'image/png' }],
    pages: [
      page({
        id: 'a4',
        width: 595.28,
        height: 841.89,
        elements: [],
        bands: [
          band.pageHeader({
            height: 80,
            elements: [
              el.image({
                id: 'logo',
                assetId: 'logo',
                fit: ImageFit.Contain,
                frame: { x: 40, y: 8, width: 64, height: 64 },
              }),
              el.text({
                id: 'title',
                ...bind("'Invoice ' + order.id"),
                size: 18,
                bold: true,
                frame: { x: 120, y: 12, width: 220, height: 24 },
              }),
              el.text({ text: 'Issued', frame: { x: 350, y: 12, width: 60, height: 16 } }),
              el
                .text({ text: '', frame: { x: 415, y: 12, width: 140, height: 16 } })
                .expression("format.date(order.issuedAt, 'long')")
                .size(10)
                .align(TextAlign.End),
              el.barcode({
                barcodeKind: BarcodeKind.Code128,
                text: 'INV-0001',
                expression: 'order.id',
                frame: { x: 350, y: 34, width: 205, height: 40 },
              }),
            ],
          }),
          band.detail({
            height: 18,
            dataSource: 'order.lines',
            elements: [
              el.text({
                id: 'qty',
                ...bind('format.number(line.qty, 0)'),
                frame: { x: 40, y: 2, width: 40, height: 14 },
              }),
              el.text({ ...bind('line.description'), frame: { x: 90, y: 2, width: 300, height: 14 } }),
              el.text({
                id: 'net',
                ...bind("format.currency(line.net, 'EUR')"),
                align: TextAlign.End,
                frame: { x: 400, y: 2, width: 155, height: 14 },
              }),
            ],
          }),
          band.reportFooter({
            height: 60,
            elements: [
              el.table({
                dataSource: 'order.taxes',
                columns: [
                  { id: 'rate', header: 'VAT', value: 'row.rate', width: 80 },
                  { id: 'amount', header: 'Amount', value: 'row.amount' },
                ],
                frame: { x: 40, y: 4, width: 300, height: 50 },
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

test('the invoice builds to the golden document', () => {
  assert.deepStrictEqual(JSON.parse(JSON.stringify(buildInvoice())), golden);
});

test('the built template is the document a render request carries', () => {
  const report = buildInvoice();
  const request: RenderRequest = { format: 'pdf', template: report.template };

  assert.equal(request.template?.format, 'erd-report-template');
  assert.deepStrictEqual(JSON.parse(JSON.stringify(request.template)), golden);
});

test('a built report is frozen and a draft setter leaves its source unchanged', () => {
  const base = el.text({ text: 'a', frame: { x: 0, y: 0, width: 1, height: 1 } });
  const bold = base.bold(true);

  assert.equal('bold' in base.members, false);
  assert.equal(bold.members['bold'], true);
  assert.ok(Object.isFrozen(buildInvoice().template));
  assert.ok(Object.isFrozen(buildInvoice().template.pages));
});

test('proposed identifiers skip the ones the author wrote', () => {
  const report = defineReport({
    metadata: { id: 'r', name: 'R' },
    pages: [
      page({
        width: 100,
        height: 100,
        elements: [
          el.text({ id: 'text-1', text: 'x', frame: { x: 0, y: 0, width: 1, height: 1 } }),
          el.text({ text: 'y', frame: { x: 0, y: 0, width: 1, height: 1 } }),
        ],
      }),
      page({ width: 100, height: 100, elements: [] }),
    ],
  });
  const pages = report.template.pages;

  assert.deepStrictEqual(pages.map((p) => p.id), ['page-1', 'page-2']);
  assert.deepStrictEqual(pages[0]?.elements.map((e) => e.id), ['text-1', 'text-2']);
});

test('the target defaults to paper and a label target keeps its members', () => {
  const paper = defineReport({ metadata: { id: 'r', name: 'R' }, pages: [page({ width: 1, height: 1, elements: [] })] });
  const label = defineReport({
    metadata: { id: 'l', name: 'L' },
    target: target.label({ language: 'zpl', density: 203, media: { width: 100, height: 50 } }),
    pages: [page({ elements: [] })],
  });

  assert.deepStrictEqual(paper.template.target, { kind: 'paper' });
  assert.equal(paper.kind, 'paper');
  assert.equal(label.kind, 'label');
  assert.deepStrictEqual(label.template.target, {
    kind: 'label',
    language: 'zpl',
    density: 203,
    media: { width: 100, height: 50 },
  });
});

test('members set to undefined are dropped, since JSON cannot carry them', () => {
  const report = defineReport({
    metadata: { id: 'r', name: 'R', description: undefined },
    pages: [page({ width: 1, height: 1, elements: [] })],
  });

  assert.equal('description' in report.template.metadata, false);
});

test('units convert to points', () => {
  assert.equal(inch(1), 72);
  assert.equal(mm(25.4), 72);
});

/** The ZPL label every SDK builder rebuilds; its JSON is `clients/golden/builder-label.json`. */
function buildLabel(): BuiltReport {
  return defineReport({
    metadata: { id: 'shipping-label', name: 'Shipping label', description: 'The ZPL label every SDK builder rebuilds' },
    target: target.label({ language: 'zpl', density: 8, media: { width: 50, height: 30, gap: 3 } }),
    pages: [
      labelPage({
        id: 'label',
        elements: [
          el.text({
            id: 'heading',
            text: 'SHIP TO',
            font: 'Arimo',
            size: 10,
            bold: true,
            frame: { x: 6, y: 6, width: 130, height: 12 },
          }),
          el.text({
            id: 'name',
            ...bind('order.customer'),
            font: 'Arimo',
            size: 9,
            frame: { x: 6, y: 20, width: 130, height: 11 },
          }),
          el.text({
            text: 'NEXT DAY',
            font: 'Arimo',
            size: 14,
            bold: true,
            frame: { x: 6, y: 44, width: 130, height: 16 },
          }),
        ],
      }),
    ],
  });
}

/** The ESC/POS receipt every SDK builder rebuilds; its JSON is `clients/golden/builder-receipt.json`. */
function buildReceipt(): BuiltReport {
  return defineReport({
    metadata: { id: 'till-receipt', name: 'Till receipt', description: 'The ESC/POS receipt every SDK builder rebuilds' },
    target: target.receipt({ receiptLanguage: 'escpos', paperWidth: '80mm', density: 8, cut: 'partial', feedBeforeCut: 0 }),
    pages: [
      receiptPage({
        id: 'receipt',
        height: 240,
        elements: [],
        bands: [
          band.reportHeader({
            height: 40,
            elements: [
              el.text({
                id: 'shop-name',
                text: 'SHOP NAME',
                font: 'Arimo',
                size: 12,
                bold: true,
                frame: { x: 0, y: 10, width: 204.094, height: 20 },
              }),
            ],
          }),
          band.detail({
            height: 24,
            dataSource: 'order.lines',
            elements: [
              el.text({
                id: 'item',
                ...bind('line.description'),
                font: 'Arimo',
                size: 10,
                frame: { x: 0, y: 2, width: 204.094, height: 20 },
              }),
            ],
          }),
          band.reportFooter({
            height: 40,
            elements: [
              el.text({
                text: 'TOTAL',
                font: 'Arimo',
                size: 12,
                bold: true,
                frame: { x: 0, y: 10, width: 204.094, height: 20 },
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

/** The DYMO label every SDK builder rebuilds; its JSON is `clients/golden/builder-dymo.json`. */
function buildDymo(): BuiltReport {
  return defineReport({
    metadata: { id: 'dymo-shipping-label', name: 'DYMO shipping label', description: 'The DYMO label every SDK builder rebuilds' },
    target: target.label({ language: 'dymo', media: { sku: 'S0904980' } }),
    pages: [
      labelPage({
        id: 'label',
        elements: [
          el.text({
            id: 'heading',
            text: 'DELIVER TO',
            font: 'Arimo',
            size: 10,
            bold: true,
            frame: { x: 17, y: 17, width: 250, height: 14 },
          }),
          el.text({
            id: 'name',
            ...bind('order.customer'),
            font: 'Arimo',
            size: 13,
            frame: { x: 17, y: 34, width: 250, height: 18 },
          }),
        ],
      }),
    ],
  });
}

test('the DYMO label builds to the golden document, its size taken from the roll catalogue', () => {
  assert.deepStrictEqual(JSON.parse(JSON.stringify(buildDymo())), dymoGolden);
});

test('the DYMO label writes its catalogue size as the integers 288 and 432, never 288.0', () => {
  const text = JSON.stringify(buildDymo());

  assert.ok(/"width":288(?![\d.])/.test(text), text);
  assert.ok(/"height":432(?![\d.])/.test(text), text);
  assert.ok(!/288\.0/.test(text), text);
});

test('the label builds to the golden document, its size derived from the media', () => {
  assert.deepStrictEqual(JSON.parse(JSON.stringify(buildLabel())), labelGolden);
});

test('the receipt builds to the golden document, its width derived from the roll', () => {
  assert.deepStrictEqual(JSON.parse(JSON.stringify(buildReceipt())), receiptGolden);
});

test('the derived sizes match the engine formula to well inside its tolerance', () => {
  const k = 72 / 25.4;
  const label = labelPageSize({ kind: 'label', language: 'zpl', media: { width: 101.6, height: 152.4 } });
  const width = receiptPageWidth({
    kind: 'receipt',
    receiptLanguage: 'escpos',
    paperWidth: '58mm',
    density: 12,
  });

  assert.ok(label !== undefined && Math.abs(label.width - 101.6 * k) < 0.0005 + 1e-9);
  assert.ok(label !== undefined && Math.abs(label.height - 152.4 * k) < 0.0005 + 1e-9);
  assert.ok(width !== undefined && Math.abs(width - (RECEIPT_PAPER['58mm'].printableDots / 12) * k) < 0.0005 + 1e-9);
  assert.equal(labelPageSize({ kind: 'paper' }), undefined);
  assert.equal(receiptPageWidth({ kind: 'paper' }), undefined);
});

test('a label or receipt page refuses a named paper size and a landscape turn at define time, even through a cast', () => {
  const zpl = target.label({ language: 'zpl', density: 8, media: { width: 50, height: 30 } });
  const receipt = target.receipt({ receiptLanguage: 'escpos', paperWidth: '80mm', density: 8 });
  const dymo = target.label({ language: 'dymo', media: { sku: 'S0904980' } });
  const meta = { id: 'r', name: 'R' };
  const refused = (draft: PageDraft, on: ReportTarget, entry: string, member: string): void => {
    assert.throws(
      () => defineReport({ metadata: meta, target: on, pages: [draft] }),
      (error: unknown) => error instanceof ReportClientConfigError && error.message === `${entry} takes no ${member}: it is for paper pages`,
    );
  };

  refused(labelPage({ paperKind: 'a4', elements: [] } as never), zpl, 'labelPage', 'paperKind');
  refused(labelPage({ landscape: true, elements: [] } as never), zpl, 'labelPage', 'landscape');
  refused(labelPage({ landscape: false, elements: [] } as never), dymo, 'labelPage', 'landscape');
  refused(receiptPage({ height: 100, paperKind: 'a4' } as never), receipt, 'receiptPage', 'paperKind');
  refused(receiptPage({ height: 100, landscape: true } as never), receipt, 'receiptPage', 'landscape');
  refused(labelPage({ elements: [] }).paperKind('a4'), zpl, 'labelPage', 'paperKind');
  refused(receiptPage({ height: 100 }).landscape(true), receipt, 'receiptPage', 'landscape');
});

test('a page size the author states for a label or receipt is refused, and an unknown roll is named', () => {
  const zpl = target.label({ language: 'zpl', density: 8, media: { width: 50, height: 30 } });
  const receipt = target.receipt({ receiptLanguage: 'escpos', paperWidth: '80mm', density: 8 });
  const dymo = target.label({ language: 'dymo', media: { sku: 'S0904980' } });
  const meta = { id: 'r', name: 'R' };

  assert.throws(
    () => defineReport({ metadata: meta, target: zpl, pages: [labelPage({ width: 141.732, elements: [] } as never)] }),
    ReportClientConfigError,
  );
  assert.throws(
    () => defineReport({ metadata: meta, target: dymo, pages: [labelPage({ height: 432, elements: [] } as never)] }),
    ReportClientConfigError,
  );
  assert.throws(
    () => defineReport({ metadata: meta, target: receipt, pages: [receiptPage({ height: 100, width: 204 } as never)] }),
    ReportClientConfigError,
  );
  assert.throws(
    () => defineReport({ metadata: meta, target: receipt, pages: [labelPage({ elements: [] })] }),
    ReportClientConfigError,
  );
  assert.throws(
    () => defineReport({ metadata: meta, target: target.label({ language: 'zpl', media: { sku: 'x' } }), pages: [labelPage({ elements: [] })] }),
    ReportClientConfigError,
  );
  assert.throws(
    () => defineReport({ metadata: meta, target: target.label({ language: 'dymo', media: { sku: 'NO-SUCH-ROLL' } }), pages: [labelPage({ elements: [] })] }),
    (error: unknown) => error instanceof ReportClientConfigError && error.message.includes('NO-SUCH-ROLL'),
  );
  assert.equal(labelPageSize({ kind: 'label', language: 'dymo', media: { sku: 'S0904980' } })?.width, 288);
  assert.equal(labelPageSize({ kind: 'label', language: 'dymo', media: { sku: 'NO-SUCH-ROLL' } }), undefined);
  assert.equal(labelPageSize({ kind: 'label', language: 'dymo', media: { sku: 'constructor' } }), undefined);
  assert.ok(Object.keys(DYMO_MEDIA).length > 0);
  assert.ok(Object.values(DYMO_MEDIA).every((r) => r.printWidth > 0 && r.printHeight > 0));
});
