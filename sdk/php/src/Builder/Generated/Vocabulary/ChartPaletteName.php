<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/ChartPaletteName.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of ChartPaletteName. */
enum ChartPaletteName: string
{
    /** The engine's own six categorical hues, in the order a chart without a palette uses them. */
    case Default = 'default';

    /** Six blues, dark to light. */
    case Blue = 'blue';

    /** Six greens, dark to light. */
    case Green = 'green';

    /** Six yellows, dark to light. */
    case Yellow = 'yellow';

    /** Six oranges, dark to light. */
    case Orange = 'orange';

    /** Six reds, dark to light. */
    case Red = 'red';

    /** Six violets, dark to light. */
    case Violet = 'violet';

    /** Six steps from blue to green. */
    case BlueGreen = 'blueGreen';

    /** Six steps from green to yellow. */
    case GreenYellow = 'greenYellow';

    /** Six steps from yellow to orange. */
    case YellowOrange = 'yellowOrange';

    /** Six steps from orange to red. */
    case OrangeRed = 'orangeRed';

    /** Six steps from red to violet. */
    case RedViolet = 'redViolet';

    /** Six grays, dark to light. */
    case Grayscale = 'grayscale';
}
