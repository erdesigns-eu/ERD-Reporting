/**
 * The three transports. Each one turns the same `RenderRequest` into what its host understands
 * and normalises the answer back into the same `RenderResult`.
 */

import { spawn } from 'node:child_process';
import { constants } from 'node:fs';
import { access } from 'node:fs/promises';

import {
  ReportClientConfigError,
  ReportConnectionError,
  ReportError,
  UnsupportedCapabilityError,
} from './errors.ts';
import {
  decodeProtocolStdout,
  encodeProtocolRequest,
  parseDiagnostic,
  requestFormat,
  statusForExit,
  type ProtocolDiagnostic,
  type ProtocolResultLine,
} from './protocol.ts';
import { REPORT_FORMATS } from './types.ts';
import type {
  Capabilities,
  HealthResult,
  Mode,
  RenderResult,
  ReportFormat,
  SigningRequest,
  WidenedRenderRequest,
} from './types.ts';

const CONTENT_TYPES: Record<ReportFormat, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  html: 'text/html; charset=utf-8',
  peppol: 'application/xml',
  facturx: 'application/pdf',
  iso20022: 'application/xml',
  csv: 'text/csv; charset=utf-8',
  tsv: 'text/tab-separated-values; charset=utf-8',
  json: 'application/json',
  png: 'image/png',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  zpl: 'application/vnd.erdesigns.zpl',
  tspl: 'application/vnd.erdesigns.tspl',
  epl2: 'application/vnd.erdesigns.epl2',
  cpcl: 'application/vnd.erdesigns.cpcl',
  dymo: 'application/vnd.erdesigns.dymo',
  escpos: 'application/vnd.erdesigns.escpos',
};

export function contentTypeFor(format: ReportFormat): string {
  return CONTENT_TYPES[format] ?? 'application/octet-stream';
}

function resultFromLine(
  line: ProtocolResultLine,
  document: Uint8Array,
  mode: Mode,
  extra: { requestId?: string; target?: string } = {}
): RenderResult {
  const format = line.format as ReportFormat;
  const result: RenderResult = {
    bytes: document,
    format,
    contentType: contentTypeFor(format),
    outputBytes: line.outputBytes,
    pages: line.page_count,
    durationMs: line.duration_ms,
    mode,
  };
  if (line.page_width_pt !== undefined) {
    result.pageWidthPt = line.page_width_pt;
  }
  if (line.page_height_pt !== undefined) {
    result.pageHeightPt = line.page_height_pt;
  }
  if (line.dpi !== undefined) {
    result.dpi = line.dpi;
  }
  if (line.pixel_width !== undefined) {
    result.pixelWidth = line.pixel_width;
  }
  if (line.pixel_height !== undefined) {
    result.pixelHeight = line.pixel_height;
  }
  if (line.style_sha256 !== undefined) {
    result.styleSha256 = line.style_sha256;
  }
  if (line.content_width !== undefined) {
    result.contentWidth = line.content_width;
  }
  if (line.content_height !== undefined) {
    result.contentHeight = line.content_height;
  }
  if (extra.target !== undefined) {
    result.target = extra.target;
  }
  if (extra.requestId !== undefined) {
    result.requestId = extra.requestId;
  }
  return result;
}

function retryableStatus(status: number): boolean {
  return status === 429 || status === 503 || status === 504;
}

