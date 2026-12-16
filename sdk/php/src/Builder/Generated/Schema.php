<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Schema.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** The report template model: every object, variant and member, as data the builder validates against. */
final class Schema
{
    /** The namespace the vocabulary enums live in. */
    public const VOCABULARY_NAMESPACE = 'ERDesigns\\ReportClient\\Builder\\Generated\\Vocabulary\\';

    /** The name of the template root object. */
    public const ROOT = 'Template';

    /**
     * Every object by name. A discriminated object lists its `variants` (kind value to schema
     * name); a plain object or a variant lists its `members`.
     */
    public const OBJECTS = [
        'Template' => [
            'members' => [
                'format' => [
                    'type' => 'const',
                    'required' => true,
                    'value' => 'erd-report-template',
                ],
                'templateVersion' => [
                    'type' => 'const',
                    'required' => true,
                    'value' => 1,
                ],
                'metadata' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Metadata',
                ],
                'target' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Target',
                ],
                'dataSchema' => [
                    'type' => 'opaque',
                    'required' => false,
                ],
                'defaults' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Defaults',
                ],
                'designer' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Designer',
                ],
                'assets' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Asset',
                ],
                'fonts' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Font',
                ],
                'watermarks' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Watermark',
                ],
                'styleSheet' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Style',
                ],
                'formattingRuleSheet' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRule',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'parameters' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Parameter',
                ],
                'calculatedFields' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'CalculatedField',
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkDuplicateSuppress' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'exportOptions' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'ExportOptions',
                ],
                'pages' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Page',
                ],
            ],
        ],
        'Metadata' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'name' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'description' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'Target' => [
            'discriminator' => 'kind',
            'vocabulary' => 'TargetKind',
            'variants' => [
                'paper' => 'ReportPaperTarget',
                'label' => 'ReportLabelTarget',
                'receipt' => 'ReportReceiptTarget',
            ],
        ],
        'ReportPaperTarget' => [
            'members' => [],
        ],
        'ReportLabelTarget' => [
            'members' => [
                'language' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'LabelLanguage',
                ],
                'density' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'darkness' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bitmapInk' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'BitmapInk',
                ],
                'mediaTracking' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'MediaTracking',
                ],
                'media' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Media',
                ],
            ],
        ],
        'ReportReceiptTarget' => [
            'members' => [
                'density' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'receiptLanguage' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'ReceiptLanguage',
                ],
                'paperWidth' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'ReceiptPaperWidth',
                ],
                'cut' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ReceiptCut',
                ],
                'feedBeforeCut' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'cutCommand' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ReceiptCutCommand',
                ],
                'maxLengthMm' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'nativeBarcode' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'rasterBlockRows' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 65535,
                ],
                'codePage' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ReceiptCodePage',
                ],
            ],
        ],
        'Media' => [
            'members' => [
                'sku' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'width' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'gap' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'blackMark' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'Defaults' => [
            'members' => [
                'locale' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'timeZone' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'currency' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'Designer' => [
            'members' => [
                'showGrid' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'snapToGrid' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'gridSize' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'Asset' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'source' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'mediaType' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'checksum' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'Page' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'width' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'paperKind' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PaperKind',
                ],
                'landscape' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'margins' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Margins',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'bands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
                'guides' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Guide',
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
            ],
        ],
        'Margins' => [
            'members' => [
                'top' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'right' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bottom' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'left' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'Element' => [
            'discriminator' => 'kind',
            'vocabulary' => 'ElementKind',
            'variants' => [
                'text' => 'ReportTextElement',
                'richText' => 'ReportRichTextElement',
                'image' => 'ReportImageElement',
                'shape' => 'ReportShapeElement',
                'line' => 'ReportLineElement',
                'path' => 'ReportPathElement',
                'group' => 'ReportGroupElement',
                'table' => 'ReportTableElement',
                'chart' => 'ReportChartElement',
                'barcode' => 'ReportBarcodeElement',
                'pageNumber' => 'ReportPageNumberElement',
                'pageCount' => 'ReportPageCountElement',
                'note' => 'ReportNoteElement',
                'subreport' => 'ReportSubreportElement',
                'crossBandLine' => 'ReportCrossBandLineElement',
                'crossBandBox' => 'ReportCrossBandBoxElement',
                'checkbox' => 'ReportCheckboxElement',
                'pageBreak' => 'ReportPageBreakElement',
                'tableOfContents' => 'ReportTableOfContentsElement',
                'crossTab' => 'ReportCrossTabElement',
                'sparkline' => 'ReportSparklineElement',
                'characterComb' => 'ReportCharacterCombElement',
                'zipCode' => 'ReportZipCodeElement',
                'pdfContent' => 'ReportPdfContentElement',
                'pdfSignature' => 'ReportPdfSignatureElement',
                'model3d' => 'ReportModel3dElement',
            ],
        ],
        'ReportTextElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'underline' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'strikethrough' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'textDirection' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextDirection',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'lineSpacing' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'wrap' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'maxLines' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'trimming' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextTrimming',
                ],
                'textFit' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextFit',
                ],
                'minSize' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'format' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'xlsxFormat' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'nullValueText' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'summary' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Summary',
                ],
                'processDuplicates' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesMode',
                ],
                'processDuplicatesTarget' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesTarget',
                ],
                'tag' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'canGrow' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'canShrink' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'autoWidth' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ReportRichTextElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'spans' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Span',
                ],
                'textDirection' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextDirection',
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'lineSpacing' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'wrap' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'maxLines' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'trimming' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextTrimming',
                ],
                'textFit' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextFit',
                ],
                'minSize' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'processDuplicates' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesMode',
                ],
                'processDuplicatesTarget' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesTarget',
                ],
                'tag' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'canGrow' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'canShrink' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
            ],
        ],
        'ReportImageElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'assetId' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'fit' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ImageFit',
                ],
                'anchor' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ImageAnchor',
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'processDuplicates' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesMode',
                ],
                'processDuplicatesTarget' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesTarget',
                ],
                'tag' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
            ],
        ],
        'ReportShapeElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'shape' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'ShapeKind',
                ],
                'thickness' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'style' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'StrokeStyle',
                ],
                'fill' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'sides' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 3,
                    'max' => 64,
                ],
                'arrowHeight' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'arrowWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'tipLength' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'tailLength' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'horizontalLineWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'verticalLineWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'starPoints' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 3,
                    'max' => 64,
                ],
                'concavity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'fillet' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'ReportLineElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'direction' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'LineDirection',
                ],
                'thickness' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'style' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'StrokeStyle',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
            ],
        ],
        'ReportPathElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'thickness' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'style' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'StrokeStyle',
                ],
                'pathData' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'fill' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'fillRule' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'FillRule',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
            ],
        ],
        'ReportGroupElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'children' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'canGrow' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'canShrink' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
            ],
        ],
        'ReportTableElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'oddStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'evenStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'columns' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Column',
                ],
                'cellPadding' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'filter' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'sortFields' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'SortField',
                ],
                'canGrow' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'canShrink' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'rowHeight' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'repeatHeader' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'headerRows' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'TableRow',
                ],
                'totalRows' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'TableRow',
                ],
            ],
        ],
        'ReportChartElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'chartKind' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'ChartKind',
                ],
                'series' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Series',
                ],
                'legendPosition' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'LegendPosition',
                ],
                'legendAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'LegendAlign',
                ],
                'legendBorder' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'legendGap' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'legendPadding' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'legendOverflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'LegendOverflow',
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'filter' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'sortFields' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'SortField',
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'titles' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ChartTitle',
                ],
                'categoryAxis' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'ChartAxis',
                ],
                'valueAxis' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'ChartAxis',
                ],
                'palette' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'PaletteEntry',
                ],
                'seriesBy' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'seriesTemplate' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'SeriesTemplate',
                ],
                'seriesSorting' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'SortOrder',
                ],
                'paletteName' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ChartPaletteName',
                ],
            ],
        ],
        'ReportBarcodeElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'anchor' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ImageAnchor',
                ],
                'barcodeKind' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'BarcodeKind',
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'processDuplicates' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesMode',
                ],
                'processDuplicatesTarget' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesTarget',
                ],
                'tag' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'showText' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'moduleWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'qrErrorCorrection' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'QrErrorCorrection',
                ],
                'checkDigit' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CheckDigit',
                ],
                'fullAscii' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'payment' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Payment',
                ],
                'composite' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Composite',
                ],
                'pzn' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Pzn',
                ],
                'vin' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Vin',
                ],
                'publication' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Publication',
                ],
                'identcode' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Identcode',
                ],
                'leitcode' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Leitcode',
                ],
                'sscc' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Sscc',
                ],
                'cepnet' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Cepnet',
                ],
                'hibc' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Hibc',
                ],
                'gs1DigitalLink' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Gs1DigitalLink',
                ],
                'postpac' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Postpac',
                ],
                'swissQrBill' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'SwissQrBill',
                ],
            ],
        ],
        'ReportPageNumberElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'underline' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'strikethrough' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'textDirection' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextDirection',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'lineSpacing' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'wrap' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'maxLines' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'trimming' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextTrimming',
                ],
                'textFit' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextFit',
                ],
                'minSize' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'autoWidth' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'startPageNumber' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'runningBand' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
            ],
        ],
        'ReportPageCountElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'underline' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'strikethrough' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'textDirection' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextDirection',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'lineSpacing' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'wrap' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'maxLines' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'trimming' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextTrimming',
                ],
                'textFit' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextFit',
                ],
                'minSize' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'autoWidth' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'startPageNumber' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'runningBand' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
            ],
        ],
        'ReportNoteElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
            ],
        ],
        'ReportSubreportElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'canGrow' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'canShrink' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'reportRef' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'parameters' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ParameterBinding',
                ],
                'generateOwnPages' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ReportCrossBandLineElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'thickness' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'style' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'StrokeStyle',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'startBand' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'endBand' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'startOffset' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'endOffset' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'ReportCrossBandBoxElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'thickness' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'style' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'StrokeStyle',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'startBand' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'endBand' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'startOffset' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'endOffset' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'ReportCheckboxElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'text' => [
                    'type' => 'text',
                    'required' => false,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'underline' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'strikethrough' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'textDirection' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextDirection',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'checkState' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CheckState',
                ],
                'captionExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'glyphStyle' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'GlyphStyle',
                ],
                'glyphAlignment' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'GlyphAlignment',
                ],
                'glyphSize' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Size',
                ],
                'customGlyphs' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'CheckboxGlyphs',
                ],
            ],
        ],
        'ReportPageBreakElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
            ],
        ],
        'ReportTableOfContentsElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'tocTitle' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'TocTitle',
                ],
                'levelDefault' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'TocLevel',
                ],
                'levels' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'TocLevel',
                ],
                'maxNestingLevel' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
            ],
        ],
        'ReportCrossTabElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'cellPadding' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'filter' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'rowHeight' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'rowFields' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'CrossTabField',
                ],
                'columnFields' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'CrossTabField',
                ],
                'dataFields' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'CrossTabDataField',
                ],
                'crossTabLayout' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'CrossTabLayout',
                ],
                'crossTabPrint' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'CrossTabPrint',
                ],
                'showRowTotals' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'showColumnTotals' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'showRowGrandTotals' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'showColumnGrandTotals' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'totalText' => [
                    'type' => 'text',
                    'required' => false,
                ],
                'grandTotalText' => [
                    'type' => 'text',
                    'required' => false,
                ],
                'rowHeaderWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'columnWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'columnAutoWidth' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabAutoWidth',
                ],
                'headerAreaStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'dataAreaStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'totalAreaStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
            ],
        ],
        'ReportSparklineElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'filter' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'sortFields' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'SortField',
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'sparkline' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Sparkline',
                ],
                'valueExpression' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'ReportCharacterCombElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'text' => [
                    'type' => 'text',
                    'required' => false,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'underline' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'strikethrough' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'format' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'xlsxFormat' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'nullValueText' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'canGrow' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'canShrink' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'autoWidth' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'cellSizeMode' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CombSizeMode',
                ],
                'cellWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'cellHeight' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'cellHorizontalSpacing' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'cellVerticalSpacing' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'ReportZipCodeElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'text' => [
                    'type' => 'text',
                    'required' => false,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'segmentWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'ReportPdfContentElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'assetId' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'anchor' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ImageAnchor',
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'pageRange' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'embed' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ReportPdfSignatureElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'cornerRadius' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
                'signatureOptions' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'SignatureOptions',
                ],
            ],
        ],
        'ReportModel3dElement' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'frame' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Frame',
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'zIndex' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 0,
                    'max' => 4294967295,
                ],
                'locked' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'overflow' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'OverflowBehavior',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'name' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'accessibleRole' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'AccessibleRole',
                ],
                'assetId' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'posterAssetId' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'anchorVertical' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAnchor',
                ],
                'anchorHorizontal' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HorizontalAnchor',
                ],
            ],
        ],
        'Frame' => [
            'members' => [
                'x' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'y' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'width' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'rotation' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'Border' => [
            'members' => [
                'style' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'BorderStyle',
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'width' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'visible' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'Span' => [
            'members' => [
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'underline' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'strikethrough' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'Column' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'header' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'value' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'width' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'format' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'xlsxFormat' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'nullValueText' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'summary' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Summary',
                ],
                'processDuplicates' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesMode',
                ],
                'processDuplicatesTarget' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ProcessDuplicatesTarget',
                ],
                'tag' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'navigateUrl' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'target' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmark' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'bookmarkParent' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'Series' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'type' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'SeriesType',
                ],
                'name' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'category' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'value' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
            ],
        ],
        'Band' => [
            'discriminator' => 'kind',
            'vocabulary' => 'BandKind',
            'variants' => [
                'reportHeader' => 'ReportReportHeaderBand',
                'reportFooter' => 'ReportReportFooterBand',
                'pageHeader' => 'ReportPageHeaderBand',
                'pageFooter' => 'ReportPageFooterBand',
                'groupHeader' => 'ReportGroupHeaderBand',
                'groupFooter' => 'ReportGroupFooterBand',
                'detail' => 'ReportDetailBand',
                'detailReport' => 'ReportDetailReportBand',
                'subBand' => 'ReportSubBandBand',
                'verticalHeader' => 'ReportVerticalHeaderBand',
                'verticalDetail' => 'ReportVerticalDetailBand',
                'verticalTotal' => 'ReportVerticalTotalBand',
            ],
        ],
        'ReportReportHeaderBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
            ],
        ],
        'ReportReportFooterBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'printAtBottom' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
            ],
        ],
        'ReportPageHeaderBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'printOn' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PrintOnPages',
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
                'printAcrossBands' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ReportPageFooterBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'printOn' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PrintOnPages',
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
            ],
        ],
        'ReportGroupHeaderBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'groupSortOrder' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'SortOrder',
                ],
                'groupSortingSummary' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'GroupSortingSummary',
                ],
                'repeatEveryPage' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
                'printAcrossBands' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ReportGroupFooterBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'repeatEveryPage' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'printAtBottom' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithPrevious' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
            ],
        ],
        'ReportDetailBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'oddStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'evenStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'filter' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'sortFields' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'SortField',
                ],
                'multiColumn' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'MultiColumn',
                ],
                'fillEmptySpace' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogetherWithDetailReports' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
            ],
        ],
        'ReportDetailReportBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'bands' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Band',
                ],
                'printOnEmptyDataSource' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
            ],
        ],
        'ReportSubBandBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'pageBreakBefore' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfter' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepTogether' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'keepWithNext' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakBeforeExceptFirst' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBreakAfterExceptLast' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'printAcrossBands' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ReportVerticalHeaderBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'repeatEveryPage' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
                'width' => [
                    'type' => 'number',
                    'required' => true,
                ],
            ],
        ],
        'ReportVerticalDetailBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'oddStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'evenStyleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'filter' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'sortFields' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'SortField',
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
                'width' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'bandLayout' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalBandLayout',
                ],
                'rightToLeft' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ReportVerticalTotalBand' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'groupExpression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'visibleWhen' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'stylePriority' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'StylePriority',
                ],
                'expressionBindings' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'ExpressionBinding',
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
                'elements' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'Element',
                ],
                'accessibleDescription' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'subBands' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'Band',
                ],
                'width' => [
                    'type' => 'number',
                    'required' => true,
                ],
            ],
        ],
        'Guide' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'orientation' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'GuideOrientation',
                ],
                'offset' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'band' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
            ],
        ],
        'Font' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'families' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'Padding' => [
            'members' => [
                'top' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'right' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bottom' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'left' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'Watermark' => [
            'discriminator' => 'kind',
            'vocabulary' => 'WatermarkKind',
            'variants' => [
                'text' => 'ReportTextWatermark',
                'image' => 'ReportImageWatermark',
            ],
        ],
        'ReportTextWatermark' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'pages' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'position' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'WatermarkPosition',
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'text' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'angle' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'textDirection' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextDirection',
                ],
            ],
        ],
        'ReportImageWatermark' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'pages' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'position' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'WatermarkPosition',
                ],
                'opacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'assetId' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'tiling' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'fit' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ImageFit',
                ],
                'anchor' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ImageAnchor',
                ],
            ],
        ],
        'Style' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'underline' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'strikethrough' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
            ],
        ],
        'StylePriority' => [
            'members' => [
                'useColor' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'useBackground' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'useFont' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'usePadding' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'useAlign' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'useBorders' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'useBorderColor' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'useBorderWidth' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'useBorderStyle' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ExpressionBinding' => [
            'members' => [
                'property' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'BindableProperty',
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'FormattingRule' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'condition' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'formatting' => [
                    'type' => 'object',
                    'required' => true,
                    'ref' => 'Formatting',
                ],
            ],
        ],
        'Formatting' => [
            'members' => [
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'underline' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'strikethrough' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'verticalAlign' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'VerticalAlign',
                ],
                'border' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderTop' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderRight' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderBottom' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'borderLeft' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Border',
                ],
                'visible' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'FormattingRuleRef' => [
            'members' => [
                'rule' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
            ],
        ],
        'SortField' => [
            'members' => [
                'expression' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'sortOrder' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'SortOrder',
                ],
            ],
        ],
        'GroupSortingSummary' => [
            'members' => [
                'expression' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'function' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'SortingSummaryFunction',
                ],
                'ignoreNullValues' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'sortOrder' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'SortOrder',
                ],
            ],
        ],
        'Summary' => [
            'members' => [
                'running' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'SummaryRunning',
                ],
                'ignoreNullValues' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'Parameter' => [
            'members' => [
                'name' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'type' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'ParameterType',
                ],
                'defaultValue' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'allowNull' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'description' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'CalculatedField' => [
            'members' => [
                'name' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'dataSource' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'ParameterBinding' => [
            'members' => [
                'name' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'MultiColumn' => [
            'members' => [
                'mode' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'MultiColumnMode',
                ],
                'columnCount' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 2,
                    'max' => 4294967295,
                ],
                'columnWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'columnSpacing' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'layout' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ColumnLayout',
                ],
            ],
        ],
        'Size' => [
            'members' => [
                'width' => [
                    'type' => 'number',
                    'required' => true,
                ],
                'height' => [
                    'type' => 'number',
                    'required' => true,
                ],
            ],
        ],
        'CheckboxGlyphs' => [
            'members' => [
                'checked' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'unchecked' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'indeterminate' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
            ],
        ],
        'TocLevel' => [
            'members' => [
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'height' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'indent' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'leaderSymbol' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'TocTitle' => [
            'members' => [
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'background' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'padding' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Padding',
                ],
                'height' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'CrossTabField' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'header' => [
                    'type' => 'text',
                    'required' => false,
                ],
                'sortOrder' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'SortOrder',
                ],
                'groupInterval' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabGroupInterval',
                ],
                'groupIntervalRange' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'sortBySummary' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'CrossTabSortBySummary',
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
            ],
        ],
        'CrossTabDataField' => [
            'members' => [
                'id' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'header' => [
                    'type' => 'text',
                    'required' => false,
                ],
                'summaryType' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabSummaryType',
                ],
                'summaryDisplay' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabSummaryDisplay',
                ],
                'format' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'nullValueText' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'formattingRules' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'FormattingRuleRef',
                ],
            ],
        ],
        'CrossTabSortBySummary' => [
            'members' => [
                'dataField' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'sortOrder' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'SortOrder',
                ],
            ],
        ],
        'CrossTabLayout' => [
            'members' => [
                'columnTotalHeaderPosition' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabTotalHeaderPosition',
                ],
                'rowTotalHeaderPosition' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabTotalHeaderPosition',
                ],
                'columnTotalsPosition' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabTotalsPosition',
                ],
                'rowTotalsPosition' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabTotalsPosition',
                ],
                'cornerHeaderDisplayMode' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabCornerHeader',
                ],
                'dataFieldLayout' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabDataFieldLayout',
                ],
                'hierarchicalRowLayout' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'CrossTabPrint' => [
            'members' => [
                'printLayout' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'CrossTabPrintLayout',
                ],
                'acrossThenDownOffset' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'printTotalsForSingleValues' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'repeatRowHeaders' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'repeatColumnHeaders' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'Sparkline' => [
            'discriminator' => 'kind',
            'vocabulary' => 'SparklineKind',
            'variants' => [
                'line' => 'ReportLineSparkline',
                'area' => 'ReportAreaSparkline',
                'bar' => 'ReportBarSparkline',
                'winLoss' => 'ReportWinLossSparkline',
            ],
        ],
        'ReportLineSparkline' => [
            'members' => [
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'highlightStartPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightEndPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightMinPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightMaxPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightNegativePoints' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'startPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'endPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'minPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'maxPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'negativePointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'rangeMin' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'rangeMax' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'lineWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'markerSize' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'ReportAreaSparkline' => [
            'members' => [
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'highlightStartPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightEndPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightMinPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightMaxPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightNegativePoints' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'startPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'endPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'minPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'maxPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'negativePointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'rangeMin' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'rangeMax' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'lineWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'markerSize' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'areaOpacity' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'ReportBarSparkline' => [
            'members' => [
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'highlightStartPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightEndPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightMinPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightMaxPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightNegativePoints' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'startPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'endPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'minPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'maxPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'negativePointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'rangeMin' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'rangeMax' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'barDistance' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'ReportWinLossSparkline' => [
            'members' => [
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'highlightStartPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightEndPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightMinPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightMaxPoint' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'highlightNegativePoints' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'startPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'endPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'minPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'maxPointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'negativePointColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'rangeMin' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'rangeMax' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'barDistance' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'TableRow' => [
            'members' => [
                'height' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
                'cells' => [
                    'type' => 'array',
                    'required' => true,
                    'ref' => 'TableCell',
                ],
            ],
        ],
        'TableCell' => [
            'members' => [
                'text' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'columnSpan' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'rowSpan' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'align' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TextAlign',
                ],
                'format' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'styleName' => [
                    'type' => 'identifier',
                    'required' => false,
                ],
            ],
        ],
        'ChartTitle' => [
            'members' => [
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'dock' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ChartDock',
                ],
                'alignment' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ChartTitleAlignment',
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'indent' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'maxLines' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'visible' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ChartAxis' => [
            'members' => [
                'title' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'AxisTitle',
                ],
                'range' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'AxisRange',
                ],
                'gridLines' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'GridLines',
                ],
            ],
        ],
        'AxisTitle' => [
            'members' => [
                'text' => [
                    'type' => 'text',
                    'required' => true,
                ],
                'expression' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'alignment' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'ChartTitleAlignment',
                ],
                'font' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'size' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'bold' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'italic' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'maxLines' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'visible' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'AxisRange' => [
            'members' => [
                'min' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'max' => [
                    'type' => 'number',
                    'required' => false,
                ],
            ],
        ],
        'GridLines' => [
            'members' => [
                'visible' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'color' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'style' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'StrokeStyle',
                ],
                'minorVisible' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'minorColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'minorStyle' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'StrokeStyle',
                ],
                'minorCount' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 9,
                ],
            ],
        ],
        'PaletteEntry' => [
            'members' => [
                'color' => [
                    'type' => 'color',
                    'required' => true,
                ],
            ],
        ],
        'SeriesTemplate' => [
            'members' => [
                'type' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'SeriesType',
                ],
                'category' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'value' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'namePrefix' => [
                    'type' => 'text',
                    'required' => false,
                ],
                'namePostfix' => [
                    'type' => 'text',
                    'required' => false,
                ],
            ],
        ],
        'SignatureOptions' => [
            'members' => [
                'displayDocumentSignature' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'imageDisplayMode' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PdfSignatureImage',
                ],
                'showCaptions' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'showCertificateName' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'showDistinguishedName' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'showLocation' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'showSignatureDate' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'showSignatureReason' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'ExportOptions' => [
            'members' => [
                'pdf' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'PdfExportOptions',
                ],
                'docx' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'DocxExportOptions',
                ],
                'xlsx' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'XlsxExportOptions',
                ],
                'html' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'HtmlExportOptions',
                ],
                'peppol' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'PeppolExportOptions',
                ],
                'facturX' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'FacturXExportOptions',
                ],
                'iso20022' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'Iso20022ExportOptions',
                ],
                'tabular' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'TabularExportOptions',
                ],
            ],
        ],
        'PdfExportOptions' => [
            'members' => [
                'title' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'author' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'subject' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'keywords' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'application' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'producer' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'exportBookmarks' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pdfACompatibility' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PdfACompatibility',
                ],
                'pdfUACompatibility' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PdfUACompatibility',
                ],
                'pdfTransparencyHandling' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PdfTransparencyHandling',
                ],
                'pdfAttachments' => [
                    'type' => 'array',
                    'required' => false,
                    'ref' => 'PdfAttachment',
                ],
                'imageQuality' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PdfJpegImageQuality',
                ],
                'convertImagesToJpeg' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'rasterizationResolution' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 4294967295,
                ],
                'pageRange' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'DocxExportOptions' => [
            'members' => [
                'title' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'author' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'subject' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'keywords' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'category' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'comments' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'XlsxExportOptions' => [
            'members' => [
                'exportMode' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'XlsxExportMode',
                ],
                'textExportMode' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'XlsxTextExportMode',
                ],
                'rawDataMode' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'sheetName' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'showGridLines' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageRange' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'exportHyperlinks' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'rightToLeftDocument' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'title' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'author' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'subject' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'keywords' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'category' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'comments' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'HtmlExportOptions' => [
            'members' => [
                'mode' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'HtmlExportMode',
                ],
                'pageRange' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'exportHyperlinks' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'exportBookmarks' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pageBorderColor' => [
                    'type' => 'color',
                    'required' => false,
                ],
                'pageBorderWidth' => [
                    'type' => 'number',
                    'required' => false,
                ],
                'classPrefix' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'title' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'author' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'keywords' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'description' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'Payment' => [
            'members' => [
                'kind' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'PaymentQrKind',
                ],
                'version' => [
                    'type' => 'integer',
                    'required' => false,
                    'min' => 1,
                    'max' => 2,
                ],
                'beneficiary' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'iban' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'bic' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'amount' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'purpose' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'reference' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'remittance' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'information' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'Composite' => [
            'members' => [
                'kind' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'CompositeKind',
                ],
                'payload' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'Vin' => [
            'members' => [
                'number' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'requireCheckDigit' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'Publication' => [
            'members' => [
                'kind' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'PublicationKind',
                ],
                'number' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'Identcode' => [
            'members' => [
                'number' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'Leitcode' => [
            'members' => [
                'number' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'Sscc' => [
            'members' => [
                'number' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'Cepnet' => [
            'members' => [
                'number' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'Hibc' => [
            'members' => [
                'lic' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'pcn' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'unitOfMeasure' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'Gs1DigitalLink' => [
            'members' => [
                'baseUrl' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'elementString' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'primaryKey' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'Gs1PrimaryKey',
                ],
            ],
        ],
        'Postpac' => [
            'members' => [
                'frankingLicence' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'itemNumber' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
        'SwissQrBill' => [
            'members' => [
                'iban' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'creditorName' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'creditorStreet' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'creditorBuildingNumber' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'creditorPostalCode' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'creditorTown' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'creditorCountry' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'amount' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'currency' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'referenceType' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'SwissQrReferenceType',
                ],
                'reference' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'unstructuredMessage' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'billingInformation' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'debtorName' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'debtorStreet' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'debtorBuildingNumber' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'debtorPostalCode' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'debtorTown' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'debtorCountry' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'alternativeProcedure1' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'alternativeProcedure2' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'PeppolExportOptions' => [
            'members' => [
                'source' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PeppolSource',
                ],
                'mapping' => [
                    'type' => 'opaque',
                    'required' => false,
                ],
                'profile' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'customization' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'PeppolCustomization',
                ],
                'embedPdf' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'attachment' => [
                    'type' => 'object',
                    'required' => false,
                    'ref' => 'PeppolAttachment',
                ],
            ],
        ],
        'PeppolAttachment' => [
            'members' => [
                'filename' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'description' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'TabularExportOptions' => [
            'members' => [
                'table' => [
                    'type' => 'identifier',
                    'required' => true,
                ],
                'header' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'totals' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'nullText' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'lineEnding' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TabularLineEnding',
                ],
                'quote' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'TabularQuote',
                ],
                'bom' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'formulaGuard' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'typedValues' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
                'pretty' => [
                    'type' => 'boolean',
                    'required' => false,
                ],
            ],
        ],
        'FacturXExportOptions' => [
            'members' => [
                'source' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'FacturXSource',
                ],
                'mapping' => [
                    'type' => 'opaque',
                    'required' => false,
                ],
                'profile' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'FacturXProfile',
                ],
                'ciiProfile' => [
                    'type' => 'vocabulary',
                    'required' => false,
                    'vocabulary' => 'FacturXCiiProfile',
                ],
                'projectName' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'PdfAttachment' => [
            'members' => [
                'resourceKey' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'filename' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'mediaType' => [
                    'type' => 'string',
                    'required' => true,
                ],
                'relationship' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'PdfAttachmentRelationship',
                ],
                'description' => [
                    'type' => 'string',
                    'required' => false,
                ],
                'schema' => [
                    'type' => 'string',
                    'required' => false,
                ],
            ],
        ],
        'Iso20022ExportOptions' => [
            'members' => [
                'message' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'Iso20022Message',
                ],
                'mapping' => [
                    'type' => 'opaque',
                    'required' => true,
                ],
            ],
        ],
        'Pzn' => [
            'members' => [
                'kind' => [
                    'type' => 'vocabulary',
                    'required' => true,
                    'vocabulary' => 'PznKind',
                ],
                'number' => [
                    'type' => 'string',
                    'required' => true,
                ],
            ],
        ],
    ];

    /** The blocks a report is composed of, and where each holds other blocks. */
    public const BLOCKS = [
        'Page' => [
            'idPrefix' => 'page',
            'children' => [
                [
                    'member' => 'elements',
                    'child' => 'Element',
                ],
                [
                    'member' => 'bands',
                    'child' => 'Band',
                ],
            ],
        ],
        'Band' => [
            'idPrefix' => 'kind',
            'children' => [
                [
                    'member' => 'elements',
                    'child' => 'Element',
                ],
                [
                    'member' => 'bands',
                    'child' => 'Band',
                ],
                [
                    'member' => 'subBands',
                    'child' => 'Band',
                ],
            ],
        ],
        'Element' => [
            'idPrefix' => 'kind',
            'children' => [
                [
                    'member' => 'children',
                    'child' => 'Element',
                ],
            ],
        ],
    ];

    /** The members of the template root whose value is fixed; `Report::define` writes them. */
    public const TEMPLATE_CONSTANTS = [
        'format' => 'erd-report-template',
        'templateVersion' => 1,
    ];
}
