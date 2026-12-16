"""The root of every generated draft.

A draft is an immutable record of the members an author has written so far. The generated
subclasses add one setter per property; each setter calls :meth:`Draft._set`, which returns a new
draft and leaves this one unchanged.
"""

from __future__ import annotations

from collections.abc import Mapping
from types import MappingProxyType
from typing import Any, ClassVar, TypeVar

_D = TypeVar("_D", bound="Draft")


class Draft:
    """An immutable draft of one block (page, band or element)."""

    BLOCK: ClassVar[str]
    """The block this draft is: ``page``, ``band`` or ``element``."""
    KIND: ClassVar[str | None] = None
    """The discriminating ``kind`` wire value, or ``None`` for a block with none."""

    __slots__ = ("_members",)

    def __init__(self, members: Mapping[str, Any] | None = None) -> None:
        # A member set to None is "not written": JSON null is not a value the template accepts.
        kept = {key: value for key, value in (members or {}).items() if value is not None}
        object.__setattr__(self, "_members", MappingProxyType(kept))

    def __setattr__(self, name: str, value: object) -> None:
        raise AttributeError("a draft is immutable; a setter returns a new draft")

    def __delattr__(self, name: str) -> None:
        raise AttributeError("a draft is immutable; a setter returns a new draft")

    @property
    def members(self) -> Mapping[str, Any]:
        """The members the author wrote, by wire name (read-only)."""
        return self._members

    @property
    def block(self) -> str:
        """The block name: ``page``, ``band`` or ``element``."""
        return self.BLOCK

    @property
    def kind(self) -> str | None:
        """The discriminating ``kind`` value, or ``None``."""
        return self.KIND

    def _set(self: _D, key: str, value: Any) -> _D:
        """A copy of this draft with one member replaced; ``None`` removes it."""
        members = dict(self._members)
        members[key] = value

        return type(self)(members)

    def __repr__(self) -> str:
        return f"{type(self).__name__}({dict(self._members)!r})"
