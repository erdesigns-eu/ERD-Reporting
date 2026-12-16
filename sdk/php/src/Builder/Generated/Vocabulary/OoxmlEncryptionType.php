<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/OoxmlEncryptionType.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of OoxmlEncryptionType. */
enum OoxmlEncryptionType: string
{
    /** Agile encryption, [MS-OFFCRYPTO] ECMA-376 Agile Encryption: AES-256-CBC, SHA-512 (DevExpress EncryptionType.Strong). The default. */
    case Strong = 'strong';

    /** Standard encryption, [MS-OFFCRYPTO] ECMA-376 Standard Encryption, the Excel 2007 variant (DevExpress EncryptionType.Compatible). */
    case Compatible = 'compatible';
}
