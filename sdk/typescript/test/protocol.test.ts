import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  decodeProtocolStdout,
  encodeProtocolRequest,
  parseDiagnostic,
  statusForExit,
} from '../src/protocol.ts';
import { contentTypeFor } from '../src/transports.ts';
import { REPORT_FORMATS } from '../src/types.ts';
import type { ReportTemplate } from '../src/types.ts';
import { ReportClientConfigError, UnsupportedCapabilityError } from '../src/errors.ts';

const template: ReportTemplate = {
  format: 'erd-report-template',
  templateVersion: 1,
  metadata: { id: 'invoice', name: 'Invoice' },
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function splitRequest(bytes: Uint8Array): { manifest: Record<string, any>; rest: Uint8Array } {
  const newline = bytes.indexOf(0x0a);
  assert.ok(newline > 0, 'the request has a manifest line');
  const manifest = JSON.parse(decoder.decode(bytes.subarray(0, newline)));
  return { manifest, rest: bytes.subarray(newline + 1) };
}

test('a pdf request counts its two sections exactly', () => {
  const request = encodeProtocolRequest({ template, data: { total: 1 } });
  const { manifest, rest } = splitRequest(request);

  const templateBytes = encoder.encode(JSON.stringify(template)).length;
  const dataBytes = encoder.encode(JSON.stringify({ total: 1 })).length;

  assert.equal(manifest.protocol, 2);
  assert.equal(manifest.format, 'pdf');
  assert.deepEqual(manifest.sections, { template: templateBytes, data: dataBytes });
  assert.equal(rest.length, templateBytes + dataBytes);
  assert.equal('page' in manifest, false);
  assert.equal('options' in manifest, false);
});

test('data defaults to an empty object, and optional members travel', () => {
  const { manifest } = splitRequest(
    encodeProtocolRequest({
      template,
      locale: 'nl-BE',
      timeZone: 'Europe/Brussels',
      styleSheet: [{ id: 'house-title', font: 'Lato' }],
      parameters: { customer: 'ACME' },
      now: '2026-11-26T09:00:00Z',
      exportOptions: { xlsx: { sheetName: 'Invoice' } },
    })
  );

  assert.equal(manifest.sections.data, 2);
  assert.equal(manifest.locale, 'nl-BE');
  assert.equal(manifest.timeZone, 'Europe/Brussels');
  assert.deepEqual(manifest.styleSheet, [{ id: 'house-title', font: 'Lato' }]);
  assert.deepEqual(manifest.parameters, { customer: 'ACME' });
  assert.equal(manifest.now, '2026-11-26T09:00:00Z');
  assert.deepEqual(manifest.exportOptions, { xlsx: { sheetName: 'Invoice' } });
});

test('a raster request carries page and options', () => {
  const { manifest } = splitRequest(
    encodeProtocolRequest({ format: 'png', template, page: 2, options: { dpi: 144 } })
  );
  assert.equal(manifest.page, 2);
  assert.deepEqual(manifest.options, { dpi: 144 });
});

test('page and options are refused on a pdf', () => {
  assert.throws(
    () => encodeProtocolRequest({ template, page: 2 }),
    ReportClientConfigError
  );
  assert.throws(
    () => encodeProtocolRequest({ template, options: { dpi: 144 } } as never),
    ReportClientConfigError
  );
});

test('a password is the last section and needs the xlsx format', () => {
  const request = encodeProtocolRequest({
    format: 'xlsx',
    template,
    password: 'secret',
    encryptionType: 'strong',
  });
  const { manifest, rest } = splitRequest(request);
  assert.equal(manifest.sections.password, 6);
  assert.equal(manifest.encryptionType, 'strong');
  assert.equal(decoder.decode(rest.subarray(rest.length - 6)), 'secret');

  assert.throws(
    () => encodeProtocolRequest({ template, password: 'secret' } as never),
    ReportClientConfigError
  );
  assert.throws(
    () => encodeProtocolRequest({ format: 'xlsx', template, password: '' }),
    ReportClientConfigError
  );
  assert.throws(
    () => encodeProtocolRequest({ format: 'xlsx', template, encryptionType: 'strong' }),
    ReportClientConfigError
  );
});

test('a subreport travels as its own section, after the data', () => {
  const { manifest } = splitRequest(
    encodeProtocolRequest({
      template,
      data: { total: 1 },
      reports: { lines: { format: 'erd-report-template', templateVersion: 1 } },
    })
  );
  assert.equal(typeof manifest.sections.reports.lines, 'number');
});

test('a subreport by template id is refused outside Cloud', () => {
  assert.throws(
    () =>
      encodeProtocolRequest(
        { template, reports: { lines: { templateId: 'tpl_x' } } },
        {},
        'container'
      ),
    UnsupportedCapabilityError
  );
});

test('a signing profile becomes PEM paths only on the binary', () => {
  const bytes = encodeProtocolRequest(
    { template, signingProfile: 'acme' },
    { signingProfiles: { acme: { certificate: '/c.pem', privateKey: '/k.pem', reason: 'Approved' } } },
    'binary'
  );
  const { manifest } = splitRequest(bytes);
  assert.deepEqual(manifest.signing, { certificate: '/c.pem', privateKey: '/k.pem', reason: 'Approved' });
  assert.equal('signingProfile' in manifest, false);

  assert.throws(
    () => encodeProtocolRequest({ template, signingProfile: 'nope' }, {}, 'binary'),
    ReportClientConfigError
  );
});

test('a signing profile travels as a name, and only when the server advertises it', () => {
  assert.throws(
    () => encodeProtocolRequest({ template, signingProfile: 'acme' }, {}, 'container'),
    UnsupportedCapabilityError
  );
  const { manifest } = splitRequest(
    encodeProtocolRequest({ template, signingProfile: 'acme' }, { signingProfilesSupported: true }, 'container')
  );
  assert.equal(manifest.signingProfile, 'acme');
  assert.equal('signing' in manifest, false);

  assert.throws(
    () => encodeProtocolRequest({ format: 'png', template, signingProfile: 'acme' }, { signingProfilesSupported: true }, 'container'),
    ReportClientConfigError
  );
});

test('iso20022 is an XML document format: no raster options, application/xml', () => {
  assert.ok(REPORT_FORMATS.includes('iso20022'));
  assert.equal(contentTypeFor('iso20022'), 'application/xml');
  const { manifest } = splitRequest(encodeProtocolRequest({ format: 'iso20022', template }));
  assert.equal(manifest.format, 'iso20022');
  assert.equal(manifest.page, undefined);
  assert.equal(manifest.options, undefined);
  assert.throws(
    () => encodeProtocolRequest({ format: 'iso20022', template, page: 1 } as never),
    ReportClientConfigError
  );
  assert.throws(
    () => encodeProtocolRequest({ format: 'iso20022', template, options: { dpi: 144 } } as never),
    ReportClientConfigError
  );
});

test('the result line separates the document from the bytes', () => {
  const line = {
    protocol: 2,
    format: 'pdf',
    page_count: 2,
    duration_ms: 31,
    page_width_pt: 595.28,
    page_height_pt: 841.89,
    outputBytes: 3,
  };
  const stdout = new Uint8Array([
    ...encoder.encode(JSON.stringify(line)),
    0x0a,
    0x25,
    0x50,
    0x44,
  ]);
  const { line: decoded, document } = decodeProtocolStdout(stdout);
  assert.equal(decoded.page_count, 2);
  assert.equal(document.length, 3);
  assert.equal(decoder.decode(document), '%PD');
});

test('a short document is refused', () => {
  const stdout = encoder.encode('{"outputBytes":10}\nshort');
  assert.throws(() => decodeProtocolStdout(stdout), ReportClientConfigError);
});

test('diagnostics and exit codes map to HTTP statuses', () => {
  assert.deepEqual(parseDiagnostic('{"code":"ETEMPLATE_SCHEMA","pointer":"/pages/0"}'), {
    code: 'ETEMPLATE_SCHEMA',
    pointer: '/pages/0',
  });
  assert.equal(parseDiagnostic('plain text')?.detail, 'plain text');
  assert.equal(parseDiagnostic('   '), undefined);
  assert.equal(statusForExit(2), 400);
  assert.equal(statusForExit(4), 422);
  assert.equal(statusForExit(6), 500);
  assert.equal(statusForExit(70), 500);
});
