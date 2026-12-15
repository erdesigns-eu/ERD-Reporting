import assert from 'node:assert/strict';
import type { Server } from 'node:http';
import { after, before, test } from 'node:test';

import { ReportClient } from '../../sdk/typescript/src/index.ts';
import { createDemoServer } from './server.ts';

interface DemoExample {
  slug: string;
  name: string;
  description: string;
  template: {
    format: string;
    target: { kind: string; language?: string };
    pages: unknown[];
    [key: string]: unknown;
  };
  data: Record<string, unknown>;
}

let server: Server;
let baseUrl: string;
let reports: DemoExample[];
let labels: DemoExample[];
let receipts: DemoExample[];

async function loadExamples(kind: string): Promise<DemoExample[]> {
  const response = await fetch(`${baseUrl}/api/examples/${kind}`);
  assert.equal(response.status, 200);
  const body = (await response.json()) as DemoExample[];
  assert.ok(Array.isArray(body));
  return body;
}

async function render(example: DemoExample, format: string): Promise<Response> {
  return fetch(`${baseUrl}/api/render`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ template: example.template, data: example.data, format }),
  });
}

function example(list: DemoExample[], slug: string): DemoExample {
  const found = list.find((entry) => entry.slug === slug);
  assert.ok(found, `example ${slug} is missing`);
  return found;
}

before(async () => {
  const client = new ReportClient({
    baseUrl: process.env.ERD_REPORT_URL || 'http://127.0.0.1:8080',
  });
  server = createDemoServer(client);
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      server.off('error', reject);
      resolve();
    });
  });
  const address = server.address();
  if (address === null || typeof address === 'string') {
    throw new Error('demo server has no TCP address');
  }
  baseUrl = `http://127.0.0.1:${address.port}`;
  reports = await loadExamples('reports');
  labels = await loadExamples('labels');
  receipts = await loadExamples('receipts');
});

after(async () => {
  server.closeAllConnections();
  await new Promise<void>((resolve) => {
    server.close(() => resolve());
  });
});

