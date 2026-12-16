# frozen_string_literal: true

# GENERATED FILE - DO NOT EDIT.
# Generator: scripts/sdk-gen/generate.mjs (emitter: ruby), output pagesize.rb.
# Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
#   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
#   (input digest 851e27dbbf684f7c).
# Regenerate with: node scripts/sdk-gen/generate.mjs

module ERDesigns
  module ReportClient
    module Builder
      # The page size a label's or a receipt's target fixes: the receipt paper table, the roll catalogue and the two derivations.
      module PageSize
        # Points per millimetre: a label's media is declared in millimetres, a page in points.
        POINTS_PER_MILLIMETRE = 72.0 / 25.4

        # Decimal places a derived page size is rounded to.
        PAGE_SIZE_DECIMALS = 3

        # How far the engine lets a page sit from its media's size, in points; the rounding stays well inside it.
        ENGINE_PAGE_SIZE_TOLERANCE = 0.01

        # Hundredths of a point in a point: the unit of the roll catalogue.
        CATALOGUE_UNITS_PER_POINT = 100

        # The label languages whose page is the media's size in millimetres, in points.
        MEDIA_SIZED_LABEL_LANGUAGES = ['zpl', 'tspl', 'epl2', 'cpcl'].freeze

        # The label language whose page is a roll's printable rectangle, by the media's sku.
        CATALOGUE_LABEL_LANGUAGE = 'dymo'

        # The rolls of the catalogue by sku: the printable rectangle, in hundredths of a point.
        DYMO_MEDIA = {
          '11351' => { print_width: 15072, print_height: 5448 }.freeze,
          '11352' => { print_width: 6504, print_height: 14232 }.freeze,
          '11353' => { print_width: 6504, print_height: 6096 }.freeze,
          '11354' => { print_width: 15624, print_height: 8136 }.freeze,
          '11355' => { print_width: 4704, print_height: 12336 }.freeze,
          '11356' => { print_width: 11016, print_height: 23112 }.freeze,
          '14681' => { print_width: 15720, print_height: 15336 }.freeze,
          '1744907' => { print_width: 28800, print_height: 43200 }.freeze,
          '1933081' => { print_width: 7176, print_height: 23112 }.freeze,
          '1933083' => { print_width: 6504, print_height: 6048 }.freeze,
          '1933084' => { print_width: 15624, print_height: 8136 }.freeze,
          '1933085' => { print_width: 4704, print_height: 15936 }.freeze,
          '1933086' => { print_width: 28800, print_height: 43200 }.freeze,
          '1933087' => { print_width: 15960, print_height: 51840 }.freeze,
          '1933088' => { print_width: 15960, print_height: 26688 }.freeze,
          '2166659' => { print_width: 28416, print_height: 59520 }.freeze,
          '30252' => { print_width: 7176, print_height: 23112 }.freeze,
          '30253' => { print_width: 15936, print_height: 23136 }.freeze,
          '30256' => { print_width: 15960, print_height: 26688 }.freeze,
          '30258' => { print_width: 14616, print_height: 17784 }.freeze,
          '30277' => { print_width: 7392, print_height: 22872 }.freeze,
          '30299' => { print_width: 15072, print_height: 5448 }.freeze,
          '30320' => { print_width: 7176, print_height: 23112 }.freeze,
          '30321' => { print_width: 9408, print_height: 23064 }.freeze,
          '30323' => { print_width: 14592, print_height: 26616 }.freeze,
          '30324' => { print_width: 14736, print_height: 17784 }.freeze,
          '30325' => { print_width: 4824, print_height: 40296 }.freeze,
          '30326' => { print_width: 12360, print_height: 20040 }.freeze,
          '30327' => { print_width: 5352, print_height: 22728 }.freeze,
          '30330' => { print_width: 4704, print_height: 12336 }.freeze,
          '30332' => { print_width: 6504, print_height: 6048 }.freeze,
          '30333' => { print_width: 6504, print_height: 6048 }.freeze,
          '30334' => { print_width: 15624, print_height: 8136 }.freeze,
          '30335' => { print_width: 7008, print_height: 7680 }.freeze,
          '30336' => { print_width: 6504, print_height: 14232 }.freeze,
          '30337' => { print_width: 11016, print_height: 23112 }.freeze,
          '30339' => { print_width: 4704, print_height: 18240 }.freeze,
          '30345' => { print_width: 4704, print_height: 15936 }.freeze,
          '30346' => { print_width: 2904, print_height: 11448 }.freeze,
          '30347' => { print_width: 6504, print_height: 8736 }.freeze,
          '30348' => { print_width: 5688, print_height: 6936 }.freeze,
          '30364' => { print_width: 15960, print_height: 26688 }.freeze,
          '30365' => { print_width: 16128, print_height: 22080 }.freeze,
          '30370' => { print_width: 13680, print_height: 14856 }.freeze,
          '30373' => { print_width: 6744, print_height: 5424 }.freeze,
          '30374' => { print_width: 13248, print_height: 22080 }.freeze,
          '30376' => { print_width: 6768, print_height: 11712 }.freeze,
          '30383' => { print_width: 15504, print_height: 48384 }.freeze,
          '30384' => { print_width: 15960, print_height: 51984 }.freeze,
          '30387' => { print_width: 15960, print_height: 73584 }.freeze,
          '30854' => { print_width: 15720, print_height: 15336 }.freeze,
          '30856' => { print_width: 16128, print_height: 26040 }.freeze,
          '30857' => { print_width: 15960, print_height: 26688 }.freeze,
          '30886' => { print_width: 9792, print_height: 9216 }.freeze,
          '99010' => { print_width: 7176, print_height: 23112 }.freeze,
          '99012' => { print_width: 9408, print_height: 23064 }.freeze,
          '99014' => { print_width: 14592, print_height: 26616 }.freeze,
          '99015' => { print_width: 14736, print_height: 17784 }.freeze,
          '99017' => { print_width: 3024, print_height: 12360 }.freeze,
          '99018' => { print_width: 10080, print_height: 51840 }.freeze,
          '99019' => { print_width: 15960, print_height: 51840 }.freeze,
          'S0904980' => { print_width: 28800, print_height: 43200 }.freeze,
        }.freeze

        # The rolls a receipt prints on, by wire value: the paper's width and the dots its head prints across it.
        RECEIPT_PAPER = {
          '58mm' => { width_mm: 58, printable_dots: 384 }.freeze,
          '80mm' => { width_mm: 80, printable_dots: 576 }.freeze,
        }.freeze

        # A real, finite number (not true or false).
        #
        # @param value [Object] any value
        # @return [Boolean]
        def self.number?(value)
          value.is_a?(Integer) || (value.is_a?(Float) && value.finite?)
        end
        private_class_method :number?

        # A length in millimetres in points, rounded half up to 3 decimals.
        #
        # @param millimetres [Numeric] a positive length
        # @return [Float]
        def self.points(millimetres)
          (millimetres * POINTS_PER_MILLIMETRE * 1000 + 0.5).floor / 1000.0
        end
        private_class_method :points

        # The size every page of a label must have, in points: for a language in MEDIA_SIZED_LABEL_LANGUAGES
        # the media's positive, finite width and height in millimetres; for CATALOGUE_LABEL_LANGUAGE the
        # printable rectangle of the roll the media's sku names, which is exact and not rounded.
        #
        # @param target [Hash] the report's target, keyed by wire name
        # @return [Array(Float, Float), nil] width and height, or nil for any other target, for media
        #   without a usable size and for a roll the catalogue does not have
        def self.label_page_size(target)
          return nil unless target.is_a?(Hash) && target['kind'] == 'label'

          media = target['media']
          return nil unless media.is_a?(Hash)

          if target['language'] == CATALOGUE_LABEL_LANGUAGE
            sku = media['sku']
            return nil unless sku.is_a?(String) && DYMO_MEDIA.key?(sku)

            roll = DYMO_MEDIA.fetch(sku)
            return [roll[:print_width] / CATALOGUE_UNITS_PER_POINT.to_f, roll[:print_height] / CATALOGUE_UNITS_PER_POINT.to_f]
          end
          return nil unless MEDIA_SIZED_LABEL_LANGUAGES.include?(target['language'])

          width = media['width']
          height = media['height']
          return nil unless number?(width) && number?(height) && width.positive? && height.positive?

          [points(width), points(height)]
        end

        # The width every page of a receipt must have, in points: the dots the roll's head prints at the
        # target's density, in millimetres.
        #
        # @param target [Hash] the report's target, keyed by wire name
        # @return [Float, nil] the width, or nil for any other target and for a roll or density that is not usable
        def self.receipt_page_width(target)
          return nil unless target.is_a?(Hash) && target['kind'] == 'receipt'

          paper_width = target['paperWidth']
          density = target['density']
          return nil unless paper_width.is_a?(String) && RECEIPT_PAPER.key?(paper_width)
          return nil unless number?(density) && density.positive?

          points(RECEIPT_PAPER.fetch(paper_width)[:printable_dots].to_f / density)
        end
      end
    end
  end
end
