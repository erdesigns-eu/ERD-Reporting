<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/BindableProperty.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of BindableProperty. */
enum BindableProperty: string
{
    /** Ink colour (a text run, or a line/shape/path stroke). */
    case Color = 'color';

    /** Frame fill colour. */
    case Background = 'background';

    /** Font family or font-resource id. */
    case Font = 'font';

    /** Font size in points. */
    case Size = 'size';

    /** Bold weight. */
    case Bold = 'bold';

    /** Italic style. */
    case Italic = 'italic';

    /** Underline. */
    case Underline = 'underline';

    /** Strike-through. */
    case Strikethrough = 'strikethrough';

    /** Horizontal alignment. */
    case Align = 'align';

    /** Vertical alignment. */
    case VerticalAlign = 'verticalAlign';

    /** Colour of every border side. */
    case BorderColor = 'borderColor';

    /** Stroke width of every border side. */
    case BorderWidth = 'borderWidth';

    /** Stroke pattern of every border side. */
    case BorderStyle = 'borderStyle';

    /** Whether every border side is drawn. */
    case BorderVisible = 'borderVisible';

    /** The name of the style to apply (DevExpress: Iif(..., 'styleA', 'styleB')). */
    case StyleName = 'styleName';

    /** The text of the bookmark (DevExpress XRControl.Bookmark is bindable). */
    case Bookmark = 'bookmark';

    /** The link target: a URL, or the name of an element when target is _self (DevExpress XRControl.NavigateUrl is bindable). */
    case NavigateUrl = 'navigateUrl';

    /** The text a screen reader reads for the element (DevExpress XRControl.AccessibleDescription is bindable). */
    case AccessibleDescription = 'accessibleDescription';
}
