<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/BarcodeKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of BarcodeKind. */
enum BarcodeKind: string
{
    /** QR Code. */
    case Qr = 'qr';

    /** Code 128. */
    case Code128 = 'code128';

    /** EAN-13. */
    case Ean13 = 'ean13';

    /** EAN-8. */
    case Ean8 = 'ean8';

    /** UPC-A. */
    case UpcA = 'upcA';

    /** Code 39. */
    case Code39 = 'code39';

    /** Data Matrix. */
    case DataMatrix = 'dataMatrix';

    /** PDF417. */
    case Pdf417 = 'pdf417';

    /** Aztec Code. */
    case Aztec = 'aztec';

    /** GS1-128. */
    case Gs1128 = 'gs1_128';

    /** ITF-14. */
    case Itf14 = 'itf14';

    /** POSTNET. */
    case Postnet = 'postnet';

    /** USPS Intelligent Mail Barcode. */
    case IntelligentMail = 'intelligentMail';

    /** Royal Mail 4-State Customer Code. */
    case RoyalMail4State = 'royalMail4State';

    /** Australia Post barcode. */
    case AustraliaPost = 'australiaPost';

    /** Japan Post barcode. */
    case JapanPost = 'japanPost';

    /** KIX postal barcode. */
    case Kix = 'kix';

    /** UPC-E: the zero-suppressed UPC-A, eight printed digits from six encoded ones. */
    case UpcE = 'upcE';

    /** Code 93: nine-module characters with two modulo-47 check characters. */
    case Code93 = 'code93';

    /** Codabar (NW-7): four bars and three spaces, framed by two start/stop characters. */
    case Codabar = 'codabar';

    /** EAN/UPC two-digit add-on: the supplementary symbol drawn beside an EAN or UPC one. */
    case EanUpcAddon2 = 'eanUpcAddon2';

    /** EAN/UPC five-digit add-on: five data digits whose checksum rides on their parity. */
    case EanUpcAddon5 = 'eanUpcAddon5';

    /** GS1 DataBar Omnidirectional (RSS-14): the paired-half symbol for a GTIN-14. */
    case Gs1DataBarOmni = 'gs1DataBarOmni';

    /** GS1 DataBar Truncated: the omnidirectional row at thirteen modules of bar height. */
    case Gs1DataBarTruncated = 'gs1DataBarTruncated';

    /** GS1 DataBar Stacked: the omnidirectional symbol split over two rows. */
    case Gs1DataBarStacked = 'gs1DataBarStacked';

    /** GS1 DataBar Stacked Omnidirectional: two full-height rows, readable from any direction. */
    case Gs1DataBarStackedOmni = 'gs1DataBarStackedOmni';

    /** GS1 DataBar Limited: the GTIN variant whose first digit must be 0 or 1. */
    case Gs1DataBarLimited = 'gs1DataBarLimited';

    /** GS1 DataBar Expanded: the variable-length symbol carrying a GTIN with additional element data. */
    case Gs1DataBarExpanded = 'gs1DataBarExpanded';

    /** GS1 DataBar Expanded Stacked: rows of four segments carrying the linear symbol's bit stream. */
    case Gs1DataBarExpandedStacked = 'gs1DataBarExpandedStacked';

    /** Micro QR Code (M1 to M4): one finder pattern and a single Reed-Solomon block. */
    case MicroQr = 'microQr';

    /** Pharmacode One-Track: binary bar widths read from the right. */
    case PharmacodeOneTrack = 'pharmacodeOneTrack';

    /** Pharmacode Two-Track: base-three bar positions across an upper and a lower track. */
    case PharmacodeTwoTrack = 'pharmacodeTwoTrack';

    /** Standard 2 of 5 (Industrial 2 of 5): five bars per digit with two wide bars. */
    case Standard2Of5 = 'standard2Of5';

    /** Matrix 2 of 5: three bars per digit with two wide bars. */
    case Matrix2Of5 = 'matrix2Of5';

    /** IATA 2 of 5: the airline-industry two-of-five symbol. */
    case Iata2Of5 = 'iata2Of5';

    /** Rectangular Micro QR Code (rMQR): ISO/IEC 23941, seven to seventeen rows. */
    case Rmqr = 'rmqr';

