import assert from 'node:assert/strict';
import { readFile, unlink } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { ReportClient } from '../src/client.ts';
import { ReportError, UnsupportedCapabilityError } from '../src/errors.ts';
import type { ReportTemplate } from '../src/types.ts';

const template: ReportTemplate = {
  format: 'erd-report-template',
  templateVersion: 1,
  metadata: { id: 'invoice', name: 'Invoice' },
};

async function withServer(
  handler: (request: IncomingMessage, body: Buffer, response: ServerResponse) => void
): Promise<{ url: string; close: () => Promise<void> }> {
  const server = createServer(async (request, response) => {
    const chunks: Buffer[] = [];
    for await (const chunk of request) {
      chunks.push(chunk as Buffer);
    }
    handler(request, Buffer.concat(chunks), response);
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (address === null || typeof address === 'string') {
    throw new Error('the test server has no port');
  }
  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

test('cloud: one POST /v1/render with the API key and a JSON body', async () => {
  let captured: { url?: string; auth?: string; body?: any } = {};
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', checks: {} }));
      return;
    }
    captured = {
      url: request.url,
      auth: request.headers.authorization,
      body: JSON.parse(body.toString('utf8')),
    };
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-page-count': '2',
      'x-render-duration-ms': '31',
      'x-request-id': 'req-1',
    });
    response.end(Buffer.from('%PDF-1.7'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url, apiKey: 'erd_live_key' });
    const result = await client.render({
      template,
      data: { total: 10 },
      locale: 'nl-BE',
      idempotencyKey: 'invoice-1',
    });

    assert.equal(captured.url, '/v1/render');
    assert.equal(captured.auth, 'Bearer erd_live_key');
    assert.equal(captured.body.format, 'pdf');
    assert.equal(captured.body.template.metadata.id, 'invoice');
    assert.equal(captured.body.options.locale, 'nl-BE');

    assert.equal(result.mode, 'cloud');
    assert.equal(result.format, 'pdf');
    assert.equal(result.pages, 2);
    assert.equal(result.durationMs, 31);
    assert.equal(result.requestId, 'req-1');
    assert.equal(Buffer.from(result.bytes).toString('utf8'), '%PDF-1.7');
  } finally {
    await server.close();
  }
});

test('cloud: a stored template goes to its own route without a body template', async () => {
  let captured: { url?: string; body?: any } = {};
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', checks: {} }));
      return;
    }
    captured = { url: request.url, body: JSON.parse(body.toString('utf8')) };
    response.writeHead(200, { 'content-type': 'application/pdf' });
    response.end(Buffer.from('%PDF'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url, apiKey: 'k' });
    await client.render({ templateId: 'tpl_9b1c', data: {} });
    assert.equal(captured.url, '/v1/render/template/tpl_9b1c');
    assert.equal('template' in captured.body, false);
  } finally {
    await server.close();
  }
});

test('cloud: the error envelope becomes one ReportError', async () => {
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', checks: {} }));
      return;
    }
    response.writeHead(422, { 'content-type': 'application/json' });
    response.end(
      JSON.stringify({
        error: {
          code: 'invalid_template',
          message: 'The template was refused by the renderer.',
          request_id: 'req-2',
          details: { diagnostic_code: 'ETEMPLATE_SCHEMA', pointer: '/pages/0', detail: 'missing' },
        },
      })
    );
  });

  try {
    const client = new ReportClient({ baseUrl: server.url, apiKey: 'k' });
    await assert.rejects(client.render({ template }), (error: unknown) => {
      assert.ok(error instanceof ReportError);
      assert.equal(error.code, 'invalid_template');
      assert.equal(error.status, 422);
      assert.equal(error.pointer, '/pages/0');
      assert.equal(error.detail, 'missing');
      assert.equal(error.requestId, 'req-2');
      assert.equal(error.retryable, false);
      return true;
    });
  } finally {
    await server.close();
  }
});

