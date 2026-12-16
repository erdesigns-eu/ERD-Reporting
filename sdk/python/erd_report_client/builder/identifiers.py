"""Proposes identifiers for nodes whose author wrote none, in document order."""

from __future__ import annotations

from collections.abc import Iterable


class IdentifierScope:
    """The identifiers of one scope: the ones the author wrote and the ones proposed."""

    def __init__(self, used: Iterable[str] = ()) -> None:
        """Start a scope.

        Args:
            used: Identifiers the author wrote; they are never proposed.
        """
        self._used = set(used)
        self._counters: dict[str, int] = {}

    def next(self, prefix: str) -> str:
        """The next free ``<prefix>-<n>``.

        Args:
            prefix: A prefix that starts with a letter.

        Returns:
            An identifier no node of the scope uses.
        """
        count = self._counters.get(prefix, 0)
        while True:
            count += 1
            identifier = f"{prefix}-{count}"
            if identifier not in self._used:
                break
        self._counters[prefix] = count
        self._used.add(identifier)

        return identifier
