# frozen_string_literal: true

require 'set'

module ERDesigns
  module ReportClient
    module Builder
      # Proposes identifiers for nodes whose author wrote none, in document order.
      class IdentifierScope
        # @param used [Enumerable<String>] identifiers the author wrote; they are never proposed
        def initialize(used = [])
          @used = Set.new(used)
          @counters = Hash.new(0)
        end

        # The next free "<prefix>-<n>".
        #
        # @param prefix [String] a prefix that starts with a letter
        # @return [String] an identifier no node of the scope uses
        def next(prefix)
          count = @counters[prefix]
          loop do
            count += 1
            id = "#{prefix}-#{count}"
            next if @used.include?(id)

            @counters[prefix] = count
            @used.add(id)
            return id
          end
        end
      end
    end
  end
end
