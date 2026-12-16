"""Demo server for the Python SDK.

It serves three pages, one per target (reports, labels, receipts). Each page
embeds the report designer from /designer, so a visitor edits a template in
the browser and renders it with the Python SDK in sdk/python. The SDK talks to
the report-server container named by ERD_REPORT_URL.

Routes:
  GET  /, /reports, /labels, /receipts   the demo pages
  GET  /assets/*                          demo stylesheet and page script
  GET  /designer/*                        vendored designer v2.9.5 and fonts
  GET  /api/examples/:kind                example templates with sample data
  POST /api/render                        { template, data, format } -> bytes
"""

from __future__ import annotations

import html
import json
import os
import re
import sys
import threading
import time
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "sdk" / "python"))

from erd_report_client import (  # noqa: E402
    FORMATS,
    Client,
    RenderRequest,
    ReportConnectionError,
    ReportError,
)

PUBLIC_DIR = Path(__file__).resolve().parent / "public"
DESIGNER_DIR = ROOT / "designer"
EXAMPLES_DIR = ROOT / "shared" / "examples"
EXAMPLE_KINDS = {"reports", "labels", "receipts"}
MAX_BODY_BYTES = 32 * 1024 * 1024
DEFAULT_REPORT_URL = "http://127.0.0.1:8080"
# Language name shown on the demo pages.
LANGUAGE = "Python"

PAGES = {
    "/": "index.html",
    "/index.html": "index.html",
    "/reports": "reports.html",
    "/reports.html": "reports.html",
    "/labels": "labels.html",
    "/labels.html": "labels.html",
    "/receipts": "receipts.html",
    "/receipts.html": "receipts.html",
}

MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
}


class HttpError(Exception):
    """A request that fails before the demo server calls the SDK."""

    def __init__(self, status: int, message: str) -> None:
        super().__init__(message)
        self.status = status
        self.message = message


def decode_path(value: str) -> str:
    try:
        return unquote(value, errors="strict")
    except UnicodeDecodeError as error:
        raise HttpError(400, "invalid percent-encoding in the path") from error


def read_json_file(path: Path) -> Any:
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as error:
        raise HttpError(500, f"example file is missing: {path.relative_to(ROOT).as_posix()}") from error
    try:
        return json.loads(text)
    except json.JSONDecodeError as error:
        raise HttpError(
            500, f"example file is not valid JSON: {path.relative_to(ROOT).as_posix()}"
        ) from error


def load_examples(kind: str) -> list[Any]:
    """Reads one example folder and returns its entries with template and data inlined."""
    directory = EXAMPLES_DIR / kind
    index = read_json_file(directory / "index.json")
    if not isinstance(index, list):
        raise HttpError(500, f"example index for {kind} is not an array")
    examples: list[Any] = []
    for entry in index:
        slug = entry.get("slug") if isinstance(entry, dict) else None
        if not isinstance(slug, str) or re.fullmatch(r"[a-z0-9-]+", slug) is None:
            raise HttpError(500, f"example index for {kind} has an entry without a valid slug")
        template = read_json_file(directory / f"{slug}.json")
        data = read_json_file(directory / f"{slug}.data.json")
        examples.append({**entry, "template": template, "data": data})
    return examples


def read_designer_version() -> str:
    """Reads the designer version from designer/PROVENANCE (`release=designer-v2.9.5`)."""
    try:
        text = (DESIGNER_DIR / "PROVENANCE").read_text(encoding="utf-8")
    except OSError as error:
        raise HttpError(500, "designer/PROVENANCE is missing") from error
    match = re.search(r"^release=designer-v(.+)$", text, re.MULTILINE)
    version = match.group(1).strip() if match is not None else ""
    if version == "":
        raise HttpError(500, "designer/PROVENANCE has no designer release line")
    return version


def read_sdk_version() -> str:
    """Reads the SDK version from sdk/python/pyproject.toml."""
    try:
        text = (ROOT / "sdk" / "python" / "pyproject.toml").read_text(encoding="utf-8")
    except OSError as error:
        raise HttpError(500, "sdk/python/pyproject.toml is missing") from error
    match = re.search(r'^version\s*=\s*"([^"]+)"', text, re.MULTILINE)
    version = match.group(1).strip() if match is not None else ""
    if version == "":
        raise HttpError(500, "sdk/python/pyproject.toml has no version")
    return version


class ServerVersionReader:
    """Reads the report server version from its health answer, with a short cache."""

    TTL_SECONDS = 10.0

    def __init__(self, client: Client) -> None:
        self._client = client
        self._lock = threading.Lock()
        self._cached: tuple[str | None, float] | None = None

    def read(self) -> str | None:
        with self._lock:
            now = time.monotonic()
            if self._cached is not None and now - self._cached[1] < self.TTL_SECONDS:
                return self._cached[0]
        try:
            value: str | None = self._client.health().version
        except Exception:  # noqa: BLE001 - a down server shows "?" in the badge
            value = None
        with self._lock:
            self._cached = (value, time.monotonic())
        return value


