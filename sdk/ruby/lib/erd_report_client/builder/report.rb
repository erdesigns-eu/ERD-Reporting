# frozen_string_literal: true

module ERDesigns
  module ReportClient
    module Builder
      # Defines a report template: a template as typed values, ending in the exact JSON document a
      # render request carries.
      #
      # The thin layer writes the fixed members, defaults the target to paper, proposes
      # identifiers the author left out, sizes label and receipt pages from the target, drops nil
      # members and checks the document against the generated model. It does not rename a member or
      # invent one.
      #
      # @param init [Hash] the template members, snake_case or wire names; pages holds drafts from
      #   Page.of or plain hashes, and target defaults to paper
      # @return [BuiltReport] the built report
      # @raise [ArgumentError] a member or value the model does not allow
      # @raise [ClientConfigError] a label or receipt page that does not fit the target
      def self.define_report(init)
        members = Wire.wire_members(Schema::ROOT, init)
        pages = members.delete('pages')
        target = members.delete('target') || { 'kind' => 'paper' }
        raise ArgumentError, 'template.pages: expected an Array of pages' unless pages.is_a?(Array)

        explicit = pages.map { |page| page_id(page) }.compact
        page_scope = IdentifierScope.new(explicit)
        built = pages.each_with_index.map do |page, index|
          unless page.is_a?(Draft) || page.is_a?(Hash)
            raise ArgumentError, "template.pages[#{index}]: expected a page draft or Hash"
          end

          used = []
          Wire.collect_ids('Page', page, used)
          wire = Wire.object('Page', page, IdentifierScope.new(used), "template.pages[#{index}]")
          wire['id'] = page_scope.next('page') if page_id(page).nil?
          wire
        end
        template = Wire.object(
          Schema::ROOT,
          Schema::TEMPLATE_CONSTANTS.merge(members).merge('target' => target, 'pages' => built),
          nil,
          'template'
        )
        pages.each_with_index { |page, index| size_from_target(page, template['pages'][index], template['target']) }
        BuiltReport.new(template)
      end

      # The page's own identifier, when its author wrote one.
      #
      # @param page [Draft, Hash] a page
      # @return [String, nil]
      def self.page_id(page)
        members, = Wire.parts('Page', page, 'page')
        members['id'].is_a?(String) ? members['id'] : nil
      end
      private_class_method :page_id

      # Pairs a literal with its expression, the two members of an element that prints data. The
      # engine prints the expression's value; the text is only the design-time preview.
      #
      # @param expression [String] the expression the engine evaluates
      # @param preview [String] the design-time text; defaults to the empty string
      # @return [Hash] the two members, to merge into an element
      def self.bind(expression, preview = '')
        { text: preview, expression: expression }
      end
    end
  end
end
