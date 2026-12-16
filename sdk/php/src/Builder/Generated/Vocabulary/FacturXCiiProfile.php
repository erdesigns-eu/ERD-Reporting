<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/FacturXCiiProfile.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of FacturXCiiProfile. */
enum FacturXCiiProfile: string
{
    /** The Factur-X EN 16931 profile schema (Factur-X_EN16931.xsd): a CII document may carry any number of ram:InvoiceReferencedDocument elements, one per BG-3 group and one for a document-level BT-25. The default. */
    case FacturX = 'facturx';

    /** The CEN EN 16931 CII D16B SCRDM subset schema, whose ApplicableHeaderTradeSettlement admits one ram:InvoiceReferencedDocument: a document with more than one (BG-3 repeated, or BG-3 beside a document-level BT-25) is refused with EFACTURX_LIMIT and nothing is dropped. */
    case CenD16B = 'cend16b';
}
