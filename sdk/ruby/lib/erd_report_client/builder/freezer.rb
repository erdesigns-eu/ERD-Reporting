# frozen_string_literal: true

module ERDesigns
  module ReportClient
    module Builder
      # Deep, frozen copies of plain data (hashes, arrays, strings).
      module Freezer
        # @param value [Object] a hash, array, string or scalar
        # @return [Object] a deep copy that is frozen all the way down; the argument is untouched
        def self.copy(value)
          case value
          when Hash
            value.each_with_object({}) { |(key, member), out| out[copy(key)] = copy(member) }.freeze
          when Array
            value.map { |item| copy(item) }.freeze
          when String
            value.dup.freeze
          else
            value
          end
        end
      end
    end
  end
end
