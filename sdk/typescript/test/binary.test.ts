import assert from 'node:assert/strict';
import { chmodSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

import { ReportClient } from '../src/client.ts';
import { ReportClientConfigError, ReportConnectionError, ReportError } from '../src/errors.ts';
import type { ReportTemplate } from '../src/types.ts';

const template: ReportTemplate = {
  format: 'erd-report-template',
  templateVersion: 1,
  metadata: { id: 'invoice', name: 'Invoice' },
};

function fixture(name: string): string {
  const path = fileURLToPath(new URL(`./fixtures/${name}`, import.meta.url));
  chmodSync(path, 0o755);
  return path;
}

test('binary: one process per render, document on stdout', async () => {
  const client = new ReportClient({ rendererPath: fixture('fake-renderer.mjs') });
  assert.equal(client.mode, 'binary');

  const result = await client.render({ template, data: { total: 10 } });
  const templateBytes = Buffer.byteLength(JSON.stringify(template));
  const dataBytes = Buffer.byteLength(JSON.stringify({ total: 10 }));

  assert.equal(result.mode, 'binary');
  assert.equal(result.format, 'pdf');
  assert.equal(result.pages, 1);
  assert.equal(result.durationMs, 7);
  assert.equal(result.pageWidthPt, 595.28);
  assert.equal(
    Buffer.from(result.bytes).toString('utf8'),
    `PDF:pdf:${templateBytes + dataBytes}:unsigned`
  );
});

test('binary: a raster request keeps its format', async () => {
  const client = new ReportClient({ rendererPath: fixture('fake-renderer.mjs') });
  const result = await client.render({
    format: 'png',
    template,
    page: 2,
    options: { dpi: 144 },
  });
  assert.equal(result.format, 'png');
  assert.equal(result.contentType, 'image/png');
  assert.ok(Buffer.from(result.bytes).toString('utf8').startsWith('PDF:png:'));
});

test('binary: a signing profile is resolved against the local profiles', async () => {
  const client = new ReportClient({
    rendererPath: fixture('fake-renderer.mjs'),
    signingProfiles: {
      acme: { certificate: '/etc/erd/cert.pem', privateKey: '/etc/erd/key.pem' },
    },
  });
  const result = await client.render({ template, signingProfile: 'acme' });
  assert.ok(Buffer.from(result.bytes).toString('utf8').endsWith(':signed'));

  await assert.rejects(
    client.render({ template, signingProfile: 'unknown' }),
    ReportClientConfigError
  );
});

test('binary: a refusal is the same error shape as over HTTP', async () => {
  const client = new ReportClient({ rendererPath: fixture('failing-renderer.mjs') });
  await assert.rejects(client.render({ template }), (error: unknown) => {
    assert.ok(error instanceof ReportError);
    assert.equal(error.code, 'ETEMPLATE_SCHEMA');
    assert.equal(error.exitCode, 3);
    assert.equal(error.status, 422);
    assert.equal(error.pointer, '/pages/0');
    assert.equal(error.detail, 'required member is missing');
    return true;
  });
});

test('binary: a missing renderer is a connection error', async () => {
  const client = new ReportClient({ rendererPath: '/nonexistent/erd-report-render' });
  await assert.rejects(client.render({ template }), ReportConnectionError);
});

/** How many renderers were inside their sleep at the same time. */
function peakOverlap(log: string): number {
  const events = readFileSync(log, 'utf8')
    .trim()
    .split('\n')
    .map((line) => {
      const [at, phase] = line.split(' ');
      return { at: Number(at), phase };
    })
    .sort((a, b) => a.at - b.at || (a.phase === 'end' ? -1 : 1));
  let live = 0;
  let peak = 0;
  for (const event of events) {
    if (event.phase === 'start') {
      live += 1;
      peak = Math.max(peak, live);
    } else {
      live -= 1;
    }
  }
  return peak;
}

test('binary: an explicit concurrency may exceed the binary default', async () => {
  const client = new ReportClient({ rendererPath: fixture('sleep-renderer.mjs') });
  const requests = Array.from({ length: 4 }, () => ({ template, data: { sleepMs: 250 } }));
  const log = join(tmpdir(), `erd-binary-peak-${process.pid}.log`);
  process.env.ERD_TEST_PEAK_FILE = log;

  try {
    writeFileSync(log, '');
    const parallel = await client.renderMany(requests, 4);
    assert.equal(parallel.length, 4);
    assert.equal(client.maxConcurrency, 1, 'the binary default is still one');
    assert.equal(peakOverlap(log), 4, 'four renderers ran at once');

    writeFileSync(log, '');
    await client.renderMany(requests, 1);
    assert.equal(peakOverlap(log), 1, 'one slot ran them one at a time');
  } finally {
    delete process.env.ERD_TEST_PEAK_FILE;
    rmSync(log, { force: true });
  }
});

test('binary: a render past the timeout is stopped', async () => {
  const client = new ReportClient({
    rendererPath: fixture('slow-renderer.mjs'),
    timeoutMs: 250,
  });
  await assert.rejects(client.render({ template }), ReportConnectionError);
});
