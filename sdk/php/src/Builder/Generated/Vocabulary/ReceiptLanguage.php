<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ReceiptLanguage.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ReceiptLanguage. */
enum ReceiptLanguage: string
{
    /** Epson ESC/POS: native text and barcodes, raster images, the cutter; a drawer pulse is never part of a job (RECEIPT_OUTPUT.md). */
    case Escpos = 'escpos';
}
