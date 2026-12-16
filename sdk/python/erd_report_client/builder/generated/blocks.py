# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: python), output blocks.py.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

"""The blocks a report is composed of, and the template's fixed members."""

from __future__ import annotations

from typing import Final, NamedTuple


class BlockInfo(NamedTuple):
    """Where one block (page, band, element) holds other blocks."""

    id_prefix: str
    """The identifier prefix: a literal, or `kind` for "the node's own kind"."""
    children: tuple[tuple[str, str], ...]
    """The members holding child blocks, as (member, child block) pairs."""


BLOCKS: Final = {
    'page': BlockInfo('page', (('elements', 'element'), ('bands', 'band'))),
    'band': BlockInfo('kind', (('elements', 'element'), ('bands', 'band'), ('subBands', 'band'))),
    'element': BlockInfo('kind', (('children', 'element'),)),
}
"""The blocks a report is composed of, and where each holds other blocks."""

TEMPLATE_CONSTANTS: Final = {
    'format': 'erd-report-template',
    'templateVersion': 1,
}
"""The members of the template root whose value is fixed; `build_report` writes them."""
