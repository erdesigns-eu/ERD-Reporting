<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PdfSignatureFormat.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PdfSignatureFormat. */
enum PdfSignatureFormat: string
{
    /** A detached PKCS#7 (CMS) signature, sub-filter adbe.pkcs7.detached (ISO 32000-1, 12.8.3.3). */
    case Pkcs7Detached = 'adbe.pkcs7.detached';

    /** A detached CAdES signature, sub-filter ETSI.CAdES.detached: a PAdES baseline B-B signature (ETSI EN 319 142-1). */
    case CadesDetached = 'ETSI.CAdES.detached';
}
