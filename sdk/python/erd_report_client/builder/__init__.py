"""The typed report builder.

``define_report`` takes pages built with ``page(...)``, bands with ``band.<kind>(...)`` and
elements with ``el.<kind>(...)``. The result's ``template`` is the document a render request
carries. Every type, vocabulary, helper and setter comes from ``generated/``, which is written
from the template SSoT; this file and its siblings are the hand-written layer.
"""

from .define import BuiltReport, bind, build_report
from .draft import Draft
from .generated import model as ReportModel
from .generated import vocabularies as ReportVocabulary
from .generated.drafts import (
    BandDraft,
    ElementDraft,
    PageDraft,
    band,
    define_report,
    el,
    page,
    sparkline,
    target,
    watermark,
)
from .pages import LabelPageDraft, ReceiptPageDraft, label_page, receipt_page
from .units import inch, mm

__all__ = [
    "BandDraft",
    "BuiltReport",
    "Draft",
    "ElementDraft",
    "LabelPageDraft",
    "PageDraft",
    "ReceiptPageDraft",
    "ReportModel",
    "ReportVocabulary",
    "band",
    "bind",
    "build_report",
    "define_report",
    "el",
    "inch",
    "label_page",
    "mm",
    "page",
    "receipt_page",
    "sparkline",
    "target",
    "watermark",
]