test('container: one POST /v1/render with Cloud-shaped JSON', async () => {
  let captured: { url?: string; type?: string; body?: any } = {};
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 1 } }));
      return;
    }
    captured = {
      url: request.url,
      type: request.headers['content-type'],
      body: JSON.parse(body.toString('utf8')),
    };
    const resultLine = JSON.stringify({
      protocol: 2,
      format: 'pdf',
      page_count: 1,
      duration_ms: 19,
      page_width_pt: 595.28,
      page_height_pt: 841.89,
      outputBytes: 3,
    });
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-erd-result': resultLine,
      'x-erd-exit': '0',
    });
    response.end(Buffer.from('%PD'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const result = await client.render({ template, data: { total: 10 } });

    assert.equal(captured.url, '/v1/render');
    assert.equal(captured.type, 'application/json');
    assert.equal(captured.body.format, 'pdf');
    assert.equal(captured.body.template.metadata.id, 'invoice');
    assert.equal(captured.body.data.total, 10);
    assert.equal(result.mode, 'container');
    assert.equal(result.pages, 1);
    assert.equal(result.durationMs, 19);
    assert.equal(Buffer.from(result.bytes).toString('utf8'), '%PD');
  } finally {
    await server.close();
  }
});

test('container: a refusal keeps the exit code and the diagnostic', async () => {
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 1 } }));
      return;
    }
    response.writeHead(422, {
      'content-type': 'application/json',
      'x-erd-exit': '4',
    });
    response.end(
      JSON.stringify({
        error: {
          code: 'EDATA_SCHEMA',
          message: 'refused',
          details: { pointer: '/total', detail: 'not a number' },
        },
      })
    );
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    await assert.rejects(client.render({ template }), (error: unknown) => {
      assert.ok(error instanceof ReportError);
      assert.equal(error.code, 'EDATA_SCHEMA');
      assert.equal(error.status, 422);
      assert.equal(error.exitCode, 4);
      assert.equal(error.pointer, '/total');
      assert.equal(error.detail, 'not a number');
      return true;
    });
  } finally {
    await server.close();
  }
});

test('container: the JSON body carries the format, template and options', async () => {
  let captured: {
    url?: string;
    type?: string;
    key?: string;
    body?: any;
  } = {};
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(
        JSON.stringify({
          status: 'ok',
          protocol: 2,
          jsonRender: true,
          idempotency: true,
          concurrency: { max: 1 },
        })
      );
      return;
    }
    captured = {
      url: request.url,
      type: request.headers['content-type'],
      key: request.headers['idempotency-key'] as string | undefined,
      body: JSON.parse(body.toString('utf8')),
    };
    const resultLine = JSON.stringify({
      protocol: 2,
      format: 'pdf',
      page_count: 1,
      duration_ms: 9,
      page_width_pt: 595.28,
      page_height_pt: 841.89,
      outputBytes: 3,
    });
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-erd-result': resultLine,
      'x-erd-exit': '0',
      'x-request-id': 'req-9',
    });
    response.end(Buffer.from('%PD'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const result = await client.render({
      template,
      data: { total: 10 },
      locale: 'nl-BE',
      idempotencyKey: 'invoice-9',
    });

    assert.equal(captured.url, '/v1/render');
    assert.equal(captured.type, 'application/json');
    assert.equal(captured.key, 'invoice-9');
    assert.equal(captured.body.format, 'pdf');
    assert.equal(captured.body.template.metadata.id, 'invoice');
    assert.equal(captured.body.options.locale, 'nl-BE');
    assert.equal(result.mode, 'container');
    assert.equal(result.requestId, 'req-9');
    assert.equal(Buffer.from(result.bytes).toString('utf8'), '%PD');
  } finally {
    await server.close();
  }
});

test('container: an idempotency key reaches the JSON route', async () => {
  let captured: { url?: string; key?: string } = {};
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 1 } }));
      return;
    }
    captured = {
      url: request.url,
      key: request.headers['idempotency-key'] as string | undefined,
    };
    const resultLine = JSON.stringify({
      protocol: 2,
      format: 'pdf',
      page_count: 1,
      duration_ms: 9,
      page_width_pt: 595.28,
      page_height_pt: 841.89,
      outputBytes: 3,
    });
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-erd-result': resultLine,
      'x-erd-exit': '0',
    });
    response.end(Buffer.from('%PD'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    await client.render({ template, idempotencyKey: 'invoice-10' });
    assert.equal(captured.url, '/v1/render');
    assert.equal(captured.key, 'invoice-10');
  } finally {
    await server.close();
  }
});

