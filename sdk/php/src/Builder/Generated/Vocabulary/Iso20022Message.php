<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/Iso20022Message.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of Iso20022Message. */
enum Iso20022Message: string
{
    /** pain.001.001.09: credit transfer initiation (EPC SCT 2025 rulebook for the sepa scheme, ISO 20022 only for generic). */
    case Pain001 = 'pain001';

    /** pain.008.001.08: direct debit initiation (EPC SDD Core and B2B 2025 rulebooks for the sepa scheme, ISO 20022 only for generic). */
    case Pain008 = 'pain008';

    /** camt.053.001.08: bank-to-customer account statement. */
    case Camt053 = 'camt053';

    /** camt.054.001.08: bank-to-customer debit/credit notification. */
    case Camt054 = 'camt054';
}
