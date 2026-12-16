# frozen_string_literal: true

module ERDesigns
  module ReportClient
    module Builder
      # The root of every generated draft.
      #
      # A draft is an immutable record of the members an author has written so far. The generated
      # subclasses add one setter per property; each setter calls the private #set, which returns a
      # new draft and leaves this one unchanged.
      class Draft
        # @return [Hash{String => Object}] the members the author wrote, keyed by wire name; frozen
        attr_reader :members
        # @return [String] the block this draft is: "Page", "Band" or "Element"
        attr_reader :block
        # @return [String, nil] the discriminating kind value, or nil for a block with none
        attr_reader :kind
        # @return [String] the schema name of the object, in Schema::OBJECTS
        attr_reader :schema

        # @param members [Hash] the members written so far, keyed by snake_case or wire name
        # @param block [String] the block name
        # @param kind [String, nil] the discriminant, when the block has one
        # @param schema [String] the schema name of the object
        # @raise [ArgumentError] a member the object does not have
        def initialize(members, block, kind, schema)
          @block = block
          @kind = kind
          @schema = schema
          @members = Wire.wire_members(schema, members).freeze
          freeze
        end

        private

        # A draft of the same class with one member replaced.
        #
        # @param key [String] the wire key
        # @param value [Object] the new value
        # @return [Draft] the new draft
        def set(key, value)
          self.class.new(@members.merge(key => value))
        end
      end
    end
  end
end
