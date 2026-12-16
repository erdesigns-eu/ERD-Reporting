<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ExpressionNodeKind.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ExpressionNodeKind. */
enum ExpressionNodeKind: string
{
    /** Literal expression node. */
    case Literal = 'literal';

    /** Data or report-context reference node. */
    case Reference = 'reference';

    /** Built-in function call node. */
    case Call = 'call';

    /** Unary operator node. */
    case Unary = 'unary';

    /** Binary operator node. */
    case Binary = 'binary';

    /** Conditional operator node. */
    case Conditional = 'conditional';

    /** Postfix property-access node. */
    case Member = 'member';

    /** Postfix computed-index node. */
    case Index = 'index';
}
