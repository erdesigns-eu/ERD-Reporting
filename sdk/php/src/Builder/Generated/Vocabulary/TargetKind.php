<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/TargetKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of TargetKind. */
enum TargetKind: string
{
    /** A report for paper: pages of any size, rendered to PDF or a raster. */
    case Paper = 'paper';

    /** A label for a thermal printer: every page is one label of the target media's size, rendered to the printer's language or to a proof. */
    case Label = 'label';

    /** A receipt for a roll printer: a fixed width and a height that grows with the data, one continuous strip ending in an optional cut (RECEIPT_OUTPUT.md). */
    case Receipt = 'receipt';
}
