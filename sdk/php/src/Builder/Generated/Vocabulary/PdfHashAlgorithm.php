<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PdfHashAlgorithm.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PdfHashAlgorithm. */
enum PdfHashAlgorithm: string
{
    /** SHA-256. */
    case Sha256 = 'sha256';

    /** SHA-384. */
    case Sha384 = 'sha384';

    /** SHA-512. */
    case Sha512 = 'sha512';
}
