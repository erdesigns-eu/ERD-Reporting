/**
 * Demo server for the TypeScript SDK.
 *
 * It serves three pages, one per target (reports, labels, receipts). Each page
 * embeds the report designer from /designer, so a visitor edits a template in
 * the browser and renders it with the TypeScript SDK in sdk/typescript. The
 * SDK talks to the report-server container named by ERD_REPORT_URL.
 *
 * Routes:
 *   GET  /, /reports, /labels, /receipts   the demo pages
 *   GET  /assets/*                          demo stylesheet and page script
 *   GET  /designer/*                        vendored designer v2.9.6 and fonts
 *   GET  /api/examples/:kind                example templates with sample data
 *   POST /api/render                        { template, data, format } -> bytes
 */
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  REPORT_FORMATS,
  ReportClient,
  ReportConnectionError,
  ReportError,
  type JsonObject,
  type RenderRequest,
  type ReportFormat,
  type ReportTemplate,
} from '../../sdk/typescript/src/index.ts';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const PUBLIC_DIR = join(ROOT, 'examples', 'shared', 'public');
const DESIGNER_DIR = join(ROOT, 'designer');
const EXAMPLES_DIR = join(ROOT, 'shared', 'examples');
const EXAMPLE_KINDS = new Set(['reports', 'labels', 'receipts']);
const MAX_BODY_BYTES = 32 * 1024 * 1024;
const DEFAULT_REPORT_URL = 'http://127.0.0.1:8080';
/** Language name shown on the demo pages. */
const LANGUAGE = 'TypeScript';

const PAGES: Record<string, string> = {
  '/': 'index.html',
  '/index.html': 'index.html',
  '/reports': 'reports.html',
  '/reports.html': 'reports.html',
  '/labels': 'labels.html',
  '/labels.html': 'labels.html',
  '/receipts': 'receipts.html',
  '/receipts.html': 'receipts.html',
};

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
};

class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  const payload = Buffer.from(JSON.stringify(body));
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': String(payload.length),
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

function decodePath(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    throw new HttpError(400, 'invalid percent-encoding in the path');
  }
}

async function serveStatic(
  req: IncomingMessage,
  res: ServerResponse,
  rootDir: string,
  relative: string,
  cacheControl: string
): Promise<void> {
  if (relative.includes('\0')) {
    throw new HttpError(400, 'invalid path');
  }
  const root = resolve(rootDir);
  const target = resolve(root, relative);
  if (target !== root && !target.startsWith(root + sep)) {
    throw new HttpError(403, 'path is outside the served folder');
  }
  let info;
  try {
    info = await stat(target);
  } catch {
    throw new HttpError(404, 'not found');
  }
  if (!info.isFile()) {
    throw new HttpError(404, 'not found');
  }
  const data = await readFile(target);
  res.writeHead(200, {
    'Content-Type': MIME[extname(target).toLowerCase()] ?? 'application/octet-stream',
    'Content-Length': String(data.length),
    'Cache-Control': cacheControl,
  });
  res.end(req.method === 'HEAD' ? undefined : data);
}

async function readBody(req: IncomingMessage, limit: number): Promise<Buffer> {
  return new Promise<Buffer>((resolvePromise, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    let settled = false;
    req.on('data', (chunk: Buffer) => {
      if (settled) {
        return;
      }
      total += chunk.length;
      if (total > limit) {
        settled = true;
        reject(new HttpError(413, `request body is larger than ${limit} bytes`));
        req.resume();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!settled) {
        settled = true;
        resolvePromise(Buffer.concat(chunks));
      }
    });
    req.on('error', (error) => {
      if (!settled) {
        settled = true;
        reject(error);
      }
    });
  });
}

async function readJsonFile(path: string): Promise<unknown> {
  let text;
  try {
    text = await readFile(path, 'utf8');
  } catch {
    throw new HttpError(500, `example file is missing: ${path.slice(ROOT.length + 1)}`);
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new HttpError(500, `example file is not valid JSON: ${path.slice(ROOT.length + 1)}`);
  }
}

/** Reads one example folder and returns its entries with template and data inlined. */
async function loadExamples(kind: string): Promise<unknown[]> {
  const dir = join(EXAMPLES_DIR, kind);
  const index = await readJsonFile(join(dir, 'index.json'));
  if (!Array.isArray(index)) {
    throw new HttpError(500, `example index for ${kind} is not an array`);
  }
  const examples: unknown[] = [];
  for (const entry of index) {
    if (!isRecord(entry) || typeof entry.slug !== 'string' || !/^[a-z0-9-]+$/.test(entry.slug)) {
      throw new HttpError(500, `example index for ${kind} has an entry without a valid slug`);
    }
    const template = await readJsonFile(join(dir, `${entry.slug}.json`));
    const data = await readJsonFile(join(dir, `${entry.slug}.data.json`));
    examples.push({ ...entry, template, data });
  }
  return examples;
}

/** Versions shown in the badge on every demo page. */
export interface DemoVersions {
  designer: string;
  sdk: string;
  server?: string;
}

