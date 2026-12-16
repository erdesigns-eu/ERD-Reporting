<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PaperKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PaperKind. */
enum PaperKind: string
{
    /** The size is stated by width and height. */
    case Custom = 'custom';

    /** Letter paper (8.5 in. by 11 in.). */
    case Letter = 'letter';

    /** Legal paper (8.5 in. by 14 in.). */
    case Legal = 'legal';

    /** A4 paper (210 mm by 297 mm). */
    case A4 = 'a4';

    /** C paper (17 in. by 22 in.). */
    case CSheet = 'cSheet';

    /** D paper (22 in. by 34 in.). */
    case DSheet = 'dSheet';

    /** E paper (34 in. by 44 in.). */
    case ESheet = 'eSheet';

    /** Tabloid paper (11 in. by 17 in.). */
    case Tabloid = 'tabloid';

    /** Ledger paper (17 in. by 11 in.). */
    case Ledger = 'ledger';

    /** Statement paper (5.5 in. by 8.5 in.). */
    case Statement = 'statement';

    /** Executive paper (7.25 in. by 10.5 in.). */
    case Executive = 'executive';

    /** A3 paper (297 mm by 420 mm). */
    case A3 = 'a3';

    /** A5 paper (148 mm by 210 mm). */
    case A5 = 'a5';

    /** B4 paper (250 mm by 353 mm). */
    case B4 = 'b4';

    /** B5 paper (176 mm by 250 mm). */
    case B5 = 'b5';

    /** Folio paper (8.5 in. by 13 in.). */
    case Folio = 'folio';

    /** Quarto paper (215 mm by 275 mm). */
    case Quarto = 'quarto';

    /** Standard paper (10 in. by 14 in.). */
    case Standard10x14 = 'standard10x14';

    /** Standard paper (11 in. by 17 in.). */
    case Standard11x17 = 'standard11x17';

    /** Note paper (8.5 in. by 11 in.). */
    case Note = 'note';

    /** #9 envelope (3.875 in. by 8.875 in.). */
    case Number9Envelope = 'number9Envelope';

    /** #10 envelope (4.125 in. by 9.5 in.). */
    case Number10Envelope = 'number10Envelope';

    /** #11 envelope (4.5 in. by 10.375 in.). */
    case Number11Envelope = 'number11Envelope';

    /** #12 envelope (4.75 in. by 11 in.). */
    case Number12Envelope = 'number12Envelope';

    /** #14 envelope (5 in. by 11.5 in.). */
    case Number14Envelope = 'number14Envelope';

    /** DL envelope (110 mm by 220 mm). */
    case DLEnvelope = 'dlEnvelope';

    /** C5 envelope (162 mm by 229 mm). */
    case C5Envelope = 'c5Envelope';

    /** C3 envelope (324 mm by 458 mm). */
    case C3Envelope = 'c3Envelope';

    /** C4 envelope (229 mm by 324 mm). */
    case C4Envelope = 'c4Envelope';

    /** C6 envelope (114 mm by 162 mm). */
    case C6Envelope = 'c6Envelope';

    /** C65 envelope (114 mm by 229 mm). */
    case C65Envelope = 'c65Envelope';

    /** B4 envelope (250 mm by 353 mm). */
    case B4Envelope = 'b4Envelope';

    /** B5 envelope (176 mm by 250 mm). */
    case B5Envelope = 'b5Envelope';

    /** B6 envelope (176 mm by 125 mm). */
    case B6Envelope = 'b6Envelope';

    /** Italy envelope (110 mm by 230 mm). */
    case ItalyEnvelope = 'italyEnvelope';

    /** Monarch envelope (3.875 in. by 7.5 in.). */
    case MonarchEnvelope = 'monarchEnvelope';

    /** 6 3/4 envelope (3.625 in. by 6.5 in.). */
    case PersonalEnvelope = 'personalEnvelope';

    /** US standard fanfold (14.875 in. by 11 in.). */
    case USStandardFanfold = 'usStandardFanfold';

    /** German standard fanfold (8.5 in. by 12 in.). */
    case GermanStandardFanfold = 'germanStandardFanfold';

    /** German legal fanfold (8.5 in. by 13 in.). */
    case GermanLegalFanfold = 'germanLegalFanfold';

    /** ISO B4 (250 mm by 353 mm). */
    case IsoB4 = 'isoB4';

    /** Japanese postcard (100 mm by 148 mm). */
    case JapanesePostcard = 'japanesePostcard';

    /** Standard paper (9 in. by 11 in.). */
    case Standard9x11 = 'standard9x11';

    /** Standard paper (10 in. by 11 in.). */
    case Standard10x11 = 'standard10x11';

    /** Standard paper (15 in. by 11 in.). */
    case Standard15x11 = 'standard15x11';

    /** Invitation envelope (220 mm by 220 mm). */
    case InviteEnvelope = 'inviteEnvelope';

    /** A2 paper (420 mm by 594 mm). */
    case A2 = 'a2';

    /** Japanese double postcard (200 mm by 148 mm). Requires Windows NT 4.0 or later. */
    case JapaneseDoublePostcard = 'japaneseDoublePostcard';

    /** A6 paper (105 mm by 148 mm). Requires Windows NT 4.0 or later. */
    case A6 = 'a6';

    /** JIS B6 paper (128 mm by 182 mm). Requires Windows NT 4.0 or later. */
    case B6Jis = 'b6Jis';

    /** Standard paper (12 in. by 11 in.). Requires Windows NT 4.0 or later. */
    case Standard12x11 = 'standard12x11';

    /** 16K paper (146 mm by 215 mm). Requires Windows NT 4.0 or later. */
    case Prc16K = 'prc16K';

    /** 32K paper (97 mm by 151 mm). Requires Windows NT 4.0 or later. */
    case Prc32K = 'prc32K';

    /** 32K big paper (97 mm by 151 mm). Requires Windows NT 4.0 or later. */
    case Prc32KBig = 'prc32KBig';

    /** PRC #1 envelope (102 mm by 165 mm). */
    case PrcEnvelopeNumber1 = 'prcEnvelopeNumber1';

    /** #2 envelope (102 mm by 176 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber2 = 'prcEnvelopeNumber2';

    /** #3 envelope (125 mm by 176 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber3 = 'prcEnvelopeNumber3';

    /** #4 envelope (110 mm by 208 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber4 = 'prcEnvelopeNumber4';

    /** #5 envelope (110 mm by 220 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber5 = 'prcEnvelopeNumber5';

    /** #6 envelope (120 mm by 230 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber6 = 'prcEnvelopeNumber6';

    /** #7 envelope (160 mm by 230 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber7 = 'prcEnvelopeNumber7';

    /** #8 envelope (120 mm by 309 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber8 = 'prcEnvelopeNumber8';

    /** #9 envelope (229 mm by 324 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber9 = 'prcEnvelopeNumber9';

    /** #10 envelope (324 mm by 458 mm). Requires Windows NT 4.0 or later. */
    case PrcEnvelopeNumber10 = 'prcEnvelopeNumber10';
}