test('container: health feeds the capabilities', async () => {
  const server = await withServer((request, _body, response) => {
    assert.equal(request.method, 'GET');
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(
      JSON.stringify({
        status: 'ok',
        binary: 'erd-report-server',
        version: '1.1.0',
        protocol: 2,
        licensed: true,
        formats: ['pdf', 'png'],
      })
    );
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const health = await client.health();
    assert.equal(health.mode, 'container');
    assert.equal(health.status, 'ok');
    assert.equal(health.version, '1.1.0');
    assert.equal(health.licensed, true);

    const capabilities = await client.capabilities();
    assert.equal(capabilities.templatesById, false);
    assert.equal(capabilities.idempotency, false);
    assert.equal(capabilities.jsonRender, false);
    assert.equal(capabilities.streaming, true);
    assert.equal(capabilities.signing, 'profile');
    assert.equal(capabilities.signingProfiles, false);
    assert.deepEqual(capabilities.formats, ['pdf', 'png']);
  } finally {
    await server.close();
  }
});

test('cloud: a signing profile is a member of the JSON body', async () => {
  let captured: { body?: any } = {};
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', checks: {} }));
      return;
    }
    captured = { body: JSON.parse(body.toString('utf8')) };
    response.writeHead(200, { 'content-type': 'application/pdf' });
    response.end(Buffer.from('%PDF'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url, apiKey: 'k' });
    const result = await client.render({ template, signingProfile: 'acme-2026' });
    assert.equal(captured.body.signingProfile, 'acme-2026');
    assert.equal('signing' in captured.body, false);
    assert.equal(result.format, 'pdf');
  } finally {
    await server.close();
  }
});

test('container: a signing profile waits for the server to advertise it', async () => {
  let advertised = false;
  let captured: { body?: any } = {};
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, signingProfiles: advertised }));
      return;
    }
    captured = { body: JSON.parse(body.toString('utf8')) };
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-erd-result': JSON.stringify({
        protocol: 2, format: 'pdf', page_count: 1, duration_ms: 1,
        page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: 3,
      }),
    });
    response.end(Buffer.from('%PD'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    await assert.rejects(
      client.render({ template, signingProfile: 'acme' }),
      (error: unknown) =>
        error instanceof UnsupportedCapabilityError && error.capability === 'signingProfile'
    );

    advertised = true;
    const signed = new ReportClient({ baseUrl: server.url });
    await signed.render({ template, signingProfile: 'acme' });
    assert.equal(captured.body.signingProfile, 'acme');
    assert.equal('signing' in captured.body, false);
  } finally {
    await server.close();
  }
});

test('container: the health concurrency paces renders instead of one at a time', async () => {
  let inFlight = 0;
  let peak = 0;
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(
        JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 2, inFlight: 0, queued: 0 } })
      );
      return;
    }
    inFlight += 1;
    peak = Math.max(peak, inFlight);
    setTimeout(() => {
      inFlight -= 1;
      response.writeHead(200, {
        'content-type': 'application/pdf',
        'x-erd-result': JSON.stringify({
          protocol: 2, format: 'pdf', page_count: 1, duration_ms: 1,
          page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: 3,
        }),
      });
      response.end(Buffer.from('%PD'));
    }, 60);
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const health = await client.health();
    assert.deepEqual(health.concurrency, { max: 2, inFlight: 0, queued: 0 });

    await Promise.all(Array.from({ length: 6 }, () => client.render({ template })));
    assert.equal(client.maxConcurrency, 2);
    assert.ok(peak <= 2, `peak concurrency was ${peak}`);
    assert.ok(peak >= 2, `peak concurrency was only ${peak}, the client did not use the pool`);
  } finally {
    await server.close();
  }
});

test('a failing health route fails the render instead of switching routes', async () => {
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(500, { 'content-type': 'text/plain' });
      response.end('down');
      return;
    }
    response.writeHead(503, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ error: { code: 'service_unavailable', message: 'down' } }));
  });

  try {
    const container = new ReportClient({ baseUrl: server.url });
    await assert.rejects(container.render({ template }), (error: unknown) => {
      return error instanceof ReportError && error.status === 500;
    });

    const cloud = new ReportClient({ baseUrl: server.url, apiKey: 'k' });
    await assert.rejects(cloud.render({ template }), (error: unknown) => {
      return error instanceof ReportError && error.status === 500;
    });
  } finally {
    await server.close();
  }
});

test('a failing health route surfaces instead of an unsigned render', async () => {
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(503);
      response.end();
      return;
    }
    response.writeHead(200, { 'content-type': 'application/pdf' });
    response.end(Buffer.from('%PDF'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    await assert.rejects(client.render({ template, signingProfile: 'acme' }), (error: unknown) => {
      return error instanceof ReportError && error.status === 503;
    });
  } finally {
    await server.close();
  }
});

