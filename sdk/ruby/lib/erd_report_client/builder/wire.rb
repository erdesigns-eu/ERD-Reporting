# frozen_string_literal: true

module ERDesigns
  module ReportClient
    module Builder
      # Turns drafts and plain hashes into the wire document, checking them against the generated
      # Schema: unknown members and kinds are refused, every value must match its member's type,
      # required members must be present, identifiers are proposed for blocks that have none, and
      # nil members are dropped.
      module Wire
        # The members of a draft or hash under their wire names.
        #
        # @param schema [String] the schema name
        # @param members [Hash] members keyed by snake_case or wire name, as strings or symbols
        # @return [Hash{String => Object}] the members keyed by wire name
        # @raise [ArgumentError] a member the object does not have
        def self.wire_members(schema, members)
          known = entry(schema)
          unless members.is_a?(Hash)
            raise ArgumentError, "#{schema}: expected a Hash of members, got #{members.class}"
          end

          members.each_with_object({}) do |(key, value), out|
            wire = known["members"].key?(key.to_s) ? key.to_s : known["keys"][key.to_s]
            raise ArgumentError, "#{schema} has no member #{key.inspect}" if wire.nil?

            out[wire] = value
          end
        end

        # Collects the identifiers the author wrote in a block tree.
        #
        # @param ref [String] the block: "Page", "Band" or "Element"
        # @param value [Draft, Hash] a draft or plain block
        # @param into [Set<String>, Array<String>] receives the identifiers
        # @return [void]
        def self.collect_ids(ref, value, into)
          members, = parts(ref, value, ref)
          into << members['id'] if members['id'].is_a?(String)
          Schema::BLOCKS[ref]['children'].each do |child|
            list = members[child['member']]
            next unless list.is_a?(Array)

            list.each { |item| collect_ids(child['child'], item, into) if item.is_a?(Draft) || item.is_a?(Hash) }
          end
        end

        # Turns a draft or plain hash into its wire hash.
        #
        # @param ref [String] the object name in the schema
        # @param value [Draft, Hash] the draft or plain object
        # @param scope [IdentifierScope, nil] where identifiers of blocks without one come from
        # @param path [String] where the value sits, for errors
        # @return [Hash{String => Object}] the wire object
        # @raise [ArgumentError] a value the model does not allow
        def self.object(ref, value, scope, path)
          members, kind, name = parts(ref, value, path)
          specs = entry(name)['members']
          discriminated = entry(ref).key?('variants')
          block = Schema::BLOCKS[ref]
          out = {}
          if block
            id = members['id']
            raise ArgumentError, "#{path}.id: expected a String" unless id.nil? || id.is_a?(String)

            if id.nil?
              prefix = block['idPrefix'] == 'kind' ? kind : block['idPrefix']
              if scope.nil? || prefix.nil?
                raise ArgumentError, "#{path}: a #{ref} without an id needs an identifier scope and a kind"
              end

              id = scope.next(prefix)
            end
            out['id'] = id
          end
          out['kind'] = kind if discriminated
          children = block ? block['children'].map { |child| child['member'] } : []
          members.each do |key, member|
            next if member.nil? || (block && key == 'id')

            if children.include?(key)
              out[key] = nil # placeholder: children are numbered in the block table's order
            else
              out[key] = value(specs[key], member, scope, "#{path}.#{key}")
            end
          end
          children.each do |key|
            out[key] = value(specs[key], members[key], scope, "#{path}.#{key}") if out.key?(key)
          end
          specs.each do |key, spec|
            next unless spec['required'] && !(block && key == 'id') && !out.key?(key)

            raise ArgumentError, "#{path}: the #{ref} is missing the required member #{key.inspect}"
          end

          out
        end

        # Checks one value against its member spec and returns its wire form.
        #
        # @param spec [Hash] the member's schema record
        # @param value [Object] the value
        # @param scope [IdentifierScope, nil] the identifier scope
        # @param path [String] where the value sits, for errors
        # @return [Object] the wire value
        # @raise [ArgumentError] a value of the wrong type or outside the vocabulary
        def self.value(spec, value, scope, path)
          case spec['type']
          when 'text', 'string', 'identifier', 'color'
            value.is_a?(String) ? value : wrong(path, 'a String', value)
          when 'number'
            ok = value.is_a?(Integer) || (value.is_a?(Float) && value.finite?)
            ok ? value : wrong(path, 'a finite number', value)
          when 'integer'
            wrong(path, 'an Integer', value) unless value.is_a?(Integer)
            raise ArgumentError, "#{path}: #{value} is below #{spec['min']}" if spec['min'] && value < spec['min']
            raise ArgumentError, "#{path}: #{value} is above #{spec['max']}" if spec['max'] && value > spec['max']

            value
          when 'boolean'
            [true, false].include?(value) ? value : wrong(path, 'true or false', value)
          when 'opaque'
            value.is_a?(Hash) ? Freezer.copy(value) : wrong(path, 'a Hash', value)
          when 'const'
            return value if value.eql?(spec['value'])

            raise ArgumentError, "#{path}: must be #{spec['value'].inspect}"
          when 'vocabulary'
            values = Vocabulary.const_get(spec['vocabulary'])::VALUES
            text = value.is_a?(Symbol) ? value.to_s : value
            return text if text.is_a?(String) && values.include?(text)

            raise ArgumentError, "#{path}: #{value.inspect} is not a #{spec['vocabulary']} value"
          when 'object'
            wrong(path, 'a Hash', value) unless value.is_a?(Hash) || value.is_a?(Draft)

            object(spec['ref'], value, scope, path)
          when 'array'
            wrong(path, 'an Array', value) unless value.is_a?(Array)

            value.each_with_index.map do |item, index|
              unless item.is_a?(Hash) || item.is_a?(Draft)
                wrong("#{path}[#{index}]", 'a Hash', item)
              end

              object(spec['ref'], item, scope, "#{path}[#{index}]")
            end
          else
            raise "#{path}: no handling for the type tag #{spec['type']}"
          end
        end

        # The wire members, discriminant and schema name of a draft or plain hash.
        #
        # @param ref [String] the object name the value must be
        # @param value [Draft, Hash] a draft or plain object
        # @param path [String] where the value sits, for errors
        # @return [Array(Hash, String, String)] members, kind (or nil) and schema name
        def self.parts(ref, value, path)
          if value.is_a?(Draft)
            raise ArgumentError, "#{path}: expected a #{ref}, got a #{value.block} draft" unless value.block == ref

            return [value.members, value.kind, value.schema]
          end
          wrong(path, 'a Hash', value) unless value.is_a?(Hash)

          top = entry(ref)
          return [wire_members(ref, value), nil, ref] unless top.key?('variants')

          kind = value['kind'] || value[:kind]
          kind = kind.to_s unless kind.nil?
          choices = top['variants'].keys.join(', ')
          raise ArgumentError, "#{path}: a #{ref} needs a kind, one of #{choices}" if kind.nil?

          name = top['variants'][kind]
          raise ArgumentError, "#{path}: #{kind.inspect} is not a #{ref} kind; expected one of #{choices}" if name.nil?

          members = wire_members(name, value.reject { |key, _| key.to_s == 'kind' })
          [members, kind, name]
        end

        # @param name [String] a schema name
        # @return [Hash] its schema record
        def self.entry(name)
          Schema::OBJECTS.fetch(name) { raise ArgumentError, "the model has no object #{name.inspect}" }
        end

        # The largest magnitude JavaScript's JSON.stringify spells as digits; from 1e21 it uses an exponent.
        INTEGRAL_LIMIT = 1e21

        # A copy of a JSON value in which a finite Float with no fractional part is an Integer, so the
        # text carries `288`, never `288.0`, whichever SDK wrote it. A fractional Float stays a Float:
        # Float#to_s is the shortest text that reads back as the same double.
        #
        # @param value [Object] a hash, array or scalar
        # @return [Object] the value with its integral Floats as Integers
        def self.integral_numbers(value)
          case value
          when Hash
            value.each_with_object({}) { |(key, member), out| out[key] = integral_numbers(member) }
          when Array
            value.map { |item| integral_numbers(item) }
          when Float
            value.finite? && value == value.floor && value.abs < INTEGRAL_LIMIT ? value.to_i : value
          else
            value
          end
        end

        # @raise [ArgumentError] always
        def self.wrong(path, expected, value)
          raise ArgumentError, "#{path}: expected #{expected}, got #{value.class}"
        end
        private_class_method :entry, :wrong
      end
    end
  end
end