def format_version_badge(designer: str, sdk: str, server: str | None = None) -> str:
    """Builds the badge text, e.g. `Designer v2.9.5 · SDK 1.3.0 · ERD-Report Server 1.3.0`."""
    server_part = f"ERD-Report Server {server}" if server else "ERD-Report Server ?"
    return f"Designer v{designer} · SDK {sdk} · {server_part}"


VERSION_SLOT = '<span class="demo-badge" data-demo-versions></span>'
LANGUAGE_SLOT = "<span data-demo-language></span>"


def parse_render_input(raw: Any) -> tuple[dict[str, Any], dict[str, Any], str]:
    if not isinstance(raw, dict):
        raise HttpError(400, "request body must be a JSON object")
    template = raw.get("template")
    if not isinstance(template, dict):
        raise HttpError(400, "`template` must be the parsed template object")
    if "data" in raw and not isinstance(raw["data"], dict):
        raise HttpError(400, "`data` must be a JSON object")
    fmt = raw.get("format")
    if not isinstance(fmt, str) or fmt not in FORMATS:
        raise HttpError(400, f"`format` must be one of: {', '.join(FORMATS)}")
    data: dict[str, Any] = raw.get("data", {})
    return template, data, fmt


class DemoServer(ThreadingHTTPServer):
    """The demo HTTP server around an already configured SDK client."""

    daemon_threads = True
    allow_reuse_address = True

    def __init__(self, address: tuple[str, int], client: Client) -> None:
        self.client = client
        self.server_version = ServerVersionReader(client)
        super().__init__(address, DemoHandler)


