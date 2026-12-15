import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ReportClient, inferMode } from '../src/client.ts';
import {
  ReportClientConfigError,
  UnsupportedCapabilityError,
} from '../src/errors.ts';
import type { ReportTemplate } from '../src/types.ts';

const template: ReportTemplate = {
  format: 'erd-report-template',
  templateVersion: 1,
};

test('the transport follows from what the constructor was given', () => {
  assert.equal(inferMode({ baseUrl: 'https://api.erd.example', apiKey: 'k' }), 'cloud');
  assert.equal(inferMode({ baseUrl: 'http://192.168.1.20:8080' }), 'container');
  assert.equal(inferMode({ rendererPath: '/usr/local/bin/erd-report-render' }), 'binary');
  assert.equal(inferMode({}), 'binary');
});

test('a URL and a binary together need an explicit mode', () => {
  assert.throws(
    () => inferMode({ baseUrl: 'http://x', rendererPath: '/bin/erd-report-render' }),
    ReportClientConfigError
  );
  assert.equal(
    inferMode({ baseUrl: 'http://x', rendererPath: '/bin/x', mode: 'container' }),
    'container'
  );
});

test('each mode demands what it cannot work without', () => {
  assert.throws(() => new ReportClient({ mode: 'cloud', baseUrl: 'http://x' }), ReportClientConfigError);
  assert.throws(() => new ReportClient({ mode: 'container' }), ReportClientConfigError);
  assert.throws(() => new ReportClient({ timeoutMs: 0 }), ReportClientConfigError);
});

test('fromEnv reads the three settings', () => {
  const cloud = ReportClient.fromEnv({
    ERD_REPORT_URL: 'https://api.erd.example',
    ERD_REPORT_API_KEY: 'erd_live_x',
  });
  assert.equal(cloud.mode, 'cloud');

  const container = ReportClient.fromEnv({ ERD_REPORT_URL: 'http://192.168.1.20:8080' });
  assert.equal(container.mode, 'container');

  const binary = ReportClient.fromEnv({ ERD_REPORT_RENDERER: '/opt/erd/erd-report-render' });
  assert.equal(binary.mode, 'binary');
  assert.equal(binary.rendererPath, '/opt/erd/erd-report-render');

  const explicit = ReportClient.fromEnv({
    ERD_REPORT_URL: 'http://proxy',
    ERD_REPORT_API_KEY: 'k',
    ERD_REPORT_MODE: 'container',
  });
  assert.equal(explicit.mode, 'container');
});

test('a capability the transport lacks fails before anything is sent', async () => {
  let called = false;
  const fetchImpl = (async () => {
    called = true;
    throw new Error('must not be called');
  }) as unknown as typeof fetch;

  const container = new ReportClient({
    baseUrl: 'http://192.168.1.20:8080',
    fetch: fetchImpl,
  });
  await assert.rejects(
    container.render({ templateId: 'tpl_1' }),
    (error: unknown) =>
      error instanceof UnsupportedCapabilityError && error.capability === 'templatesById'
  );

  const binary = new ReportClient({ rendererPath: '/nonexistent/erd-report-render' });
  await assert.rejects(
    binary.render({ template, idempotencyKey: 'invoice-1' }),
    (error: unknown) => error instanceof UnsupportedCapabilityError
  );

  assert.equal(called, false);
});

