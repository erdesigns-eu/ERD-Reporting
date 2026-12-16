# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: python), output pagesize.py.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

"""The page size a label's or a receipt's target fixes: the receipt paper table, the roll catalogue and the two derivations."""

from __future__ import annotations

import math
from collections.abc import Mapping
from typing import Any, Final

POINTS_PER_MILLIMETRE: Final = 72 / 25.4
"""Points per millimetre: a label's media is declared in millimetres, a page in points."""

PAGE_SIZE_DECIMALS: Final = 3
"""Decimal places a derived page size is rounded to."""

ENGINE_PAGE_SIZE_TOLERANCE: Final = 0.01
"""How far the engine lets a page sit from its media's size, in points; the rounding stays well inside it."""

CATALOGUE_UNITS_PER_POINT: Final = 100
"""Hundredths of a point in a point: the unit of the roll catalogue."""

MEDIA_SIZED_LABEL_LANGUAGES: Final = ('zpl', 'tspl', 'epl2', 'cpcl')
"""The label languages whose page is the media's size in millimetres, in points."""

CATALOGUE_LABEL_LANGUAGE: Final = 'dymo'
"""The label language whose page is a roll's printable rectangle, by the media's `sku`."""

DYMO_MEDIA: Final = {
    '11351': {'printWidth': 15072, 'printHeight': 5448},
    '11352': {'printWidth': 6504, 'printHeight': 14232},
    '11353': {'printWidth': 6504, 'printHeight': 6096},
    '11354': {'printWidth': 15624, 'printHeight': 8136},
    '11355': {'printWidth': 4704, 'printHeight': 12336},
    '11356': {'printWidth': 11016, 'printHeight': 23112},
    '14681': {'printWidth': 15720, 'printHeight': 15336},
    '1744907': {'printWidth': 28800, 'printHeight': 43200},
    '1933081': {'printWidth': 7176, 'printHeight': 23112},
    '1933083': {'printWidth': 6504, 'printHeight': 6048},
    '1933084': {'printWidth': 15624, 'printHeight': 8136},
    '1933085': {'printWidth': 4704, 'printHeight': 15936},
    '1933086': {'printWidth': 28800, 'printHeight': 43200},
    '1933087': {'printWidth': 15960, 'printHeight': 51840},
    '1933088': {'printWidth': 15960, 'printHeight': 26688},
    '2166659': {'printWidth': 28416, 'printHeight': 59520},
    '30252': {'printWidth': 7176, 'printHeight': 23112},
    '30253': {'printWidth': 15936, 'printHeight': 23136},
    '30256': {'printWidth': 15960, 'printHeight': 26688},
    '30258': {'printWidth': 14616, 'printHeight': 17784},
    '30277': {'printWidth': 7392, 'printHeight': 22872},
    '30299': {'printWidth': 15072, 'printHeight': 5448},
    '30320': {'printWidth': 7176, 'printHeight': 23112},
    '30321': {'printWidth': 9408, 'printHeight': 23064},
    '30323': {'printWidth': 14592, 'printHeight': 26616},
    '30324': {'printWidth': 14736, 'printHeight': 17784},
    '30325': {'printWidth': 4824, 'printHeight': 40296},
    '30326': {'printWidth': 12360, 'printHeight': 20040},
    '30327': {'printWidth': 5352, 'printHeight': 22728},
    '30330': {'printWidth': 4704, 'printHeight': 12336},
    '30332': {'printWidth': 6504, 'printHeight': 6048},
    '30333': {'printWidth': 6504, 'printHeight': 6048},
    '30334': {'printWidth': 15624, 'printHeight': 8136},
    '30335': {'printWidth': 7008, 'printHeight': 7680},
    '30336': {'printWidth': 6504, 'printHeight': 14232},
    '30337': {'printWidth': 11016, 'printHeight': 23112},
    '30339': {'printWidth': 4704, 'printHeight': 18240},
    '30345': {'printWidth': 4704, 'printHeight': 15936},
    '30346': {'printWidth': 2904, 'printHeight': 11448},
    '30347': {'printWidth': 6504, 'printHeight': 8736},
    '30348': {'printWidth': 5688, 'printHeight': 6936},
    '30364': {'printWidth': 15960, 'printHeight': 26688},
    '30365': {'printWidth': 16128, 'printHeight': 22080},
    '30370': {'printWidth': 13680, 'printHeight': 14856},
    '30373': {'printWidth': 6744, 'printHeight': 5424},
    '30374': {'printWidth': 13248, 'printHeight': 22080},
    '30376': {'printWidth': 6768, 'printHeight': 11712},
    '30383': {'printWidth': 15504, 'printHeight': 48384},
    '30384': {'printWidth': 15960, 'printHeight': 51984},
    '30387': {'printWidth': 15960, 'printHeight': 73584},
    '30854': {'printWidth': 15720, 'printHeight': 15336},
    '30856': {'printWidth': 16128, 'printHeight': 26040},
    '30857': {'printWidth': 15960, 'printHeight': 26688},
    '30886': {'printWidth': 9792, 'printHeight': 9216},
    '99010': {'printWidth': 7176, 'printHeight': 23112},
    '99012': {'printWidth': 9408, 'printHeight': 23064},
    '99014': {'printWidth': 14592, 'printHeight': 26616},
    '99015': {'printWidth': 14736, 'printHeight': 17784},
    '99017': {'printWidth': 3024, 'printHeight': 12360},
    '99018': {'printWidth': 10080, 'printHeight': 51840},
    '99019': {'printWidth': 15960, 'printHeight': 51840},
    'S0904980': {'printWidth': 28800, 'printHeight': 43200},
}
"""The rolls of the catalogue by sku: the printable rectangle, in hundredths of a point."""

