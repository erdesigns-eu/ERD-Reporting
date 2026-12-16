<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PeppolSource.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PeppolSource. */
enum PeppolSource: string
{
    /** The business terms are built from exportOptions.peppol.mapping, evaluated over the report data (D-095 Q1). */
    case Mapping = 'mapping';

    /** exportOptions.peppol.mapping is already the canonical BT/BG model: its keys are business-term identifiers and its values are literals or expressions (D-095 Q1). */
    case Model = 'model';
}
