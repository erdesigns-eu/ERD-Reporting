"""``label_page`` and ``receipt_page``: a page whose size the report's target fixes.

The engine refuses a label page that is not its media's size and a receipt page that is not the
printable strip of its roll (``LabelPageMatchesMedia``, ``ReceiptPageMatchesPaper``). So the
author of such a page states no size: ``define_report`` derives it from the target with the
generated ``label_page_size`` and ``receipt_page_width``, and refuses a size the author states,
since two sources for one number can only disagree. A receipt page states its design height,
which the engine leaves free. A DYMO label page is sized from the engine's roll catalogue by the
media's sku.
"""

from __future__ import annotations

from collections.abc import Sequence
from typing import ClassVar

from .generated.drafts import BandNode, ElementNode, PageDraft
from .generated.model import ReportGuide, ReportMargins


class LabelPageDraft(PageDraft):
    """A page that is a label's: ``define_report`` fills its size from the target."""

    SIZED_FROM: ClassVar[str | None] = "label"


class ReceiptPageDraft(PageDraft):
    """A page that is a receipt's: ``define_report`` fills its width from the target."""

    SIZED_FROM: ClassVar[str | None] = "receipt"


def label_page(
    *,
    elements: Sequence[ElementNode],
    id: str | None = None,
    margins: ReportMargins | None = None,
    bands: Sequence[BandNode] | None = None,
    guides: list[ReportGuide] | None = None,
    background: str | None = None,
    width: float | None = None,
    height: float | None = None,
) -> LabelPageDraft:
    """A label page: the size comes from the target (the media's millimetres, or the DYMO roll's printable rectangle).

    ``width`` and ``height`` exist only so that stating one is refused by ``define_report``
    with a ``ClientConfigError`` naming it, whether or not it equals the derived size.
    """
    return LabelPageDraft(
        {
            "elements": elements,
            "id": id,
            "width": width,
            "height": height,
            "margins": margins,
            "bands": bands,
            "guides": guides,
            "background": background,
        }
    )


def receipt_page(
    *,
    height: float,
    elements: Sequence[ElementNode],
    id: str | None = None,
    margins: ReportMargins | None = None,
    bands: Sequence[BandNode] | None = None,
    guides: list[ReportGuide] | None = None,
    background: str | None = None,
    width: float | None = None,
) -> ReceiptPageDraft:
    """A receipt page: the width comes from the target's roll and density; ``height`` is the design height, in points.

    ``width`` exists only so that stating one is refused by ``define_report`` with a
    ``ClientConfigError`` naming it.
    """
    return ReceiptPageDraft(
        {
            "height": height,
            "elements": elements,
            "id": id,
            "width": width,
            "margins": margins,
            "bands": bands,
            "guides": guides,
            "background": background,
        }
    )
