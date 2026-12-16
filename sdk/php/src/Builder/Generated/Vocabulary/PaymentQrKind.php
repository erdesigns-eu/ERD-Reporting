<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PaymentQrKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PaymentQrKind. */
enum PaymentQrKind: string
{
    /** SEPA Credit Transfer QR code (EPC069-12, "GiroCode"): beneficiary, IBAN, amount in euro and a remittance, read by the payer's banking app. */
    case Epc = 'epc';
}
