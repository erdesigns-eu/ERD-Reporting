<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PeppolCustomization.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PeppolCustomization. */
enum PeppolCustomization: string
{
    /** Peppol BIS Billing 3.0 as UBL 2.1: the Peppol rules and the national rule sets apply. */
    case Peppol = 'peppol';

    /** XRechnung 3.0 as UBL 2.1 (customization urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0): the EN 16931 rules, the whitelisted Peppol rules and the BR-DE rules apply. */
    case XRechnungUbl = 'xrechnung-ubl';

    /** XRechnung 3.0 as UN/CEFACT CII D16B, the same rules as xrechnung-ubl; a preceding-invoice reference (BG-3) beyond the first is refused because the D16B CEN subset carries one. */
    case XRechnungCii = 'xrechnung-cii';
}