class DemoHandler(BaseHTTPRequestHandler):
    server: DemoServer
    protocol_version = "HTTP/1.1"

    def log_message(self, format: str, *args: object) -> None:  # noqa: A002 - base class name
        pass

    def do_GET(self) -> None:
        self._dispatch()

    def do_HEAD(self) -> None:
        self._dispatch()

    def do_POST(self) -> None:
        self._dispatch()

    def do_PUT(self) -> None:
        self._dispatch()

    def do_PATCH(self) -> None:
        self._dispatch()

    def do_DELETE(self) -> None:
        self._dispatch()

    def do_OPTIONS(self) -> None:
        self._dispatch()

    def _dispatch(self) -> None:
        try:
            self._handle()
        except Exception as error:  # noqa: BLE001 - one error handler for every route
            self._handle_error(error)

    def _handle(self) -> None:
        method = self.command
        pathname = urlsplit(self.path).path

        if method in ("GET", "HEAD"):
            page = PAGES.get(pathname)
            if page is not None:
                self._serve_page(page)
                return
            if pathname.startswith("/assets/"):
                relative = "assets/" + decode_path(pathname[len("/assets/"):])
                self._serve_static(PUBLIC_DIR, relative, "no-cache")
                return
            if pathname.startswith("/designer/"):
                relative = decode_path(pathname[len("/designer/"):])
                cache = "public, max-age=86400" if "/" in relative else "public, max-age=3600"
                self._serve_static(DESIGNER_DIR, relative, cache)
                return
            if pathname.startswith("/api/examples/"):
                kind = pathname[len("/api/examples/"):]
                if kind not in EXAMPLE_KINDS:
                    raise HttpError(404, "unknown example kind")
                self._send_json(200, load_examples(kind))
                return

        if pathname == "/api/render":
            if method != "POST":
                raise HttpError(405, "use POST for /api/render")
            self._handle_render()
            return
        if pathname.startswith("/api/examples/") and method not in ("GET", "HEAD"):
            raise HttpError(405, "use GET for /api/examples")
        raise HttpError(404, "not found")

    def _serve_page(self, page: str) -> None:
        try:
            document = (PUBLIC_DIR / page).read_text(encoding="utf-8")
        except OSError as error:
            raise HttpError(404, "not found") from error
        if VERSION_SLOT not in document:
            raise HttpError(500, f"{page} has no version badge slot")
        if LANGUAGE_SLOT not in document:
            raise HttpError(500, f"{page} has no language slot")
        badge = format_version_badge(
            read_designer_version(),
            read_sdk_version(),
            self.server.server_version.read(),
        )
        body = document.replace(
            VERSION_SLOT, f'<span class="demo-badge">{html.escape(badge)}</span>'
        ).replace(LANGUAGE_SLOT, html.escape(LANGUAGE))
        self._send(
            200,
            {
                "Content-Type": "text/html; charset=utf-8",
                "Content-Length": str(len(body.encode("utf-8"))),
                "Cache-Control": "no-store",
            },
            body.encode("utf-8"),
        )

    def _serve_static(self, root_dir: Path, relative: str, cache_control: str) -> None:
        if "\0" in relative:
            raise HttpError(400, "invalid path")
        root = root_dir.resolve()
        target = (root / relative).resolve()
        if not target.is_relative_to(root):
            raise HttpError(403, "path is outside the served folder")
        if not target.is_file():
            raise HttpError(404, "not found")
        try:
            data = target.read_bytes()
        except OSError as error:
            raise HttpError(404, "not found") from error
        self._send(
            200,
            {
                "Content-Type": MIME.get(target.suffix.lower(), "application/octet-stream"),
                "Content-Length": str(len(data)),
                "Cache-Control": cache_control,
            },
            data,
        )

    def _read_body(self) -> bytes:
        header = self.headers.get("Content-Length")
        if header is None:
            length = 0
        else:
            try:
                length = int(header)
            except ValueError as error:
                raise HttpError(400, "invalid Content-Length header") from error
            if length < 0:
                raise HttpError(400, "invalid Content-Length header")
        if length > MAX_BODY_BYTES:
            self.close_connection = True
            raise HttpError(413, f"request body is larger than {MAX_BODY_BYTES} bytes")
        return self.rfile.read(length) if length > 0 else b""

    def _handle_render(self) -> None:
        body = self._read_body()
        try:
            raw = json.loads(body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as error:
            raise HttpError(400, "request body is not valid JSON") from error
        template, data, fmt = parse_render_input(raw)
        request = RenderRequest.in_format(fmt, template).with_data(data)
        result = self.server.client.render(request)
        headers = {
            "Content-Type": result.content_type,
            "Content-Length": str(result.output_bytes),
            "Content-Disposition": f'inline; filename="render.{result.format}"',
            "Cache-Control": "no-store",
            "X-Erd-Format": result.format,
            "X-Erd-Mode": self.server.client.mode,
            "X-Erd-Output-Bytes": str(result.output_bytes),
        }
        if result.pages is not None:
            headers["X-Erd-Pages"] = str(result.pages)
        if result.duration_ms is not None:
            headers["X-Erd-Duration-Ms"] = str(result.duration_ms)
        self._send(200, headers, result.bytes)

    def _send(self, status: int, headers: dict[str, str], body: bytes) -> None:
        self.send_response(status)
        for name, value in headers.items():
            self.send_header(name, value)
        self.end_headers()
        if self.command != "HEAD" and body:
            self.wfile.write(body)

    def _send_json(self, status: int, payload: Any, *, close: bool = False) -> None:
        body = json.dumps(payload).encode("utf-8")
        headers = {
            "Content-Type": "application/json; charset=utf-8",
            "Content-Length": str(len(body)),
            "Cache-Control": "no-store",
        }
        if close:
            headers["Connection"] = "close"
            self.close_connection = True
        self._send(status, headers, body)

    def _handle_error(self, error: BaseException) -> None:
        if isinstance(error, (BrokenPipeError, ConnectionResetError)):
            self.close_connection = True
            return
        if isinstance(error, HttpError):
            status, message = error.status, error.message
        elif isinstance(error, ReportConnectionError):
            status = 502
            message = f"The report server could not be reached: {error}"
        elif isinstance(error, ReportError):
            status = 422
            message = str(error)
        else:
            status = 500
            message = f"Internal error: {error}"
            traceback.print_exc()
        self._send_json(status, {"error": message}, close=True)


def create_demo_server(
    client: Client, host: str = "127.0.0.1", port: int = 0
) -> DemoServer:
    """Builds the demo HTTP server around the given SDK client."""
    return DemoServer((host, port), client)


def start_demo_server() -> None:
    """Starts the demo server on HOST (default 127.0.0.1) and PORT (default 3000)."""
    report_url = os.environ.get("ERD_REPORT_URL") or DEFAULT_REPORT_URL
    env = dict(os.environ)
    env["ERD_REPORT_URL"] = report_url
    client = Client.from_env(env)
    raw_port = os.environ.get("PORT", "3000")
    if re.fullmatch(r"[0-9]+", raw_port) is None or int(raw_port) > 65535:
        raise ValueError(f'PORT must be a whole number between 0 and 65535, got "{raw_port}"')
    port = int(raw_port)
    host = os.environ.get("HOST") or "127.0.0.1"
    server = create_demo_server(client, host, port)
    bound_port = server.server_address[1]
    shown_host = "127.0.0.1" if host == "0.0.0.0" else host
    print(f"ERD Reporting Python demo: http://{shown_host}:{bound_port}", flush=True)
    print(f"report-server: {report_url} (client mode: {client.mode})", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    try:
        start_demo_server()
    except Exception as error:  # noqa: BLE001 - report a startup failure and exit 1
        print(error, file=sys.stderr)
        sys.exit(1)
