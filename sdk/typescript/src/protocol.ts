/**
 * Protocol version 2: the request the binary reads on standard input and the result line it
 * answers, implemented once so no caller counts sections by hand.
 *
 *   request  = manifest "\n" template data {reports} [password] EOF
 *   response = result-line "\n" document
 */

import {
  ReportClientConfigError,
  UnsupportedCapabilityError,
} from './errors.ts';
import type { Mode, ReportFormat, SigningRequest, WidenedRenderRequest } from './types.ts';

export const PROTOCOL_VERSION = 2;

export const IMAGE_FORMATS: ReadonlySet<string> = new Set(['png', 'jpeg', 'webp']);

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/** The format of a request, with `pdf` as the protocol's own default. */
export function requestFormat(request: { format?: ReportFormat }): ReportFormat {
  return (request.format ?? 'pdf') as ReportFormat;
}

/** Manifest members this version defines; anything else is refused by the engine. */
const MANIFEST_MEMBERS = [
  'protocol',
  'sections',
  'format',
  'page',
  'options',
  'resources',
  'fonts',
  'locale',
  'timeZone',
  'styleSheet',
  'exportOptions',
  'parameters',
  'now',
  'signing',
  'signingProfile',
  'encryptionType',
] as const;

function encodeJson(value: unknown, what: string): Uint8Array {
  let text: string | undefined;
  try {
    text = JSON.stringify(value);
  } catch (error) {
    throw new ReportClientConfigError(`${what} is not serialisable as JSON: ${String(error)}`);
  }
  if (text === undefined) {
    throw new ReportClientConfigError(`${what} is not serialisable as JSON`);
  }
  return encoder.encode(text);
}

/** Host-side configuration; a request can never name these, least of all PEM paths. */
export interface ProtocolHost {
  fontsPath?: string;
  resourcesPath?: string;
  /** Binary only: the profiles this machine may sign with, by name. */
  signingProfiles?: Record<string, SigningRequest>;
  /** Container only: whether the server's health advertises `signingProfile` support. */
  signingProfilesSupported?: boolean;
}

/** Builds the whole protocol-2 request: the manifest line and its sections. */
export function encodeProtocolRequest(
  request: WidenedRenderRequest,
  host: ProtocolHost = {},
  mode: Mode = 'binary'
): Uint8Array<ArrayBuffer> {
  const format = requestFormat(request);

  if (request.template === undefined) {
    throw new ReportClientConfigError(
      'a template is required; templateId exists only on the Cloud transport'
    );
  }
  if (request.page !== undefined && !IMAGE_FORMATS.has(format)) {
    throw new ReportClientConfigError(
      `page belongs to png, jpeg and webp; a ${format} render carries every page`
    );
  }
  const options = request.options;
  if (options !== undefined && !IMAGE_FORMATS.has(format)) {
    throw new ReportClientConfigError(
      `options belongs to png, jpeg and webp; a ${format} render takes none`
    );
  }
  if (request.password !== undefined) {
    if (format !== 'xlsx') {
      throw new ReportClientConfigError(`a password belongs to xlsx; a ${format} render takes none`);
    }
    if (request.password.length === 0) {
      throw new ReportClientConfigError('a password must not be empty');
    }
  }
  if (request.encryptionType !== undefined && request.password === undefined) {
    throw new ReportClientConfigError('encryptionType needs a password');
  }
  let signingMember: Record<string, unknown> | undefined;
  if (request.signingProfile !== undefined) {
    if (format !== 'pdf') {
      throw new ReportClientConfigError(
        `a signing profile belongs to pdf; a ${format} render cannot be signed`
      );
    }
    if (mode === 'binary') {
      const profile = host.signingProfiles?.[request.signingProfile];
      if (profile === undefined) {
        throw new ReportClientConfigError(
          `no signing profile "${request.signingProfile}" is configured for the binary`
        );
      }
      signingMember = profile as unknown as Record<string, unknown>;
    } else if (host.signingProfilesSupported !== true) {
      throw new UnsupportedCapabilityError(
        'signingProfile',
        'the installed server does not advertise signing profiles',
        mode
      );
    }
  }

  const templateBytes = encodeJson(request.template, 'the template');
  const dataBytes = encodeJson(request.data ?? {}, 'data');

  const reportEntries =
    request.reports === undefined ? [] : Object.entries(request.reports);
  const reportBytes: Uint8Array[] = [];
  const reportSizes: Record<string, number> = {};
  for (const [name, report] of reportEntries) {
    if ('templateId' in report && report.templateId !== undefined && Object.keys(report).length === 1) {
      throw new UnsupportedCapabilityError(
        'reports.templateId',
        'a subreport by template id is a Cloud feature; send the template itself',
        mode
      );
    }
    const bytes = encodeJson(report, `the subreport "${name}"`);
    reportBytes.push(bytes);
    reportSizes[name] = bytes.length;
  }

  const passwordBytes =
    request.password === undefined ? undefined : encoder.encode(request.password);

  const sections: Record<string, unknown> = {
    template: templateBytes.length,
    data: dataBytes.length,
  };
  if (reportEntries.length > 0) {
    sections.reports = reportSizes;
  }
  if (passwordBytes !== undefined) {
    sections.password = passwordBytes.length;
  }

  const manifest: Record<string, unknown> = {
    protocol: PROTOCOL_VERSION,
    sections,
    format,
  };
  if (request.page !== undefined) {
    manifest.page = request.page;
  }
  if (options !== undefined) {
    // Passed through as given: a value range (dpi, quality) is the engine's decision, and a
    // member the caller added travels so the engine can refuse it by name instead of it being
    // dropped here.
    manifest.options = { ...options };
  }
  if (host.resourcesPath !== undefined) {
    manifest.resources = host.resourcesPath;
  }
  if (host.fontsPath !== undefined) {
    manifest.fonts = host.fontsPath;
  }
  if (request.locale !== undefined) {
    manifest.locale = request.locale;
  }
  if (request.timeZone !== undefined) {
    manifest.timeZone = request.timeZone;
  }
  if (request.styleSheet !== undefined) {
    manifest.styleSheet = request.styleSheet;
  }
  if (request.exportOptions !== undefined) {
    manifest.exportOptions = request.exportOptions;
  }
  if (request.parameters !== undefined) {
    manifest.parameters = request.parameters;
  }
  if (request.now !== undefined) {
    manifest.now = request.now;
  }
  if (signingMember !== undefined) {
    manifest.signing = signingMember;
  } else if (request.signingProfile !== undefined) {
    manifest.signingProfile = request.signingProfile;
  }
  if (request.encryptionType !== undefined) {
    manifest.encryptionType = request.encryptionType;
  }

  for (const member of Object.keys(manifest)) {
    if (!(MANIFEST_MEMBERS as readonly string[]).includes(member)) {
      throw new ReportClientConfigError(`unknown manifest member "${member}"`);
    }
  }

  const manifestBytes = encodeJson(manifest, 'the manifest');
  const total =
    manifestBytes.length +
    1 +
    templateBytes.length +
    dataBytes.length +
    reportBytes.reduce((size, bytes) => size + bytes.length, 0) +
    (passwordBytes?.length ?? 0);

  const requestBytes = new Uint8Array(total);
  let offset = 0;
  requestBytes.set(manifestBytes, offset);
  offset += manifestBytes.length;
  requestBytes[offset] = 0x0a;
  offset += 1;
  requestBytes.set(templateBytes, offset);
  offset += templateBytes.length;
  requestBytes.set(dataBytes, offset);
  offset += dataBytes.length;
  for (const bytes of reportBytes) {
    requestBytes.set(bytes, offset);
    offset += bytes.length;
  }
  if (passwordBytes !== undefined) {
    requestBytes.set(passwordBytes, offset);
    offset += passwordBytes.length;
  }

  return requestBytes;
}

