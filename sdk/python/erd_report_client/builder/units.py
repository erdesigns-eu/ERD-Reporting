"""Length units: the template measures in points."""

from __future__ import annotations

import math

POINTS_PER_INCH = 72
"""Points in an inch."""
POINTS_PER_MILLIMETRE = POINTS_PER_INCH / 25.4
"""Points in a millimetre."""


def mm(millimetres: float) -> float:
    """Millimetres to points, rounded to a thousandth of a point.

    The rounding is half-up (``floor(x + 0.5)``), the same as the TypeScript builder's
    ``Math.round``.
    """
    return math.floor(millimetres * POINTS_PER_MILLIMETRE * 1000 + 0.5) / 1000


def inch(inches: float) -> float:
    """Inches to points."""
    return inches * POINTS_PER_INCH
