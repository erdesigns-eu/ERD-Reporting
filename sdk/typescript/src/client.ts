/**
 * One client, three transports. The constructor decides which one from what it was given; the
 * request, the result and the errors are the same whichever it is.
 */

import { randomUUID } from 'node:crypto';
import { writeFile } from 'node:fs/promises';

import { ReportError, ReportClientConfigError, UnsupportedCapabilityError } from './errors.ts';
import {
  capabilitiesFor,
  healthOf,
  openCloudStream,
  openContainerStream,
  renderBinaryRaw,
  renderCloud,
  renderContainer,
  resultFromBinary,
  resultFromStream,
  submitContainerJob,
  containerJob,
  type BinaryTransportOptions,
  type HttpTransportOptions,
} from './transports.ts';
import type {
  Capabilities,
  HealthResult,
  Mode,
  RenderRequest,
  RenderResult,
  RenderStream,
  RenderStreamMetadata,
  ReportClientOptions,
  WidenedRenderRequest,
} from './types.ts';

const DEFAULT_TIMEOUT_MS = 120_000;

/** Infers the transport from the options; refuses when both a URL and a binary are named. */
export function inferMode(options: ReportClientOptions): Mode {
  if (options.mode !== undefined) {
    return options.mode;
  }
  if (options.baseUrl !== undefined && options.rendererPath !== undefined) {
    throw new ReportClientConfigError(
      'both baseUrl and rendererPath were given; pass mode: "cloud", "container" or "binary"'
    );
  }
  if (options.baseUrl !== undefined) {
    return options.apiKey !== undefined && options.apiKey !== '' ? 'cloud' : 'container';
  }
  return 'binary';
}

function defaultRendererPath(options: ReportClientOptions): string {
  if (options.rendererPath !== undefined) {
    return options.rendererPath;
  }
  const env = options.env ?? (typeof process === 'undefined' ? {} : process.env);
  return env.ERD_REPORT_RENDERER ?? 'erd-report-render';
}

export class ReportClient {
  readonly mode: Mode;
  readonly timeoutMs: number;
  readonly retries: number;
  readonly retryDelayMs: number;
  /** Set only when the constructor pins it; otherwise it follows the transport's health. */
  readonly maxConcurrencyOption?: number;
  readonly rendererPath?: string;

  #http?: HttpTransportOptions;
  #binary?: BinaryTransportOptions;
  #capabilities?: Capabilities;
  #limit = 1;
  #limitResolved = false;
  #inFlight = 0;
  #waiters: Array<() => void> = [];

  constructor(options: ReportClientOptions = {}) {
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
      throw new ReportClientConfigError('timeoutMs must be a positive number of milliseconds');
    }
    this.timeoutMs = timeoutMs;
    const retries = options.retries ?? 0;
    if (!Number.isInteger(retries) || retries < 0) {
      throw new ReportClientConfigError('retries must be a non-negative whole number');
    }
    const retryDelayMs = options.retryDelayMs ?? 250;
    if (!Number.isFinite(retryDelayMs) || retryDelayMs < 0) {
      throw new ReportClientConfigError('retryDelayMs must be zero or a positive number');
    }
    this.retries = retries;
    this.retryDelayMs = retryDelayMs;
    if (options.maxConcurrency !== undefined) {
      this.maxConcurrencyOption = Math.max(1, Math.floor(options.maxConcurrency));
    }

    const mode = options.mode ?? inferMode(options);
    this.mode = mode;
    const fetchImpl = options.fetch ?? globalThis.fetch;

