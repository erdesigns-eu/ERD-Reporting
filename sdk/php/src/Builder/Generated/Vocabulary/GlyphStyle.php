<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/GlyphStyle.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of GlyphStyle. */
enum GlyphStyle: string
{
    /** Plain square box. */
    case StandardBox1 = 'standardBox1';

    /** Square box with a heavier frame. */
    case StandardBox2 = 'standardBox2';

    /** Box with a tick for checked and a cross for unchecked. */
    case YesNoBox = 'yesNoBox';

    /** Filled box with a tick or a cross. */
    case YesNoSolidBox = 'yesNoSolidBox';

    /** A tick for checked and a cross for unchecked, without a box. */
    case YesNo = 'yesNo';

    /** Round button with a dot when checked. */
    case RadioButton = 'radioButton';

    /** A smiling face for checked, a neutral face for unchecked. */
    case Smiley = 'smiley';

    /** Thumb up for checked, thumb down for unchecked. */
    case Thumb = 'thumb';

    /** A switch: knob right when checked, left when unchecked. */
    case Toggle = 'toggle';

    /** A filled star for checked, an outlined star for unchecked. */
    case Star = 'star';

    /** A filled heart for checked, an outlined heart for unchecked. */
    case Heart = 'heart';
}
