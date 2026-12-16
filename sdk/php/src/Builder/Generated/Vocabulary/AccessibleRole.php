<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/AccessibleRole.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of AccessibleRole. */
enum AccessibleRole: string
{
    /** The default meaning for the element's kind. */
    case Default = 'default';

    /** A level one heading (a text element). */
    case Heading1 = 'heading1';

    /** A level two heading (a text element). */
    case Heading2 = 'heading2';

    /** A level three heading (a text element). */
    case Heading3 = 'heading3';

    /** A level four heading (a text element). */
    case Heading4 = 'heading4';

    /** A level five heading (a text element). */
    case Heading5 = 'heading5';

    /** A level six heading (a text element). */
    case Heading6 = 'heading6';

    /** A table. */
    case Table = 'table';

    /** The header row of a table. */
    case TableHeaderRow = 'tableHeaderRow';

    /** A header cell of a table. */
    case TableHeaderCell = 'tableHeaderCell';

    /** Decoration: left out of the document structure, so a screen reader skips it. */
    case Decorative = 'decorative';

    /** A figure that carries information: it needs a description. */
    case Figure = 'figure';

    /** A paragraph of text. */
    case Paragraph = 'paragraph';
}
