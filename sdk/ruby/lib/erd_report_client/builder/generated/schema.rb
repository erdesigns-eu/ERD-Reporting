# frozen_string_literal: true

# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: ruby), output schema.rb.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

module ERDesigns
  module ReportClient
    module Builder
      # The report template model: every object, variant and member, as data the builder validates against.
      module Schema
        # The name of the template root object.
        ROOT = 'Template'

        # Every object by name. A discriminated object lists its 'variants' (kind value to schema name);
        # a plain object or a variant lists its 'members' and the snake_case 'keys' that name them.
        OBJECTS = Freezer.copy({
          'Template' => {
            'keys' => {
              'format' => 'format',
              'template_version' => 'templateVersion',
              'metadata' => 'metadata',
              'target' => 'target',
              'data_schema' => 'dataSchema',
              'defaults' => 'defaults',
              'designer' => 'designer',
              'assets' => 'assets',
              'fonts' => 'fonts',
              'watermarks' => 'watermarks',
              'style_sheet' => 'styleSheet',
              'formatting_rule_sheet' => 'formattingRuleSheet',
              'formatting_rules' => 'formattingRules',
              'parameters' => 'parameters',
              'calculated_fields' => 'calculatedFields',
              'bookmark' => 'bookmark',
              'bookmark_duplicate_suppress' => 'bookmarkDuplicateSuppress',
              'export_options' => 'exportOptions',
              'pages' => 'pages',
            },
            'members' => {
              'format' => {
                'type' => 'const',
                'required' => true,
                'value' => 'erd-report-template',
              },
              'templateVersion' => {
                'type' => 'const',
                'required' => true,
                'value' => 1,
              },
              'metadata' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Metadata',
              },
              'target' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Target',
              },
              'dataSchema' => {
                'type' => 'opaque',
                'required' => false,
              },
              'defaults' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Defaults',
              },
              'designer' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Designer',
              },
              'assets' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Asset',
              },
              'fonts' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Font',
              },
              'watermarks' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Watermark',
              },
              'styleSheet' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Style',
              },
              'formattingRuleSheet' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRule',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'parameters' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Parameter',
              },
              'calculatedFields' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'CalculatedField',
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkDuplicateSuppress' => {
                'type' => 'boolean',
                'required' => false,
              },
              'exportOptions' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'ExportOptions',
              },
              'pages' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Page',
              },
            },
          },
          'Metadata' => {
            'keys' => {
              'id' => 'id',
              'name' => 'name',
              'description' => 'description',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'name' => {
                'type' => 'string',
                'required' => true,
              },
              'description' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'Target' => {
            'discriminator' => 'kind',
            'vocabulary' => 'TargetKind',
            'variants' => {
              'paper' => 'ReportPaperTarget',
              'label' => 'ReportLabelTarget',
              'receipt' => 'ReportReceiptTarget',
            },
          },
          'ReportPaperTarget' => {
            'keys' => {},
            'members' => {},
          },
          'ReportLabelTarget' => {
            'keys' => {
              'language' => 'language',
              'density' => 'density',
              'darkness' => 'darkness',
              'bitmap_ink' => 'bitmapInk',
              'media_tracking' => 'mediaTracking',
              'media' => 'media',
            },
            'members' => {
              'language' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'LabelLanguage',
              },
              'density' => {
                'type' => 'number',
                'required' => false,
              },
              'darkness' => {
                'type' => 'number',
                'required' => false,
              },
              'bitmapInk' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'BitmapInk',
              },
              'mediaTracking' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'MediaTracking',
              },
              'media' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Media',
              },
            },
          },
          'ReportReceiptTarget' => {
            'keys' => {
              'density' => 'density',
              'receipt_language' => 'receiptLanguage',
              'paper_width' => 'paperWidth',
              'cut' => 'cut',
              'feed_before_cut' => 'feedBeforeCut',
              'cut_command' => 'cutCommand',
              'max_length_mm' => 'maxLengthMm',
              'native_barcode' => 'nativeBarcode',
              'raster_block_rows' => 'rasterBlockRows',
              'code_page' => 'codePage',
            },
            'members' => {
              'density' => {
                'type' => 'number',
                'required' => true,
              },
              'receiptLanguage' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'ReceiptLanguage',
              },
              'paperWidth' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'ReceiptPaperWidth',
              },
              'cut' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ReceiptCut',
              },
              'feedBeforeCut' => {
                'type' => 'number',
                'required' => false,
              },
              'cutCommand' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ReceiptCutCommand',
              },
              'maxLengthMm' => {
                'type' => 'number',
                'required' => false,
              },
              'nativeBarcode' => {
                'type' => 'boolean',
                'required' => false,
              },
              'rasterBlockRows' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 65535,
              },
              'codePage' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ReceiptCodePage',
              },
            },
          },
          'Media' => {
            'keys' => {
              'sku' => 'sku',
              'width' => 'width',
              'height' => 'height',
              'gap' => 'gap',
              'black_mark' => 'blackMark',
            },
            'members' => {
              'sku' => {
                'type' => 'string',
                'required' => false,
              },
              'width' => {
                'type' => 'number',
                'required' => false,
              },
              'height' => {
                'type' => 'number',
                'required' => false,
              },
              'gap' => {
                'type' => 'number',
                'required' => false,
              },
              'blackMark' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'Defaults' => {
            'keys' => {
              'locale' => 'locale',
              'time_zone' => 'timeZone',
              'currency' => 'currency',
            },
            'members' => {
              'locale' => {
                'type' => 'string',
                'required' => false,
              },
              'timeZone' => {
                'type' => 'string',
                'required' => false,
              },
              'currency' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'Designer' => {
            'keys' => {
              'show_grid' => 'showGrid',
              'snap_to_grid' => 'snapToGrid',
              'grid_size' => 'gridSize',
            },
            'members' => {
              'showGrid' => {
                'type' => 'boolean',
                'required' => false,
              },
              'snapToGrid' => {
                'type' => 'boolean',
                'required' => false,
              },
              'gridSize' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'Asset' => {
            'keys' => {
              'id' => 'id',
              'source' => 'source',
              'media_type' => 'mediaType',
              'checksum' => 'checksum',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'source' => {
                'type' => 'string',
                'required' => true,
              },
              'mediaType' => {
                'type' => 'string',
                'required' => false,
              },
              'checksum' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'Page' => {
            'keys' => {
              'id' => 'id',
              'width' => 'width',
              'height' => 'height',
              'paper_kind' => 'paperKind',
              'landscape' => 'landscape',
              'margins' => 'margins',
              'elements' => 'elements',
              'bands' => 'bands',
              'guides' => 'guides',
              'background' => 'background',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'width' => {
                'type' => 'number',
                'required' => false,
              },
              'height' => {
                'type' => 'number',
                'required' => false,
              },
              'paperKind' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PaperKind',
              },
              'landscape' => {
                'type' => 'boolean',
                'required' => false,
              },
              'margins' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Margins',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'bands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
              'guides' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Guide',
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
            },
          },
          'Margins' => {
            'keys' => {
              'top' => 'top',
              'right' => 'right',
              'bottom' => 'bottom',
              'left' => 'left',
            },
            'members' => {
              'top' => {
                'type' => 'number',
                'required' => false,
              },
              'right' => {
                'type' => 'number',
                'required' => false,
              },
              'bottom' => {
                'type' => 'number',
                'required' => false,
              },
              'left' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'Element' => {
            'discriminator' => 'kind',
            'vocabulary' => 'ElementKind',
            'variants' => {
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
            },
          },
          'ReportTextElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'text' => 'text',
              'expression' => 'expression',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'underline' => 'underline',
              'strikethrough' => 'strikethrough',
              'text_direction' => 'textDirection',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'line_spacing' => 'lineSpacing',
              'vertical_align' => 'verticalAlign',
              'padding' => 'padding',
              'align' => 'align',
              'wrap' => 'wrap',
              'max_lines' => 'maxLines',
              'trimming' => 'trimming',
              'text_fit' => 'textFit',
              'min_size' => 'minSize',
              'format' => 'format',
              'xlsx_format' => 'xlsxFormat',
              'null_value_text' => 'nullValueText',
              'summary' => 'summary',
              'process_duplicates' => 'processDuplicates',
              'process_duplicates_target' => 'processDuplicatesTarget',
              'tag' => 'tag',
              'can_grow' => 'canGrow',
              'can_shrink' => 'canShrink',
              'keep_together' => 'keepTogether',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'auto_width' => 'autoWidth',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'text' => {
                'type' => 'text',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'underline' => {
                'type' => 'boolean',
                'required' => false,
              },
              'strikethrough' => {
                'type' => 'boolean',
                'required' => false,
              },
              'textDirection' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextDirection',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'lineSpacing' => {
                'type' => 'number',
                'required' => false,
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'wrap' => {
                'type' => 'boolean',
                'required' => false,
              },
              'maxLines' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'trimming' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextTrimming',
              },
              'textFit' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextFit',
              },
              'minSize' => {
                'type' => 'number',
                'required' => false,
              },
              'format' => {
                'type' => 'string',
                'required' => false,
              },
              'xlsxFormat' => {
                'type' => 'string',
                'required' => false,
              },
              'nullValueText' => {
                'type' => 'string',
                'required' => false,
              },
              'summary' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Summary',
              },
              'processDuplicates' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesMode',
              },
              'processDuplicatesTarget' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesTarget',
              },
              'tag' => {
                'type' => 'string',
                'required' => false,
              },
              'canGrow' => {
                'type' => 'boolean',
                'required' => false,
              },
              'canShrink' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'autoWidth' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ReportRichTextElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'spans' => 'spans',
              'text_direction' => 'textDirection',
              'background' => 'background',
              'opacity' => 'opacity',
              'line_spacing' => 'lineSpacing',
              'vertical_align' => 'verticalAlign',
              'padding' => 'padding',
              'align' => 'align',
              'wrap' => 'wrap',
              'max_lines' => 'maxLines',
              'trimming' => 'trimming',
              'text_fit' => 'textFit',
              'min_size' => 'minSize',
              'process_duplicates' => 'processDuplicates',
              'process_duplicates_target' => 'processDuplicatesTarget',
              'tag' => 'tag',
              'can_grow' => 'canGrow',
              'can_shrink' => 'canShrink',
              'keep_together' => 'keepTogether',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'spans' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Span',
              },
              'textDirection' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextDirection',
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'lineSpacing' => {
                'type' => 'number',
                'required' => false,
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'wrap' => {
                'type' => 'boolean',
                'required' => false,
              },
              'maxLines' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'trimming' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextTrimming',
              },
              'textFit' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextFit',
              },
              'minSize' => {
                'type' => 'number',
                'required' => false,
              },
              'processDuplicates' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesMode',
              },
              'processDuplicatesTarget' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesTarget',
              },
              'tag' => {
                'type' => 'string',
                'required' => false,
              },
              'canGrow' => {
                'type' => 'boolean',
                'required' => false,
              },
              'canShrink' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
            },
          },
          'ReportImageElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'expression' => 'expression',
              'asset_id' => 'assetId',
              'fit' => 'fit',
              'anchor' => 'anchor',
              'background' => 'background',
              'opacity' => 'opacity',
              'padding' => 'padding',
              'process_duplicates' => 'processDuplicates',
              'process_duplicates_target' => 'processDuplicatesTarget',
              'tag' => 'tag',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'assetId' => {
                'type' => 'identifier',
                'required' => false,
              },
              'fit' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ImageFit',
              },
              'anchor' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ImageAnchor',
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'processDuplicates' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesMode',
              },
              'processDuplicatesTarget' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesTarget',
              },
              'tag' => {
                'type' => 'string',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
            },
          },
          'ReportShapeElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'shape' => 'shape',
              'thickness' => 'thickness',
              'style' => 'style',
              'fill' => 'fill',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'sides' => 'sides',
              'arrow_height' => 'arrowHeight',
              'arrow_width' => 'arrowWidth',
              'tip_length' => 'tipLength',
              'tail_length' => 'tailLength',
              'horizontal_line_width' => 'horizontalLineWidth',
              'vertical_line_width' => 'verticalLineWidth',
              'star_points' => 'starPoints',
              'concavity' => 'concavity',
              'fillet' => 'fillet',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'shape' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'ShapeKind',
              },
              'thickness' => {
                'type' => 'number',
                'required' => false,
              },
              'style' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'StrokeStyle',
              },
              'fill' => {
                'type' => 'color',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'sides' => {
                'type' => 'integer',
                'required' => false,
                'min' => 3,
                'max' => 64,
              },
              'arrowHeight' => {
                'type' => 'number',
                'required' => false,
              },
              'arrowWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'tipLength' => {
                'type' => 'number',
                'required' => false,
              },
              'tailLength' => {
                'type' => 'number',
                'required' => false,
              },
              'horizontalLineWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'verticalLineWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'starPoints' => {
                'type' => 'integer',
                'required' => false,
                'min' => 3,
                'max' => 64,
              },
              'concavity' => {
                'type' => 'number',
                'required' => false,
              },
              'fillet' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'ReportLineElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'direction' => 'direction',
              'thickness' => 'thickness',
              'style' => 'style',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'direction' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'LineDirection',
              },
              'thickness' => {
                'type' => 'number',
                'required' => false,
              },
              'style' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'StrokeStyle',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
            },
          },
          'ReportPathElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'thickness' => 'thickness',
              'style' => 'style',
              'path_data' => 'pathData',
              'fill' => 'fill',
              'fill_rule' => 'fillRule',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'thickness' => {
                'type' => 'number',
                'required' => false,
              },
              'style' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'StrokeStyle',
              },
              'pathData' => {
                'type' => 'string',
                'required' => true,
              },
              'fill' => {
                'type' => 'color',
                'required' => false,
              },
              'fillRule' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'FillRule',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
            },
          },
          'ReportGroupElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'children' => 'children',
              'background' => 'background',
              'opacity' => 'opacity',
              'can_grow' => 'canGrow',
              'can_shrink' => 'canShrink',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'children' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'canGrow' => {
                'type' => 'boolean',
                'required' => false,
              },
              'canShrink' => {
                'type' => 'boolean',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
            },
          },
          'ReportTableElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'odd_style_name' => 'oddStyleName',
              'even_style_name' => 'evenStyleName',
              'corner_radius' => 'cornerRadius',
              'data_source' => 'dataSource',
              'columns' => 'columns',
              'cell_padding' => 'cellPadding',
              'background' => 'background',
              'opacity' => 'opacity',
              'filter' => 'filter',
              'sort_fields' => 'sortFields',
              'can_grow' => 'canGrow',
              'can_shrink' => 'canShrink',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'row_height' => 'rowHeight',
              'repeat_header' => 'repeatHeader',
              'header_rows' => 'headerRows',
              'total_rows' => 'totalRows',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'oddStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'evenStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => true,
              },
              'columns' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Column',
              },
              'cellPadding' => {
                'type' => 'number',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'filter' => {
                'type' => 'string',
                'required' => false,
              },
              'sortFields' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'SortField',
              },
              'canGrow' => {
                'type' => 'boolean',
                'required' => false,
              },
              'canShrink' => {
                'type' => 'boolean',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'rowHeight' => {
                'type' => 'number',
                'required' => false,
              },
              'repeatHeader' => {
                'type' => 'boolean',
                'required' => false,
              },
              'headerRows' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'TableRow',
              },
              'totalRows' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'TableRow',
              },
            },
          },
          'ReportChartElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'data_source' => 'dataSource',
              'chart_kind' => 'chartKind',
              'series' => 'series',
              'legend_position' => 'legendPosition',
              'legend_align' => 'legendAlign',
              'legend_border' => 'legendBorder',
              'legend_gap' => 'legendGap',
              'legend_padding' => 'legendPadding',
              'legend_overflow' => 'legendOverflow',
              'background' => 'background',
              'opacity' => 'opacity',
              'filter' => 'filter',
              'sort_fields' => 'sortFields',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'titles' => 'titles',
              'category_axis' => 'categoryAxis',
              'value_axis' => 'valueAxis',
              'palette' => 'palette',
              'series_by' => 'seriesBy',
              'series_template' => 'seriesTemplate',
              'series_sorting' => 'seriesSorting',
              'palette_name' => 'paletteName',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'chartKind' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'ChartKind',
              },
              'series' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Series',
              },
              'legendPosition' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'LegendPosition',
              },
              'legendAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'LegendAlign',
              },
              'legendBorder' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'legendGap' => {
                'type' => 'number',
                'required' => false,
              },
              'legendPadding' => {
                'type' => 'number',
                'required' => false,
              },
              'legendOverflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'LegendOverflow',
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'filter' => {
                'type' => 'string',
                'required' => false,
              },
              'sortFields' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'SortField',
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'titles' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ChartTitle',
              },
              'categoryAxis' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'ChartAxis',
              },
              'valueAxis' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'ChartAxis',
              },
              'palette' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'PaletteEntry',
              },
              'seriesBy' => {
                'type' => 'string',
                'required' => false,
              },
              'seriesTemplate' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'SeriesTemplate',
              },
              'seriesSorting' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'SortOrder',
              },
              'paletteName' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ChartPaletteName',
              },
            },
          },
          'ReportBarcodeElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'text' => 'text',
              'expression' => 'expression',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'anchor' => 'anchor',
              'barcode_kind' => 'barcodeKind',
              'background' => 'background',
              'opacity' => 'opacity',
              'vertical_align' => 'verticalAlign',
              'padding' => 'padding',
              'align' => 'align',
              'process_duplicates' => 'processDuplicates',
              'process_duplicates_target' => 'processDuplicatesTarget',
              'tag' => 'tag',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'show_text' => 'showText',
              'module_width' => 'moduleWidth',
              'qr_error_correction' => 'qrErrorCorrection',
              'check_digit' => 'checkDigit',
              'full_ascii' => 'fullAscii',
              'payment' => 'payment',
              'composite' => 'composite',
              'pzn' => 'pzn',
              'vin' => 'vin',
              'publication' => 'publication',
              'identcode' => 'identcode',
              'leitcode' => 'leitcode',
              'sscc' => 'sscc',
              'cepnet' => 'cepnet',
              'hibc' => 'hibc',
              'gs1_digital_link' => 'gs1DigitalLink',
              'postpac' => 'postpac',
              'swiss_qr_bill' => 'swissQrBill',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'text' => {
                'type' => 'text',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'anchor' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ImageAnchor',
              },
              'barcodeKind' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'BarcodeKind',
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'processDuplicates' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesMode',
              },
              'processDuplicatesTarget' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesTarget',
              },
              'tag' => {
                'type' => 'string',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'showText' => {
                'type' => 'boolean',
                'required' => false,
              },
              'moduleWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'qrErrorCorrection' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'QrErrorCorrection',
              },
              'checkDigit' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CheckDigit',
              },
              'fullAscii' => {
                'type' => 'boolean',
                'required' => false,
              },
              'payment' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Payment',
              },
              'composite' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Composite',
              },
              'pzn' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Pzn',
              },
              'vin' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Vin',
              },
              'publication' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Publication',
              },
              'identcode' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Identcode',
              },
              'leitcode' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Leitcode',
              },
              'sscc' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Sscc',
              },
              'cepnet' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Cepnet',
              },
              'hibc' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Hibc',
              },
              'gs1DigitalLink' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Gs1DigitalLink',
              },
              'postpac' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Postpac',
              },
              'swissQrBill' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'SwissQrBill',
              },
            },
          },
          'ReportPageNumberElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'text' => 'text',
              'expression' => 'expression',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'underline' => 'underline',
              'strikethrough' => 'strikethrough',
              'text_direction' => 'textDirection',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'line_spacing' => 'lineSpacing',
              'vertical_align' => 'verticalAlign',
              'padding' => 'padding',
              'align' => 'align',
              'wrap' => 'wrap',
              'max_lines' => 'maxLines',
              'trimming' => 'trimming',
              'text_fit' => 'textFit',
              'min_size' => 'minSize',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'auto_width' => 'autoWidth',
              'start_page_number' => 'startPageNumber',
              'running_band' => 'runningBand',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'text' => {
                'type' => 'text',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'underline' => {
                'type' => 'boolean',
                'required' => false,
              },
              'strikethrough' => {
                'type' => 'boolean',
                'required' => false,
              },
              'textDirection' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextDirection',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'lineSpacing' => {
                'type' => 'number',
                'required' => false,
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'wrap' => {
                'type' => 'boolean',
                'required' => false,
              },
              'maxLines' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'trimming' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextTrimming',
              },
              'textFit' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextFit',
              },
              'minSize' => {
                'type' => 'number',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'autoWidth' => {
                'type' => 'boolean',
                'required' => false,
              },
              'startPageNumber' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'runningBand' => {
                'type' => 'identifier',
                'required' => false,
              },
            },
          },
          'ReportPageCountElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'text' => 'text',
              'expression' => 'expression',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'underline' => 'underline',
              'strikethrough' => 'strikethrough',
              'text_direction' => 'textDirection',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'line_spacing' => 'lineSpacing',
              'vertical_align' => 'verticalAlign',
              'padding' => 'padding',
              'align' => 'align',
              'wrap' => 'wrap',
              'max_lines' => 'maxLines',
              'trimming' => 'trimming',
              'text_fit' => 'textFit',
              'min_size' => 'minSize',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'auto_width' => 'autoWidth',
              'start_page_number' => 'startPageNumber',
              'running_band' => 'runningBand',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'text' => {
                'type' => 'text',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'underline' => {
                'type' => 'boolean',
                'required' => false,
              },
              'strikethrough' => {
                'type' => 'boolean',
                'required' => false,
              },
              'textDirection' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextDirection',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'lineSpacing' => {
                'type' => 'number',
                'required' => false,
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'wrap' => {
                'type' => 'boolean',
                'required' => false,
              },
              'maxLines' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'trimming' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextTrimming',
              },
              'textFit' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextFit',
              },
              'minSize' => {
                'type' => 'number',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'autoWidth' => {
                'type' => 'boolean',
                'required' => false,
              },
              'startPageNumber' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'runningBand' => {
                'type' => 'identifier',
                'required' => false,
              },
            },
          },
          'ReportNoteElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'text' => 'text',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'text' => {
                'type' => 'text',
                'required' => true,
              },
            },
          },
          'ReportSubreportElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'can_grow' => 'canGrow',
              'can_shrink' => 'canShrink',
              'report_ref' => 'reportRef',
              'parameters' => 'parameters',
              'generate_own_pages' => 'generateOwnPages',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'canGrow' => {
                'type' => 'boolean',
                'required' => false,
              },
              'canShrink' => {
                'type' => 'boolean',
                'required' => false,
              },
              'reportRef' => {
                'type' => 'string',
                'required' => true,
              },
              'parameters' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ParameterBinding',
              },
              'generateOwnPages' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ReportCrossBandLineElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'thickness' => 'thickness',
              'style' => 'style',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'anchor_vertical' => 'anchorVertical',
              'start_band' => 'startBand',
              'end_band' => 'endBand',
              'start_offset' => 'startOffset',
              'end_offset' => 'endOffset',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'thickness' => {
                'type' => 'number',
                'required' => false,
              },
              'style' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'StrokeStyle',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'startBand' => {
                'type' => 'identifier',
                'required' => true,
              },
              'endBand' => {
                'type' => 'identifier',
                'required' => true,
              },
              'startOffset' => {
                'type' => 'number',
                'required' => false,
              },
              'endOffset' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'ReportCrossBandBoxElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'thickness' => 'thickness',
              'style' => 'style',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'anchor_vertical' => 'anchorVertical',
              'start_band' => 'startBand',
              'end_band' => 'endBand',
              'start_offset' => 'startOffset',
              'end_offset' => 'endOffset',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'thickness' => {
                'type' => 'number',
                'required' => false,
              },
              'style' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'StrokeStyle',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'startBand' => {
                'type' => 'identifier',
                'required' => true,
              },
              'endBand' => {
                'type' => 'identifier',
                'required' => true,
              },
              'startOffset' => {
                'type' => 'number',
                'required' => false,
              },
              'endOffset' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'ReportCheckboxElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'text' => 'text',
              'expression' => 'expression',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'underline' => 'underline',
              'strikethrough' => 'strikethrough',
              'text_direction' => 'textDirection',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'vertical_align' => 'verticalAlign',
              'padding' => 'padding',
              'align' => 'align',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'check_state' => 'checkState',
              'caption_expression' => 'captionExpression',
              'glyph_style' => 'glyphStyle',
              'glyph_alignment' => 'glyphAlignment',
              'glyph_size' => 'glyphSize',
              'custom_glyphs' => 'customGlyphs',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'text' => {
                'type' => 'text',
                'required' => false,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'underline' => {
                'type' => 'boolean',
                'required' => false,
              },
              'strikethrough' => {
                'type' => 'boolean',
                'required' => false,
              },
              'textDirection' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextDirection',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'checkState' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CheckState',
              },
              'captionExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'glyphStyle' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'GlyphStyle',
              },
              'glyphAlignment' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'GlyphAlignment',
              },
              'glyphSize' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Size',
              },
              'customGlyphs' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'CheckboxGlyphs',
              },
            },
          },
          'ReportPageBreakElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
            },
          },
          'ReportTableOfContentsElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'toc_title' => 'tocTitle',
              'level_default' => 'levelDefault',
              'levels' => 'levels',
              'max_nesting_level' => 'maxNestingLevel',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'tocTitle' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'TocTitle',
              },
              'levelDefault' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'TocLevel',
              },
              'levels' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'TocLevel',
              },
              'maxNestingLevel' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
            },
          },
          'ReportCrossTabElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'data_source' => 'dataSource',
              'cell_padding' => 'cellPadding',
              'filter' => 'filter',
              'row_height' => 'rowHeight',
              'row_fields' => 'rowFields',
              'column_fields' => 'columnFields',
              'data_fields' => 'dataFields',
              'cross_tab_layout' => 'crossTabLayout',
              'cross_tab_print' => 'crossTabPrint',
              'show_row_totals' => 'showRowTotals',
              'show_column_totals' => 'showColumnTotals',
              'show_row_grand_totals' => 'showRowGrandTotals',
              'show_column_grand_totals' => 'showColumnGrandTotals',
              'total_text' => 'totalText',
              'grand_total_text' => 'grandTotalText',
              'row_header_width' => 'rowHeaderWidth',
              'column_width' => 'columnWidth',
              'column_auto_width' => 'columnAutoWidth',
              'header_area_style_name' => 'headerAreaStyleName',
              'data_area_style_name' => 'dataAreaStyleName',
              'total_area_style_name' => 'totalAreaStyleName',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'dataSource' => {
                'type' => 'string',
                'required' => true,
              },
              'cellPadding' => {
                'type' => 'number',
                'required' => false,
              },
              'filter' => {
                'type' => 'string',
                'required' => false,
              },
              'rowHeight' => {
                'type' => 'number',
                'required' => false,
              },
              'rowFields' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'CrossTabField',
              },
              'columnFields' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'CrossTabField',
              },
              'dataFields' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'CrossTabDataField',
              },
              'crossTabLayout' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'CrossTabLayout',
              },
              'crossTabPrint' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'CrossTabPrint',
              },
              'showRowTotals' => {
                'type' => 'boolean',
                'required' => false,
              },
              'showColumnTotals' => {
                'type' => 'boolean',
                'required' => false,
              },
              'showRowGrandTotals' => {
                'type' => 'boolean',
                'required' => false,
              },
              'showColumnGrandTotals' => {
                'type' => 'boolean',
                'required' => false,
              },
              'totalText' => {
                'type' => 'text',
                'required' => false,
              },
              'grandTotalText' => {
                'type' => 'text',
                'required' => false,
              },
              'rowHeaderWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'columnWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'columnAutoWidth' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabAutoWidth',
              },
              'headerAreaStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'dataAreaStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'totalAreaStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
            },
          },
          'ReportSparklineElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'data_source' => 'dataSource',
              'background' => 'background',
              'opacity' => 'opacity',
              'padding' => 'padding',
              'filter' => 'filter',
              'sort_fields' => 'sortFields',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'sparkline' => 'sparkline',
              'value_expression' => 'valueExpression',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => true,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'filter' => {
                'type' => 'string',
                'required' => false,
              },
              'sortFields' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'SortField',
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'sparkline' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Sparkline',
              },
              'valueExpression' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'ReportCharacterCombElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'text' => 'text',
              'expression' => 'expression',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'underline' => 'underline',
              'strikethrough' => 'strikethrough',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'vertical_align' => 'verticalAlign',
              'align' => 'align',
              'format' => 'format',
              'xlsx_format' => 'xlsxFormat',
              'null_value_text' => 'nullValueText',
              'can_grow' => 'canGrow',
              'can_shrink' => 'canShrink',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'auto_width' => 'autoWidth',
              'cell_size_mode' => 'cellSizeMode',
              'cell_width' => 'cellWidth',
              'cell_height' => 'cellHeight',
              'cell_horizontal_spacing' => 'cellHorizontalSpacing',
              'cell_vertical_spacing' => 'cellVerticalSpacing',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'text' => {
                'type' => 'text',
                'required' => false,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'underline' => {
                'type' => 'boolean',
                'required' => false,
              },
              'strikethrough' => {
                'type' => 'boolean',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'format' => {
                'type' => 'string',
                'required' => false,
              },
              'xlsxFormat' => {
                'type' => 'string',
                'required' => false,
              },
              'nullValueText' => {
                'type' => 'string',
                'required' => false,
              },
              'canGrow' => {
                'type' => 'boolean',
                'required' => false,
              },
              'canShrink' => {
                'type' => 'boolean',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'autoWidth' => {
                'type' => 'boolean',
                'required' => false,
              },
              'cellSizeMode' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CombSizeMode',
              },
              'cellWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'cellHeight' => {
                'type' => 'number',
                'required' => false,
              },
              'cellHorizontalSpacing' => {
                'type' => 'number',
                'required' => false,
              },
              'cellVerticalSpacing' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'ReportZipCodeElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'text' => 'text',
              'expression' => 'expression',
              'color' => 'color',
              'background' => 'background',
              'opacity' => 'opacity',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'segment_width' => 'segmentWidth',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'text' => {
                'type' => 'text',
                'required' => false,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'segmentWidth' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'ReportPdfContentElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'expression' => 'expression',
              'asset_id' => 'assetId',
              'anchor' => 'anchor',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'page_range' => 'pageRange',
              'embed' => 'embed',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'assetId' => {
                'type' => 'identifier',
                'required' => false,
              },
              'anchor' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ImageAnchor',
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'pageRange' => {
                'type' => 'string',
                'required' => false,
              },
              'embed' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ReportPdfSignatureElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'corner_radius' => 'cornerRadius',
              'background' => 'background',
              'opacity' => 'opacity',
              'padding' => 'padding',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
              'signature_options' => 'signatureOptions',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'cornerRadius' => {
                'type' => 'number',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
              'signatureOptions' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'SignatureOptions',
              },
            },
          },
          'ReportModel3dElement' => {
            'keys' => {
              'id' => 'id',
              'frame' => 'frame',
              'visible_when' => 'visibleWhen',
              'z_index' => 'zIndex',
              'locked' => 'locked',
              'overflow' => 'overflow',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'name' => 'name',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'accessible_description' => 'accessibleDescription',
              'accessible_role' => 'accessibleRole',
              'asset_id' => 'assetId',
              'poster_asset_id' => 'posterAssetId',
              'anchor_vertical' => 'anchorVertical',
              'anchor_horizontal' => 'anchorHorizontal',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'frame' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Frame',
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'zIndex' => {
                'type' => 'integer',
                'required' => false,
                'min' => 0,
                'max' => 4294967295,
              },
              'locked' => {
                'type' => 'boolean',
                'required' => false,
              },
              'overflow' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'OverflowBehavior',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'name' => {
                'type' => 'identifier',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'accessibleRole' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'AccessibleRole',
              },
              'assetId' => {
                'type' => 'identifier',
                'required' => true,
              },
              'posterAssetId' => {
                'type' => 'identifier',
                'required' => true,
              },
              'anchorVertical' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAnchor',
              },
              'anchorHorizontal' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HorizontalAnchor',
              },
            },
          },
          'Frame' => {
            'keys' => {
              'x' => 'x',
              'y' => 'y',
              'width' => 'width',
              'height' => 'height',
              'rotation' => 'rotation',
            },
            'members' => {
              'x' => {
                'type' => 'number',
                'required' => true,
              },
              'y' => {
                'type' => 'number',
                'required' => true,
              },
              'width' => {
                'type' => 'number',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'rotation' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'Border' => {
            'keys' => {
              'style' => 'style',
              'color' => 'color',
              'width' => 'width',
              'visible' => 'visible',
            },
            'members' => {
              'style' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'BorderStyle',
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'width' => {
                'type' => 'number',
                'required' => false,
              },
              'visible' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'Span' => {
            'keys' => {
              'text' => 'text',
              'expression' => 'expression',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'underline' => 'underline',
              'strikethrough' => 'strikethrough',
              'color' => 'color',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
            },
            'members' => {
              'text' => {
                'type' => 'text',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'underline' => {
                'type' => 'boolean',
                'required' => false,
              },
              'strikethrough' => {
                'type' => 'boolean',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'Column' => {
            'keys' => {
              'id' => 'id',
              'header' => 'header',
              'value' => 'value',
              'width' => 'width',
              'align' => 'align',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'format' => 'format',
              'xlsx_format' => 'xlsxFormat',
              'null_value_text' => 'nullValueText',
              'summary' => 'summary',
              'process_duplicates' => 'processDuplicates',
              'process_duplicates_target' => 'processDuplicatesTarget',
              'tag' => 'tag',
              'navigate_url' => 'navigateUrl',
              'target' => 'target',
              'bookmark' => 'bookmark',
              'bookmark_parent' => 'bookmarkParent',
              'accessible_description' => 'accessibleDescription',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'header' => {
                'type' => 'string',
                'required' => false,
              },
              'value' => {
                'type' => 'string',
                'required' => true,
              },
              'width' => {
                'type' => 'number',
                'required' => false,
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'format' => {
                'type' => 'string',
                'required' => false,
              },
              'xlsxFormat' => {
                'type' => 'string',
                'required' => false,
              },
              'nullValueText' => {
                'type' => 'string',
                'required' => false,
              },
              'summary' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Summary',
              },
              'processDuplicates' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesMode',
              },
              'processDuplicatesTarget' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ProcessDuplicatesTarget',
              },
              'tag' => {
                'type' => 'string',
                'required' => false,
              },
              'navigateUrl' => {
                'type' => 'string',
                'required' => false,
              },
              'target' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmark' => {
                'type' => 'string',
                'required' => false,
              },
              'bookmarkParent' => {
                'type' => 'identifier',
                'required' => false,
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'Series' => {
            'keys' => {
              'id' => 'id',
              'type' => 'type',
              'name' => 'name',
              'category' => 'category',
              'value' => 'value',
              'color' => 'color',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'type' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'SeriesType',
              },
              'name' => {
                'type' => 'string',
                'required' => false,
              },
              'category' => {
                'type' => 'string',
                'required' => false,
              },
              'value' => {
                'type' => 'string',
                'required' => true,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
            },
          },
          'Band' => {
            'discriminator' => 'kind',
            'vocabulary' => 'BandKind',
            'variants' => {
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
            },
          },
          'ReportReportHeaderBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'sub_bands' => 'subBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
            },
          },
          'ReportReportFooterBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'print_at_bottom' => 'printAtBottom',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'sub_bands' => 'subBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'printAtBottom' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
            },
          },
          'ReportPageHeaderBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'print_on' => 'printOn',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'sub_bands' => 'subBands',
              'print_across_bands' => 'printAcrossBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'printOn' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PrintOnPages',
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
              'printAcrossBands' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ReportPageFooterBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'print_on' => 'printOn',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'sub_bands' => 'subBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'printOn' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PrintOnPages',
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
            },
          },
          'ReportGroupHeaderBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'group_sort_order' => 'groupSortOrder',
              'group_sorting_summary' => 'groupSortingSummary',
              'repeat_every_page' => 'repeatEveryPage',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'sub_bands' => 'subBands',
              'print_across_bands' => 'printAcrossBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'groupSortOrder' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'SortOrder',
              },
              'groupSortingSummary' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'GroupSortingSummary',
              },
              'repeatEveryPage' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
              'printAcrossBands' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ReportGroupFooterBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'repeat_every_page' => 'repeatEveryPage',
              'print_at_bottom' => 'printAtBottom',
              'keep_with_previous' => 'keepWithPrevious',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'sub_bands' => 'subBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'repeatEveryPage' => {
                'type' => 'boolean',
                'required' => false,
              },
              'printAtBottom' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithPrevious' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
            },
          },
          'ReportDetailBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'odd_style_name' => 'oddStyleName',
              'even_style_name' => 'evenStyleName',
              'filter' => 'filter',
              'sort_fields' => 'sortFields',
              'multi_column' => 'multiColumn',
              'fill_empty_space' => 'fillEmptySpace',
              'keep_together_with_detail_reports' => 'keepTogetherWithDetailReports',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'sub_bands' => 'subBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'oddStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'evenStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'filter' => {
                'type' => 'string',
                'required' => false,
              },
              'sortFields' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'SortField',
              },
              'multiColumn' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'MultiColumn',
              },
              'fillEmptySpace' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogetherWithDetailReports' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
            },
          },
          'ReportDetailReportBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'bands' => 'bands',
              'print_on_empty_data_source' => 'printOnEmptyDataSource',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'sub_bands' => 'subBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'bands' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Band',
              },
              'printOnEmptyDataSource' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
            },
          },
          'ReportSubBandBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'page_break_before' => 'pageBreakBefore',
              'page_break_after' => 'pageBreakAfter',
              'keep_together' => 'keepTogether',
              'keep_with_next' => 'keepWithNext',
              'page_break_before_except_first' => 'pageBreakBeforeExceptFirst',
              'page_break_after_except_last' => 'pageBreakAfterExceptLast',
              'print_across_bands' => 'printAcrossBands',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'pageBreakBefore' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfter' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepTogether' => {
                'type' => 'boolean',
                'required' => false,
              },
              'keepWithNext' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakBeforeExceptFirst' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBreakAfterExceptLast' => {
                'type' => 'boolean',
                'required' => false,
              },
              'printAcrossBands' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ReportVerticalHeaderBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'repeat_every_page' => 'repeatEveryPage',
              'sub_bands' => 'subBands',
              'width' => 'width',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'repeatEveryPage' => {
                'type' => 'boolean',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
              'width' => {
                'type' => 'number',
                'required' => true,
              },
            },
          },
          'ReportVerticalDetailBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'odd_style_name' => 'oddStyleName',
              'even_style_name' => 'evenStyleName',
              'filter' => 'filter',
              'sort_fields' => 'sortFields',
              'sub_bands' => 'subBands',
              'width' => 'width',
              'band_layout' => 'bandLayout',
              'right_to_left' => 'rightToLeft',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'oddStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'evenStyleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'filter' => {
                'type' => 'string',
                'required' => false,
              },
              'sortFields' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'SortField',
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
              'width' => {
                'type' => 'number',
                'required' => true,
              },
              'bandLayout' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalBandLayout',
              },
              'rightToLeft' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ReportVerticalTotalBand' => {
            'keys' => {
              'id' => 'id',
              'height' => 'height',
              'data_source' => 'dataSource',
              'group_expression' => 'groupExpression',
              'visible_when' => 'visibleWhen',
              'style_name' => 'styleName',
              'style_priority' => 'stylePriority',
              'expression_bindings' => 'expressionBindings',
              'formatting_rules' => 'formattingRules',
              'elements' => 'elements',
              'accessible_description' => 'accessibleDescription',
              'sub_bands' => 'subBands',
              'width' => 'width',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => false,
              },
              'groupExpression' => {
                'type' => 'string',
                'required' => false,
              },
              'visibleWhen' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'stylePriority' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'StylePriority',
              },
              'expressionBindings' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'ExpressionBinding',
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
              'elements' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'Element',
              },
              'accessibleDescription' => {
                'type' => 'string',
                'required' => false,
              },
              'subBands' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'Band',
              },
              'width' => {
                'type' => 'number',
                'required' => true,
              },
            },
          },
          'Guide' => {
            'keys' => {
              'id' => 'id',
              'orientation' => 'orientation',
              'offset' => 'offset',
              'band' => 'band',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'orientation' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'GuideOrientation',
              },
              'offset' => {
                'type' => 'number',
                'required' => true,
              },
              'band' => {
                'type' => 'identifier',
                'required' => false,
              },
            },
          },
          'Font' => {
            'keys' => {
              'id' => 'id',
              'families' => 'families',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'families' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'Padding' => {
            'keys' => {
              'top' => 'top',
              'right' => 'right',
              'bottom' => 'bottom',
              'left' => 'left',
            },
            'members' => {
              'top' => {
                'type' => 'number',
                'required' => false,
              },
              'right' => {
                'type' => 'number',
                'required' => false,
              },
              'bottom' => {
                'type' => 'number',
                'required' => false,
              },
              'left' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'Watermark' => {
            'discriminator' => 'kind',
            'vocabulary' => 'WatermarkKind',
            'variants' => {
              'text' => 'ReportTextWatermark',
              'image' => 'ReportImageWatermark',
            },
          },
          'ReportTextWatermark' => {
            'keys' => {
              'id' => 'id',
              'pages' => 'pages',
              'position' => 'position',
              'opacity' => 'opacity',
              'text' => 'text',
              'expression' => 'expression',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'color' => 'color',
              'angle' => 'angle',
              'text_direction' => 'textDirection',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'pages' => {
                'type' => 'string',
                'required' => false,
              },
              'position' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'WatermarkPosition',
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'text' => {
                'type' => 'string',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'angle' => {
                'type' => 'number',
                'required' => false,
              },
              'textDirection' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextDirection',
              },
            },
          },
          'ReportImageWatermark' => {
            'keys' => {
              'id' => 'id',
              'pages' => 'pages',
              'position' => 'position',
              'opacity' => 'opacity',
              'asset_id' => 'assetId',
              'tiling' => 'tiling',
              'fit' => 'fit',
              'anchor' => 'anchor',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'pages' => {
                'type' => 'string',
                'required' => false,
              },
              'position' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'WatermarkPosition',
              },
              'opacity' => {
                'type' => 'number',
                'required' => false,
              },
              'assetId' => {
                'type' => 'identifier',
                'required' => true,
              },
              'tiling' => {
                'type' => 'boolean',
                'required' => false,
              },
              'fit' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ImageFit',
              },
              'anchor' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ImageAnchor',
              },
            },
          },
          'Style' => {
            'keys' => {
              'id' => 'id',
              'color' => 'color',
              'background' => 'background',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'underline' => 'underline',
              'strikethrough' => 'strikethrough',
              'padding' => 'padding',
              'align' => 'align',
              'vertical_align' => 'verticalAlign',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'underline' => {
                'type' => 'boolean',
                'required' => false,
              },
              'strikethrough' => {
                'type' => 'boolean',
                'required' => false,
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
            },
          },
          'StylePriority' => {
            'keys' => {
              'use_color' => 'useColor',
              'use_background' => 'useBackground',
              'use_font' => 'useFont',
              'use_padding' => 'usePadding',
              'use_align' => 'useAlign',
              'use_borders' => 'useBorders',
              'use_border_color' => 'useBorderColor',
              'use_border_width' => 'useBorderWidth',
              'use_border_style' => 'useBorderStyle',
            },
            'members' => {
              'useColor' => {
                'type' => 'boolean',
                'required' => false,
              },
              'useBackground' => {
                'type' => 'boolean',
                'required' => false,
              },
              'useFont' => {
                'type' => 'boolean',
                'required' => false,
              },
              'usePadding' => {
                'type' => 'boolean',
                'required' => false,
              },
              'useAlign' => {
                'type' => 'boolean',
                'required' => false,
              },
              'useBorders' => {
                'type' => 'boolean',
                'required' => false,
              },
              'useBorderColor' => {
                'type' => 'boolean',
                'required' => false,
              },
              'useBorderWidth' => {
                'type' => 'boolean',
                'required' => false,
              },
              'useBorderStyle' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ExpressionBinding' => {
            'keys' => {
              'property' => 'property',
              'expression' => 'expression',
            },
            'members' => {
              'property' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'BindableProperty',
              },
              'expression' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'FormattingRule' => {
            'keys' => {
              'id' => 'id',
              'condition' => 'condition',
              'formatting' => 'formatting',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'condition' => {
                'type' => 'string',
                'required' => true,
              },
              'formatting' => {
                'type' => 'object',
                'required' => true,
                'ref' => 'Formatting',
              },
            },
          },
          'Formatting' => {
            'keys' => {
              'color' => 'color',
              'background' => 'background',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'underline' => 'underline',
              'strikethrough' => 'strikethrough',
              'padding' => 'padding',
              'align' => 'align',
              'vertical_align' => 'verticalAlign',
              'border' => 'border',
              'border_top' => 'borderTop',
              'border_right' => 'borderRight',
              'border_bottom' => 'borderBottom',
              'border_left' => 'borderLeft',
              'visible' => 'visible',
            },
            'members' => {
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'underline' => {
                'type' => 'boolean',
                'required' => false,
              },
              'strikethrough' => {
                'type' => 'boolean',
                'required' => false,
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'verticalAlign' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'VerticalAlign',
              },
              'border' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderTop' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderRight' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderBottom' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'borderLeft' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Border',
              },
              'visible' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'FormattingRuleRef' => {
            'keys' => {
              'rule' => 'rule',
            },
            'members' => {
              'rule' => {
                'type' => 'identifier',
                'required' => true,
              },
            },
          },
          'SortField' => {
            'keys' => {
              'expression' => 'expression',
              'sort_order' => 'sortOrder',
            },
            'members' => {
              'expression' => {
                'type' => 'string',
                'required' => true,
              },
              'sortOrder' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'SortOrder',
              },
            },
          },
          'GroupSortingSummary' => {
            'keys' => {
              'expression' => 'expression',
              'function' => 'function',
              'ignore_null_values' => 'ignoreNullValues',
              'sort_order' => 'sortOrder',
            },
            'members' => {
              'expression' => {
                'type' => 'string',
                'required' => true,
              },
              'function' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'SortingSummaryFunction',
              },
              'ignoreNullValues' => {
                'type' => 'boolean',
                'required' => false,
              },
              'sortOrder' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'SortOrder',
              },
            },
          },
          'Summary' => {
            'keys' => {
              'running' => 'running',
              'ignore_null_values' => 'ignoreNullValues',
            },
            'members' => {
              'running' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'SummaryRunning',
              },
              'ignoreNullValues' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'Parameter' => {
            'keys' => {
              'name' => 'name',
              'type' => 'type',
              'default_value' => 'defaultValue',
              'allow_null' => 'allowNull',
              'description' => 'description',
            },
            'members' => {
              'name' => {
                'type' => 'identifier',
                'required' => true,
              },
              'type' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'ParameterType',
              },
              'defaultValue' => {
                'type' => 'string',
                'required' => false,
              },
              'allowNull' => {
                'type' => 'boolean',
                'required' => false,
              },
              'description' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'CalculatedField' => {
            'keys' => {
              'name' => 'name',
              'data_source' => 'dataSource',
              'expression' => 'expression',
            },
            'members' => {
              'name' => {
                'type' => 'identifier',
                'required' => true,
              },
              'dataSource' => {
                'type' => 'string',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'ParameterBinding' => {
            'keys' => {
              'name' => 'name',
              'expression' => 'expression',
            },
            'members' => {
              'name' => {
                'type' => 'identifier',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'MultiColumn' => {
            'keys' => {
              'mode' => 'mode',
              'column_count' => 'columnCount',
              'column_width' => 'columnWidth',
              'column_spacing' => 'columnSpacing',
              'layout' => 'layout',
            },
            'members' => {
              'mode' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'MultiColumnMode',
              },
              'columnCount' => {
                'type' => 'integer',
                'required' => false,
                'min' => 2,
                'max' => 4294967295,
              },
              'columnWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'columnSpacing' => {
                'type' => 'number',
                'required' => false,
              },
              'layout' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ColumnLayout',
              },
            },
          },
          'Size' => {
            'keys' => {
              'width' => 'width',
              'height' => 'height',
            },
            'members' => {
              'width' => {
                'type' => 'number',
                'required' => true,
              },
              'height' => {
                'type' => 'number',
                'required' => true,
              },
            },
          },
          'CheckboxGlyphs' => {
            'keys' => {
              'checked' => 'checked',
              'unchecked' => 'unchecked',
              'indeterminate' => 'indeterminate',
            },
            'members' => {
              'checked' => {
                'type' => 'identifier',
                'required' => false,
              },
              'unchecked' => {
                'type' => 'identifier',
                'required' => false,
              },
              'indeterminate' => {
                'type' => 'identifier',
                'required' => false,
              },
            },
          },
          'TocLevel' => {
            'keys' => {
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'color' => 'color',
              'background' => 'background',
              'padding' => 'padding',
              'height' => 'height',
              'indent' => 'indent',
              'leader_symbol' => 'leaderSymbol',
            },
            'members' => {
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'height' => {
                'type' => 'number',
                'required' => false,
              },
              'indent' => {
                'type' => 'number',
                'required' => false,
              },
              'leaderSymbol' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'TocTitle' => {
            'keys' => {
              'text' => 'text',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'color' => 'color',
              'background' => 'background',
              'padding' => 'padding',
              'height' => 'height',
            },
            'members' => {
              'text' => {
                'type' => 'text',
                'required' => true,
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'background' => {
                'type' => 'color',
                'required' => false,
              },
              'padding' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Padding',
              },
              'height' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'CrossTabField' => {
            'keys' => {
              'id' => 'id',
              'expression' => 'expression',
              'header' => 'header',
              'sort_order' => 'sortOrder',
              'group_interval' => 'groupInterval',
              'group_interval_range' => 'groupIntervalRange',
              'sort_by_summary' => 'sortBySummary',
              'style_name' => 'styleName',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => true,
              },
              'header' => {
                'type' => 'text',
                'required' => false,
              },
              'sortOrder' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'SortOrder',
              },
              'groupInterval' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabGroupInterval',
              },
              'groupIntervalRange' => {
                'type' => 'number',
                'required' => false,
              },
              'sortBySummary' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'CrossTabSortBySummary',
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
            },
          },
          'CrossTabDataField' => {
            'keys' => {
              'id' => 'id',
              'expression' => 'expression',
              'header' => 'header',
              'summary_type' => 'summaryType',
              'summary_display' => 'summaryDisplay',
              'format' => 'format',
              'null_value_text' => 'nullValueText',
              'style_name' => 'styleName',
              'formatting_rules' => 'formattingRules',
            },
            'members' => {
              'id' => {
                'type' => 'identifier',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => true,
              },
              'header' => {
                'type' => 'text',
                'required' => false,
              },
              'summaryType' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabSummaryType',
              },
              'summaryDisplay' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabSummaryDisplay',
              },
              'format' => {
                'type' => 'string',
                'required' => false,
              },
              'nullValueText' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'formattingRules' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'FormattingRuleRef',
              },
            },
          },
          'CrossTabSortBySummary' => {
            'keys' => {
              'data_field' => 'dataField',
              'sort_order' => 'sortOrder',
            },
            'members' => {
              'dataField' => {
                'type' => 'identifier',
                'required' => true,
              },
              'sortOrder' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'SortOrder',
              },
            },
          },
          'CrossTabLayout' => {
            'keys' => {
              'column_total_header_position' => 'columnTotalHeaderPosition',
              'row_total_header_position' => 'rowTotalHeaderPosition',
              'column_totals_position' => 'columnTotalsPosition',
              'row_totals_position' => 'rowTotalsPosition',
              'corner_header_display_mode' => 'cornerHeaderDisplayMode',
              'data_field_layout' => 'dataFieldLayout',
              'hierarchical_row_layout' => 'hierarchicalRowLayout',
            },
            'members' => {
              'columnTotalHeaderPosition' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabTotalHeaderPosition',
              },
              'rowTotalHeaderPosition' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabTotalHeaderPosition',
              },
              'columnTotalsPosition' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabTotalsPosition',
              },
              'rowTotalsPosition' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabTotalsPosition',
              },
              'cornerHeaderDisplayMode' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabCornerHeader',
              },
              'dataFieldLayout' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabDataFieldLayout',
              },
              'hierarchicalRowLayout' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'CrossTabPrint' => {
            'keys' => {
              'print_layout' => 'printLayout',
              'across_then_down_offset' => 'acrossThenDownOffset',
              'print_totals_for_single_values' => 'printTotalsForSingleValues',
              'repeat_row_headers' => 'repeatRowHeaders',
              'repeat_column_headers' => 'repeatColumnHeaders',
            },
            'members' => {
              'printLayout' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'CrossTabPrintLayout',
              },
              'acrossThenDownOffset' => {
                'type' => 'number',
                'required' => false,
              },
              'printTotalsForSingleValues' => {
                'type' => 'boolean',
                'required' => false,
              },
              'repeatRowHeaders' => {
                'type' => 'boolean',
                'required' => false,
              },
              'repeatColumnHeaders' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'Sparkline' => {
            'discriminator' => 'kind',
            'vocabulary' => 'SparklineKind',
            'variants' => {
              'line' => 'ReportLineSparkline',
              'area' => 'ReportAreaSparkline',
              'bar' => 'ReportBarSparkline',
              'winLoss' => 'ReportWinLossSparkline',
            },
          },
          'ReportLineSparkline' => {
            'keys' => {
              'color' => 'color',
              'highlight_start_point' => 'highlightStartPoint',
              'highlight_end_point' => 'highlightEndPoint',
              'highlight_min_point' => 'highlightMinPoint',
              'highlight_max_point' => 'highlightMaxPoint',
              'highlight_negative_points' => 'highlightNegativePoints',
              'start_point_color' => 'startPointColor',
              'end_point_color' => 'endPointColor',
              'min_point_color' => 'minPointColor',
              'max_point_color' => 'maxPointColor',
              'negative_point_color' => 'negativePointColor',
              'range_min' => 'rangeMin',
              'range_max' => 'rangeMax',
              'line_width' => 'lineWidth',
              'marker_size' => 'markerSize',
            },
            'members' => {
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'highlightStartPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightEndPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightMinPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightMaxPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightNegativePoints' => {
                'type' => 'boolean',
                'required' => false,
              },
              'startPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'endPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'minPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'maxPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'negativePointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'rangeMin' => {
                'type' => 'number',
                'required' => false,
              },
              'rangeMax' => {
                'type' => 'number',
                'required' => false,
              },
              'lineWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'markerSize' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'ReportAreaSparkline' => {
            'keys' => {
              'color' => 'color',
              'highlight_start_point' => 'highlightStartPoint',
              'highlight_end_point' => 'highlightEndPoint',
              'highlight_min_point' => 'highlightMinPoint',
              'highlight_max_point' => 'highlightMaxPoint',
              'highlight_negative_points' => 'highlightNegativePoints',
              'start_point_color' => 'startPointColor',
              'end_point_color' => 'endPointColor',
              'min_point_color' => 'minPointColor',
              'max_point_color' => 'maxPointColor',
              'negative_point_color' => 'negativePointColor',
              'range_min' => 'rangeMin',
              'range_max' => 'rangeMax',
              'line_width' => 'lineWidth',
              'marker_size' => 'markerSize',
              'area_opacity' => 'areaOpacity',
            },
            'members' => {
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'highlightStartPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightEndPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightMinPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightMaxPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightNegativePoints' => {
                'type' => 'boolean',
                'required' => false,
              },
              'startPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'endPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'minPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'maxPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'negativePointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'rangeMin' => {
                'type' => 'number',
                'required' => false,
              },
              'rangeMax' => {
                'type' => 'number',
                'required' => false,
              },
              'lineWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'markerSize' => {
                'type' => 'number',
                'required' => false,
              },
              'areaOpacity' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'ReportBarSparkline' => {
            'keys' => {
              'color' => 'color',
              'highlight_start_point' => 'highlightStartPoint',
              'highlight_end_point' => 'highlightEndPoint',
              'highlight_min_point' => 'highlightMinPoint',
              'highlight_max_point' => 'highlightMaxPoint',
              'highlight_negative_points' => 'highlightNegativePoints',
              'start_point_color' => 'startPointColor',
              'end_point_color' => 'endPointColor',
              'min_point_color' => 'minPointColor',
              'max_point_color' => 'maxPointColor',
              'negative_point_color' => 'negativePointColor',
              'range_min' => 'rangeMin',
              'range_max' => 'rangeMax',
              'bar_distance' => 'barDistance',
            },
            'members' => {
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'highlightStartPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightEndPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightMinPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightMaxPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightNegativePoints' => {
                'type' => 'boolean',
                'required' => false,
              },
              'startPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'endPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'minPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'maxPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'negativePointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'rangeMin' => {
                'type' => 'number',
                'required' => false,
              },
              'rangeMax' => {
                'type' => 'number',
                'required' => false,
              },
              'barDistance' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'ReportWinLossSparkline' => {
            'keys' => {
              'color' => 'color',
              'highlight_start_point' => 'highlightStartPoint',
              'highlight_end_point' => 'highlightEndPoint',
              'highlight_min_point' => 'highlightMinPoint',
              'highlight_max_point' => 'highlightMaxPoint',
              'highlight_negative_points' => 'highlightNegativePoints',
              'start_point_color' => 'startPointColor',
              'end_point_color' => 'endPointColor',
              'min_point_color' => 'minPointColor',
              'max_point_color' => 'maxPointColor',
              'negative_point_color' => 'negativePointColor',
              'range_min' => 'rangeMin',
              'range_max' => 'rangeMax',
              'bar_distance' => 'barDistance',
            },
            'members' => {
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'highlightStartPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightEndPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightMinPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightMaxPoint' => {
                'type' => 'boolean',
                'required' => false,
              },
              'highlightNegativePoints' => {
                'type' => 'boolean',
                'required' => false,
              },
              'startPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'endPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'minPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'maxPointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'negativePointColor' => {
                'type' => 'color',
                'required' => false,
              },
              'rangeMin' => {
                'type' => 'number',
                'required' => false,
              },
              'rangeMax' => {
                'type' => 'number',
                'required' => false,
              },
              'barDistance' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'TableRow' => {
            'keys' => {
              'height' => 'height',
              'style_name' => 'styleName',
              'cells' => 'cells',
            },
            'members' => {
              'height' => {
                'type' => 'number',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
              'cells' => {
                'type' => 'array',
                'required' => true,
                'ref' => 'TableCell',
              },
            },
          },
          'TableCell' => {
            'keys' => {
              'text' => 'text',
              'expression' => 'expression',
              'column_span' => 'columnSpan',
              'row_span' => 'rowSpan',
              'align' => 'align',
              'format' => 'format',
              'style_name' => 'styleName',
            },
            'members' => {
              'text' => {
                'type' => 'string',
                'required' => false,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'columnSpan' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'rowSpan' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'align' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TextAlign',
              },
              'format' => {
                'type' => 'string',
                'required' => false,
              },
              'styleName' => {
                'type' => 'identifier',
                'required' => false,
              },
            },
          },
          'ChartTitle' => {
            'keys' => {
              'text' => 'text',
              'expression' => 'expression',
              'dock' => 'dock',
              'alignment' => 'alignment',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'color' => 'color',
              'indent' => 'indent',
              'max_lines' => 'maxLines',
              'visible' => 'visible',
            },
            'members' => {
              'text' => {
                'type' => 'text',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'dock' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ChartDock',
              },
              'alignment' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ChartTitleAlignment',
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'indent' => {
                'type' => 'number',
                'required' => false,
              },
              'maxLines' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'visible' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ChartAxis' => {
            'keys' => {
              'title' => 'title',
              'range' => 'range',
              'grid_lines' => 'gridLines',
            },
            'members' => {
              'title' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'AxisTitle',
              },
              'range' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'AxisRange',
              },
              'gridLines' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'GridLines',
              },
            },
          },
          'AxisTitle' => {
            'keys' => {
              'text' => 'text',
              'expression' => 'expression',
              'alignment' => 'alignment',
              'font' => 'font',
              'size' => 'size',
              'bold' => 'bold',
              'italic' => 'italic',
              'color' => 'color',
              'max_lines' => 'maxLines',
              'visible' => 'visible',
            },
            'members' => {
              'text' => {
                'type' => 'text',
                'required' => true,
              },
              'expression' => {
                'type' => 'string',
                'required' => false,
              },
              'alignment' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'ChartTitleAlignment',
              },
              'font' => {
                'type' => 'string',
                'required' => false,
              },
              'size' => {
                'type' => 'number',
                'required' => false,
              },
              'bold' => {
                'type' => 'boolean',
                'required' => false,
              },
              'italic' => {
                'type' => 'boolean',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'maxLines' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'visible' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'AxisRange' => {
            'keys' => {
              'min' => 'min',
              'max' => 'max',
            },
            'members' => {
              'min' => {
                'type' => 'number',
                'required' => false,
              },
              'max' => {
                'type' => 'number',
                'required' => false,
              },
            },
          },
          'GridLines' => {
            'keys' => {
              'visible' => 'visible',
              'color' => 'color',
              'style' => 'style',
              'minor_visible' => 'minorVisible',
              'minor_color' => 'minorColor',
              'minor_style' => 'minorStyle',
              'minor_count' => 'minorCount',
            },
            'members' => {
              'visible' => {
                'type' => 'boolean',
                'required' => false,
              },
              'color' => {
                'type' => 'color',
                'required' => false,
              },
              'style' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'StrokeStyle',
              },
              'minorVisible' => {
                'type' => 'boolean',
                'required' => false,
              },
              'minorColor' => {
                'type' => 'color',
                'required' => false,
              },
              'minorStyle' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'StrokeStyle',
              },
              'minorCount' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 9,
              },
            },
          },
          'PaletteEntry' => {
            'keys' => {
              'color' => 'color',
            },
            'members' => {
              'color' => {
                'type' => 'color',
                'required' => true,
              },
            },
          },
          'SeriesTemplate' => {
            'keys' => {
              'type' => 'type',
              'category' => 'category',
              'value' => 'value',
              'name_prefix' => 'namePrefix',
              'name_postfix' => 'namePostfix',
            },
            'members' => {
              'type' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'SeriesType',
              },
              'category' => {
                'type' => 'string',
                'required' => false,
              },
              'value' => {
                'type' => 'string',
                'required' => true,
              },
              'namePrefix' => {
                'type' => 'text',
                'required' => false,
              },
              'namePostfix' => {
                'type' => 'text',
                'required' => false,
              },
            },
          },
          'SignatureOptions' => {
            'keys' => {
              'display_document_signature' => 'displayDocumentSignature',
              'image_display_mode' => 'imageDisplayMode',
              'show_captions' => 'showCaptions',
              'show_certificate_name' => 'showCertificateName',
              'show_distinguished_name' => 'showDistinguishedName',
              'show_location' => 'showLocation',
              'show_signature_date' => 'showSignatureDate',
              'show_signature_reason' => 'showSignatureReason',
            },
            'members' => {
              'displayDocumentSignature' => {
                'type' => 'boolean',
                'required' => false,
              },
              'imageDisplayMode' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PdfSignatureImage',
              },
              'showCaptions' => {
                'type' => 'boolean',
                'required' => false,
              },
              'showCertificateName' => {
                'type' => 'boolean',
                'required' => false,
              },
              'showDistinguishedName' => {
                'type' => 'boolean',
                'required' => false,
              },
              'showLocation' => {
                'type' => 'boolean',
                'required' => false,
              },
              'showSignatureDate' => {
                'type' => 'boolean',
                'required' => false,
              },
              'showSignatureReason' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'ExportOptions' => {
            'keys' => {
              'pdf' => 'pdf',
              'docx' => 'docx',
              'xlsx' => 'xlsx',
              'html' => 'html',
              'peppol' => 'peppol',
              'factur_x' => 'facturX',
              'iso20022' => 'iso20022',
              'tabular' => 'tabular',
            },
            'members' => {
              'pdf' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'PdfExportOptions',
              },
              'docx' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'DocxExportOptions',
              },
              'xlsx' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'XlsxExportOptions',
              },
              'html' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'HtmlExportOptions',
              },
              'peppol' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'PeppolExportOptions',
              },
              'facturX' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'FacturXExportOptions',
              },
              'iso20022' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'Iso20022ExportOptions',
              },
              'tabular' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'TabularExportOptions',
              },
            },
          },
          'PdfExportOptions' => {
            'keys' => {
              'title' => 'title',
              'author' => 'author',
              'subject' => 'subject',
              'keywords' => 'keywords',
              'application' => 'application',
              'producer' => 'producer',
              'export_bookmarks' => 'exportBookmarks',
              'pdf_a_compatibility' => 'pdfACompatibility',
              'pdf_ua_compatibility' => 'pdfUACompatibility',
              'pdf_transparency_handling' => 'pdfTransparencyHandling',
              'pdf_attachments' => 'pdfAttachments',
              'image_quality' => 'imageQuality',
              'convert_images_to_jpeg' => 'convertImagesToJpeg',
              'rasterization_resolution' => 'rasterizationResolution',
              'page_range' => 'pageRange',
            },
            'members' => {
              'title' => {
                'type' => 'string',
                'required' => false,
              },
              'author' => {
                'type' => 'string',
                'required' => false,
              },
              'subject' => {
                'type' => 'string',
                'required' => false,
              },
              'keywords' => {
                'type' => 'string',
                'required' => false,
              },
              'application' => {
                'type' => 'string',
                'required' => false,
              },
              'producer' => {
                'type' => 'string',
                'required' => false,
              },
              'exportBookmarks' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pdfACompatibility' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PdfACompatibility',
              },
              'pdfUACompatibility' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PdfUACompatibility',
              },
              'pdfTransparencyHandling' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PdfTransparencyHandling',
              },
              'pdfAttachments' => {
                'type' => 'array',
                'required' => false,
                'ref' => 'PdfAttachment',
              },
              'imageQuality' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PdfJpegImageQuality',
              },
              'convertImagesToJpeg' => {
                'type' => 'boolean',
                'required' => false,
              },
              'rasterizationResolution' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 4294967295,
              },
              'pageRange' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'DocxExportOptions' => {
            'keys' => {
              'title' => 'title',
              'author' => 'author',
              'subject' => 'subject',
              'keywords' => 'keywords',
              'category' => 'category',
              'comments' => 'comments',
            },
            'members' => {
              'title' => {
                'type' => 'string',
                'required' => false,
              },
              'author' => {
                'type' => 'string',
                'required' => false,
              },
              'subject' => {
                'type' => 'string',
                'required' => false,
              },
              'keywords' => {
                'type' => 'string',
                'required' => false,
              },
              'category' => {
                'type' => 'string',
                'required' => false,
              },
              'comments' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'XlsxExportOptions' => {
            'keys' => {
              'export_mode' => 'exportMode',
              'text_export_mode' => 'textExportMode',
              'raw_data_mode' => 'rawDataMode',
              'sheet_name' => 'sheetName',
              'show_grid_lines' => 'showGridLines',
              'page_range' => 'pageRange',
              'export_hyperlinks' => 'exportHyperlinks',
              'right_to_left_document' => 'rightToLeftDocument',
              'title' => 'title',
              'author' => 'author',
              'subject' => 'subject',
              'keywords' => 'keywords',
              'category' => 'category',
              'comments' => 'comments',
            },
            'members' => {
              'exportMode' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'XlsxExportMode',
              },
              'textExportMode' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'XlsxTextExportMode',
              },
              'rawDataMode' => {
                'type' => 'boolean',
                'required' => false,
              },
              'sheetName' => {
                'type' => 'string',
                'required' => false,
              },
              'showGridLines' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageRange' => {
                'type' => 'string',
                'required' => false,
              },
              'exportHyperlinks' => {
                'type' => 'boolean',
                'required' => false,
              },
              'rightToLeftDocument' => {
                'type' => 'boolean',
                'required' => false,
              },
              'title' => {
                'type' => 'string',
                'required' => false,
              },
              'author' => {
                'type' => 'string',
                'required' => false,
              },
              'subject' => {
                'type' => 'string',
                'required' => false,
              },
              'keywords' => {
                'type' => 'string',
                'required' => false,
              },
              'category' => {
                'type' => 'string',
                'required' => false,
              },
              'comments' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'HtmlExportOptions' => {
            'keys' => {
              'mode' => 'mode',
              'page_range' => 'pageRange',
              'export_hyperlinks' => 'exportHyperlinks',
              'export_bookmarks' => 'exportBookmarks',
              'page_border_color' => 'pageBorderColor',
              'page_border_width' => 'pageBorderWidth',
              'class_prefix' => 'classPrefix',
              'title' => 'title',
              'author' => 'author',
              'keywords' => 'keywords',
              'description' => 'description',
            },
            'members' => {
              'mode' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'HtmlExportMode',
              },
              'pageRange' => {
                'type' => 'string',
                'required' => false,
              },
              'exportHyperlinks' => {
                'type' => 'boolean',
                'required' => false,
              },
              'exportBookmarks' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pageBorderColor' => {
                'type' => 'color',
                'required' => false,
              },
              'pageBorderWidth' => {
                'type' => 'number',
                'required' => false,
              },
              'classPrefix' => {
                'type' => 'string',
                'required' => false,
              },
              'title' => {
                'type' => 'string',
                'required' => false,
              },
              'author' => {
                'type' => 'string',
                'required' => false,
              },
              'keywords' => {
                'type' => 'string',
                'required' => false,
              },
              'description' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'Payment' => {
            'keys' => {
              'kind' => 'kind',
              'version' => 'version',
              'beneficiary' => 'beneficiary',
              'iban' => 'iban',
              'bic' => 'bic',
              'amount' => 'amount',
              'purpose' => 'purpose',
              'reference' => 'reference',
              'remittance' => 'remittance',
              'information' => 'information',
            },
            'members' => {
              'kind' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'PaymentQrKind',
              },
              'version' => {
                'type' => 'integer',
                'required' => false,
                'min' => 1,
                'max' => 2,
              },
              'beneficiary' => {
                'type' => 'string',
                'required' => true,
              },
              'iban' => {
                'type' => 'string',
                'required' => true,
              },
              'bic' => {
                'type' => 'string',
                'required' => false,
              },
              'amount' => {
                'type' => 'string',
                'required' => false,
              },
              'purpose' => {
                'type' => 'string',
                'required' => false,
              },
              'reference' => {
                'type' => 'string',
                'required' => false,
              },
              'remittance' => {
                'type' => 'string',
                'required' => false,
              },
              'information' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'Composite' => {
            'keys' => {
              'kind' => 'kind',
              'payload' => 'payload',
            },
            'members' => {
              'kind' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'CompositeKind',
              },
              'payload' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'Vin' => {
            'keys' => {
              'number' => 'number',
              'require_check_digit' => 'requireCheckDigit',
            },
            'members' => {
              'number' => {
                'type' => 'string',
                'required' => true,
              },
              'requireCheckDigit' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'Publication' => {
            'keys' => {
              'kind' => 'kind',
              'number' => 'number',
            },
            'members' => {
              'kind' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'PublicationKind',
              },
              'number' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'Identcode' => {
            'keys' => {
              'number' => 'number',
            },
            'members' => {
              'number' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'Leitcode' => {
            'keys' => {
              'number' => 'number',
            },
            'members' => {
              'number' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'Sscc' => {
            'keys' => {
              'number' => 'number',
            },
            'members' => {
              'number' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'Cepnet' => {
            'keys' => {
              'number' => 'number',
            },
            'members' => {
              'number' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'Hibc' => {
            'keys' => {
              'lic' => 'lic',
              'pcn' => 'pcn',
              'unit_of_measure' => 'unitOfMeasure',
            },
            'members' => {
              'lic' => {
                'type' => 'string',
                'required' => true,
              },
              'pcn' => {
                'type' => 'string',
                'required' => true,
              },
              'unitOfMeasure' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'Gs1DigitalLink' => {
            'keys' => {
              'base_url' => 'baseUrl',
              'element_string' => 'elementString',
              'primary_key' => 'primaryKey',
            },
            'members' => {
              'baseUrl' => {
                'type' => 'string',
                'required' => true,
              },
              'elementString' => {
                'type' => 'string',
                'required' => true,
              },
              'primaryKey' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'Gs1PrimaryKey',
              },
            },
          },
          'Postpac' => {
            'keys' => {
              'franking_licence' => 'frankingLicence',
              'item_number' => 'itemNumber',
            },
            'members' => {
              'frankingLicence' => {
                'type' => 'string',
                'required' => true,
              },
              'itemNumber' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
          'SwissQrBill' => {
            'keys' => {
              'iban' => 'iban',
              'creditor_name' => 'creditorName',
              'creditor_street' => 'creditorStreet',
              'creditor_building_number' => 'creditorBuildingNumber',
              'creditor_postal_code' => 'creditorPostalCode',
              'creditor_town' => 'creditorTown',
              'creditor_country' => 'creditorCountry',
              'amount' => 'amount',
              'currency' => 'currency',
              'reference_type' => 'referenceType',
              'reference' => 'reference',
              'unstructured_message' => 'unstructuredMessage',
              'billing_information' => 'billingInformation',
              'debtor_name' => 'debtorName',
              'debtor_street' => 'debtorStreet',
              'debtor_building_number' => 'debtorBuildingNumber',
              'debtor_postal_code' => 'debtorPostalCode',
              'debtor_town' => 'debtorTown',
              'debtor_country' => 'debtorCountry',
              'alternative_procedure1' => 'alternativeProcedure1',
              'alternative_procedure2' => 'alternativeProcedure2',
            },
            'members' => {
              'iban' => {
                'type' => 'string',
                'required' => true,
              },
              'creditorName' => {
                'type' => 'string',
                'required' => true,
              },
              'creditorStreet' => {
                'type' => 'string',
                'required' => false,
              },
              'creditorBuildingNumber' => {
                'type' => 'string',
                'required' => false,
              },
              'creditorPostalCode' => {
                'type' => 'string',
                'required' => true,
              },
              'creditorTown' => {
                'type' => 'string',
                'required' => true,
              },
              'creditorCountry' => {
                'type' => 'string',
                'required' => true,
              },
              'amount' => {
                'type' => 'string',
                'required' => false,
              },
              'currency' => {
                'type' => 'string',
                'required' => true,
              },
              'referenceType' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'SwissQrReferenceType',
              },
              'reference' => {
                'type' => 'string',
                'required' => false,
              },
              'unstructuredMessage' => {
                'type' => 'string',
                'required' => false,
              },
              'billingInformation' => {
                'type' => 'string',
                'required' => false,
              },
              'debtorName' => {
                'type' => 'string',
                'required' => false,
              },
              'debtorStreet' => {
                'type' => 'string',
                'required' => false,
              },
              'debtorBuildingNumber' => {
                'type' => 'string',
                'required' => false,
              },
              'debtorPostalCode' => {
                'type' => 'string',
                'required' => false,
              },
              'debtorTown' => {
                'type' => 'string',
                'required' => false,
              },
              'debtorCountry' => {
                'type' => 'string',
                'required' => false,
              },
              'alternativeProcedure1' => {
                'type' => 'string',
                'required' => false,
              },
              'alternativeProcedure2' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'PeppolExportOptions' => {
            'keys' => {
              'source' => 'source',
              'mapping' => 'mapping',
              'profile' => 'profile',
              'customization' => 'customization',
              'embed_pdf' => 'embedPdf',
              'attachment' => 'attachment',
            },
            'members' => {
              'source' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PeppolSource',
              },
              'mapping' => {
                'type' => 'opaque',
                'required' => false,
              },
              'profile' => {
                'type' => 'string',
                'required' => false,
              },
              'customization' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'PeppolCustomization',
              },
              'embedPdf' => {
                'type' => 'boolean',
                'required' => false,
              },
              'attachment' => {
                'type' => 'object',
                'required' => false,
                'ref' => 'PeppolAttachment',
              },
            },
          },
          'PeppolAttachment' => {
            'keys' => {
              'filename' => 'filename',
              'description' => 'description',
            },
            'members' => {
              'filename' => {
                'type' => 'string',
                'required' => false,
              },
              'description' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'TabularExportOptions' => {
            'keys' => {
              'table' => 'table',
              'header' => 'header',
              'totals' => 'totals',
              'null_text' => 'nullText',
              'line_ending' => 'lineEnding',
              'quote' => 'quote',
              'bom' => 'bom',
              'formula_guard' => 'formulaGuard',
              'typed_values' => 'typedValues',
              'pretty' => 'pretty',
            },
            'members' => {
              'table' => {
                'type' => 'identifier',
                'required' => true,
              },
              'header' => {
                'type' => 'boolean',
                'required' => false,
              },
              'totals' => {
                'type' => 'boolean',
                'required' => false,
              },
              'nullText' => {
                'type' => 'string',
                'required' => false,
              },
              'lineEnding' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TabularLineEnding',
              },
              'quote' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'TabularQuote',
              },
              'bom' => {
                'type' => 'boolean',
                'required' => false,
              },
              'formulaGuard' => {
                'type' => 'boolean',
                'required' => false,
              },
              'typedValues' => {
                'type' => 'boolean',
                'required' => false,
              },
              'pretty' => {
                'type' => 'boolean',
                'required' => false,
              },
            },
          },
          'FacturXExportOptions' => {
            'keys' => {
              'source' => 'source',
              'mapping' => 'mapping',
              'profile' => 'profile',
              'cii_profile' => 'ciiProfile',
              'project_name' => 'projectName',
            },
            'members' => {
              'source' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'FacturXSource',
              },
              'mapping' => {
                'type' => 'opaque',
                'required' => false,
              },
              'profile' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'FacturXProfile',
              },
              'ciiProfile' => {
                'type' => 'vocabulary',
                'required' => false,
                'vocabulary' => 'FacturXCiiProfile',
              },
              'projectName' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'PdfAttachment' => {
            'keys' => {
              'resource_key' => 'resourceKey',
              'filename' => 'filename',
              'media_type' => 'mediaType',
              'relationship' => 'relationship',
              'description' => 'description',
              'schema' => 'schema',
            },
            'members' => {
              'resourceKey' => {
                'type' => 'string',
                'required' => true,
              },
              'filename' => {
                'type' => 'string',
                'required' => true,
              },
              'mediaType' => {
                'type' => 'string',
                'required' => true,
              },
              'relationship' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'PdfAttachmentRelationship',
              },
              'description' => {
                'type' => 'string',
                'required' => false,
              },
              'schema' => {
                'type' => 'string',
                'required' => false,
              },
            },
          },
          'Iso20022ExportOptions' => {
            'keys' => {
              'message' => 'message',
              'mapping' => 'mapping',
            },
            'members' => {
              'message' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'Iso20022Message',
              },
              'mapping' => {
                'type' => 'opaque',
                'required' => true,
              },
            },
          },
          'Pzn' => {
            'keys' => {
              'kind' => 'kind',
              'number' => 'number',
            },
            'members' => {
              'kind' => {
                'type' => 'vocabulary',
                'required' => true,
                'vocabulary' => 'PznKind',
              },
              'number' => {
                'type' => 'string',
                'required' => true,
              },
            },
          },
        })

        # The blocks a report is composed of, and where each holds other blocks.
        BLOCKS = Freezer.copy({
          'Page' => {
            'idPrefix' => 'page',
            'children' => [
              {
                'member' => 'elements',
                'child' => 'Element',
              },
              {
                'member' => 'bands',
                'child' => 'Band',
              },
            ],
          },
          'Band' => {
            'idPrefix' => 'kind',
            'children' => [
              {
                'member' => 'elements',
                'child' => 'Element',
              },
              {
                'member' => 'bands',
                'child' => 'Band',
              },
              {
                'member' => 'subBands',
                'child' => 'Band',
              },
            ],
          },
          'Element' => {
            'idPrefix' => 'kind',
            'children' => [
              {
                'member' => 'children',
                'child' => 'Element',
              },
            ],
          },
        })

        # The members of the template root whose value is fixed; Builder.define_report writes them.
        TEMPLATE_CONSTANTS = Freezer.copy({
          'format' => 'erd-report-template',
          'templateVersion' => 1,
        })
      end
    end
  end
end