test('the three demo pages are served and embed the designer', async () => {
  const pages: Array<[string, string, string]> = [
    ['/', 'ERD Reporting — TypeScript demo', ''],
    ['/reports', 'Reports demo', 'report'],
    ['/labels', 'Labels demo', 'label'],
    ['/receipts', 'Receipts demo', 'receipt'],
  ];
  for (const [path, title, kind] of pages) {
    const response = await fetch(`${baseUrl}${path}`);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type') ?? '', /^text\/html/);
    const html = await response.text();
    assert.match(html, new RegExp(`<title>${title}`));
    if (kind === '') {
      assert.match(html, /href="\/reports"/);
      assert.match(html, /href="\/labels"/);
      assert.match(html, /href="\/receipts"/);
    } else {
      assert.match(html, new RegExp(`<body class="demo-page" data-demo="${kind}">`));
      assert.match(html, /id="designer"/);
      assert.match(html, /href="\/designer\/report-designer\.css"/);
      assert.match(html, /src="\/designer\/report-designer\.js"/);
      assert.match(html, /src="\/assets\/demo\.js"/);
    }
  }
  const designer = await fetch(`${baseUrl}/designer/report-designer.js`);
  assert.equal(designer.status, 200);
  assert.match(designer.headers.get('content-type') ?? '', /^text\/javascript/);
  assert.match(await designer.text(), /ErdReportDesigner/);
  const css = await fetch(`${baseUrl}/designer/report-designer.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get('content-type') ?? '', /^text\/css/);
  const demo = await fetch(`${baseUrl}/assets/demo.js`);
  assert.equal(demo.status, 200);
  assert.match(await demo.text(), /mountReportDesigner/);
  const style = await fetch(`${baseUrl}/assets/demo.css`);
  assert.equal(style.status, 200);
  assert.match(style.headers.get('content-type') ?? '', /^text\/css/);
});

test('the designer font list is served', async () => {
  const response = await fetch(`${baseUrl}/designer/fonts/index.json`);
  assert.equal(response.status, 200);
  const body = (await response.json()) as { families?: Record<string, unknown> };
  assert.ok(body.families && Object.keys(body.families).length > 50);
});

test('static serving refuses folder traversal', async () => {
  for (const path of ['/designer/..%2F..%2Fpackage.json', '/assets/..%2F..%2FREADME.md']) {
    const response = await fetch(`${baseUrl}${path}`);
    assert.ok([403, 404].includes(response.status), `${path} returned ${response.status}`);
    const text = await response.text();
    assert.doesNotMatch(text, /erd-reporting-example-typescript|ERD-Reporting/);
  }
});

test('the example endpoints list all three targets with template and data', async () => {
  assert.ok(reports.length >= 9);
  assert.ok(labels.length >= 10);
  assert.ok(receipts.length >= 3);
  for (const list of [reports, labels, receipts]) {
    for (const entry of list) {
      assert.match(entry.slug, /^[a-z0-9-]+$/);
      assert.equal(entry.template.format, 'erd-report-template');
      assert.ok(Array.isArray(entry.template.pages) && entry.template.pages.length > 0);
      assert.equal(typeof entry.data, 'object');
    }
  }
  assert.ok(reports.every((entry) => entry.template.target.kind === 'paper'));
  assert.ok(labels.every((entry) => entry.template.target.kind === 'label'));
  assert.ok(receipts.every((entry) => entry.template.target.kind === 'receipt'));
  const unknown = await fetch(`${baseUrl}/api/examples/posters`);
  assert.equal(unknown.status, 404);
  assert.equal(typeof ((await unknown.json()) as { error?: unknown }).error, 'string');
});

test('the report target renders PDF, PNG, DOCX and XLSX', async () => {
  const invoice = example(reports, 'invoice');

  const pdf = await render(invoice, 'pdf');
  assert.equal(pdf.status, 200);
  assert.equal(pdf.headers.get('content-type'), 'application/pdf');
  assert.equal(pdf.headers.get('x-erd-format'), 'pdf');
  assert.equal(pdf.headers.get('x-erd-mode'), 'container');
  assert.ok(Number(pdf.headers.get('x-erd-pages')) >= 1);
  assert.ok(Number(pdf.headers.get('x-erd-duration-ms')) >= 0);
  const pdfBytes = new Uint8Array(await pdf.arrayBuffer());
  assert.equal(Buffer.from(pdfBytes.subarray(0, 5)).toString('latin1'), '%PDF-');
  assert.equal(Number(pdf.headers.get('x-erd-output-bytes')), pdfBytes.byteLength);

  const png = await render(invoice, 'png');
  assert.equal(png.status, 200);
  assert.equal(png.headers.get('content-type'), 'image/png');
  const pngBytes = new Uint8Array(await png.arrayBuffer());
  assert.deepEqual(Array.from(pngBytes.subarray(0, 8)), [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  for (const format of ['docx', 'xlsx']) {
    const response = await render(invoice, format);
    assert.equal(response.status, 200, format);
    assert.equal(response.headers.get('x-erd-format'), format);
    assert.match(response.headers.get('content-type') ?? '', /officedocument/);
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.deepEqual(Array.from(bytes.subarray(0, 2)), [0x50, 0x4b]);
  }
});

test('the label target renders PNG, PDF and its printer language', async () => {
  const shipping = example(labels, 'shipping');
  assert.equal(shipping.template.target.language, 'zpl');

  const png = await render(shipping, 'png');
  assert.equal(png.status, 200);
  assert.equal(png.headers.get('content-type'), 'image/png');
  const pngBytes = new Uint8Array(await png.arrayBuffer());
  assert.deepEqual(Array.from(pngBytes.subarray(0, 4)), [0x89, 0x50, 0x4e, 0x47]);

  const pdf = await render(shipping, 'pdf');
  assert.equal(pdf.status, 200);
  assert.equal(pdf.headers.get('content-type'), 'application/pdf');

  const zpl = await render(shipping, 'zpl');
  assert.equal(zpl.status, 200);
  assert.equal(zpl.headers.get('x-erd-format'), 'zpl');
  const zplText = await zpl.text();
  assert.match(zplText, /\^XA/);
  assert.match(zplText, /\^XZ/);
});

test('the receipt target renders PNG, PDF and ESC/POS', async () => {
  const till = example(receipts, 'till-receipt');

  const png = await render(till, 'png');
  assert.equal(png.status, 200);
  assert.equal(png.headers.get('content-type'), 'image/png');

  const pdf = await render(till, 'pdf');
  assert.equal(pdf.status, 200);
  assert.equal(pdf.headers.get('content-type'), 'application/pdf');

  const escpos = await render(till, 'escpos');
  assert.equal(escpos.status, 200);
  assert.equal(escpos.headers.get('x-erd-format'), 'escpos');
  const bytes = new Uint8Array(await escpos.arrayBuffer());
  assert.ok(bytes.byteLength > 0);
  assert.equal(bytes[0], 0x1b);
});

test('bad render requests answer with a JSON error', async () => {
  const invalidJson = await fetch(`${baseUrl}/api/render`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{not json',
  });
  assert.equal(invalidJson.status, 400);
  assert.equal(typeof ((await invalidJson.json()) as { error?: unknown }).error, 'string');

  const invoice = example(reports, 'invoice');
  const badFormat = await fetch(`${baseUrl}/api/render`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ template: invoice.template, data: invoice.data, format: 'bogus' }),
  });
  assert.equal(badFormat.status, 400);
  assert.equal(typeof ((await badFormat.json()) as { error?: unknown }).error, 'string');

  const missingTemplate = await fetch(`${baseUrl}/api/render`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: {}, format: 'pdf' }),
  });
  assert.equal(missingTemplate.status, 400);
  assert.equal(typeof ((await missingTemplate.json()) as { error?: unknown }).error, 'string');

  const badTemplate = await fetch(`${baseUrl}/api/render`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ template: { format: 'something-else' }, data: {}, format: 'pdf' }),
  });
  assert.equal(badTemplate.status, 422);
  const body = (await badTemplate.json()) as { error?: unknown };
  assert.equal(typeof body.error, 'string');
  assert.ok((body.error as string).length > 0);

  const wrongMethod = await fetch(`${baseUrl}/api/render`);
  assert.equal(wrongMethod.status, 405);
});