/** Reads the designer version from designer/PROVENANCE (`release=designer-v2.9.6`). */
async function readDesignerVersion(): Promise<string> {
  let text: string;
  try {
    text = await readFile(join(DESIGNER_DIR, 'PROVENANCE'), 'utf8');
  } catch {
    throw new HttpError(500, 'designer/PROVENANCE is missing');
  }
  const match = /^release=designer-v(.+)$/m.exec(text);
  const version = match?.[1]?.trim();
  if (version === undefined || version === '') {
    throw new HttpError(500, 'designer/PROVENANCE has no designer release line');
  }
  return version;
}

/** Reads the SDK version from sdk/typescript/package.json. */
async function readSdkVersion(): Promise<string> {
  let text: string;
  try {
    text = await readFile(join(ROOT, 'sdk', 'typescript', 'package.json'), 'utf8');
  } catch {
    throw new HttpError(500, 'sdk/typescript/package.json is missing');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text) as unknown;
  } catch {
    throw new HttpError(500, 'sdk/typescript/package.json is not valid JSON');
  }
  if (!isRecord(parsed) || typeof parsed.version !== 'string' || parsed.version.trim() === '') {
    throw new HttpError(500, 'sdk/typescript/package.json has no version');
  }
  return parsed.version.trim();
}

/** How long the report server version stays cached after one health check. */
const SERVER_VERSION_TTL_MS = 10_000;

/** Reads the report server version from its health answer, with a short cache. */
function createServerVersionReader(client: ReportClient): () => Promise<string | undefined> {
  let cached: { value: string | undefined; at: number } | undefined;
  return async (): Promise<string | undefined> => {
    const now = Date.now();
    if (cached !== undefined && now - cached.at < SERVER_VERSION_TTL_MS) {
      return cached.value;
    }
    let value: string | undefined;
    try {
      value = (await client.health()).version;
    } catch {
      value = undefined;
    }
    cached = { value, at: now };
    return value;
  };
}

/** Builds the badge text, e.g. `Designer v2.9.6 · SDK 1.3.0 · ERD-Report Server 1.3.0`. */
export function formatVersionBadge(versions: DemoVersions): string {
  return [
    `Designer v${versions.designer}`,
    `SDK ${versions.sdk}`,
    versions.server !== undefined && versions.server !== ''
      ? `ERD-Report Server ${versions.server}`
      : 'ERD-Report Server ?',
  ].join(' · ');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Slots in every page HTML; the server fills the version badge and the language name. */
const VERSION_SLOT = '<span class="demo-badge" data-demo-versions></span>';
const LANGUAGE_SLOT = '<span data-demo-language></span>';

/** Serves one demo page with the version badge and the language filled in. */
async function servePage(
  req: IncomingMessage,
  res: ServerResponse,
  page: string,
  badgeText: string
): Promise<void> {
  let html: string;
  try {
    html = await readFile(join(PUBLIC_DIR, page), 'utf8');
  } catch {
    throw new HttpError(404, 'not found');
  }
  if (!html.includes(VERSION_SLOT)) {
    throw new HttpError(500, `${page} has no version badge slot`);
  }
  if (!html.includes(LANGUAGE_SLOT)) {
    throw new HttpError(500, `${page} has no language slot`);
  }
  const body = Buffer.from(
    html
      .replace(VERSION_SLOT, `<span class="demo-badge">${escapeHtml(badgeText)}</span>`)
      .replaceAll(LANGUAGE_SLOT, escapeHtml(LANGUAGE)),
    'utf8'
  );
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': String(body.length),
    'Cache-Control': 'no-store',
  });
  res.end(req.method === 'HEAD' ? undefined : body);
}

interface RenderInput {
  template: ReportTemplate;
  data: JsonObject;
  format: ReportFormat;
}

function parseRenderInput(raw: unknown): RenderInput {
  if (!isRecord(raw)) {
    throw new HttpError(400, 'request body must be a JSON object');
  }
  const { template, data, format } = raw;
  if (!isRecord(template)) {
    throw new HttpError(400, '`template` must be the parsed template object');
  }
  if (data !== undefined && !isRecord(data)) {
    throw new HttpError(400, '`data` must be a JSON object');
  }
  if (typeof format !== 'string' || !(REPORT_FORMATS as readonly string[]).includes(format)) {
    throw new HttpError(400, `\`format\` must be one of: ${REPORT_FORMATS.join(', ')}`);
  }
  return {
    template: template as unknown as ReportTemplate,
    data: (data ?? {}) as JsonObject,
    format: format as ReportFormat,
  };
}