function numberHeader(headers: Headers, name: string): number | undefined {
  const value = headers.get(name);
  if (value === null || value.trim() === '') {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export interface HttpTransportOptions {
  baseUrl: string;
  apiKey?: string;
  fetchImpl: typeof globalThis.fetch;
  timeoutMs: number;
}

export interface BinaryTransportOptions {
  rendererPath: string;
  fontsPath?: string;
  resourcesPath?: string;
  signingProfiles?: Record<string, SigningRequest>;
  timeoutMs: number;
}

async function fetchOrThrow(
  options: HttpTransportOptions,
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  try {
    return await options.fetchImpl(url, {
      ...init,
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    if (error instanceof ReportError) {
      throw error;
    }
    const name = error instanceof Error ? error.name : 'Error';
    const message = error instanceof Error ? error.message : String(error);
    throw new ReportConnectionError(
      name === 'TimeoutError' || name === 'AbortError'
        ? `the request did not answer within ${timeoutMs} ms`
        : `cannot reach ${options.baseUrl}: ${message}`
    );
  }
}

/** The Cloud-shaped render body, shared by Cloud and a JSON-capable container. */
function jsonRenderBody(request: WidenedRenderRequest): {
  format: ReportFormat;
  body: Record<string, unknown>;
} {
  const format = requestFormat(request);
  const body: Record<string, unknown> = {
    format,
    data: request.data ?? {},
  };
  const renderOptions: Record<string, unknown> = {};
  if (request.page !== undefined) {
    renderOptions.page = request.page;
  }
  if (request.options?.dpi !== undefined) {
    renderOptions.dpi = request.options.dpi;
  }
  if (request.options?.quality !== undefined) {
    renderOptions.quality = request.options.quality;
  }
  if (request.locale !== undefined) {
    renderOptions.locale = request.locale;
  }
  if (request.timeZone !== undefined) {
    renderOptions.timeZone = request.timeZone;
  }
  if (request.password !== undefined) {
    renderOptions.password = request.password;
    if (request.encryptionType !== undefined) {
      renderOptions.encryptionType = request.encryptionType;
    }
  }
  if (request.exportOptions !== undefined) {
    for (const block of ['pdf', 'docx'] as const) {
      if (request.exportOptions[block] !== undefined) {
        throw new UnsupportedCapabilityError(
          `exportOptions.${block}`,
          `the Cloud API takes only xlsx, html, facturX and tabular export options; ${block} goes into the template`,
          'cloud'
        );
      }
    }
    for (const block of ['xlsx', 'html'] as const) {
      if (request.exportOptions[block] !== undefined) {
        renderOptions[block] = request.exportOptions[block];
      }
    }
  }
  if (request.exportOptions?.facturX !== undefined) {
    renderOptions.facturx = request.exportOptions.facturX;
  }
  if (request.exportOptions?.tabular !== undefined) {
    renderOptions.tabular = request.exportOptions.tabular;
  }
  if (Object.keys(renderOptions).length > 0) {
    body.options = renderOptions;
  }
  if (request.styleSheet !== undefined) {
    body.styleSheet = request.styleSheet;
  }
  if (request.reports !== undefined) {
    body.reports = request.reports;
  }
  if (request.signingProfile !== undefined) {
    body.signingProfile = request.signingProfile;
  }
  if (request.parameters !== undefined) {
    body.parameters = request.parameters;
  }
  if (request.now !== undefined) {
    body.now = request.now;
  }
  if (request.templateId === undefined) {
    if (request.template === undefined) {
      throw new ReportClientConfigError('a template or a templateId is required');
    }
    body.template = request.template;
  }

  return { format, body };
}

/** `POST /v1/render` (or `/v1/render/template/{id}`) with a JSON body. */
export async function renderCloud(
  options: HttpTransportOptions,
  request: WidenedRenderRequest,
  timeoutMs: number
): Promise<RenderResult> {
  const { format, body } = jsonRenderBody(request);
  let path = '/v1/render';
  if (request.templateId !== undefined) {
    path = `/v1/render/template/${encodeURIComponent(request.templateId)}`;
  }

  const headers: Record<string, string> = {
    'content-type': 'application/json',
    accept: contentTypeFor(format),
  };
  if (options.apiKey !== undefined) {
    headers.authorization = `Bearer ${options.apiKey}`;
  }
  if (request.idempotencyKey !== undefined) {
    headers['idempotency-key'] = request.idempotencyKey;
  }

  const response = await fetchOrThrow(
    options,
    `${options.baseUrl.replace(/\/+$/, '')}${path}`,
    { method: 'POST', headers, body: JSON.stringify(body) },
    timeoutMs
  );

  if (!response.ok) {
    throw await cloudError(response);
  }

  const document = new Uint8Array(await response.arrayBuffer());
  const requestId = response.headers.get('x-request-id') ?? undefined;
  const line: ProtocolResultLine = {
    protocol: 2,
    format,
    page_count: numberHeader(response.headers, 'x-page-count') ?? 0,
    duration_ms: numberHeader(response.headers, 'x-render-duration-ms') ?? 0,
    page_width_pt: 0,
    page_height_pt: 0,
    outputBytes: document.length,
  };
  const result = resultFromLine(line, document, 'cloud', { requestId });
  const target = response.headers.get('x-render-target');
  if (target !== null) {
    result.target = target;
  }
  return result;
}

interface ErrorEnvelope {
  code?: string;
  message?: string;
  request_id?: string;
  details?: { pointer?: string; detail?: string };
}

/** The JSON body of a failed answer, or undefined when it is not JSON. */
function errorBody(text: string): { error?: ErrorEnvelope } | undefined {
  try {
    const parsed = JSON.parse(text) as unknown;
    return typeof parsed === 'object' && parsed !== null ? (parsed as { error?: ErrorEnvelope }) : undefined;
  } catch {
    return undefined;
  }
}

async function cloudError(response: Response): Promise<ReportError> {
  const text = await response.text();
  const body = errorBody(text);
  const envelope = body?.error;
  return new ReportError({
    code: envelope?.code ?? `EHTTP_${response.status}`,
    message: envelope?.message ?? `the service answered ${response.status}`,
    status: response.status,
    exitCode: numberHeader(response.headers, 'x-erd-exit'),
    pointer: envelope?.details?.pointer,
    detail: envelope?.details?.detail ?? (body === undefined && text.length > 0 ? text.slice(0, 500) : undefined),
    requestId: envelope?.request_id ?? response.headers.get('x-request-id') ?? undefined,
    retryable: retryableStatus(response.status),
  });
}

/** The failure shape of the container's byte and JSON routes. */
async function containerError(response: Response): Promise<ReportError> {
  const text = await response.text();
  // The byte route answers the flat diagnostic; the JSON route answers the Cloud envelope.
  const envelope = errorBody(text)?.error;
  const diagnostic = parseDiagnostic(text) ?? {};
  return new ReportError({
    code: envelope?.code ?? diagnostic.code ?? `EHTTP_${response.status}`,
    message:
      envelope?.message ?? diagnostic.detail ?? `the container answered ${response.status}`,
    status: response.status,
    exitCode: numberHeader(response.headers, 'x-erd-exit'),
    pointer: envelope?.details?.pointer ?? diagnostic.pointer,
    detail: envelope?.details?.detail ?? diagnostic.detail,
    requestId: envelope?.request_id ?? response.headers.get('x-request-id') ?? undefined,
    retryable: retryableStatus(response.status),
  });
}

function containerResult(response: Response, document: Uint8Array): RenderResult {
  const header = response.headers.get('x-erd-result');
  const line = header !== null
    ? (JSON.parse(header) as ProtocolResultLine)
    : decodeProtocolStdout(document).line;
  const target = response.headers.get('x-erd-target') ?? undefined;
  const requestId = response.headers.get('x-request-id') ?? undefined;
  return resultFromLine(line, document, 'container', { target, requestId });
}

/** The container's job route for one submission: the body is the same protocol-2 request. */
export async function submitContainerJob(
  options: HttpTransportOptions,
  request: WidenedRenderRequest,
  timeoutMs: number,
  host: { signingProfilesSupported?: boolean } = {}
): Promise<string> {
  if (request.templateId !== undefined) {
    throw new UnsupportedCapabilityError(
      'templatesById',
      'the container has no template store; send the template itself',
      'container'
    );
  }
  const bytes = encodeProtocolRequest(request, host, 'container');
  const response = await fetchOrThrow(
    options,
    `${options.baseUrl.replace(/\/+$/, '')}/v1/jobs`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/octet-stream' },
      body: new Blob([bytes], { type: 'application/octet-stream' }),
    },
    timeoutMs
  );
  if (!response.ok) {
    throw await containerError(response);
  }
  const parsed = (await response.json()) as { id?: unknown };
  if (typeof parsed.id !== 'string' || parsed.id === '') {
    throw new ReportError({
      code: 'EHTTP_JOB',
      message: 'the container accepted a job without an id',
      status: response.status,
    });
  }
  return parsed.id;
}

/** `'running'` while the job is queued or rendering, the result once it finished. */
export async function containerJob(
  options: HttpTransportOptions,
  id: string,
  timeoutMs: number
): Promise<'running' | RenderResult> {
  const response = await fetchOrThrow(
    options,
    `${options.baseUrl.replace(/\/+$/, '')}/v1/jobs/${encodeURIComponent(id)}`,
    { method: 'GET' },
    timeoutMs
  );
  if (response.status === 202) {
    await response.arrayBuffer();
    return 'running';
  }
  if (!response.ok) {
    throw await containerError(response);
  }
  const document = new Uint8Array(await response.arrayBuffer());
  return containerResult(response, document);
}

function containerJsonRequest(
  options: HttpTransportOptions,
  request: WidenedRenderRequest,
  timeoutMs: number
): Promise<Response> {
  if (request.templateId !== undefined) {
    throw new UnsupportedCapabilityError(
      'templatesById',
      'the container has no template store; send the template itself',
      'container'
    );
  }
  const { body } = jsonRenderBody(request);
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (request.idempotencyKey !== undefined) {
    headers['idempotency-key'] = request.idempotencyKey;
  }
  return fetchOrThrow(
    options,
    `${options.baseUrl.replace(/\/+$/, '')}/v1/render`,
    { method: 'POST', headers, body: JSON.stringify(body) },
    timeoutMs
  );
}

/** The container's one render route: Cloud-shaped JSON to `POST /v1/render`. */
export async function renderContainer(
  options: HttpTransportOptions,
  request: WidenedRenderRequest,
  timeoutMs: number
): Promise<RenderResult> {
  const response = await containerJsonRequest(options, request, timeoutMs);
  if (!response.ok) {
    throw await cloudError(response);
  }
  const document = new Uint8Array(await response.arrayBuffer());
  return containerResult(response, document);
}

/** One streamed render's head: everything the response told us before the document. */
export interface OpenHttpStream {
  format: ReportFormat;
  mode: Mode;
  contentType: string;
  line: ProtocolResultLine;
  requestId?: string;
  target?: string;
  body: ReadableStream<Uint8Array>;
}

function streamedLine(headers: Headers, format: ReportFormat): ProtocolResultLine {
  const declared = headers.get('x-erd-result');
  if (declared !== null) {
    try {
      return JSON.parse(declared) as ProtocolResultLine;
    } catch {
      // A malformed result header leaves the page count to the transport's own headers.
    }
  }
  return {
    protocol: 2,
    format,
    page_count: numberHeader(headers, 'x-page-count') ?? 0,
    duration_ms: numberHeader(headers, 'x-render-duration-ms') ?? 0,
    page_width_pt: numberHeader(headers, 'x-page-width-pt') ?? 0,
    page_height_pt: numberHeader(headers, 'x-page-height-pt') ?? 0,
    outputBytes: 0,
  };
}

function openedStream(
  response: Response,
  format: ReportFormat,
  mode: Mode
): OpenHttpStream {
  if (response.body === null) {
    throw new ReportConnectionError('the transport answered without a document body');
  }
  const opened: OpenHttpStream = {
    format,
    mode,
    contentType: contentTypeFor(format),
    line: streamedLine(response.headers, format),
    body: response.body,
  };
  const requestId = response.headers.get('x-request-id');
  if (requestId !== null) {
    opened.requestId = requestId;
  }
  const target = response.headers.get('x-erd-target') ?? response.headers.get('x-render-target');
  if (target !== null) {
    opened.target = target;
  }
  return opened;
}

/** Opens Cloud's `POST /v1/render` (or its stored-template route) as a stream. */
export async function openCloudStream(
  options: HttpTransportOptions,
  request: WidenedRenderRequest,
  timeoutMs: number
): Promise<OpenHttpStream> {
  const { format, body } = jsonRenderBody(request);
  const path = request.templateId === undefined
    ? '/v1/render'
    : `/v1/render/template/${encodeURIComponent(request.templateId)}`;
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    accept: contentTypeFor(format),
  };
  if (options.apiKey !== undefined) {
    headers.authorization = `Bearer ${options.apiKey}`;
  }
  if (request.idempotencyKey !== undefined) {
    headers['idempotency-key'] = request.idempotencyKey;
  }
  const response = await fetchOrThrow(
    options,
    `${options.baseUrl.replace(/\/+$/, '')}${path}`,
    { method: 'POST', headers, body: JSON.stringify(body) },
    timeoutMs
  );
  if (!response.ok) {
    throw await cloudError(response);
  }
  return openedStream(response, format, 'cloud');
}

/** The buffered result of a stream that reached its end. */
export function resultFromStream(opened: OpenHttpStream, document: Uint8Array): RenderResult {
  const line: ProtocolResultLine = { ...opened.line, outputBytes: document.length };
  return resultFromLine(line, document, opened.mode, {
    requestId: opened.requestId,
    target: opened.target,
  });
}

/** Opens the container's `POST /v1/render` as a stream. */
export async function openContainerStream(
  options: HttpTransportOptions,
  request: WidenedRenderRequest,
  timeoutMs: number
): Promise<OpenHttpStream> {
  const response = await containerJsonRequest(options, request, timeoutMs);
  if (!response.ok) {
    throw await cloudError(response);
  }
  return openedStream(response, requestFormat(request), 'container');
}

export interface BinaryRawResponse {
  stdout: Uint8Array;
  stderr: string;
  exitCode: number;
  timedOut: boolean;
}

/** Runs one renderer process: request on stdin, document on stdout. */
export function renderBinaryRaw(
  options: BinaryTransportOptions,
  request: WidenedRenderRequest,
  timeoutMs: number
): Promise<BinaryRawResponse> {
  const bytes = encodeProtocolRequest(
    request,
    {
      fontsPath: options.fontsPath,
      resourcesPath: options.resourcesPath,
      signingProfiles: options.signingProfiles,
    },
    'binary'
  );

  return new Promise<BinaryRawResponse>((resolve, reject) => {
    const child = spawn(options.rendererPath, [], {
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    });

    const stdout: Buffer[] = [];
    const stderr: Buffer[] = [];
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGKILL');
    }, timeoutMs);

    child.stdout.on('data', (chunk: Buffer) => stdout.push(chunk));
    child.stderr.on('data', (chunk: Buffer) => stderr.push(chunk));
    child.on('error', (error: NodeJS.ErrnoException) => {
      clearTimeout(timer);
      reject(
        new ReportConnectionError(
          error.code === 'ENOENT'
            ? `no renderer at ${options.rendererPath}`
            : `cannot start ${options.rendererPath}: ${error.message}`
        )
      );
    });
    child.on('close', (code: number | null) => {
      clearTimeout(timer);
      resolve({
        stdout: new Uint8Array(Buffer.concat(stdout)),
        stderr: Buffer.concat(stderr).toString('utf8'),
        exitCode: code ?? 70,
        timedOut,
      });
    });

    child.stdin.on('error', () => {
      // A refusal closes stdin early; the exit code and diagnostic are the answer.
    });
    child.stdin.end(bytes);
  });
}