RECEIPT_PAPER: Final = {
    '58mm': {'widthMm': 58, 'printableDots': 384},
    '80mm': {'widthMm': 80, 'printableDots': 576},
}
"""The rolls a receipt prints on, by wire value: the paper's width and the dots its head prints across it."""


def _number(value: Any) -> bool:
    """Whether a value is a real number (a bool is not one)."""
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def _points(millimetres: float) -> float:
    """A length in millimetres in points, rounded half up to 3 decimals."""
    return math.floor(millimetres * POINTS_PER_MILLIMETRE * 1000 + 0.5) / 1000


def label_page_size(target: Mapping[str, Any]) -> tuple[float, float] | None:
    """The size every page of a label must have, in points, as (width, height).

    For a language in `MEDIA_SIZED_LABEL_LANGUAGES` it is the media's positive, finite width and
    height in millimetres; for `CATALOGUE_LABEL_LANGUAGE` the printable rectangle of the roll the
    media's `sku` names, which is exact and not rounded.

    Returns:
        The size, or None for any other target, for media without a usable size and for a roll the
        catalogue does not have.
    """
    if target.get('kind') != 'label':
        return None
    media = target.get('media')
    if not isinstance(media, Mapping):
        return None
    language = target.get('language')
    if language == CATALOGUE_LABEL_LANGUAGE:
        sku = media.get('sku')
        if not isinstance(sku, str) or sku not in DYMO_MEDIA:
            return None
        roll = DYMO_MEDIA[sku]

        return (roll['printWidth'] / CATALOGUE_UNITS_PER_POINT, roll['printHeight'] / CATALOGUE_UNITS_PER_POINT)
    if language not in MEDIA_SIZED_LABEL_LANGUAGES:
        return None
    width = media.get('width')
    height = media.get('height')
    if not (_number(width) and _number(height) and math.isfinite(width) and math.isfinite(height) and width > 0 and height > 0):
        return None

    return (_points(width), _points(height))


def receipt_page_width(target: Mapping[str, Any]) -> float | None:
    """The width every page of a receipt must have, in points: the dots the roll's head prints at the target's density, in millimetres.

    Returns:
        The width, or None for any other target and for a roll or density that is not usable.
    """
    if target.get('kind') != 'receipt':
        return None
    paper_width = target.get('paperWidth')
    density = target.get('density')
    if not isinstance(paper_width, str) or paper_width not in RECEIPT_PAPER:
        return None
    if not _number(density) or not math.isfinite(density) or not density > 0:
        return None

    return _points(RECEIPT_PAPER[paper_width]['printableDots'] / density)
