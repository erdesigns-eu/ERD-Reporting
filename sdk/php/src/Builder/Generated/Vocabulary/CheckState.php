<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CheckState.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CheckState. */
enum CheckState: string
{
    /** Empty box. */
    case Unchecked = 'unchecked';

    /** Box with a check mark. */
    case Checked = 'checked';

    /** Box with a shaded check mark: the state cannot be determined. */
    case Indeterminate = 'indeterminate';
}
