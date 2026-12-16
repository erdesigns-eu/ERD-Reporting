# frozen_string_literal: true

require 'json'

module ERDesigns
  module ReportClient
    # JSON text with every number spelled as ECMAScript's Number::toString spells it.
    #
    # The standard generator writes `1.0e-05` and `288.0` where JavaScript, Go, Java and Kotlin
    # write `0.00001` and `288`. A template or request body must read the same in every SDK, so
    # every document this gem writes goes through {WireJson.generate}.
    module WireJson
      FLOAT_TEXT = /\A(\d+)\.(\d+)(?:e([+-]\d+))?\z/

      module_function

      # Spells a finite Float the way Number.prototype.toString does: no `.0` on an integral value,
      # plain digits from 1e-6 up to (not including) 1e21, an exponent as `1e-7` or `1.5e+300`
      # otherwise, and the shortest digits that read back as the same double (Float#to_s). Negative
      # zero is `0`.
      #
      # @param value [Float] a finite number
      # @return [String]
      # @raise [JSON::GeneratorError] the number is NaN or infinite
      def number(value)
        raise JSON::GeneratorError, "#{value} not allowed in JSON" unless value.finite?
        return '0' if value.zero?

        match = FLOAT_TEXT.match(value.abs.to_s) or raise "unexpected Float#to_s: #{value.abs}"
        digits = match[1] + match[2]
        point = match[1].length + match[3].to_i
        leading = digits[/\A0*/].length
        digits = digits[leading..]
        point -= leading
        digits = digits.sub(/0+\z/, '')
        count = digits.length
        text = value.negative? ? +'-' : +''
        if count <= point && point <= 21
          text << digits << ('0' * (point - count))
        elsif point.positive? && point <= 21
          text << digits[0, point] << '.' << digits[point..]
        elsif point > -6 && point <= 0
          text << '0.' << ('0' * -point) << digits
        else
          shown = point - 1
          text << digits[0]
          text << '.' << digits[1..] if count > 1
          text << 'e' << (shown.negative? ? '-' : '+') << shown.abs.to_s
        end

        text
      end

      # Writes compact JSON with {number} spelling every Float. Strings are escaped by the
      # standard generator; a value that is none of nil, true, false, String, Symbol, Integer,
      # Float, Hash or Array is written by its own `to_json`.
      #
      # @param value [Object] the document
      # @return [String]
      # @raise [JSON::GeneratorError] a Float that is not finite
      def generate(value)
        out = +''
        write(out, value)

        out
      end

      def write(out, value)
        case value
        when nil then out << 'null'
        when true then out << 'true'
        when false then out << 'false'
        when String then out << JSON.generate(value)
        when Symbol then out << JSON.generate(value.to_s)
        when Integer then out << value.to_s
        when Float then out << number(value)
        when Hash
          out << '{'
          first = true
          value.each do |key, item|
            out << ',' unless first
            first = false
            out << JSON.generate(key.to_s) << ':'
            write(out, item)
          end
          out << '}'
        when Array
          out << '['
          value.each_with_index do |item, index|
            out << ',' if index.positive?
            write(out, item)
          end
          out << ']'
        else
          out << value.to_json
        end
      end
      private_class_method :write
    end
  end
end
