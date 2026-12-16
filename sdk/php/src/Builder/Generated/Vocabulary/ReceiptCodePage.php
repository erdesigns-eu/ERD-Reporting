<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ReceiptCodePage.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ReceiptCodePage. */
enum ReceiptCodePage: string
{
    /** Code page 437: USA, standard Europe. The printer's power-on page on Epson-class units. */
    case Pc437 = 'PC437';

    /** Code page 850: multilingual Latin 1. */
    case Pc850 = 'PC850';

    /** Code page 858: PC850 with the euro sign in place of the dotless i. The default. */
    case Pc858 = 'PC858';

    /** Code page 860: Portuguese. */
    case Pc860 = 'PC860';

    /** Code page 863: Canadian French. */
    case Pc863 = 'PC863';

    /** Code page 865: Nordic. */
    case Pc865 = 'PC865';

    /** Code page 852: Latin 2, Central European. */
    case Pc852 = 'PC852';

    /** Windows 1252: Western European, with the euro sign at 0x80. */
    case Wpc1252 = 'WPC1252';
}
