"""Request, result and health shapes; the same contract as the TypeScript client."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Any, Literal, TypedDict

class FacturXExportOptions(TypedDict, total=False):
    """`exportOptions["facturX"]`: the Factur-X (CII) profile and the BT-11 project name."""

    ciiProfile: Literal["facturx", "cend16b"]
    projectName: str


class TabularExportOptions(TypedDict, total=False):
    """`exportOptions["tabular"]`: the table to export and how csv, tsv and json write it."""

    table: str
    header: bool
    totals: bool
    nullText: str
    lineEnding: Literal["crlf", "lf"]
    quote: Literal["minimal", "all"]
    bom: bool
    formulaGuard: bool
    typedValues: bool
    pretty: bool


FORMATS: tuple[str, ...] = (
    "pdf", "docx", "xlsx", "html", "peppol", "facturx", "iso20022", "csv", "tsv", "json", "png", "jpeg", "webp", "zpl", "tspl", "epl2",
    "cpcl", "dymo", "escpos",
)
IMAGE_FORMATS = frozenset({"png", "jpeg", "webp"})

CONTENT_TYPES = {
    "pdf": "application/pdf",
    "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "html": "text/html; charset=utf-8",
    "peppol": "application/xml",
    "facturx": "application/pdf",
    "iso20022": "application/xml",
    "csv": "text/csv; charset=utf-8",
    "tsv": "text/tab-separated-values; charset=utf-8",
    "json": "application/json",
    "png": "image/png",
    "jpeg": "image/jpeg",
    "webp": "image/webp",
    "zpl": "application/vnd.erdesigns.zpl",
    "tspl": "application/vnd.erdesigns.tspl",
    "epl2": "application/vnd.erdesigns.epl2",
    "cpcl": "application/vnd.erdesigns.cpcl",
    "dymo": "application/vnd.erdesigns.dymo",
    "escpos": "application/vnd.erdesigns.escpos",
}


class RenderRequest:
    """One render request, built fluently and immutable."""

    __slots__ = ("_values",)

    def __init__(self, values: dict[str, Any]) -> None:
        self._values = dict(values)

    @classmethod
    def pdf(cls, template: dict[str, Any]) -> "RenderRequest":
        return cls({"format": "pdf", "template": template})

    @classmethod
    def in_format(cls, fmt: str, template: dict[str, Any]) -> "RenderRequest":
        return cls({"format": fmt, "template": template})

    @classmethod
    def template_by_id(cls, template_id: str) -> "RenderRequest":
        return cls({"format": "pdf", "template_id": template_id})

    @property
    def format(self) -> str:
        return str(self._values.get("format", "pdf"))

    def to_dict(self) -> dict[str, Any]:
        return dict(self._values)

    def _with(self, member: str, value: Any) -> "RenderRequest":
        values = dict(self._values)
        values[member] = value
        return RenderRequest(values)

    def with_data(self, data: dict[str, Any]) -> "RenderRequest":
        return self._with("data", data)

    def with_locale(self, locale: str) -> "RenderRequest":
        return self._with("locale", locale)

    def with_time_zone(self, time_zone: str) -> "RenderRequest":
        return self._with("time_zone", time_zone)

    def with_style_sheet(self, styles: list[dict[str, Any]]) -> "RenderRequest":
        return self._with("style_sheet", styles)

    def with_export_options(self, options: dict[str, Any]) -> "RenderRequest":
        return self._with("export_options", options)

    def with_parameters(self, parameters: dict[str, Any]) -> "RenderRequest":
        return self._with("parameters", parameters)

    def with_now(self, now: str | int) -> "RenderRequest":
        return self._with("now", now)

    def with_reports(self, reports: dict[str, Any]) -> "RenderRequest":
        return self._with("reports", reports)

    def with_signing_profile(self, profile: str) -> "RenderRequest":
        return self._with("signing_profile", profile)

    def with_password(self, password: str, encryption_type: str = "strong") -> "RenderRequest":
        return self._with("password", password)._with("encryption_type", encryption_type)

    def with_page(self, page: int) -> "RenderRequest":
        return self._with("page", page)

    def with_dpi(self, dpi: int) -> "RenderRequest":
        return self.with_options({"dpi": dpi})

    def with_options(self, options: dict[str, Any]) -> "RenderRequest":
        return self._with("options", options)

    def with_idempotency_key(self, key: str) -> "RenderRequest":
        return self._with("idempotency_key", key)

    def with_timeout_ms(self, timeout_ms: int) -> "RenderRequest":
        return self._with("timeout_ms", timeout_ms)

    def with_max_retries(self, max_retries: int) -> "RenderRequest":
        return self._with("max_retries", max_retries)


class RenderResult:
    """What a successful render answers, whichever transport produced it."""

    __slots__ = ("bytes", "format", "mode", "pages", "duration_ms", "page_width_pt",
                 "page_height_pt", "dpi", "pixel_width", "pixel_height", "style_sha256",
                 "content_width", "content_height", "target", "request_id")

    def __init__(self, line: dict[str, Any], document: bytes, mode: str) -> None:
        self.bytes = document
        self.format = str(line["format"])
        self.mode = mode
        self.pages = int(line["page_count"]) if "page_count" in line else None
        self.duration_ms = int(line["duration_ms"]) if "duration_ms" in line else None
        self.page_width_pt = float(line["page_width_pt"]) if "page_width_pt" in line else None
        self.page_height_pt = float(line["page_height_pt"]) if "page_height_pt" in line else None
        self.dpi = int(line["dpi"]) if "dpi" in line else None
        self.pixel_width = int(line["pixel_width"]) if "pixel_width" in line else None
        self.pixel_height = int(line["pixel_height"]) if "pixel_height" in line else None
        self.style_sha256 = line.get("style_sha256")
        self.content_width = float(line["content_width"]) if "content_width" in line else None
        self.content_height = float(line["content_height"]) if "content_height" in line else None
        self.target = line.get("target")
        self.request_id = line.get("request_id")

    @property
    def content_type(self) -> str:
        return CONTENT_TYPES.get(self.format, "application/octet-stream")

    @property
    def output_bytes(self) -> int:
        return len(self.bytes)

    def save(self, path: str | Path) -> None:
        Path(path).write_bytes(self.bytes)

    def __repr__(self) -> str:
        return (
            f"RenderResult(format={self.format!r}, mode={self.mode!r}, "
            f"bytes={self.output_bytes}, pages={self.pages!r})"
        )


@dataclass(frozen=True)
class Concurrency:
    max: int
    in_flight: int | None = None
    queued: int | None = None


@dataclass(frozen=True)
class Health:
    mode: str
    status: str
    protocol: int
    formats: tuple[str, ...]
    version: str | None = None
    licensed: bool | None = None
    concurrency: Concurrency | None = None
    signing_profiles: bool | None = None
    json_render: bool | None = None
    idempotency: bool | None = None


@dataclass(frozen=True)
class RenderStreamMetadata:
    format: str
    content_type: str
    mode: str
    pages: int | None = None
    duration_ms: int | None = None
    request_id: str | None = None
    target: str | None = None


@dataclass(frozen=True)
class Capabilities:
    mode: str
    protocol: int
    formats: tuple[str, ...]
    templates_by_id: bool
    idempotency: bool
    usage: bool
    signing: str
    signing_profiles: bool
    max_concurrency: int
    version: str | None = None
    licensed: bool | None = None
    json_render: bool = False
    streaming: bool = False

    # Aliases so the names read naturally next to the TypeScript client.
    @property
    def templatesById(self) -> bool:  # noqa: N802 - mirrors the contract's camelCase
        return self.templates_by_id


__all__ = [
    "FORMATS", "IMAGE_FORMATS", "CONTENT_TYPES", "RenderRequest", "RenderResult",
    "Concurrency", "Health", "Capabilities", "RenderStreamMetadata",
]
