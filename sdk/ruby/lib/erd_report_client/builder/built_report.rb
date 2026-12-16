# frozen_string_literal: true

require 'json'

require_relative '../wire_json'

module ERDesigns
  module ReportClient
    module Builder
      # A built template: the wire document, frozen. Immutable; #with returns a new one.
      class BuiltReport
        # @return [Hash{String => Object}] the wire document: exactly what a render request's
        #   template carries; frozen all the way down
        attr_reader :template

        # @param template [Hash] the finished document
        def initialize(template)
          @template = Freezer.copy(Wire.integral_numbers(template))
          freeze
        end

        # The target kind: "paper", "label" or "receipt".
        #
        # @return [String]
        def kind
          @template['target']['kind']
        end

        # @return [Hash] the wire document
        def to_h
          @template
        end

        # The wire document as JSON text, so that JSON.generate(report) is the template text.
        # Numbers are spelled as ECMAScript spells them (see {ReportClient::WireJson}).
        #
        # @return [String]
        def to_json(*)
          WireJson.generate(@template)
        end

        # A new report with top-level members replaced; nil removes one.
        #
        # @param patch [Hash] members to replace, snake_case or wire names; pages must be plain hashes
        # @return [BuiltReport] the new report; this one is unchanged
        # @raise [ArgumentError] a patch that names format or templateVersion
        def with(patch)
          changes = Wire.wire_members(Schema::ROOT, patch)
          %w[format templateVersion].each do |fixed|
            raise ArgumentError, "#{fixed.inspect} is fixed by the model and cannot be patched" if changes.key?(fixed)
          end
          BuiltReport.new(Wire.object(Schema::ROOT, @template.merge(changes), nil, 'template'))
        end
      end
    end
  end
end
