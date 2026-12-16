<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/Gs1PrimaryKey.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of Gs1PrimaryKey. */
enum Gs1PrimaryKey: string
{
    /** GTIN: the trade item's fourteen-digit Global Trade Item Number. */
    case Gtin = '01';

    /** ITIP: the fourteen-digit GTIN plus the piece count and total count of a trade item grouping. */
    case Itip = '8006';

    /** GMN: the Global Model Number of a medical device model. */
    case Gmn = '8013';

    /** CPID: the Component/Part Identifier of a component. */
    case Cpid = '8010';

    /** Physical location GLN: the thirteen-digit Global Location Number of a place. */
    case Gln = '414';

    /** GLN of the invoicing party: thirteen digits, always followed by a payment reference number (8020). */
    case PayTo = '415';

    /** Party GLN: the thirteen-digit Global Location Number of a legal entity. */
    case PartyGln = '417';

    /** GSRN of the provider: the eighteen-digit Global Service Relation Number of a service provider. */
    case GsrnProvider = '8017';

    /** GSRN of the recipient: the eighteen-digit Global Service Relation Number of a service recipient. */
    case GsrnRecipient = '8018';

    /** GCN: the thirteen-digit Global Coupon Number plus its optional serial component. */
    case Gcn = '255';

    /** SSCC: the eighteen-digit Serial Shipping Container Code of a logistic unit. */
    case Sscc = '00';

    /** GDTI: the thirteen-digit Global Document Type Identifier plus its optional serial component. */
    case Gdti = '253';

    /** GINC: the Global Identification Number for Consignment. */
    case Ginc = '401';

    /** GSIN: the seventeen-digit Global Shipment Identification Number. */
    case Gsin = '402';

    /** GRAI: the thirteen-digit Global Returnable Asset Identifier plus its optional serial component. */
    case Grai = '8003';

    /** GIAI: the Global Individual Asset Identifier. */
    case Giai = '8004';
}
