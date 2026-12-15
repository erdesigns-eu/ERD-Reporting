import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { ReportClientConfigError, UnsupportedCapabilityError } from '../src/errors.ts';
import { encodeProtocolRequest } from '../src/protocol.ts';
import type { WidenedRenderRequest } from '../src/types.ts';

const ROOT = new URL('../../../protocol/fixtures/', import.meta.url);

interface FixtureRequest {
  format: string;
  template: Record<string, unknown>;
  data?: Record<string, unknown>;
  page?: number;
  options?: Record<string, unknown>;
  locale?: string;
  timeZone?: string;
  now?: string | number;
  parameters?: Record<string, unknown>;
  signingProfile?: string;
}

interface FixtureRun {
  id: string;
  request?: FixtureRequest;
  wire?: { bytes: number; sha256: string; manifest: string };
  clientRefusal?: { code: string };
  engineOnly?: unknown;
}

interface FixtureCase {
  cases: Array<{ id: string; source: string }>;
  totals: { runs: number; engineOnly: number };
}

const index = JSON.parse(readFileSync(new URL('index.json', ROOT), 'utf8')) as FixtureCase;

test('conformance: every fixture run encodes exactly as the corpus says', () => {
  let checked = 0;
  const failures: string[] = [];

  for (const entry of index.cases) {
    const fixture = JSON.parse(readFileSync(new URL(entry.source, ROOT), 'utf8')) as {
      runs: FixtureRun[];
    };
    for (const run of fixture.runs) {
      if (run.engineOnly !== undefined) {
        continue;
      }
      checked += 1;
      const request = run.request as FixtureRequest;
      if (run.wire !== undefined) {
        const bytes = Buffer.from(
          encodeProtocolRequest(request as unknown as WidenedRenderRequest, {
            signingProfilesSupported: true,
          }, 'container')
        );
        const newline = bytes.indexOf(0x0a);
        const manifest = bytes.subarray(0, newline).toString('utf8');
        if (manifest !== run.wire.manifest) {
          failures.push(`${run.id}: manifest differs\n  ${manifest}\n  ${run.wire.manifest}`);
        } else if (bytes.length !== run.wire.bytes) {
          failures.push(`${run.id}: ${bytes.length} bytes, corpus says ${run.wire.bytes}`);
        } else if (createHash('sha256').update(bytes).digest('hex') !== run.wire.sha256) {
          failures.push(`${run.id}: sha256 differs`);
        }
        continue;
      }
      if (run.clientRefusal !== undefined) {
        try {
          encodeProtocolRequest(request as unknown as WidenedRenderRequest, {}, 'container');
          failures.push(`${run.id}: the client encoded a run it must refuse`);
        } catch (error) {
          const refused = error instanceof ReportClientConfigError || error instanceof UnsupportedCapabilityError;
          if (!refused) {
            failures.push(`${run.id}: refused with ${String(error)}`);
          }
        }
      }
    }
  }

  assert.deepEqual(failures, [], failures.join('\n'));
  const expected = index.totals.runs - index.totals.engineOnly;
  assert.equal(checked, expected, `checked ${checked} of ${expected} client runs`);
});