    /** MSI Plessey: four bars and four spaces per digit, with an optional check-digit scheme. */
    case MsiPlessey = 'msiPlessey';

    /** Datalogic 2 of 5: three bars and three spaces per digit, with its own start and stop. */
    case Datalogic2Of5 = 'datalogic2Of5';

    /** COOP 2 of 5: the COOP pattern set and its own start and stop. */
    case Coop2Of5 = 'coop2Of5';

    /** Code 11 (USD-8): digits and dashes, with an optional C or C and K check digit. */
    case Code11 = 'code11';

    /** UK Plessey: hexadecimal characters with a mandatory two-digit CRC pair. */
    case Plessey = 'plessey';

    /** Telepen: full ASCII with even parity per character and a mandatory modulo-127 check character. */
    case Telepen = 'telepen';

    /** Channel Code: two to seven digits in one of six channels, with optional modulo-23 check bars. */
    case ChannelCode = 'channelCode';

    /** BC412: SEMI T1-95's 35-character industrial code with a mandatory check character. */
    case Bc412 = 'bc412';

    /** USPS PLANET: the eleven- or thirteen-digit Confirm code, POSTNET's bars inverted with the same modulo-ten check. */
    case Planet = 'planet';

    /** DAFT: a raw four-state bar stream, one bar per D, A, F or T character. */
    case Daft = 'daft';

    /** Korea Post: a six-digit postcode in the 3-of-5 position code, with its modulo-ten check digit. */
    case KoreaPost = 'koreaPost';

    /** Singapore Post 4-State: the six-digit postcode as RM4SCC, with its check character. */
    case SingaporePost = 'singaporePost';

    /** Flattermarken (collating marks): each digit places one bar one position further along a nine-position segment. */
    case Flattermarken = 'flattermarken';

    /** MicroPDF417: a compact PDF417 variant with one to four data columns and a fixed error-correction count per size. */
    case MicroPdf417 = 'microPdf417';

    /** Compact PDF417: PDF417 with the right row indicators and stop pattern omitted. */
    case CompactPdf417 = 'compactPdf417';

    /** Aztec Runes: an eleven-by-eleven Aztec symbol carrying one value from 0 to 255. */
    case AztecRunes = 'aztecRunes';

    /** Code 16K: a stacked symbology with 2 to 16 rows of 81 modules and two modulo-107 check characters. */
    case Code16K = 'code16K';

    /** Code 49: a stacked symbology with 2 to 8 rows of 81 modules and three modulo-2401 check characters. */
    case Code49 = 'code49';

    /** Han Xin Code: an 84-version matrix symbology with four error-correction levels and a 13-codeword interleave. */
    case HanXin = 'hanXin';

    /** Code One: eight square matrix versions A to H with an artifact pattern, risers and Reed-Solomon error correction. */
    case CodeOne = 'codeOne';

    /** Grid Matrix: thirteen square macro-module versions with five Reed-Solomon levels and a layer identifier. */
    case GridMatrix = 'gridMatrix';

    /** GS1 Composite: a GS1-128 linear component above a CC-A, CC-B or CC-C 2D component. */
    case Gs1Composite = 'gs1Composite';

    /** DotCode: a grid of round data dots with four optional masks and GF(113) Reed-Solomon check words. */
    case DotCode = 'dotCode';

    /** MaxiCode: a 30 by 33 grid of hexagonal modules around a bullseye, with structured carrier message modes. */
    case MaxiCode = 'maxiCode';

    /** Interleaved 2 of 5: digits encoded in pairs, one in five bars and one in five spaces, with any even length and an optional modulo-10 check digit. */
    case Interleaved2Of5 = 'interleaved2Of5';

    /** Swiss QR Code: a QR Code at error-correction level M with SIX's black-and-white Swiss cross over its centre, as the Swiss QR-bill prints it. */
    case SwissQr = 'swissQr';

    /** GS1 Data Matrix: a Data Matrix whose first codeword is FNC1 and whose variable-length fields are FNC1-terminated. */
    case Gs1DataMatrix = 'gs1DataMatrix';

    /** GS1 QR Code: a QR Code with FNC1 in the first position, carrying a GS1 element string. */
    case Gs1Qr = 'gs1Qr';
}
