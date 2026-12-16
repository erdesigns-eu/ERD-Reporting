<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PublicationKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PublicationKind. */
enum PublicationKind: string
{
    /** ISBN-13: the thirteen-digit Bookland EAN-13 whose prefix is 978 or 979. */
    case Isbn13 = 'isbn13';

    /** ISMN: the thirteen-digit EAN-13 whose registration group is 979-0 (ISO 10957). */
    case Ismn = 'ismn';

    /** ISSN: eight characters, built into an EAN-13 with the 977 prefix and a 00 publisher element. */
    case Issn = 'issn';
}
