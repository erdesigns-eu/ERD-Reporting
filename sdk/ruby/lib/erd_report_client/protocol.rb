require 'json'

require_relative 'wire_json'

module ERDesigns
  module ReportClient
    # Protocol version 2: the manifest line and its sections, implemented once so no caller
    # counts bytes by hand.
    module Protocol
      VERSION = 2

      # Manifest members this version defines; anything else is refused by the engine.
      MEMBERS = %w[
        protocol sections format page options resources fonts locale timeZone styleSheet
        exportOptions parameters now signing signingProfile encryptionType
      ].freeze

      IMAGE_FORMATS = %w[png jpeg webp].freeze

      module_function

      # Builds the whole request: the manifest line and its sections.
      def encode(request, host = {}, mode = 'binary')
        values = request.to_h
        format = request.format_name
        template = values[:template]

        if template.nil?
          raise ClientConfigError,
                'a template is required; template_id exists only on the Cloud transport'
        end
        if values.key?(:page) && !IMAGE_FORMATS.include?(format)
          raise ClientConfigError,
                "page belongs to png, jpeg and webp; a #{format} render carries every page"
        end
        if values.key?(:options) && !IMAGE_FORMATS.include?(format)
          raise ClientConfigError,
                "options belongs to png, jpeg and webp; a #{format} render takes none"
        end
        if values.key?(:password)
          unless format == 'xlsx'
            raise ClientConfigError,
                  "a password belongs to xlsx; a #{format} render takes none"
          end
          raise ClientConfigError, 'a password must not be empty' if values[:password].to_s.empty?
        end
        if values.key?(:encryption_type) && !values.key?(:password)
          raise ClientConfigError, 'encryptionType needs a password'
        end

        signing = nil
        if values.key?(:signing_profile)
          unless format == 'pdf'
            raise ClientConfigError,
                  "a signing profile belongs to pdf; a #{format} render cannot be signed"
          end
          if mode == 'binary'
            profile = (host[:signing_profiles] || {})[values[:signing_profile]]
            if profile.nil?
              raise ClientConfigError,
                    "no signing profile \"#{values[:signing_profile]}\" is configured for the binary"
            end
            signing = profile
          elsif !host[:signing_profiles_supported]
            raise UnsupportedCapabilityError.new(
              'signingProfile',
              'the installed server does not advertise signing profiles',
              mode
            )
          end
        end

        template_bytes = json(template, 'the template')
        data_bytes = json(values[:data] || {}, 'data')

        reports = values[:reports] || {}
        report_bytes = []
        report_sizes = {}
        reports.each do |name, report|
          if report.is_a?(Hash) && report.keys.map(&:to_s) == ['templateId']
            raise UnsupportedCapabilityError.new(
              'reports.templateId',
              'a subreport by template id is a Cloud feature; send the template itself',
              mode
            )
          end
          bytes = json(report, "the subreport \"#{name}\"")
          report_bytes << bytes
          report_sizes[name.to_s] = bytes.bytesize
        end

        password = values[:password]

        sections = { 'template' => template_bytes.bytesize, 'data' => data_bytes.bytesize }
        sections['reports'] = report_sizes unless report_sizes.empty?
        sections['password'] = password.bytesize if password

        manifest = { 'protocol' => VERSION, 'sections' => sections, 'format' => format }
        manifest['page'] = values[:page] if values.key?(:page)
        manifest['options'] = values[:options] if values[:options] && !values[:options].empty?
        manifest['resources'] = host[:resources_path] if host[:resources_path]
        manifest['fonts'] = host[:fonts_path] if host[:fonts_path]
        {
          'locale' => :locale, 'timeZone' => :time_zone, 'styleSheet' => :style_sheet,
          'exportOptions' => :export_options, 'parameters' => :parameters, 'now' => :now
        }.each do |member, key|
          manifest[member] = values[key] if values.key?(key) && !values[key].nil?
        end
        if signing
          manifest['signing'] = signing
        elsif values.key?(:signing_profile)
          manifest['signingProfile'] = values[:signing_profile]
        end
        manifest['encryptionType'] = values[:encryption_type] if values.key?(:encryption_type)

        unknown = manifest.keys - MEMBERS
        raise ClientConfigError, "unknown manifest member \"#{unknown.first}\"" unless unknown.empty?

        json(manifest, 'the manifest') + "\n" + template_bytes + data_bytes +
          report_bytes.join + (password || '')
      end

      # Splits the binary's standard output into its result line and the document.
      def decode_stdout(stdout)
        raw = stdout.to_s.dup.force_encoding(Encoding::BINARY)
        newline = raw.index("\n")
        raise ClientConfigError, 'the renderer wrote no result line' if newline.nil?

        line = begin
          JSON.parse(raw.byteslice(0, newline))
        rescue JSON::ParserError
          raise ClientConfigError, "the renderer's result line is not JSON"
        end
        raise ClientConfigError, "the renderer's result line is not JSON" unless line.is_a?(Hash)

        promised = line['outputBytes'].to_i
        document = raw.byteslice(newline + 1, raw.bytesize) || ''
        if document.bytesize < promised
          raise ClientConfigError,
                "the renderer promised #{promised} bytes but wrote #{document.bytesize}"
        end

        { line: line, document: document.byteslice(0, promised) }
      end

      # A refusal line, from the binary's standard error or a container's body.
      def parse_diagnostic(text)
        trimmed = text.to_s.strip
        return nil if trimmed.empty?

        first = trimmed.split("\n", 2).first
        candidate = first.strip.start_with?('{') ? first : trimmed
        begin
          parsed = JSON.parse(candidate)
          return parsed if parsed.is_a?(Hash)
        rescue JSON::ParserError
          # not a diagnostic line; the text below is the detail
        end

        { 'detail' => trimmed[0, 500] }
      end

      # The HTTP status a protocol exit code answers.
      def status_for_exit(exit_code)
        case exit_code
        when 0 then 200
        when 2 then 400
        when 3, 4, 5 then 422
        else 500
        end
      end

      def json(value, what)
        WireJson.generate(value)
      rescue StandardError => error
        raise ClientConfigError, "#{what} is not serialisable as JSON: #{error.message}"
      end
    end
  end
end