    switch (mode) {
      case 'cloud': {
        if (options.baseUrl === undefined) {
          throw new ReportClientConfigError('the cloud transport needs baseUrl');
        }
        if (options.apiKey === undefined || options.apiKey === '') {
          throw new ReportClientConfigError('the cloud transport needs apiKey');
        }
        this.#http = {
          baseUrl: options.baseUrl,
          apiKey: options.apiKey,
          fetchImpl,
          timeoutMs,
        };
        break;
      }
      case 'container': {
        if (options.baseUrl === undefined) {
          throw new ReportClientConfigError('the container transport needs baseUrl');
        }
        this.#http = {
          baseUrl: options.baseUrl,
          apiKey: options.apiKey,
          fetchImpl,
          timeoutMs,
        };
        break;
      }
      case 'binary': {
        this.rendererPath = defaultRendererPath(options);
        this.#binary = {
          rendererPath: this.rendererPath,
          fontsPath: options.fontsPath,
          resourcesPath: options.resourcesPath,
          signingProfiles: options.signingProfiles,
          timeoutMs,
        };
        break;
      }
      default: {
        throw new ReportClientConfigError(`unknown mode "${String(mode)}"`);
      }
    }
  }

  /** Builds a client from `ERD_REPORT_URL`, `ERD_REPORT_API_KEY` and `ERD_REPORT_RENDERER`. */
  static fromEnv(
    env: Record<string, string | undefined> = typeof process === 'undefined' ? {} : process.env
  ): ReportClient {
    const options: ReportClientOptions = { env };
    if (env.ERD_REPORT_URL !== undefined && env.ERD_REPORT_URL !== '') {
      options.baseUrl = env.ERD_REPORT_URL;
    }
    if (env.ERD_REPORT_API_KEY !== undefined && env.ERD_REPORT_API_KEY !== '') {
      options.apiKey = env.ERD_REPORT_API_KEY;
    }
    if (env.ERD_REPORT_RENDERER !== undefined && env.ERD_REPORT_RENDERER !== '') {
      options.rendererPath = env.ERD_REPORT_RENDERER;
    }
    const mode = env.ERD_REPORT_MODE;
    if (mode === 'cloud' || mode === 'container' || mode === 'binary') {
      options.mode = mode;
    }
    const timeout = Number(env.ERD_REPORT_TIMEOUT_MS);
    if (Number.isFinite(timeout) && timeout > 0) {
      options.timeoutMs = timeout;
    }
    return new ReportClient(options);
  }

  /** Renders one document. The same call works on every transport. */
  /** Submits a render to the container's job route; the id is polled with `job()`. */
  async renderAsync(request: RenderRequest): Promise<string> {
    if (this.mode !== 'container') {
      throw new UnsupportedCapabilityError(
        'asyncJobs',
        'async jobs are served by the container transport',
        this.mode
      );
    }
    if (request.idempotencyKey !== undefined) {
      throw new UnsupportedCapabilityError(
        'idempotency',
        'an async job is addressed by its own id; Idempotency-Key belongs to render()',
        this.mode
      );
    }
    if (request.template === undefined) {
      throw new ReportClientConfigError('a template is required; templateId exists only on Cloud');
    }

    const timeoutMs = request.timeoutMs ?? this.timeoutMs;
    const widened = request as WidenedRenderRequest;
    let signingProfilesSupported: boolean | undefined;
    if (widened.signingProfile !== undefined) {
      signingProfilesSupported = (await this.capabilities()).signingProfiles;
    }
    return submitContainerJob(
      this.#requireHttp(),
      widened,
      timeoutMs,
      signingProfilesSupported === undefined ? {} : { signingProfilesSupported }
    );
  }

  /** A job's state: `'running'`, or its result (or its refusal) once it finished. */
  async job(id: string): Promise<'running' | RenderResult> {
    if (this.mode !== 'container') {
      throw new UnsupportedCapabilityError(
        'asyncJobs',
        'async jobs are served by the container transport',
        this.mode
      );
    }
    return containerJob(this.#requireHttp(), id, this.timeoutMs);
  }

  /** Renders one document. The same call works on every transport. */
  async render(request: RenderRequest): Promise<RenderResult> {
    const { widened, timeoutMs } = await this.#preflight(request);
    await this.#ensureLimit();
    return this.#withRetries(widened, () =>
      this.#withSlot(() => this.#execute(widened, timeoutMs))
    );
  }

  /**
   * Renders every request and answers the results in request order. The pool is the transport's
   * own limit, or `concurrency` — never more than the transport allows. The first failure stops
   * new renders; the ones already running finish and the first failure is then thrown.
   */
  async renderMany(
    requests: readonly RenderRequest[],
    concurrency?: number
  ): Promise<RenderResult[]> {
    if (requests.length === 0) {
      return [];
    }
    await this.#ensureLimit();
    const requested = concurrency === undefined ? undefined : Math.max(1, Math.floor(concurrency));
    // The binary's default of one process is a default, not a capacity: the caller owns this
    // machine, so an explicit number is the pool size. HTTP transports advertise a real maximum.
    const limit =
      requested === undefined
        ? this.#limit
        : this.mode === 'binary'
          ? requested
          : Math.min(this.#limit, requested);
    const results = new Array<RenderResult>(requests.length);
    let next = 0;
    let failure: unknown;
    const worker = async (): Promise<void> => {
      while (failure === undefined) {
        const index = next;
        next += 1;
        const request = requests[index];
        if (request === undefined) {
          return;
        }
        try {
          // The batch's own workers are the pool, so they render without taking another slot.
          const { widened, timeoutMs } = await this.#preflight(request);
          results[index] = await this.#withRetries(widened, () => this.#execute(widened, timeoutMs));
        } catch (error) {
          failure ??= error;
          return;
        }
      }
    };
    await Promise.all(
      Array.from({ length: Math.min(limit, requests.length) }, () => worker())
    );
    if (failure !== undefined) {
      throw failure;
    }
    return results;
  }

  /**
   * Streams one document: metadata from the response head, then the body as chunks. The HTTP
   * transports stream; the binary transport writes one buffered document to stdout and refuses.
   */
  async renderStream(request: RenderRequest): Promise<RenderStream> {
    if (this.mode === 'binary') {
      throw new UnsupportedCapabilityError(
        'streaming',
        'the binary transport produces one buffered document; use render()',
        this.mode
      );
    }
    if (request.template === undefined && request.templateId === undefined) {
      throw new ReportClientConfigError('a template or a templateId is required');
    }
    if (request.templateId !== undefined && this.mode !== 'cloud') {
      throw new UnsupportedCapabilityError(
        'templatesById',
        'rendering a stored template by id is a Cloud feature; send the template itself',
        this.mode
      );
    }
    const timeoutMs = request.timeoutMs ?? this.timeoutMs;
    const widened = this.#prepare(request);
    const opened = this.mode === 'cloud'
      ? await openCloudStream(this.#requireHttp(), widened, timeoutMs)
      : await openContainerStream(this.#requireHttp(), widened, timeoutMs);

    const metadata: RenderStreamMetadata = {
      format: opened.format,
      contentType: opened.contentType,
      mode: opened.mode,
    };
    if (opened.line.page_count > 0) {
      metadata.pages = opened.line.page_count;
    }
    if (opened.line.duration_ms > 0) {
      metadata.durationMs = opened.line.duration_ms;
    }
    if (opened.requestId !== undefined) {
      metadata.requestId = opened.requestId;
    }
    if (opened.target !== undefined) {
      metadata.target = opened.target;
    }

    const reader = opened.body.getReader();
    let started = false;
    const chunks = (async function* (): AsyncGenerator<Uint8Array> {
      started = true;
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            return;
          }
          if (value !== undefined) {
            yield value;
          }
        }
      } finally {
        reader.releaseLock();
      }
    })();

    return {
      metadata,
      chunks,
      toResult: async (): Promise<RenderResult> => {
        if (started) {
          throw new ReportClientConfigError(
            'a stream is consumed once; call toResult() before iterating its chunks'
          );
        }
        const parts: Uint8Array[] = [];
        for await (const chunk of chunks) {
          parts.push(chunk);
        }
        const document = Buffer.concat(parts);
        return resultFromStream(opened, new Uint8Array(document));
      },
    };
  }

  /** Renders and writes the document to `path`; the result is the same one `render()` answers. */
  async renderToFile(path: string, request: RenderRequest): Promise<RenderResult> {
    const result = await this.render(request);
    await writeFile(path, result.bytes);
    return result;
  }

  /** Health of the chosen transport, in one shape. */
  async health(): Promise<HealthResult> {
    const health = await healthOf(this.mode, {
      http: this.#http,
      rendererPath: this.rendererPath,
    });
    this.#capabilities = capabilitiesFor(this.mode, health);
    return health;
  }

  /** What this transport can do; a container or Cloud answers from its health route. */
  async capabilities(): Promise<Capabilities> {
    if (this.#capabilities !== undefined) {
      return this.#capabilities;
    }
    if (this.mode === 'binary') {
      this.#capabilities = capabilitiesFor('binary');
      return this.#capabilities;
    }
    await this.health();
    const capabilities = this.#capabilities;
    if (capabilities === undefined) {
      throw new ReportClientConfigError('capabilities are unavailable');
    }
    return capabilities;
  }

  /**
   * The refusals and the retry policy render() and renderMany() share: nothing is sent before a
   * transport that cannot do this has said so, and a retried request gets one idempotency key.
   */
  async #preflight(
    request: RenderRequest
  ): Promise<{ widened: WidenedRenderRequest; timeoutMs: number }> {
    if (request.idempotencyKey !== undefined && this.mode === 'binary') {
      throw new UnsupportedCapabilityError(
        'idempotency',
        'a local renderer has no HTTP retry to make idempotent; the key is a Cloud and container feature',
        this.mode
      );
    }
    if (request.template === undefined && request.templateId === undefined) {
      throw new ReportClientConfigError('a template or a templateId is required');
    }
    if (request.templateId !== undefined && this.mode !== 'cloud') {
      throw new UnsupportedCapabilityError(
        'templatesById',
        'rendering a stored template by id is a Cloud feature; send the template itself',
        this.mode
      );
    }

    const timeoutMs = request.timeoutMs ?? this.timeoutMs;
    const widened = this.#prepare(request);
    if (widened.signingProfile !== undefined && this.mode === 'container') {
      const capabilities = await this.capabilities();
      if (!capabilities.signingProfiles) {
        throw new UnsupportedCapabilityError(
          'signingProfile',
          'the server does not advertise signing profiles',
          this.mode
        );
      }
    }
    return { widened, timeoutMs };
  }

  /** One attempt on the chosen transport, without pacing or retries. */
  async #execute(request: WidenedRenderRequest, timeoutMs: number): Promise<RenderResult> {
    switch (this.mode) {
      case 'cloud':
        return renderCloud(this.#requireHttp(), request, timeoutMs);
      case 'container':
        return renderContainer(this.#requireHttp(), request, timeoutMs);
      case 'binary': {
        const binary = this.#binary;
        if (binary === undefined) {
          throw new ReportClientConfigError('the binary transport is not configured');
        }
        return resultFromBinary(await renderBinaryRaw(binary, request, timeoutMs), request);
      }
      default: {
        throw new ReportClientConfigError(`unknown mode "${String(this.mode)}"`);
      }
    }
  }

  #requireHttp(): HttpTransportOptions {
    if (this.#http === undefined) {
      throw new ReportClientConfigError('this transport has no HTTP configuration');
    }
    return this.#http;
  }

  /**
   * A retried request without a key gets one, so a failure after the engine accepted the request
   * cannot render the document twice. The binary transport has no key: its retries are its own.
   */
  #prepare(request: RenderRequest): WidenedRenderRequest {
    const widened = request as WidenedRenderRequest;
    const retries = request.maxRetries ?? this.retries;
    if (retries <= 0 || this.mode === 'binary' || widened.idempotencyKey !== undefined) {
      return widened;
    }
    return { ...widened, idempotencyKey: `erd-retry-${randomUUID()}` };
  }

  /** Runs one render, retrying only failures the transport marked retryable. */
  async #withRetries<T>(request: WidenedRenderRequest, run: () => Promise<T>): Promise<T> {
    const retries = Math.max(0, Math.floor(request.maxRetries ?? this.retries));
    for (let attempt = 0; ; attempt += 1) {
      try {
        return await run();
      } catch (error) {
        if (attempt >= retries || !(error instanceof ReportError) || !error.retryable) {
          throw error;
        }
        await new Promise<void>((resolve) =>
          setTimeout(resolve, this.retryDelayMs * (attempt + 1))
        );
      }
    }
  }

  /** How many renders run at once; the transport's health decides unless it was pinned. */
  get maxConcurrency(): number {
    return this.#limit;
  }

  async #ensureLimit(): Promise<void> {
    if (this.#limitResolved) {
      return;
    }
    if (this.maxConcurrencyOption !== undefined) {
      this.#limit = this.maxConcurrencyOption;
      this.#limitResolved = true;
      return;
    }
    if (this.mode === 'binary') {
      this.#limit = 1;
      this.#limitResolved = true;
      return;
    }
    const health = await this.health();
    this.#limit =
      this.#capabilities?.maxConcurrency ?? health.concurrency?.max ?? (this.mode === 'cloud' ? 8 : 1);
    this.#limitResolved = true;
  }

  async #withSlot<T>(render: () => Promise<T>): Promise<T> {
    if (this.#inFlight >= this.#limit) {
      await new Promise<void>((resolve) => this.#waiters.push(resolve));
    }
    this.#inFlight += 1;
    try {
      return await render();
    } finally {
      this.#inFlight -= 1;
      const next = this.#waiters.shift();
      if (next !== undefined) {
        next();
      }
    }
  }
}
