module ERDesigns
  module ReportClient
    # One render request, built fluently and immutable; the members mirror the protocol-2
    # manifest.
    class RenderRequest
      def self.pdf(template)
        new(format: 'pdf', template: template)
      end

      def self.format(format, template)
        new(format: format, template: template)
      end

      # A stored template by id (Cloud only).
      def self.template_by_id(template_id)
        new(format: 'pdf', template_id: template_id)
      end

      def initialize(values)
        @values = values.dup.freeze
      end

      def with_data(data)
        with(:data, data)
      end

      def with_locale(locale)
        with(:locale, locale)
      end

      def with_time_zone(time_zone)
        with(:time_zone, time_zone)
      end

      def with_style_sheet(styles)
        with(:style_sheet, styles)
      end

      def with_export_options(options)
        with(:export_options, options)
      end

      FACTURX_MEMBERS = %i[ciiProfile projectName].freeze
      TABULAR_MEMBERS = %i[table header totals nullText lineEnding quote bom formulaGuard typedValues pretty].freeze

      # Sets exportOptions.facturX, keeping any other export block already set.
      def with_facturx(options)
        with_export_block(:facturX, options, FACTURX_MEMBERS)
      end

      # Sets exportOptions.tabular, keeping any other export block already set.
      def with_tabular(options)
        with_export_block(:tabular, options, TABULAR_MEMBERS)
      end

      def with_parameters(parameters)
        with(:parameters, parameters)
      end

      def with_now(now)
        with(:now, now)
      end

      def with_reports(reports)
        with(:reports, reports)
      end

      # A profile the host configured; never PEM paths.
      def with_signing_profile(profile)
        with(:signing_profile, profile)
      end

      def with_password(password, encryption_type = 'strong')
        self.class.new(@values.merge(password: password, encryption_type: encryption_type))
      end

      def with_page(page)
        with(:page, page)
      end

      def with_dpi(dpi)
        with(:options, (options || {}).merge(dpi: dpi))
      end

      def with_options(options)
        with(:options, options)
      end

      def with_idempotency_key(key)
        with(:idempotency_key, key)
      end

      def with_timeout_ms(timeout_ms)
        with(:timeout_ms, timeout_ms)
      end

      # Per-call override of the client's automatic retry count.
      def with_max_retries(max_retries)
        with(:max_retries, max_retries)
      end

      def format_name
        (@values[:format] || 'pdf').to_s
      end

      def to_h
        @values
      end

      private

      def options
        @values[:options]
      end

      def with_export_block(name, options, members)
        unknown = options.keys.map(&:to_sym) - members
        raise ClientConfigError, "exportOptions.#{name} has no member #{unknown.join(', ')}" unless unknown.empty?

        with(:export_options, (@values[:export_options] || {}).merge(name => options))
      end

      def with(member, value)
        self.class.new(@values.merge(member => value))
      end
    end
  end
end
