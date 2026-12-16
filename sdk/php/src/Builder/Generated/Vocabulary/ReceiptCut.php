<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ReceiptCut.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ReceiptCut. */
enum ReceiptCut: string
{
    /** No cut: the strip is fed out and torn off by hand. */
    case None = 'none';

    /** A partial cut: the cutter leaves one point of paper uncut, so the receipt hangs until torn off. */
    case Partial = 'partial';

    /** A full cut: the receipt drops free. */
    case Full = 'full';
}
