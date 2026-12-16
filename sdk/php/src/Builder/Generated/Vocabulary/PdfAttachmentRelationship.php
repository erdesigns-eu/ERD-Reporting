<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/PdfAttachmentRelationship.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of PdfAttachmentRelationship. */
enum PdfAttachmentRelationship: string
{
    /** The embedded file is the source material of the document (`/Source`). */
    case Source = 'source';

    /** The embedded file is data the document presents, such as a Factur-X XML (`/Data`). */
    case Data = 'data';

    /** The embedded file is an alternative representation of the document (`/Alternative`). */
    case Alternative = 'alternative';

    /** The embedded file supplements the document (`/Supplement`). */
    case Supplement = 'supplement';

    /** The embedded file is an encrypted payload (PDF 2.0 `/EncryptedPayload`); PDF/A-4 and later only. */
    case EncryptedPayload = 'encryptedPayload';

    /** The embedded file is form data (PDF 2.0 `/FormData`); PDF/A-4 and later only. */
    case FormData = 'formData';

    /** The embedded file is a schema for the document (PDF 2.0 `/Schema`); PDF/A-4 and later only. */
    case Schema = 'schema';

    /** The relationship is not stated (`/Unspecified`). */
    case Unspecified = 'unspecified';
}
