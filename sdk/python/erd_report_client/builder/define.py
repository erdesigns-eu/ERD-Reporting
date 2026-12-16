"""``define_report``'s engine: a template as typed values, ending in the JSON document a render
request carries.

The thin layer does six things: it writes the fixed members, defaults the target to paper,
proposes identifiers the author left out, sizes label and receipt pages from the target, drops
members set to ``None``, and hands out copies so a built report cannot be changed from the
outside. It does not rename a member, nest differently from the wire, or invent a member: the
member names, types and vocabularies all come from the generated files.
"""

from __future__ import annotations

import copy
import json
import math
from collections.abc import Mapping, Sequence
from typing import Any

from .. import wire_json
from ..errors import ClientConfigError
from .draft import Draft
from .generated.blocks import BLOCKS, TEMPLATE_CONSTANTS
from .generated.pagesize import CATALOGUE_LABEL_LANGUAGE, label_page_size, receipt_page_width
from .identifiers import IdentifierScope


def _plain(value: Any) -> Any:
    """Copy a JSON value, dropping dictionary members that are ``None``."""
    if isinstance(value, Draft):
        raise TypeError(f"a {value.block} draft belongs in a block's child list, not in a plain member")
    if isinstance(value, Mapping):
        return {key: _plain(item) for key, item in value.items() if item is not None}
    if isinstance(value, (list, tuple)):
        return [_plain(item) for item in value]

    return value


# The largest magnitude JavaScript's JSON.stringify spells as digits; from 1e21 it uses an exponent.
_INTEGRAL_LIMIT = 1e21


def _integral_numbers(value: Any) -> Any:
    """Copy a JSON value, turning each finite float with no fractional part into an int.

    The template text then carries ``288``, never ``288.0``, whichever SDK wrote it. A fractional
    float stays a float: ``repr`` is the shortest text that reads back as the same double.
    """
    if isinstance(value, Mapping):
        return {key: _integral_numbers(item) for key, item in value.items()}
    if isinstance(value, (list, tuple)):
        return [_integral_numbers(item) for item in value]
    if isinstance(value, float) and math.isfinite(value) and value == math.floor(value) and abs(value) < _INTEGRAL_LIMIT:
        return int(value)

    return value


def _parts(value: Draft | Mapping[str, Any]) -> tuple[Mapping[str, Any], str | None]:
    """The members and kind of a draft or a plain block."""
    if isinstance(value, Draft):
        return value.members, value.kind
    kind = value.get("kind")

    return value, kind if isinstance(kind, str) else None


def _collect_ids(value: Draft | Mapping[str, Any], block: str, into: set[str]) -> None:
    """Collect the identifiers the author wrote in a block tree."""
    members, _ = _parts(value)
    identifier = members.get("id")
    if isinstance(identifier, str):
        into.add(identifier)
    for member, child in BLOCKS[block].children:
        items = members.get(member)
        if isinstance(items, (list, tuple)):
            for item in items:
                _collect_ids(item, child, into)


def _materialise(value: Draft | Mapping[str, Any], block: str, scope: IdentifierScope) -> dict[str, Any]:
    """Turn a draft or plain block into its wire object, proposing identifiers."""
    members, kind = _parts(value)
    info = BLOCKS[block]
    children = {member for member, _ in info.children}
    out = {key: _plain(item) for key, item in members.items() if item is not None and key not in children}
    if kind is not None:
        out["kind"] = kind
    if not isinstance(out.get("id"), str):
        prefix = kind if info.id_prefix == "kind" else info.id_prefix
        if prefix is None:
            raise TypeError(f"a {block} without a kind cannot take a proposed identifier")
        out["id"] = scope.next(prefix)
    for member, child in info.children:
        items = members.get(member)
        if isinstance(items, (list, tuple)):
            out[member] = [_materialise(item, child, scope) for item in items]

    return out