/** Turns one binary response into a result or the same error shape the HTTP transports throw. */
export function resultFromBinary(raw: BinaryRawResponse, request: WidenedRenderRequest): RenderResult {
  if (raw.timedOut) {
    throw new ReportConnectionError('the renderer did not finish in time and was stopped');
  }
  if (raw.exitCode !== 0) {
    const diagnostic: ProtocolDiagnostic = parseDiagnostic(raw.stderr) ?? {};
    throw new ReportError({
      code: diagnostic.code ?? `EPROTOCOL_EXIT_${raw.exitCode}`,
      message: diagnostic.detail ?? `the renderer exited ${raw.exitCode}`,
      status: statusForExit(raw.exitCode),
      exitCode: raw.exitCode,
      pointer: diagnostic.pointer,
      detail: diagnostic.detail,
    });
  }
  const decoded = decodeProtocolStdout(raw.stdout);
  const line = decoded.line;
  if (line.format !== requestFormat(request)) {
    throw new ReportClientConfigError(
      `the renderer answered ${line.format} for a ${requestFormat(request)} request`
    );
  }
  return resultFromLine(line, decoded.document, 'binary');
}

/** What a transport can do, given what its health answer told us. */
export function capabilitiesFor(mode: Mode, health?: HealthResult): Capabilities {
  const formats = health?.formats ?? REPORT_FORMATS;
  const capabilities: Capabilities = {
    mode,
    protocol: health?.protocol ?? 2,
    formats,
    templatesById: mode === 'cloud',
    idempotency: mode === 'cloud' || (mode === 'container' && health?.idempotency === true),
    jsonRender: mode === 'container' && health?.jsonRender === true,
    usage: mode === 'cloud',
    signing: mode === 'binary' ? 'paths' : 'profile',
    signingProfiles: health?.signingProfiles ?? (mode !== 'container'),
    maxConcurrency: health?.concurrency?.max ?? (mode === 'cloud' ? 8 : 1),
    streaming: mode !== 'binary',
  };
  if (health?.version !== undefined) {
    capabilities.version = health.version;
  }
  if (health?.licensed !== undefined) {
    capabilities.licensed = health.licensed;
  }
  return capabilities;
}

