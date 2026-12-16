<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CheckDigit.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CheckDigit. */
enum CheckDigit: string
{
    /** No optional check digit: the payload is encoded exactly as written. A symbology with a mandatory check element still applies it. */
    case None = 'none';

    /** One modulo-10 check digit (MSI Mod 10). */
    case Mod10 = 'mod10';

    /** One modulo-11 check digit, weighted 2 to 7 from the right (MSI Mod 11). */
    case Mod11 = 'mod11';

    /** Two modulo-10 check digits: the second is calculated over the data plus the first. */
    case Mod1010 = 'mod1010';

    /** A modulo-11 check digit followed by a modulo-10 one calculated over the data plus it. */
    case Mod1110 = 'mod1110';

    /** Code 11's C check digit: weights 1 to 10 from the right, modulo 11. */
    case Code11C = 'code11c';

    /** Code 11's C and K check digits: K adds weights 1 to 9 from the right over the data plus C, modulo 11. */
    case Code11CK = 'code11ck';

    /** Channel Code's optional modulo-23 check bars, appended to the data in the channel's element order. */
    case ChannelCode = 'channelCode';

    /** Interleaved 2 of 5's optional modulo-10 check digit, computed with the EAN-14 weights 3 and 1 from the right. */
    case ItfMod10 = 'itfMod10';
}