def _size_from_target(draft: Draft | Mapping[str, Any], page: dict[str, Any], target: Mapping[str, Any]) -> None:
    """Fill the size of a page written with ``label_page`` or ``receipt_page`` from the report's target.

    A size the author stated is refused, not overridden: two sources for one number can only
    disagree. A DYMO label page is sized from the engine's roll catalogue by the media's sku.

    Raises:
        ClientConfigError: When the page does not fit the target.
    """
    sized_from = getattr(draft, "SIZED_FROM", None) if isinstance(draft, Draft) else None
    if sized_from is None:
        return
    entry = "label_page" if sized_from == "label" else "receipt_page"
    if target.get("kind") != sized_from:
        raise ClientConfigError(
            f"{entry} needs a {sized_from} target, and this report's target is {target.get('kind')}"
        )
    for member in ("paperKind", "landscape"):
        if page.get(member) is not None:
            raise ClientConfigError(f"{entry} takes no {member}: it is for paper pages")
    width = page.get("width")
    height = page.get("height")
    if sized_from == "label":
        language = target.get("language")
        if width is not None or height is not None:
            stated = " and ".join(name for name, value in (("width", width), ("height", height)) if value is not None)
            raise ClientConfigError(
                f"a {language} label page takes its size from the target's media: omit {stated}"
            )
        size = label_page_size(target)
        if size is None:
            media = target.get("media")
            sku = media.get("sku") if isinstance(media, Mapping) else None
            if language == CATALOGUE_LABEL_LANGUAGE:
                raise ClientConfigError(
                    f"the roll catalogue has no media.sku {json.dumps(sku)}, so a {language} label page cannot be sized"
                )
            raise ClientConfigError(
                f"a {language} label needs a positive target.media.width and target.media.height to derive its page size"
            )
        page["width"], page["height"] = size

        return
    if width is not None:
        raise ClientConfigError("a receipt page takes its width from the roll: omit width and state the design height")
    if isinstance(height, bool) or not isinstance(height, (int, float)):
        raise ClientConfigError("a receipt page states its design height")
    derived = receipt_page_width(target)
    if derived is None:
        raise ClientConfigError(
            "a receipt needs target.paperWidth (58mm or 80mm) and a positive target.density to derive its page width"
        )
    page["width"] = derived


class BuiltReport:
    """A built template: the wire document."""

    __slots__ = ("_template",)

    def __init__(self, template: Mapping[str, Any]) -> None:
        object.__setattr__(self, "_template", copy.deepcopy(_integral_numbers(dict(template))))

    def __setattr__(self, name: str, value: object) -> None:
        raise AttributeError("a built report is immutable; use with_() for a changed copy")

    @property
    def template(self) -> dict[str, Any]:
        """A copy of the wire document: exactly what a render request's ``template`` carries."""
        return copy.deepcopy(self._template)

    @property
    def kind(self) -> str:
        """The target kind: ``paper``, ``label`` or ``receipt``."""
        return str(self._template["target"]["kind"])

    def to_json(self) -> str:
        """The template text."""
        return wire_json.dumps(self._template, ensure_ascii=False)

    def with_(self, **patch: Any) -> BuiltReport:
        """A new report with top-level members replaced; this one is unchanged.

        Args:
            patch: Members to replace by wire name; pages must be plain pages.
        """
        for fixed in TEMPLATE_CONSTANTS:
            if fixed in patch:
                raise TypeError(f"the fixed member {fixed!r} cannot be replaced")

        return BuiltReport(_plain({**self._template, **patch}))


def build_report(init: Mapping[str, Any]) -> BuiltReport:
    """Build a report from template members; ``define_report`` is the typed way in.

    Args:
        init: The template members by wire name, without the fixed ones. ``pages`` holds drafts
            or plain pages; a missing ``target`` becomes paper.

    Returns:
        The built report.
    """
    members = {key: value for key, value in init.items() if value is not None}
    drafts: Sequence[Draft | Mapping[str, Any]] = members.pop("pages")
    target = members.pop("target", None)
    page_scope = IdentifierScope(
        identifier for page in drafts if isinstance(identifier := _parts(page)[0].get("id"), str)
    )
    resolved_target = _plain(target) if target is not None else {"kind": "paper"}
    pages = []
    for draft in drafts:
        used: set[str] = set()
        _collect_ids(draft, "page", used)
        page = _materialise(draft, "page", IdentifierScope(used))
        _size_from_target(draft, page, resolved_target)
        if not isinstance(_parts(draft)[0].get("id"), str):
            page["id"] = page_scope.next("page")
        pages.append(page)
    template: dict[str, Any] = {
        **TEMPLATE_CONSTANTS,
        **_plain(members),
        "target": resolved_target,
        "pages": pages,
    }

    return BuiltReport(template)


def bind(expression: str, preview: str = "") -> dict[str, str]:
    """Pair a literal with its expression, the two members of an element that prints data.

    The engine prints the expression's value; the text is only the design-time preview.

    Args:
        expression: The expression the engine evaluates.
        preview: The design-time text; defaults to the empty string.

    Returns:
        The two members; spread them into an element with ``**bind(...)``.
    """
    return {"text": preview, "expression": expression}
