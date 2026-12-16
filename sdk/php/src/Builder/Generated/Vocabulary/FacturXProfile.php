<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/FacturXProfile.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of FacturXProfile. */
enum FacturXProfile: string
{
    /** EN 16931 (Factur-X 1.09.2 / ZUGFeRD 2.5.2): the complete EN 16931 business-term set. The default. */
    case En16931 = 'en16931';

    /** MINIMUM: header, seller, buyer and totals, no lines and no VAT breakdown. A template without invoice lines states BT-109 (and BT-110) itself; a template with lines is derived in full and projected onto the MINIMUM schema. */
    case Minimum = 'minimum';

    /** BASIC WL: MINIMUM plus the VAT breakdown, payment means and references, without invoice lines. A template without lines states BT-106, BT-109 and BG-23 itself; a template with lines is derived in full and projected onto the BASIC WL schema. */
    case BasicWl = 'basicwl';

    /** BASIC: BASIC WL plus the invoice lines; a business term the BASIC schema does not carry is left out of the XML. */
    case Basic = 'basic';

    /** EXTENDED: the EN 16931 business terms inside the EXTENDED schema and guideline. The EXTENDED-only elements have no business term in the model and are not written. */
    case Extended = 'extended';

    /** XRECHNUNG (ZUGFeRD): the EN 16931 content under the XRechnung 3.0 customization identifier, attached as xrechnung.xml. */
    case Xrechnung = 'xrechnung';
}