async function handleRender(req: IncomingMessage, res: ServerResponse, client: ReportClient): Promise<void> {
  const body = await readBody(req, MAX_BODY_BYTES);
  let raw: unknown;
  try {
    raw = JSON.parse(body.toString('utf8')) as unknown;
  } catch {
    throw new HttpError(400, 'request body is not valid JSON');
  }
  const { template, data, format } = parseRenderInput(raw);
  const result = await client.render({ template, data, format } as RenderRequest);
  const extensions: Partial<Record<ReportFormat, string>> = { facturx: 'pdf', peppol: 'xml', iso20022: 'xml' };
  const headers: Record<string, string> = {
    'Content-Type': result.contentType,
    'Content-Length': String(result.bytes.byteLength),
    'Content-Disposition': `inline; filename="render.${extensions[result.format] ?? result.format}"`,
    'Cache-Control': 'no-store',
    'X-Erd-Format': result.format,
    'X-Erd-Mode': client.mode,
    'X-Erd-Output-Bytes': String(result.outputBytes),
  };
  if (result.pages !== undefined) {
    headers['X-Erd-Pages'] = String(result.pages);
  }
  if (result.durationMs !== undefined) {
    headers['X-Erd-Duration-Ms'] = String(result.durationMs);
  }
  res.writeHead(200, headers);
  res.end(Buffer.from(result.bytes.buffer, result.bytes.byteOffset, result.bytes.byteLength));
}

async function handle(
  req: IncomingMessage,
  res: ServerResponse,
  client: ReportClient,
  versionBadge: () => Promise<string>
): Promise<void> {
  const method = req.method ?? 'GET';
  const url = new URL(req.url ?? '/', 'http://localhost');
  const pathname = url.pathname;

  if (method === 'GET' || method === 'HEAD') {
    const page = PAGES[pathname];
    if (page !== undefined) {
      await servePage(req, res, page, await versionBadge());
      return;
    }
    if (pathname.startsWith('/assets/')) {
      const relative = `assets/${decodePath(pathname.slice('/assets/'.length))}`;
      await serveStatic(req, res, PUBLIC_DIR, relative, 'no-cache');
      return;
    }
    if (pathname.startsWith('/designer/')) {
      const relative = decodePath(pathname.slice('/designer/'.length));
      const cache = relative.includes('/') ? 'public, max-age=86400' : 'public, max-age=3600';
      await serveStatic(req, res, DESIGNER_DIR, relative, cache);
      return;
    }
    if (pathname.startsWith('/api/examples/')) {
      const kind = pathname.slice('/api/examples/'.length);
      if (!EXAMPLE_KINDS.has(kind)) {
        throw new HttpError(404, 'unknown example kind');
      }
      sendJson(res, 200, await loadExamples(kind));
      return;
    }
  }

  if (pathname === '/api/render') {
    if (method !== 'POST') {
      throw new HttpError(405, 'use POST for /api/render');
    }
    await handleRender(req, res, client);
    return;
  }
  if (pathname.startsWith('/api/examples/') && method !== 'GET' && method !== 'HEAD') {
    throw new HttpError(405, 'use GET for /api/examples');
  }
  throw new HttpError(404, 'not found');
}

function handleError(res: ServerResponse, error: unknown): void {
  if (res.headersSent) {
    res.destroy();
    return;
  }
  let status: number;
  let message: string;
  if (error instanceof HttpError) {
    status = error.status;
    message = error.message;
  } else if (error instanceof ReportConnectionError) {
    status = 502;
    message = `The report server could not be reached: ${error.message}`;
  } else if (error instanceof ReportError) {
    status = 422;
    message = error.message;
  } else {
    status = 500;
    message = error instanceof Error ? `Internal error: ${error.message}` : 'Internal error';
    console.error(error);
  }
  sendJson(res, status, { error: message });
}

/** Builds the demo HTTP server around an already configured SDK client. */
export function createDemoServer(client: ReportClient): Server {
  const serverVersion = createServerVersionReader(client);
  const versionBadge = async (): Promise<string> =>
    formatVersionBadge({
      designer: await readDesignerVersion(),
      sdk: await readSdkVersion(),
      server: await serverVersion(),
    });
  return createServer((req, res) => {
    handle(req, res, client, versionBadge).catch((error: unknown) => {
      handleError(res, error);
    });
  });
}

/** Starts the demo server on HOST (default 127.0.0.1) and PORT (default 3000). */
export async function startDemoServer(): Promise<void> {
  const reportUrl = process.env.ERD_REPORT_URL || DEFAULT_REPORT_URL;
  const client = ReportClient.fromEnv({ ...process.env, ERD_REPORT_URL: reportUrl });
  const port = Number(process.env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`PORT must be a whole number between 0 and 65535, got "${process.env.PORT}"`);
  }
  const host = process.env.HOST || '127.0.0.1';
  const server = createDemoServer(client);
  await new Promise<void>((resolvePromise, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      server.off('error', reject);
      resolvePromise();
    });
  });
  const address = server.address();
  const boundPort = typeof address === 'object' && address !== null ? address.port : port;
  const shownHost = host === '0.0.0.0' ? '127.0.0.1' : host;
  console.log(`ERD Reporting TypeScript demo: http://${shownHost}:${boundPort}`);
  console.log(`report-server: ${reportUrl} (client mode: ${client.mode})`);
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startDemoServer().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
