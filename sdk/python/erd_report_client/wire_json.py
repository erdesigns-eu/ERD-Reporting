"""JSON text with every number spelled as ECMAScript's ``Number::toString`` spells it.

``json.dumps`` writes ``1e-05`` and ``1e+20`` where JavaScript, Go, Java and Kotlin write
``0.00001`` and ``100000000000000000000``. A template or request body must read the same in every
SDK, so every document this package writes goes through :func:`dumps`.
"""

from __future__ import annotations

import json
import math
from decimal import Decimal
from typing import Any, Mapping


def number(value: float) -> str:
    """Spells a finite float the way ``Number.prototype.toString`` does.

    No ``.0`` on an integral value, plain digits from ``1e-6`` up to (not including) ``1e21``, an
    exponent as ``1e-7`` or ``1.5e+300`` otherwise, and the shortest digits that read back as the
    same double (``repr``). Negative zero is ``0``.

    Raises:
        ValueError: ``value`` is NaN or infinite.
    """
    if not math.isfinite(value):
        raise ValueError(f"Out of range float values are not JSON compliant: {value!r}")
    if value == 0:
        return "0"
    sign, raw_digits, exponent = Decimal(repr(abs(value))).as_tuple()
    digits = "".join(str(digit) for digit in raw_digits).rstrip("0")
    # repr's digits end in zeros only before the point (``1e+20`` is digits 1, exponent 20, and
    # ``100.0`` is digits 1000, exponent -1): move the stripped zeros into the exponent.
    stripped = len(raw_digits) - len(digits)
    count = len(digits)
    point = count + exponent + stripped  # the decimal point sits after this many digits
    text = "-" if value < 0 else ""
    if count <= point <= 21:
        text += digits + "0" * (point - count)
    elif 0 < point <= 21:
        text += digits[:point] + "." + digits[point:]
    elif -6 < point <= 0:
        text += "0." + "0" * -point + digits
    else:
        shown = point - 1
        text += digits[0] + ("." + digits[1:] if count > 1 else "")
        text += "e" + ("-" if shown < 0 else "+") + str(abs(shown))

    return text


def dumps(value: Any, *, ensure_ascii: bool = True) -> str:
    """Writes compact JSON (no whitespace) with :func:`number` spelling every float.

    Strings are escaped by the standard library; mapping keys must be strings.

    Raises:
        TypeError: a value or a key of a type JSON cannot carry.
        ValueError: a float that is not finite.
    """
    parts: list[str] = []
    _write(parts, value, ensure_ascii)

    return "".join(parts)


def _write(parts: list[str], value: Any, ensure_ascii: bool) -> None:
    if value is None:
        parts.append("null")
    elif value is True:
        parts.append("true")
    elif value is False:
        parts.append("false")
    elif isinstance(value, str):
        parts.append(json.dumps(value, ensure_ascii=ensure_ascii))
    elif isinstance(value, int):
        parts.append(int.__repr__(value))
    elif isinstance(value, float):
        parts.append(number(value))
    elif isinstance(value, Mapping):
        parts.append("{")
        for index, (key, item) in enumerate(value.items()):
            if not isinstance(key, str):
                raise TypeError(f"keys must be str, not {type(key).__name__}")
            if index:
                parts.append(",")
            parts.append(json.dumps(key, ensure_ascii=ensure_ascii))
            parts.append(":")
            _write(parts, item, ensure_ascii)
        parts.append("}")
    elif isinstance(value, (list, tuple)):
        parts.append("[")
        for index, item in enumerate(value):
            if index:
                parts.append(",")
            _write(parts, item, ensure_ascii)
        parts.append("]")
    else:
        raise TypeError(f"Object of type {type(value).__name__} is not JSON serializable")
