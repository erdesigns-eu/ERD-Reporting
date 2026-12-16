# frozen_string_literal: true

module ERDesigns
  module ReportClient
    module Builder
      # Length units for the template, whose unit is the point.
      module Units
        # Points in an inch.
        POINTS_PER_INCH = 72

        # Millimetres to points, rounded to a thousandth of a point.
        #
        # @param millimetres [Numeric] length in millimetres
        # @return [Float] length in points
        def self.mm(millimetres)
          (millimetres * POINTS_PER_INCH / 25.4 * 1000).round / 1000.0
        end

        # Inches to points.
        #
        # @param inches [Numeric] length in inches
        # @return [Numeric] length in points
        def self.inch(inches)
          inches * POINTS_PER_INCH
        end
      end
    end
  end
end
