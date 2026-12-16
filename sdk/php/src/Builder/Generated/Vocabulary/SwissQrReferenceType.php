<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/SwissQrReferenceType.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of SwissQrReferenceType. */
enum SwissQrReferenceType: string
{
    /** QR reference: 27 digits whose last is the modulo-10 recursive check digit; requires a QR-IBAN and CHF. */
    case Qrr = 'QRR';

    /** Creditor Reference (ISO 11649): RF and two check digits, then up to 21 alphanumeric characters; requires an IBAN. */
    case Scor = 'SCOR';

    /** No reference: the payment carries the unstructured message alone. */
    case Non = 'NON';
}
