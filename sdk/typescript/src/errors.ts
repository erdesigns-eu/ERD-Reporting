/**
 * One error type for all three transports.
 *
 * `code` is the stable part — the engine's diagnostic code, the service's `error.code`, or a
 * client code for something the client refused before sending. `message` is for people.
 */

export interface ReportErrorInit {
  code: string;
  message: string;
  status?: number;
  exitCode?: number;
  pointer?: string;
  detail?: string;
  requestId?: string;
  retryable?: boolean;
}

export class ReportError extends Error {
  readonly code: string;
  readonly status?: number;
  readonly exitCode?: number;
  readonly pointer?: string;
  readonly detail?: string;
  readonly requestId?: string;
  readonly retryable: boolean;

  constructor(init: ReportErrorInit) {
    super(init.message);
    this.name = 'ReportError';
    this.code = init.code;
    this.status = init.status;
    this.exitCode = init.exitCode;
    this.pointer = init.pointer;
    this.detail = init.detail;
    this.requestId = init.requestId;
    this.retryable = init.retryable ?? false;
  }
}

/** The client cannot use this configuration at all (bad mode, missing template, ...). */
export class ReportClientConfigError extends ReportError {
  constructor(message: string) {
    super({ code: 'ECLIENT_CONFIG', message });
    this.name = 'ReportClientConfigError';
  }
}

/** The request asks for something this transport cannot do. Nothing was sent. */
export class UnsupportedCapabilityError extends ReportError {
  readonly capability: string;

  constructor(capability: string, message: string, mode: string) {
    super({ code: 'ECLIENT_UNSUPPORTED', message: `${message} (transport: ${mode})` });
    this.name = 'UnsupportedCapabilityError';
    this.capability = capability;
  }
}

/** The transport never reached the engine: DNS, refused connection, spawn failure, timeout. */
export class ReportConnectionError extends ReportError {
  constructor(message: string, init: Partial<ReportErrorInit> = {}) {
    super({ code: init.code ?? 'ECLIENT_CONNECTION', message, retryable: true, ...init });
    this.name = 'ReportConnectionError';
  }
}