test('retries: retryable failures reuse one generated idempotency key', async () => {
  const keys: Array<string | undefined> = [];
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 1 } }));
      return;
    }
    keys.push(request.headers['idempotency-key'] as string | undefined);
    if (keys.length < 3) {
      response.writeHead(503, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ error: { code: 'service_unavailable', message: 'busy' } }));
      return;
    }
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-erd-result': JSON.stringify({
        protocol: 2, format: 'pdf', page_count: 1, duration_ms: 1,
        page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: 3,
      }),
    });
    response.end(Buffer.from('%PD'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url, retries: 2, retryDelayMs: 1 });
    const result = await client.render({ template });
    assert.equal(keys.length, 3);
    assert.match(keys[0] ?? '', /^erd-retry-/);
    assert.ok(keys.every((key) => key === keys[0]), 'every attempt reused the key');
    assert.equal(Buffer.from(result.bytes).toString('utf8'), '%PD');
  } finally {
    await server.close();
  }
});

test('streaming: metadata arrives first and the chunks are the document', async () => {
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 1 } }));
      return;
    }
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-request-id': 'req-stream',
      'x-erd-result': JSON.stringify({
        protocol: 2, format: 'pdf', page_count: 2, duration_ms: 5,
        page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: 8,
      }),
    });
    response.write('%PDF-');
    setTimeout(() => response.end('1.7'), 10);
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const stream = await client.renderStream({ template });
    assert.equal(stream.metadata.pages, 2);
    assert.equal(stream.metadata.requestId, 'req-stream');
    const chunks: Buffer[] = [];
    for await (const chunk of stream.chunks) {
      chunks.push(Buffer.from(chunk));
    }
    assert.equal(Buffer.concat(chunks).toString('utf8'), '%PDF-1.7');
  } finally {
    await server.close();
  }
});

test('streaming: toResult buffers the stream into the same result shape', async () => {
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 1 } }));
      return;
    }
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-erd-result': JSON.stringify({
        protocol: 2, format: 'pdf', page_count: 1, duration_ms: 2,
        page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: 3,
      }),
    });
    response.end('%PD');
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const stream = await client.renderStream({ template });
    const result = await stream.toResult();
    assert.equal(result.outputBytes, 3);
    assert.equal(result.pages, 1);
    assert.equal(Buffer.from(result.bytes).toString('utf8'), '%PD');
    await assert.rejects(stream.toResult());
  } finally {
    await server.close();
  }
});

test('streaming: the binary transport refuses instead of buffering', async () => {
  const client = new ReportClient({ rendererPath: '/bin/true' });
  await assert.rejects(client.renderStream({ template }), (error: unknown) => {
    return error instanceof UnsupportedCapabilityError && error.capability === 'streaming';
  });
});

test('batch: renderMany keeps request order and the transport limit', async () => {
  let inFlight = 0;
  let peak = 0;
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 2 } }));
      return;
    }
    inFlight += 1;
    peak = Math.max(peak, inFlight);
    const payload = JSON.parse(body.toString('utf8'));
    setTimeout(() => {
      inFlight -= 1;
      const document = `id:${String(payload.data.id)}`;
      response.writeHead(200, {
        'content-type': 'application/pdf',
        'x-erd-result': JSON.stringify({
          protocol: 2, format: 'pdf', page_count: 1, duration_ms: 1,
          page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: document.length,
        }),
      });
      response.end(document);
    }, 25);
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const results = await client.renderMany(
      [0, 1, 2, 3].map((id) => ({ template, data: { id } }))
    );
    assert.deepEqual(
      results.map((result) => Buffer.from(result.bytes).toString('utf8')),
      ['id:0', 'id:1', 'id:2', 'id:3']
    );
    assert.equal(peak, 2);
  } finally {
    await server.close();
  }
});

test('batch: an explicit concurrency never exceeds the transport limit', async () => {
  let inFlight = 0;
  let peak = 0;
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 2 } }));
      return;
    }
    inFlight += 1;
    peak = Math.max(peak, inFlight);
    setTimeout(() => {
      inFlight -= 1;
      response.writeHead(200, {
        'content-type': 'application/pdf',
        'x-erd-result': JSON.stringify({
          protocol: 2, format: 'pdf', page_count: 1, duration_ms: 1,
          page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: 3,
        }),
      });
      response.end(Buffer.from('%PD'));
    }, 40);
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const results = await client.renderMany(
      Array.from({ length: 6 }, () => ({ template })),
      8
    );
    assert.equal(results.length, 6);
    assert.equal(peak, 2, `peak concurrency was ${peak}`);
  } finally {
    await server.close();
  }
});