/** The engine's result line, as protocol version 2 writes it. */
export interface ProtocolResultLine {
  protocol: number;
  format: string;
  page_count: number;
  duration_ms: number;
  page_width_pt: number;
  page_height_pt: number;
  outputBytes: number;
  dpi?: number;
  pixel_width?: number;
  pixel_height?: number;
  style_sha256?: string;
  content_width?: number;
  content_height?: number;
  dots_per_mm?: number;
  [member: string]: unknown;
}

export interface DecodedProtocolResponse {
  line: ProtocolResultLine;
  document: Uint8Array;
}

/** Splits the binary's standard output into its result line and the document. */
export function decodeProtocolStdout(stdout: Uint8Array): DecodedProtocolResponse {
  const newline = stdout.indexOf(0x0a);
  if (newline < 0) {
    throw new ReportClientConfigError('the renderer wrote no result line');
  }
  const text = decoder.decode(stdout.subarray(0, newline));
  let line: ProtocolResultLine;
  try {
    line = JSON.parse(text) as ProtocolResultLine;
  } catch {
    throw new ReportClientConfigError(`the renderer's result line is not JSON: ${text.slice(0, 200)}`);
  }
  const start = newline + 1;
  const end = start + line.outputBytes;
  if (stdout.length < end) {
    throw new ReportClientConfigError(
      `the renderer promised ${line.outputBytes} bytes but wrote ${stdout.length - start}`
    );
  }
  return { line, document: stdout.subarray(start, end) };
}

/** A refusal line, from the binary's standard error or a container's body. */
export interface ProtocolDiagnostic {
  code?: string;
  pointer?: string;
  detail?: string;
  [member: string]: unknown;
}

export function parseDiagnostic(text: string): ProtocolDiagnostic | undefined {
  const trimmed = text.trim();
  if (trimmed === '') {
    return undefined;
  }
  const firstLine = trimmed.split('\n')[0] ?? '';
  const candidate = firstLine.trim().startsWith('{') ? firstLine : trimmed;
  try {
    const parsed = JSON.parse(candidate) as unknown;
    if (typeof parsed === 'object' && parsed !== null) {
      return parsed as ProtocolDiagnostic;
    }
  } catch {
    // Not JSON: the text is the detail.
  }
  return { detail: trimmed.slice(0, 500) };
}

/** The HTTP status a protocol exit code answers. */
export function statusForExit(exitCode: number): number {
  switch (exitCode) {
    case 0:
      return 200;
    case 2:
      return 400;
    case 3:
    case 4:
    case 5:
      return 422;
    default:
      return 500;
  }
}
