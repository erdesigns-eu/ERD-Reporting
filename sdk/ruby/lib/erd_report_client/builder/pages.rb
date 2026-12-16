# frozen_string_literal: true

module ERDesigns
  module ReportClient
    module Builder
      # A page that is a label's: Builder.define_report fills its size from the report's target.
      class LabelPageDraft < Drafts::PageDraft
      end

      # A page that is a receipt's: Builder.define_report fills its width from the report's target.
      class ReceiptPageDraft < Drafts::PageDraft
      end

      # A label page.
      #
      # The engine refuses a label page that is not its media's size, so the author states no
      # size: Builder.define_report derives it from the target (the media's millimetres, or the
      # DYMO roll's printable rectangle by its sku) and refuses a width or height stated anyway,
      # since two sources for one number can only disagree.
      #
      # @param init [Hash] the members of the page; no width, height, paperKind or landscape
      # @return [LabelPageDraft] the page draft
      def self.label_page(init = {})
        LabelPageDraft.new(init)
      end

      # A receipt page.
      #
      # The engine refuses a receipt page that is not the printable strip of its roll, so the
      # author states no width: Builder.define_report derives it from the target's paper width and
      # density and refuses a width stated anyway. The page states its design height, in points,
      # which the engine leaves free; the strip grows to the length of its data when it renders.
      #
      # @param init [Hash] the members of the page: its design height, and no width, paperKind or landscape
      # @return [ReceiptPageDraft] the page draft
      def self.receipt_page(init = {})
        ReceiptPageDraft.new(init)
      end

      # Fills the size of a page written with label_page or receipt_page from the report's target.
      # A size the author stated is refused, not overridden: two sources for one number can only
      # disagree. A DYMO label page is sized from the engine's roll catalogue by the media's sku.
      #
      # @param draft [Draft, Hash] the page as the author wrote it
      # @param page [Hash] the page's wire hash, which this fills
      # @param target [Hash] the report's target as a wire hash
      # @return [void]
      # @raise [ClientConfigError] the page does not fit the target
      def self.size_from_target(draft, page, target)
        label = draft.is_a?(LabelPageDraft)
        return unless label || draft.is_a?(ReceiptPageDraft)

        wanted = label ? 'label' : 'receipt'
        entry = label ? 'label_page' : 'receipt_page'
        unless target['kind'] == wanted
          raise ClientConfigError, "#{entry} needs a #{wanted} target, and this report's target is #{target['kind']}"
        end

        %w[paperKind landscape].each do |member|
          raise ClientConfigError, "#{entry} takes no #{member}: it is for paper pages" if page.key?(member)
        end

        label ? size_label(page, target) : size_receipt(page, target)
      end
      private_class_method :size_from_target

      # @param page [Hash] the label page's wire hash
      # @param target [Hash] the label target
      # @return [void]
      def self.size_label(page, target)
        language = target['language']
        stated = %w[width height].select { |member| page.key?(member) }
        unless stated.empty?
          raise ClientConfigError,
                "a #{language} label page takes its size from the target's media: omit #{stated.join(' and ')}"
        end

        size = PageSize.label_page_size(target)
        if size.nil?
          if language == PageSize::CATALOGUE_LABEL_LANGUAGE
            sku = (target['media'] || {})['sku']
            raise ClientConfigError,
                  "the roll catalogue has no media.sku #{sku.to_json}, so a #{language} label page cannot be sized"
          end

          raise ClientConfigError,
                "a #{language} label needs a positive target.media.width and target.media.height " \
                'to derive its page size'
        end
        page['width'], page['height'] = size
      end
      private_class_method :size_label

      # @param page [Hash] the receipt page's wire hash
      # @param target [Hash] the receipt target
      # @return [void]
      def self.size_receipt(page, target)
        if page.key?('width')
          raise ClientConfigError, 'a receipt page takes its width from the roll: omit width and state the design height'
        end
        raise ClientConfigError, 'a receipt page states its design height' unless page['height'].is_a?(Numeric)

        width = PageSize.receipt_page_width(target)
        if width.nil?
          raise ClientConfigError,
                'a receipt needs target.paperWidth (58mm or 80mm) and a positive target.density ' \
                'to derive its page width'
        end
        page['width'] = width
      end
      private_class_method :size_receipt
    end
  end
end
