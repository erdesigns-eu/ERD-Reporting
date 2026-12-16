/**
 * Public types of the ERD report client.
 *
 * One request shape serves all three transports (Cloud, container, local binary). The members
 * mirror the render manifest of protocol version 2, so a field the engine accepts has a name
 * here; the format-dependent ones are typed per format so an invalid combination is a compile
 * error rather than a `400`.
 */

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [member: string]: JsonValue };

export type JsonObject = { [member: string]: JsonValue };

/** The nineteen output formats of the engine. */
export type ReportFormat =
  | 'pdf'
  | 'docx'
  | 'xlsx'
  | 'html'
  | 'peppol'
  | 'facturx'
  | 'iso20022'
  | 'csv'
  | 'tsv'
  | 'json'
  | 'png'
  | 'jpeg'
  | 'webp'
  | 'zpl'
  | 'tspl'
  | 'epl2'
  | 'cpcl'
  | 'dymo'
  | 'escpos';

export const REPORT_FORMATS: readonly ReportFormat[] = [
  'pdf',
  'docx',
  'xlsx',
  'html',
  'peppol',
  'facturx',
  'iso20022',
  'csv',
  'tsv',
  'json',
  'png',
  'jpeg',
  'webp',
  'zpl',
  'tspl',
  'epl2',
  'cpcl',
  'dymo',
  'escpos',
];

/** Which transport the client talks to. */
export type Mode = 'cloud' | 'container' | 'binary';

/**
 * A designer template, as `erd-report-template.json` exports it.
 *
 * Only the two identifying members are typed; the rest is the template's own closed vocabulary
 * and is validated by the engine.
 */
export interface ReportTemplate {
  format: 'erd-report-template';
  templateVersion: number;
  [member: string]: unknown;
}

/** A house style: a style of the template's `style` shape whose id starts with `house-`. */
export interface HouseStyle {
  id: string;
  [member: string]: unknown;
}

/** `exportOptions.facturX`: the Factur-X (CII) profile and the BT-11 project name. */
export interface FacturXExportOptions {
  ciiProfile?: 'facturx' | 'cend16b';
  /** BT-11 project name; a literal, not an expression. */
  projectName?: string;
}

/** `exportOptions.tabular`: the table to export and how csv, tsv and json write it. */
export interface TabularExportOptions {
  /** Element id of the `table` to export. */
  table?: string;
  header?: boolean;
  totals?: boolean;
  nullText?: string;
  lineEnding?: 'crlf' | 'lf';
  quote?: 'minimal' | 'all';
  bom?: boolean;
  formulaGuard?: boolean;
  typedValues?: boolean;
  pretty?: boolean;
}

/** The template's `exportOptions`, per document format. */
export type ExportOptions = JsonObject & {
  facturX?: FacturXExportOptions;
  tabular?: TabularExportOptions;
};

/** One binary signing profile: the PEM files the local renderer may use, by profile name. */
export interface SigningRequest {
  certificate: string;
  privateKey: string;
  passphrase?: string;
  hashAlgorithm?: 'sha256' | 'sha384' | 'sha512';
  subFilter?: string;
  reason?: string;
  location?: string;
  contactInfo?: string;
  timestampServer?: string;
  timestampUsername?: string;
  timestampPassword?: string;
}

/** A subreport: an inline template, or (Cloud only) a stored template by id. */
export type Subreport = ReportTemplate | { templateId: string };

/** Members every request has, whatever the format. */
export interface RenderRequestBase {
  /** The template. Required unless `templateId` names one (Cloud only). */
  template?: ReportTemplate;
  /** A stored template's id (Cloud only). */
  templateId?: string;
  /** The data the template's expressions and bands bind to. Defaults to `{}`. */
  data?: JsonObject;
  /** A BCP 47 tag overriding the template's default for number, currency, date and time. */
  locale?: string;
  /** An IANA time zone overriding the template's default. */
  timeZone?: string;
  /** House styles for a paper template. */
  styleSheet?: HouseStyle[];
  /** Export options replacing the template's members of the same name. */
  exportOptions?: ExportOptions;
  /** Values of the template's declared parameters. */
  parameters?: Record<string, JsonValue>;
  /** The one instant `now()` answers for the whole document (epoch ms or ISO-8601 with offset). */
  now?: string | number;
  /** Subreports a `subreport` element prints, by `reportRef` name. */
  reports?: Record<string, Subreport>;
  /**
   * A signing profile the server configures (container and Cloud). A request never names PEM
   * paths; the binary transport resolves the name against the client's own `signingProfiles`.
   */
  signingProfile?: string;
  /** Cloud and container: a retried request with the same key is not rendered twice. */
  idempotencyKey?: string;
  /** Per-call override of the client's timeout. */
  timeoutMs?: number;
  /** Per-call override of the client's automatic retry count. */
  maxRetries?: number;
}

