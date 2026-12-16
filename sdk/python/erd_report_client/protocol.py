"""Protocol version 2: the manifest line and its sections, implemented once."""

from __future__ import annotations

import json
from typing import Any

from . import wire_json
from .errors import ClientConfigError, UnsupportedCapabilityError
from .models import IMAGE_FORMATS, RenderRequest

VERSION = 2

_MEMBERS = frozenset({
    "protocol", "sections", "format", "page", "options", "resources", "fonts", "locale",
    "timeZone", "styleSheet", "exportOptions", "parameters", "now", "signing", "signingProfile",
    "encryptionType",
})


def _json(value: Any, what: str) -> bytes:
    try:
        # An empty dict stays `{}`; an empty list would be the wrong shape for data.
        return wire_json.dumps(value, ensure_ascii=False).encode("utf-8")
    except (TypeError, ValueError) as error:
        raise ClientConfigError(f"{what} is not serialisable as JSON: {error}") from error


def encode(request: RenderRequest, host: dict[str, Any] | None = None, mode: str = "binary") -> bytes:
    """Builds the whole request: the manifest line and its sections."""
    host = host or {}
    values = request.to_dict()
    fmt = request.format
    template = values.get("template")

    if not isinstance(template, dict):
        raise ClientConfigError("a template is required; template_id exists only on the Cloud transport")
    if "page" in values and fmt not in IMAGE_FORMATS:
        raise ClientConfigError(f"page belongs to png, jpeg and webp; a {fmt} render carries every page")
    if "options" in values and fmt not in IMAGE_FORMATS:
        raise ClientConfigError(f"options belongs to png, jpeg and webp; a {fmt} render takes none")
    if "password" in values:
        if fmt != "xlsx":
            raise ClientConfigError(f"a password belongs to xlsx; a {fmt} render takes none")
        if values["password"] == "":
            raise ClientConfigError("a password must not be empty")
    if "encryption_type" in values and "password" not in values:
        raise ClientConfigError("encryption_type needs a password")

    signing: dict[str, Any] | None = None
    if "signing_profile" in values:
        if fmt != "pdf":
            raise ClientConfigError(f"a signing profile belongs to pdf; a {fmt} render cannot be signed")
        if mode == "binary":
            profile = host.get("signing_profiles", {}).get(values["signing_profile"])
            if not isinstance(profile, dict):
                raise ClientConfigError(
                    f'no signing profile "{values["signing_profile"]}" is configured for the binary'
                )
            signing = profile
        elif not host.get("signing_profiles_supported", False):
            raise UnsupportedCapabilityError(
                "signingProfile",
                "the installed server does not advertise signing profiles",
                mode,
            )

    template_bytes = _json(template, "the template")
    data_bytes = _json(values.get("data", {}), "data")

    reports = values.get("reports") or {}
    report_bytes: list[bytes] = []
    report_sizes: dict[str, int] = {}
    for name, report in reports.items():
        if isinstance(report, dict) and list(report.keys()) == ["template_id"]:
            raise UnsupportedCapabilityError(
                "reports.templateId",
                "a subreport by template id is a Cloud feature; send the template itself",
                mode,
            )
        encoded = _json(report, f'the subreport "{name}"')
        report_bytes.append(encoded)
        report_sizes[str(name)] = len(encoded)

    password = values.get("password")

    sections: dict[str, Any] = {"template": len(template_bytes), "data": len(data_bytes)}
    if report_bytes:
        sections["reports"] = report_sizes
    if password is not None:
        sections["password"] = len(password.encode("utf-8"))

    manifest: dict[str, Any] = {"protocol": VERSION, "sections": sections, "format": fmt}
    if "page" in values:
        manifest["page"] = values["page"]
    if values.get("options"):
        manifest["options"] = values["options"]
    if host.get("resources_path"):
        manifest["resources"] = host["resources_path"]
    if host.get("fonts_path"):
        manifest["fonts"] = host["fonts_path"]
    for member, key in (
        ("locale", "locale"),
        ("timeZone", "time_zone"),
        ("styleSheet", "style_sheet"),
        ("exportOptions", "export_options"),
        ("parameters", "parameters"),
        ("now", "now"),
    ):
        if key in values and values[key] is not None:
            manifest[member] = values[key]
    if signing is not None:
        manifest["signing"] = signing
    elif "signing_profile" in values:
        manifest["signingProfile"] = values["signing_profile"]
    if "encryption_type" in values:
        manifest["encryptionType"] = values["encryption_type"]

    unknown = set(manifest) - _MEMBERS
    if unknown:
        raise ClientConfigError(f'unknown manifest member "{sorted(unknown)[0]}"')

    return (
        _json(manifest, "the manifest")
        + b"\n"
        + template_bytes
        + data_bytes
        + b"".join(report_bytes)
        + (password.encode("utf-8") if password is not None else b"")
    )


def decode_stdout(stdout: bytes) -> tuple[dict[str, Any], bytes]:
    """Splits the binary's standard output into its result line and the document."""
    newline = stdout.find(b"\n")
    if newline < 0:
        raise ClientConfigError("the renderer wrote no result line")
    try:
        line = json.loads(stdout[:newline].decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as error:
        raise ClientConfigError("the renderer's result line is not JSON") from error
    if not isinstance(line, dict):
        raise ClientConfigError("the renderer's result line is not an object")
    output_bytes = int(line.get("outputBytes", 0))
    document = stdout[newline + 1:]
    if len(document) < output_bytes:
        raise ClientConfigError(
            f"the renderer promised {output_bytes} bytes but wrote {len(document)}"
        )
    return line, document[:output_bytes]


def parse_diagnostic(text: str) -> dict[str, Any] | None:
    """A refusal line, from the binary's standard error or a container's body."""
    trimmed = text.strip()
    if not trimmed:
        return None
    first_line = trimmed.split("\n", 1)[0]
    candidate = first_line if first_line.strip().startswith("{") else trimmed
    try:
        parsed = json.loads(candidate)
    except json.JSONDecodeError:
        return {"detail": trimmed[:500]}
    return parsed if isinstance(parsed, dict) else {"detail": trimmed[:500]}


def status_for_exit(exit_code: int) -> int:
    """The HTTP status a protocol exit code answers."""
    if exit_code == 0:
        return 200
    if exit_code == 2:
        return 400
    if exit_code in (3, 4, 5):
        return 422
    return 500