/** `GET /` of the container, `GET /v1/health` of Cloud, or the binary's own presence. */
export async function healthOf(
  mode: Mode,
  options: {
    http?: HttpTransportOptions;
    rendererPath?: string;
  }
): Promise<HealthResult> {
  if (mode === 'binary') {
    const path = options.rendererPath ?? 'erd-report-render';
    try {
      await access(path, constants.X_OK);
    } catch {
      throw new ReportConnectionError(`no executable renderer at ${path}`);
    }
    return { mode, status: 'ok', protocol: 2, formats: REPORT_FORMATS };
  }

  const http = options.http;
  if (http === undefined) {
    throw new ReportClientConfigError('no HTTP configuration for a health check');
  }
  const base = http.baseUrl.replace(/\/+$/, '');
  const url = mode === 'cloud' ? `${base}/v1/health` : `${base}/`;
  const headers: Record<string, string> = {};
  if (mode === 'cloud' && http.apiKey !== undefined) {
    headers.authorization = `Bearer ${http.apiKey}`;
  }
  const response = await fetchOrThrow(http, url, { method: 'GET', headers }, http.timeoutMs);
  if (!response.ok) {
    throw new ReportError({
      code: `EHTTP_${response.status}`,
      message: `the health route answered ${response.status}`,
      status: response.status,
      retryable: retryableStatus(response.status),
    });
  }
  const parsed = (await response.json()) as Record<string, unknown>;
  if (mode === 'cloud') {
    return {
      mode,
      status: parsed.status === 'ok' ? 'ok' : 'unavailable',
      protocol: 2,
      formats: REPORT_FORMATS,
    };
  }
  const result: HealthResult = {
    mode,
    status: parsed.status === 'ok' ? 'ok' : 'unavailable',
    protocol: typeof parsed.protocol === 'number' ? parsed.protocol : 2,
    formats: Array.isArray(parsed.formats) ? (parsed.formats as ReportFormat[]) : REPORT_FORMATS,
  };
  if (typeof parsed.version === 'string') {
    result.version = parsed.version;
  }
  if (typeof parsed.licensed === 'boolean') {
    result.licensed = parsed.licensed;
  }
  if (parsed.license !== undefined) {
    result.license = parsed.license as HealthResult['license'];
  }
  const concurrency = parsed.concurrency;
  if (typeof concurrency === 'number' && concurrency > 0) {
    result.concurrency = { max: concurrency };
  } else if (typeof concurrency === 'object' && concurrency !== null) {
    const block = concurrency as Record<string, unknown>;
    const max = typeof block.max === 'number' ? block.max : undefined;
    if (max !== undefined && max > 0) {
      result.concurrency = { max };
      if (typeof block.inFlight === 'number') {
        result.concurrency.inFlight = block.inFlight;
      }
      if (typeof block.queued === 'number') {
        result.concurrency.queued = block.queued;
      }
    }
  }
  if (typeof parsed.signingProfiles === 'boolean') {
    result.signingProfiles = parsed.signingProfiles;
  } else if (Array.isArray(parsed.features)) {
    result.signingProfiles = (parsed.features as unknown[]).includes('signingProfiles');
  }
  if (typeof parsed.jsonRender === 'boolean') {
    result.jsonRender = parsed.jsonRender;
  }
  if (typeof parsed.idempotency === 'boolean') {
    result.idempotency = parsed.idempotency;
  }
  return result;
}
