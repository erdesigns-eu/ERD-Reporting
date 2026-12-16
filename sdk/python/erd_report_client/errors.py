"""One error type for all three transports."""

from __future__ import annotations


class ReportError(Exception):
    """A failed render, with the same fields whichever transport produced it."""

    def __init__(
        self,
        code: str,
        message: str,
        *,
        status: int | None = None,
        exit_code: int | None = None,
        pointer: str | None = None,
        detail: str | None = None,
        request_id: str | None = None,
        retryable: bool = False,
    ) -> None:
        super().__init__(message)
        self.code = code
        self.status = status
        self.exit_code = exit_code
        self.pointer = pointer
        self.detail = detail
        self.request_id = request_id
        self.retryable = retryable


class ClientConfigError(ReportError):
    """The client cannot use this configuration or this request at all."""

    def __init__(self, message: str) -> None:
        super().__init__("ECLIENT_CONFIG", message)


class UnsupportedCapabilityError(ReportError):
    """The request asks for something this transport cannot do. Nothing was sent."""

    def __init__(self, capability: str, message: str, mode: str) -> None:
        super().__init__("ECLIENT_UNSUPPORTED", f"{message} (transport: {mode})")
        self.capability = capability


class ReportConnectionError(ReportError):
    """The transport never reached the engine."""

    def __init__(self, message: str) -> None:
        super().__init__("ECLIENT_CONNECTION", message, retryable=True)