test('renderToFile writes the document and answers the result', async () => {
  const server = await withServer((request, _body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', protocol: 2, concurrency: { max: 1 } }));
      return;
    }
    response.writeHead(200, {
      'content-type': 'application/pdf',
      'x-erd-result': JSON.stringify({
        protocol: 2, format: 'pdf', page_count: 1, duration_ms: 1,
        page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: 12,
      }),
    });
    response.end('%PDF-written');
  });
  const path = join(tmpdir(), `erd-report-client-${process.pid}.pdf`);
  try {
    const client = new ReportClient({ baseUrl: server.url });
    const result = await client.renderToFile(path, { template });
    assert.equal(result.format, 'pdf');
    assert.equal(await readFile(path, 'utf8'), '%PDF-written');
  } finally {
    await unlink(path).catch(() => undefined);
    await server.close();
  }
});

test('container: async jobs submit, poll and report an unknown id', async () => {
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET' && request.url === '/v1/jobs/pending') {
      response.writeHead(202, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ id: 'pending', status: 'running' }));
      return;
    }
    if (request.method === 'GET' && request.url === '/v1/jobs/job-1') {
      response.writeHead(200, {
        'content-type': 'application/pdf',
        'x-erd-result': JSON.stringify({
          protocol: 2, format: 'pdf', page_count: 3, duration_ms: 4,
          page_width_pt: 595.28, page_height_pt: 841.89, outputBytes: 3,
        }),
      });
      response.end(Buffer.from('%PD'));
      return;
    }
    if (request.method === 'GET') {
      response.writeHead(404, { 'content-type': 'application/json' });
      response.end(
        JSON.stringify({
          error: { code: 'job_not_found', message: 'no such job', request_id: 'req_job' },
        })
      );
      return;
    }
    const manifest = JSON.parse(body.subarray(0, body.indexOf(0x0a)).toString('utf8'));
    response.writeHead(202, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ id: `job-${manifest.format}`, status: 'running' }));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url });
    const id = await client.renderAsync({ template });
    assert.equal(id, 'job-pdf');
    assert.equal(await client.job('pending'), 'running');
    const result = await client.job('job-1');
    assert.ok(result !== 'running');
    assert.equal(result.mode, 'container');
    assert.equal(result.pages, 3);
    await assert.rejects(client.job('missing'), (error: unknown) => {
      assert.ok(error instanceof ReportError);
      assert.equal(error.code, 'job_not_found');
      assert.equal(error.status, 404);
      assert.equal(error.requestId, 'req_job');
      return true;
    });
  } finally {
    await server.close();
  }
});

test('async jobs exist on the container only', async () => {
  const binary = new ReportClient({ rendererPath: '/bin/true' });
  await assert.rejects(binary.renderAsync({ template }), (error: unknown) => {
    return error instanceof UnsupportedCapabilityError && error.capability === 'asyncJobs';
  });
  await assert.rejects(binary.job('x'), (error: unknown) => {
    return error instanceof UnsupportedCapabilityError && error.capability === 'asyncJobs';
  });
});

test('cloud: facturX and tabular export options travel as options.facturx and options.tabular', async () => {
  const bodies: any[] = [];
  const server = await withServer((request, body, response) => {
    if (request.method === 'GET') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', checks: {} }));
      return;
    }
    bodies.push(JSON.parse(body.toString('utf8')));
    response.writeHead(200, { 'content-type': 'application/pdf', 'x-page-count': '1' });
    response.end(Buffer.from('%PDF-1.7'));
  });

  try {
    const client = new ReportClient({ baseUrl: server.url, apiKey: 'erd_live_key' });
    await client.render({
      template,
      format: 'facturx',
      exportOptions: { facturX: { ciiProfile: 'cend16b', projectName: 'Site A' } },
    });
    await client.render({
      template,
      format: 'csv',
      exportOptions: { tabular: { table: 'lines', lineEnding: 'lf' } },
    });

    assert.equal(bodies[0].format, 'facturx');
    assert.deepEqual(bodies[0].options.facturx, { ciiProfile: 'cend16b', projectName: 'Site A' });
    assert.equal(bodies[1].format, 'csv');
    assert.deepEqual(bodies[1].options.tabular, { table: 'lines', lineEnding: 'lf' });
  } finally {
    await server.close();
  }
});
