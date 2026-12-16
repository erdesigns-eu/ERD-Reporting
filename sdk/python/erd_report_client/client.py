"""One client, three transports; the request, result and errors are the same for each."""

from __future__ import annotations

import json
import os
import secrets
import subprocess
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from typing import Any, Iterator, cast

from . import protocol, wire_json
from .errors import (
    ClientConfigError,
    ReportConnectionError,
    ReportError,
    UnsupportedCapabilityError,
)
from .models import (
    CONTENT_TYPES,
    FORMATS,
    Capabilities,
    Concurrency,
    Health,
    RenderRequest,
    RenderResult,
    RenderStreamMetadata,
)

DEFAULT_TIMEOUT_MS = 120_000


class RenderStream:
    """A document as it arrives: metadata, chunks, and one buffered result.

    The stream is consumed once: either iterate :meth:`chunks` or call :meth:`result`, not both.
    """

    def __init__(self, response: Any, metadata: RenderStreamMetadata, build: Any) -> None:
        self.metadata = metadata
        self._response = response
        self._build = build
        self._consumed = False

    def read(self, size: int = 65536) -> bytes:
        self._consumed = True
        return self._response.read(size)

    def chunks(self, size: int = 65536) -> Iterator[bytes]:
        while True:
            chunk = self.read(size)
            if not chunk:
                return
            yield chunk

    def __iter__(self) -> Iterator[bytes]:
        return self.chunks()

    def result(self) -> RenderResult:
        if self._consumed:
            raise ClientConfigError(
                "a stream is consumed once; call result() before iterating its chunks"
            )
        document = b""
        while True:
            chunk = self.read()
            if not chunk:
                break
            document += chunk
        return self._build(document)

    def close(self) -> None:
        self._response.close()

    def __enter__(self) -> "RenderStream":
        return self

    def __exit__(self, *_: object) -> None:
        self.close()