/** `pdf` (the default) renders every page. */
export interface PaperRenderRequest extends RenderRequestBase {
  format?: 'pdf';
}

/** `docx` carries every page and takes no raster options. */
export interface DocxRenderRequest extends RenderRequestBase {
  format: 'docx';
}

/** `xlsx` carries every page, may be password-encrypted and takes export options. */
export interface XlsxRenderRequest extends RenderRequestBase {
  format: 'xlsx';
  /** 1–255 Unicode code points; encrypts the workbook. */
  password?: string;
  encryptionType?: 'strong' | 'compatible';
}

/** `html` carries every page and takes the `html` export options. */
export interface HtmlRenderRequest extends RenderRequestBase {
  format: 'html';
}

/** Raster options, only meaningful for `png`, `jpeg` and `webp`. */
export interface ImageRenderOptions {
  /** Raster resolution, 36–600. Default 72. */
  dpi?: number;
  /** Encoder quality, 1–100 (`jpeg`/`webp`). */
  quality?: number;
}

/** One page rasterised from a paper template, or a label/receipt proof. */
export interface ImageRenderRequest extends RenderRequestBase {
  format: 'png' | 'jpeg' | 'webp';
  /** Page to rasterise, 1-based. Default 1. */
  page?: number;
  options?: ImageRenderOptions;
}

/** A printer job: its geometry comes from the template's `target`. */
export interface PrinterRenderRequest extends RenderRequestBase {
  format: 'zpl' | 'tspl' | 'epl2' | 'cpcl' | 'dymo' | 'escpos';
}

/**
 * Internal widened view of a request: the public union stays strict per format, while the
 * encoder and the transports read every member after the client validated the combination.
 */
export type WidenedRenderRequest = RenderRequestBase & {
  format?: ReportFormat;
  page?: number;
  options?: ImageRenderOptions;
  password?: string;
  encryptionType?: 'strong' | 'compatible';
  signing?: SigningRequest;
};

/** Structured exports use the mappings on the report template. */
export interface StructuredRenderRequest extends RenderRequestBase {
  format: 'peppol' | 'facturx' | 'iso20022' | 'csv' | 'tsv' | 'json';
}

export type RenderRequest =
  | StructuredRenderRequest
  | PaperRenderRequest
  | DocxRenderRequest
  | XlsxRenderRequest
  | HtmlRenderRequest
  | ImageRenderRequest
  | PrinterRenderRequest;

/** What a successful render answers, whichever transport produced it. */
export interface RenderResult {
  /** The document bytes, exactly as the engine wrote them. */
  bytes: Uint8Array;
  format: ReportFormat;
  contentType: string;
  outputBytes: number;
  /** Pages in the document; for a label job, the number of labels. */
  pages?: number;
  durationMs?: number;
  pageWidthPt?: number;
  pageHeightPt?: number;
  dpi?: number;
  pixelWidth?: number;
  pixelHeight?: number;
  /** `html` only: base64 SHA-256 of the file's `<style>` element. */
  styleSha256?: string;
  /** `html` flat mode only: content size in points. */
  contentWidth?: number;
  contentHeight?: number;
  /** Label and receipt renders: the printer target the engine resolved. */
  target?: string;
  /** Cloud only: the request's correlation id. */
  requestId?: string;
  /** Which transport produced this result. */
  mode: Mode;
}

/** Metadata the transport knows before the document's first byte. */
export interface RenderStreamMetadata {
  format: ReportFormat;
  contentType: string;
  mode: Mode;
  pages?: number;
  durationMs?: number;
  requestId?: string;
  target?: string;
}

/**
 * A document as it arrives: metadata from the response head, the body as chunks, and one call
 * that consumes the remaining chunks into the same `RenderResult` `render()` returns.
 */
export interface RenderStream {
  metadata: RenderStreamMetadata;
  chunks: AsyncIterable<Uint8Array>;
  toResult(): Promise<RenderResult>;
}

/** What the chosen transport can actually do. */
export interface Capabilities {
  mode: Mode;
  protocol: number;
  formats: readonly ReportFormat[];
  /** Render a stored template by id. */
  templatesById: boolean;
  /** Honours `Idempotency-Key`. */
  idempotency: boolean;
  /** Serves the Cloud-shaped JSON render route (`POST /v1/render`, container 1.1.0+). */
  jsonRender: boolean;
  /** Streams the document instead of buffering it (the HTTP transports). */
  streaming: boolean;
  /** Exposes usage and account routes. */
  usage: boolean;
  /**
   * `profile`: a request names a signing profile the host configured (container and Cloud),
   * `paths`: the binary resolves a profile to the PEM paths the operator listed locally,
   * `none`: no signing.
   */
  signing: 'profile' | 'paths' | 'none';
  /** Whether the transport accepts `signingProfile` at all. */
  signingProfiles: boolean;
  /** Renders this transport runs at once; for the container and Cloud it comes from health. */
  maxConcurrency: number;
  maxRequestBytes?: number;
  licensed?: boolean;
  version?: string;
}

/** A normalised answer to `client.health()`. */
export interface HealthResult {
  mode: Mode;
  status: 'ok' | 'unavailable' | 'unknown';
  protocol: number;
  formats: readonly ReportFormat[];
  version?: string;
  licensed?: boolean;
  license?: JsonObject | null;
  /** How many renders the server runs at once, and how many wait. */
  concurrency?: { max: number; inFlight?: number; queued?: number };
  /** Whether the server advertises signing profiles. */
  signingProfiles?: boolean;
  /** Whether the container serves the Cloud-shaped `POST /v1/render`. */
  jsonRender?: boolean;
  /** Whether the container honours `Idempotency-Key`. */
  idempotency?: boolean;
}

/** Constructor options: pass what the deployment has, the client picks the transport. */
export interface ReportClientOptions {
  /** `https://api.erd.example` for Cloud, `http://192.168.1.20:8080` for a container. */
  baseUrl?: string;
  /** Cloud API key. Never needed for a container, and never sent to a binary. */
  apiKey?: string;
  /** `erd-report-render` binary. Defaults to `ERD_REPORT_RENDER`, then `erd-report-render` in `PATH`. */
  rendererPath?: string;
  /** Force a transport instead of inferring it from what was passed. */
  mode?: Mode;
  /** Request timeout (HTTP) or process timeout (binary). Default 120000. */
  timeoutMs?: number;
  /**
   * How many renders run at once. Defaults to what the transport's health reports (container and
   * Cloud); the binary defaults to 1 because it starts a process per render on this machine.
   */
  maxConcurrency?: number;
  /** Binary transport: the signing profiles the local renderer may use, by name. */
  signingProfiles?: Record<string, SigningRequest>;
  /** Binary transport: the font directory handed to the renderer (`fonts` in the manifest). */
  fontsPath?: string;
  /** Binary transport: the host resources directory (`resources` in the manifest). */
  resourcesPath?: string;
  /**
   * How often a retryable failure (429/503/504, a connection failure or a timeout) is retried.
   * Default 0. On the HTTP transports a retry without an `idempotencyKey` gets a generated one,
   * so a request that did reach the engine is never rendered twice.
   */
  retries?: number;
  /** Base delay between retries in milliseconds; the n-th wait is `retryDelayMs * n`. Default 250. */
  retryDelayMs?: number;
  /** Fetch implementation; defaults to the global `fetch`. */
  fetch?: typeof globalThis.fetch;
  /** Environment source for `fromEnv()`; defaults to `process.env`. */
  env?: Record<string, string | undefined>;
}