class Client:
    """Renders through Cloud, a report-server container or a local binary.

    The constructor picks the transport from what it is given: ``base_url`` plus ``api_key`` is
    Cloud, ``base_url`` alone is the container, ``renderer_path`` (or nothing) is the binary.
    """

    def __init__(
        self,
        *,
        base_url: str | None = None,
        api_key: str | None = None,
        renderer_path: str | None = None,
        mode: str | None = None,
        timeout_ms: int | None = None,
        max_concurrency: int | None = None,
        retries: int | None = None,
        retry_delay_ms: int | None = None,
        signing_profiles: dict[str, dict[str, Any]] | None = None,
        fonts_path: str | None = None,
        resources_path: str | None = None,
    ) -> None:
        timeout = int(timeout_ms if timeout_ms is not None else DEFAULT_TIMEOUT_MS)
        if timeout <= 0:
            raise ClientConfigError("timeout_ms must be a positive number of milliseconds")
        self._timeout_ms = timeout
        self._retries = max(0, int(retries if retries is not None else 0))
        self._retry_delay_ms = max(
            0, int(retry_delay_ms if retry_delay_ms is not None else 250)
        )
        self._max_concurrency_option = (
            max(1, int(max_concurrency)) if max_concurrency is not None else None
        )
        self._base_url = base_url.rstrip("/") if base_url else None
        self._api_key = api_key or None
        self._signing_profiles = dict(signing_profiles or {})
        self._fonts_path = fonts_path
        self._resources_path = resources_path

        resolved = mode or self._infer_mode(base_url, api_key, renderer_path)
        if resolved not in ("cloud", "container", "binary"):
            raise ClientConfigError(f'unknown mode "{resolved}"')
        self._mode = resolved

        if resolved == "cloud":
            if not self._base_url:
                raise ClientConfigError("the cloud transport needs base_url")
            if not self._api_key:
                raise ClientConfigError("the cloud transport needs api_key")
            self._renderer_path = None
        elif resolved == "container":
            if not self._base_url:
                raise ClientConfigError("the container transport needs base_url")
            self._renderer_path = None
        else:
            self._renderer_path = (
                renderer_path
                or os.environ.get("ERD_REPORT_RENDERER")
                or "erd-report-render"
            )

        self._limit = 1
        self._limit_resolved = False
        self._capabilities: Capabilities | None = None

    # -- construction -------------------------------------------------------------------

    @staticmethod
    def _infer_mode(
        base_url: str | None, api_key: str | None, renderer_path: str | None
    ) -> str:
        if base_url and renderer_path:
            raise ClientConfigError(
                "both base_url and renderer_path were given; pass mode=\"cloud\", "
                '"container" or "binary"'
            )
        if base_url:
            return "cloud" if api_key else "container"
        return "binary"

    @classmethod
    def from_env(cls, env: dict[str, str] | None = None) -> "Client":
        """Builds a client from ERD_REPORT_URL, _API_KEY, _RENDERER, _MODE and _TIMEOUT_MS."""
        source = os.environ if env is None else env
        options: dict[str, Any] = {}
        if source.get("ERD_REPORT_URL"):
            options["base_url"] = source["ERD_REPORT_URL"]
        if source.get("ERD_REPORT_API_KEY"):
            options["api_key"] = source["ERD_REPORT_API_KEY"]
        if source.get("ERD_REPORT_RENDERER"):
            options["renderer_path"] = source["ERD_REPORT_RENDERER"]
        if source.get("ERD_REPORT_MODE") in ("cloud", "container", "binary"):
            options["mode"] = source["ERD_REPORT_MODE"]
        timeout = source.get("ERD_REPORT_TIMEOUT_MS", "")
        if timeout.isdigit() and int(timeout) > 0:
            options["timeout_ms"] = int(timeout)
        return cls(**options)

    # -- public surface -----------------------------------------------------------------

    @property
    def mode(self) -> str:
        return self._mode

    @property
    def max_concurrency(self) -> int:
        """How many renders this client runs at once; the transport's health decides."""
        return self._limit

    def render(self, request: RenderRequest) -> RenderResult:
        values = request.to_dict()
        if "idempotency_key" in values and self._mode == "binary":
            raise UnsupportedCapabilityError(
                "idempotency",
                "a local renderer has no HTTP retry to make idempotent; the key is a Cloud "
                "and container feature",
                self._mode,
            )
        if "template" not in values and "template_id" not in values:
            raise ClientConfigError("a template or a template_id is required")
        if "template_id" in values and self._mode != "cloud":
            raise UnsupportedCapabilityError(
                "templatesById",
                "rendering a stored template by id is a Cloud feature; send the template itself",
                self._mode,
            )
        if "signing_profile" in values and self._mode == "container":
            if not self.capabilities().signing_profiles:
                raise UnsupportedCapabilityError(
                    "signingProfile",
                    "the server does not advertise signing profiles",
                    self._mode,
                )

        retries = max(0, int(values.get("max_retries", self._retries)))
        if retries > 0 and self._mode != "binary" and "idempotency_key" not in values:
            request = request.with_idempotency_key("erd-retry-" + secrets.token_hex(16))
            values = request.to_dict()
        timeout = int(values.get("timeout_ms", self._timeout_ms))
        self._ensure_limit()

        attempt = 0
        while True:
            try:
                if self._mode == "cloud":
                    return self._render_cloud(request, timeout)
                if self._mode == "container":
                    return self._render_container(request, timeout)
                return self._render_binary(request, timeout)
            except ReportError as error:
                if attempt >= retries or not error.retryable:
                    raise
                time.sleep(self._retry_delay_ms * (attempt + 1) / 1000)
                attempt += 1

    def render_many(
        self, requests: list[RenderRequest], concurrency: int | None = None
    ) -> list[RenderResult]:
        """Renders every request and answers the results in request order.

        The pool is the transport's concurrency, or ``concurrency`` — never more than the
        transport allows. The first failure stops new renders; the ones already running finish
        and the first failure is then raised.
        """
        if not requests:
            return []
        self._ensure_limit()
        if concurrency is None:
            limit = self._limit
        elif self._mode == "binary":
            # The binary's default of one process is a default, not a capacity: the caller owns
            # this machine, so an explicit number is the pool size.
            limit = max(1, int(concurrency))
        else:
            limit = max(1, min(int(concurrency), self._limit))
        results: list[RenderResult | None] = [None] * len(requests)
        failure: list[Exception] = []
        cursor = 0
        lock = threading.Lock()

        def worker() -> None:
            nonlocal cursor
            while not failure:
                with lock:
                    index = cursor
                    cursor += 1
                if index >= len(requests):
                    return
                try:
                    results[index] = self.render(requests[index])
                except Exception as error:  # noqa: BLE001 - the batch reports the first failure
                    with lock:
                        if not failure:
                            failure.append(error)
                    return

        size = min(limit, len(requests))
        pool = ThreadPoolExecutor(max_workers=size)
        try:
            for future in [pool.submit(worker) for _ in range(size)]:
                future.result()
        finally:
            pool.shutdown(wait=True)
        if failure:
            raise failure[0]
        return [cast(RenderResult, result) for result in results]

    def render_stream(self, request: RenderRequest) -> "RenderStream":
        """Starts one document stream; the HTTP transports stream, the binary refuses."""
        if self._mode == "binary":
            raise UnsupportedCapabilityError(
                "streaming",
                "the binary transport produces one buffered document; use render()",
                self._mode,
            )
        values = request.to_dict()
        if "template" not in values and "template_id" not in values:
            raise ClientConfigError("a template or a template_id is required")
        if "template_id" in values and self._mode != "cloud":
            raise UnsupportedCapabilityError(
                "templatesById",
                "rendering a stored template by id is a Cloud feature; send the template itself",
                self._mode,
            )
        timeout = int(values.get("timeout_ms", self._timeout_ms))
        return self._open_stream(request, timeout)

    def render_to_file(self, path: str, request: RenderRequest) -> RenderResult:
        """Renders and writes the document to ``path``; the result is render()'s result."""
        result = self.render(request)
        with open(path, "wb") as handle:
            handle.write(result.bytes)
        return result

    def render_async(self, request: RenderRequest) -> str:
        """Submits a render to the container's job route; the id is polled with :meth:`job`."""
        if self._mode != "container":
            raise UnsupportedCapabilityError(
                "asyncJobs", "async jobs are served by the container transport", self._mode
            )
        values = request.to_dict()
        if "template_id" in values:
            raise UnsupportedCapabilityError(
                "templatesById",
                "the container has no template store; send the template itself",
                "container",
            )
        if "template" not in values:
            raise ClientConfigError(
                "a template is required; template_id exists only on the Cloud transport"
            )
        payload = protocol.encode(request, self._container_host(request), "container")
        status, _, body = self._http(
            "POST",
            f"{self._base_url}/v1/jobs",
            {"content-type": "application/octet-stream"},
            payload,
            self._timeout_ms,
        )
        if status < 200 or status > 299:
            raise self._container_error(status, {}, body)
        try:
            parsed = json.loads(body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as error:
            raise ClientConfigError("the container accepted a job without an id") from error
        job_id = parsed.get("id") if isinstance(parsed, dict) else None
        if not isinstance(job_id, str) or job_id == "":
            raise ReportError(
                "EHTTP_JOB", "the container accepted a job without an id", status=status
            )
        return job_id

    def job(self, job_id: str) -> str | RenderResult:
        """``'running'`` while the job is queued or rendering, the result once it finished."""
        if self._mode != "container":
            raise UnsupportedCapabilityError(
                "asyncJobs", "async jobs are served by the container transport", self._mode
            )
        status, headers, body = self._http(
            "GET",
            f"{self._base_url}/v1/jobs/{urllib.parse.quote(job_id, safe='')}",
            {},
            None,
            self._timeout_ms,
        )
        if status == 202:
            return "running"
        if status < 200 or status > 299:
            raise self._container_error(status, headers, body)
        return self._container_result(headers, body)

    def health(self) -> Health:
        if self._mode == "binary":
            path = str(self._renderer_path)
            if not (os.path.isfile(path) and os.access(path, os.X_OK)):
                raise ReportConnectionError(f"no executable renderer at {path}")
            return Health(mode="binary", status="ok", protocol=2, formats=FORMATS)

        url = (
            f"{self._base_url}/v1/health" if self._mode == "cloud" else f"{self._base_url}/"
        )
        headers: dict[str, str] = {}
        if self._mode == "cloud" and self._api_key:
            headers["authorization"] = f"Bearer {self._api_key}"
        status, _, body = self._http("GET", url, headers, None, self._timeout_ms)
        if status < 200 or status > 299:
            raise ReportError(
                f"EHTTP_{status}",
                f"the health route answered {status}",
                status=status,
                retryable=status in (429, 503, 504),
            )
        try:
            parsed = json.loads(body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as error:
            raise ReportError("EHTTP_HEALTH", "the health answer is not JSON", status=status) from error
        return self._normalise_health(parsed)

    def capabilities(self) -> Capabilities:
        if self._capabilities is not None:
            return self._capabilities
        if self._mode == "binary":
            self._capabilities = Capabilities(
                mode="binary",
                protocol=2,
                formats=FORMATS,
                templates_by_id=False,
                idempotency=False,
                usage=False,
                json_render=False,
                streaming=False,
                signing="paths",
                signing_profiles=True,
                max_concurrency=self._max_concurrency_option or 1,
            )
            return self._capabilities
        health = self.health()
        self._capabilities = Capabilities(
            mode=self._mode,
            protocol=health.protocol,
            formats=health.formats,
            templates_by_id=self._mode == "cloud",
            idempotency=self._mode == "cloud" or health.idempotency is True,
            usage=self._mode == "cloud",
            streaming=True,
            signing="profile",
            signing_profiles=(
                health.signing_profiles
                if health.signing_profiles is not None
                else self._mode != "container"
            ),
            max_concurrency=(
                health.concurrency.max
                if health.concurrency
                else (8 if self._mode == "cloud" else 1)
            ),
            version=health.version,
            licensed=health.licensed,
            json_render=self._mode == "container" and health.json_render is True,
        )
        return self._capabilities

    # -- transports ---------------------------------------------------------------------

    def _render_body(self, values: dict[str, Any], fmt: str) -> dict[str, Any]:
        """The Cloud-shaped render body: the members Cloud and a JSON container share."""
        body: dict[str, Any] = {"format": fmt, "data": values.get("data", {})}
        options: dict[str, Any] = {}
        for member, key in (
            ("page", "page"),
            ("locale", "locale"),
            ("timeZone", "time_zone"),
            ("password", "password"),
            ("encryptionType", "encryption_type"),
        ):
            if key in values:
                options[member] = values[key]
        for member in ("dpi", "quality"):
            if member in values.get("options", {}):
                options[member] = values["options"][member]
        export_options = values.get("export_options") or {}
        for block in ("pdf", "docx"):
            if block in export_options:
                raise UnsupportedCapabilityError(
                    f"exportOptions.{block}",
                    "the Cloud API takes only xlsx, html, facturX and tabular export options; "
                    f"{block} goes into the template",
                    "cloud",
                )
        for block, member in (("xlsx", "xlsx"), ("html", "html"), ("facturX", "facturx"), ("tabular", "tabular")):
            if block in export_options:
                options[member] = export_options[block]
        if options:
            body["options"] = options
        if "style_sheet" in values:
            body["styleSheet"] = values["style_sheet"]
        if "reports" in values:
            body["reports"] = values["reports"]
        if "parameters" in values:
            body["parameters"] = values["parameters"]
        if "now" in values:
            body["now"] = values["now"]
        if "signing_profile" in values:
            body["signingProfile"] = values["signing_profile"]
        return body

    def _render_cloud(self, request: RenderRequest, timeout_ms: int) -> RenderResult:
        values = request.to_dict()
        fmt = request.format
        body = self._render_body(values, fmt)

        if "template_id" in values:
            path = f"/v1/render/template/{urllib.parse.quote(str(values['template_id']), safe='')}"
        else:
            body["template"] = values["template"]
            path = "/v1/render"

        headers = {"content-type": "application/json", "accept": "application/pdf"}
        if self._api_key:
            headers["authorization"] = f"Bearer {self._api_key}"
        if "idempotency_key" in values:
            headers["idempotency-key"] = str(values["idempotency_key"])

        status, response_headers, document = self._http(
            "POST",
            f"{self._base_url}{path}",
            headers,
            wire_json.dumps(body).encode("utf-8"),
            timeout_ms,
        )
        if status < 200 or status > 299:
            raise self._cloud_error(status, response_headers, document)

        line: dict[str, Any] = {
            "format": fmt,
            "page_count": int(response_headers.get("x-page-count", 0)),
            "duration_ms": int(response_headers.get("x-render-duration-ms", 0)),
            "outputBytes": len(document),
        }
        if "x-render-target" in response_headers:
            line["target"] = response_headers["x-render-target"]
        if "x-request-id" in response_headers:
            line["request_id"] = response_headers["x-request-id"]
        return RenderResult(line, document, "cloud")

    def _container_host(self, request: RenderRequest) -> dict[str, Any]:
        if "signing_profile" not in request.to_dict():
            return {}
        try:
            return {"signing_profiles_supported": bool(self.capabilities().signing_profiles)}
        except Exception:  # noqa: BLE001 - health is best-effort, the capability is not assumed
            return {"signing_profiles_supported": False}

    def _container_result(
        self, headers: dict[str, str], document: bytes
    ) -> RenderResult:
        header = headers.get("x-erd-result")
        try:
            line = json.loads(header) if header is not None else None
        except json.JSONDecodeError as error:
            raise ClientConfigError("the container's X-Erd-Result is not JSON") from error
        if not isinstance(line, dict):
            raise ClientConfigError("the container's X-Erd-Result is missing")
        if "x-erd-target" in headers:
            line["target"] = headers["x-erd-target"]
        if "x-request-id" in headers:
            line["request_id"] = headers["x-request-id"]
        return RenderResult(line, document, "container")

    def _container_error(
        self, status: int, headers: dict[str, str], document: bytes
    ) -> ReportError:
        diagnostic = protocol.parse_diagnostic(document.decode("utf-8", "replace")) or {}
        return ReportError(
            str(diagnostic.get("code") or f"EHTTP_{status}"),
            str(diagnostic.get("detail") or f"the container answered {status}"),
            status=status,
            exit_code=int(headers["x-erd-exit"]) if "x-erd-exit" in headers else None,
            pointer=diagnostic.get("pointer"),
            detail=diagnostic.get("detail"),
            retryable=status in (429, 503, 504),
        )

    def _render_container(self, request: RenderRequest, timeout_ms: int) -> RenderResult:
        values = request.to_dict()
        if "template" not in values:
            raise ClientConfigError(
                "a template is required; template_id exists only on the Cloud transport"
            )
        body = self._render_body(values, request.format)
        body["template"] = values["template"]
        headers = {"content-type": "application/json"}
        if "idempotency_key" in values:
            headers["idempotency-key"] = str(values["idempotency_key"])
        status, response_headers, document = self._http(
            "POST",
            f"{self._base_url}/v1/render",
            headers,
            wire_json.dumps(body).encode("utf-8"),
            timeout_ms,
        )
        if status < 200 or status > 299:
            raise self._cloud_error(status, response_headers, document)
        return self._container_result(response_headers, document)

    def _open_stream(self, request: RenderRequest, timeout_ms: int) -> "RenderStream":
        values = request.to_dict()
        body = self._render_body(values, request.format)
        headers = {"content-type": "application/json", "accept": "application/pdf"}
        if self._mode == "cloud":
            if self._api_key:
                headers["authorization"] = f"Bearer {self._api_key}"
            if "template_id" in values:
                path = (
                    "/v1/render/template/"
                    + urllib.parse.quote(str(values["template_id"]), safe="")
                )
            else:
                body["template"] = values["template"]
                path = "/v1/render"
        else:
            body["template"] = values["template"]
            path = "/v1/render"
        if "idempotency_key" in values:
            headers["idempotency-key"] = str(values["idempotency_key"])

        url = f"{self._base_url}{path}"
        payload = wire_json.dumps(body).encode("utf-8")
        request_handle = urllib.request.Request(
            url, data=payload, headers=headers, method="POST"
        )
        try:
            response = urllib.request.urlopen(request_handle, timeout=timeout_ms / 1000)
        except urllib.error.HTTPError as error:
            error_body = error.read()
            error_headers = {key.lower(): value for key, value in error.headers.items()}
            raise self._cloud_error(int(error.code), error_headers, error_body) from error
        except (urllib.error.URLError, TimeoutError, OSError) as error:
            raise ReportConnectionError(f"cannot reach {url}: {error}") from error

        response_headers = {key.lower(): value for key, value in response.headers.items()}
        fmt = request.format
        if self._mode == "container":
            declared = response_headers.get("x-erd-result")
            try:
                line = json.loads(declared) if declared else None
            except json.JSONDecodeError:
                line = None
            if not isinstance(line, dict):
                response.close()
                raise ClientConfigError("the container's X-Erd-Result is missing or not JSON")
        else:
            line = {
                "format": fmt,
                "page_count": int(response_headers.get("x-page-count", 0)),
                "duration_ms": int(response_headers.get("x-render-duration-ms", 0)),
            }
        metadata = RenderStreamMetadata(
            format=fmt,
            content_type=CONTENT_TYPES.get(fmt, "application/octet-stream"),
            mode=self._mode,
            pages=int(line["page_count"]) if "page_count" in line else None,
            duration_ms=int(line["duration_ms"]) if "duration_ms" in line else None,
            request_id=response_headers.get("x-request-id"),
            target=response_headers.get("x-erd-target")
            or response_headers.get("x-render-target"),
        )

        def build(document: bytes) -> RenderResult:
            if self._mode == "container":
                return self._container_result(response_headers, document)
            completed = dict(line)
            completed["outputBytes"] = len(document)
            if "x-request-id" in response_headers:
                completed["request_id"] = response_headers["x-request-id"]
            if "x-render-target" in response_headers:
                completed["target"] = response_headers["x-render-target"]
            return RenderResult(completed, document, "cloud")

        return RenderStream(response, metadata, build)

    def _render_binary(self, request: RenderRequest, timeout_ms: int) -> RenderResult:
        path = str(self._renderer_path)
        payload = protocol.encode(
            request,
            {
                "fonts_path": self._fonts_path,
                "resources_path": self._resources_path,
                "signing_profiles": self._signing_profiles,
            },
            "binary",
        )
        try:
            completed = subprocess.run(  # noqa: S603 - the caller chose this binary
                [path],
                input=payload,
                capture_output=True,
                timeout=timeout_ms / 1000,
            )
        except subprocess.TimeoutExpired as error:
            raise ReportConnectionError(
                "the renderer did not finish in time and was stopped"
            ) from error
        except OSError as error:
            raise ReportConnectionError(f"cannot start {path}: {error}") from error

        if completed.returncode != 0:
            diagnostic = protocol.parse_diagnostic(completed.stderr.decode("utf-8", "replace")) or {}
            raise ReportError(
                str(diagnostic.get("code") or f"EPROTOCOL_EXIT_{completed.returncode}"),
                str(diagnostic.get("detail") or f"the renderer exited {completed.returncode}"),
                status=protocol.status_for_exit(completed.returncode),
                exit_code=completed.returncode,
                pointer=diagnostic.get("pointer"),
                detail=diagnostic.get("detail"),
            )
        line, document = protocol.decode_stdout(completed.stdout)
        if line.get("format") != request.format:
            raise ClientConfigError(
                f"the renderer answered {line.get('format')!r} for a {request.format} request"
            )
        return RenderResult(line, document, "binary")

    # -- internals ----------------------------------------------------------------------

    def _http(
        self,
        method: str,
        url: str,
        headers: dict[str, str],
        body: bytes | None,
        timeout_ms: int,
    ) -> tuple[int, dict[str, str], bytes]:
        request = urllib.request.Request(url, data=body, headers=headers, method=method)
        try:
            with urllib.request.urlopen(request, timeout=timeout_ms / 1000) as response:
                return (
                    int(response.status),
                    {key.lower(): value for key, value in response.headers.items()},
                    response.read(),
                )
        except urllib.error.HTTPError as error:
            return (
                int(error.code),
                {key.lower(): value for key, value in error.headers.items()},
                error.read(),
            )
        except (urllib.error.URLError, TimeoutError, OSError) as error:
            raise ReportConnectionError(f"cannot reach {url}: {error}") from error

    def _cloud_error(
        self, status: int, headers: dict[str, str], body: bytes
    ) -> ReportError:
        code = f"EHTTP_{status}"
        message = f"the service answered {status}"
        pointer = None
        detail = None
        request_id = headers.get("x-request-id")
        try:
            parsed = json.loads(body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            parsed = None
        if isinstance(parsed, dict) and isinstance(parsed.get("error"), dict):
            error = parsed["error"]
            code = str(error.get("code") or code)
            message = str(error.get("message") or message)
            details = error.get("details") or {}
            pointer = details.get("pointer")
            detail = details.get("detail")
            request_id = error.get("request_id") or request_id
        elif body:
            detail = body.decode("utf-8", "replace")[:500]
        return ReportError(
            code,
            message,
            status=status,
            exit_code=int(headers["x-erd-exit"]) if "x-erd-exit" in headers else None,
            pointer=pointer,
            detail=detail,
            request_id=request_id,
            retryable=status in (429, 503, 504),
        )

    def _normalise_health(self, parsed: Any) -> Health:
        if not isinstance(parsed, dict):
            raise ReportError("EHTTP_HEALTH", "the health answer is not an object")
        if self._mode == "cloud":
            return Health(
                mode="cloud",
                status="ok" if parsed.get("status") == "ok" else "unavailable",
                protocol=2,
                formats=FORMATS,
            )
        concurrency: Concurrency | None = None
        block = parsed.get("concurrency")
        if isinstance(block, int) and block > 0:
            concurrency = Concurrency(max=block)
        elif isinstance(block, dict) and int(block.get("max", 0)) > 0:
            concurrency = Concurrency(
                max=int(block["max"]),
                in_flight=int(block["inFlight"]) if "inFlight" in block else None,
                queued=int(block["queued"]) if "queued" in block else None,
            )
        signing_profiles = parsed.get("signingProfiles")
        if not isinstance(signing_profiles, bool):
            features = parsed.get("features")
            if isinstance(features, list):
                signing_profiles = "signingProfiles" in features
            else:
                signing_profiles = None
        formats = parsed.get("formats")
        return Health(
            mode="container",
            status="ok" if parsed.get("status") == "ok" else "unavailable",
            protocol=int(parsed.get("protocol", 2)),
            formats=tuple(formats) if isinstance(formats, list) else FORMATS,
            version=parsed.get("version") if isinstance(parsed.get("version"), str) else None,
            licensed=parsed.get("licensed") if isinstance(parsed.get("licensed"), bool) else None,
            concurrency=concurrency,
            signing_profiles=signing_profiles,
            json_render=parsed.get("jsonRender") if isinstance(parsed.get("jsonRender"), bool) else None,
            idempotency=parsed.get("idempotency") if isinstance(parsed.get("idempotency"), bool) else None,
        )

    def _ensure_limit(self) -> None:
        if self._limit_resolved:
            return
        if self._max_concurrency_option is not None:
            self._limit = self._max_concurrency_option
            self._limit_resolved = True
            return
        if self._mode == "binary":
            self._limit = 1
            self._limit_resolved = True
            return
        self._limit = self.capabilities().max_concurrency
        self._limit_resolved = True
