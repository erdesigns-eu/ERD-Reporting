require 'json'
require 'net/http'
require 'open3'
require 'securerandom'
require 'uri'

require_relative 'constants'
require_relative 'errors'
require_relative 'protocol'
require_relative 'wire_json'
require_relative 'render_request'
require_relative 'render_result'
require_relative 'render_stream'

module ERDesigns
  module ReportClient
    # One client, three transports: the constructor decides from what it was given, and the
    # request, result and errors are the same whichever it is.
    class Client
      DEFAULT_TIMEOUT_MS = 120_000

      attr_reader :mode, :timeout_ms, :retries, :retry_delay_ms, :renderer_path

      def initialize(base_url: nil, api_key: nil, renderer_path: nil, mode: nil,
                     timeout_ms: nil, max_concurrency: nil, retries: nil, retry_delay_ms: nil,
                     signing_profiles: nil, fonts_path: nil, resources_path: nil)
        @timeout_ms = whole(timeout_ms, DEFAULT_TIMEOUT_MS, 'timeout_ms')
        raise ClientConfigError, 'timeout_ms must be a positive number of milliseconds' if @timeout_ms <= 0

        @retries = [whole(retries, 0, 'retries'), 0].max
        @retry_delay_ms = [whole(retry_delay_ms, 250, 'retry_delay_ms'), 0].max
        @max_concurrency_option = max_concurrency.nil? ? nil : [Integer(max_concurrency), 1].max
        @base_url = blank?(base_url) ? nil : base_url.to_s.sub(%r{/+\z}, '')
        @api_key = blank?(api_key) ? nil : api_key.to_s
        @signing_profiles = signing_profiles || {}
        @fonts_path = fonts_path
        @resources_path = resources_path

        @mode = (mode || infer_mode(@base_url, @api_key, renderer_path)).to_s
        raise ClientConfigError, "unknown mode \"#{@mode}\"" unless %w[cloud container binary].include?(@mode)

        case @mode
        when 'cloud'
          raise ClientConfigError, 'the cloud transport needs base_url' if @base_url.nil?
          raise ClientConfigError, 'the cloud transport needs api_key' if @api_key.nil?

          @renderer_path = nil
        when 'container'
          raise ClientConfigError, 'the container transport needs base_url' if @base_url.nil?

          @renderer_path = nil
        else
          @renderer_path = blank?(renderer_path) ? nil : renderer_path.to_s
          @renderer_path ||= ENV['ERD_REPORT_RENDERER'] || 'erd-report-render'
        end

        @limit = 1
        @limit_resolved = false
        @capabilities = nil
      end

      # Builds a client from ERD_REPORT_URL, ERD_REPORT_API_KEY and ERD_REPORT_RENDERER.
      def self.from_env(env = ENV)
        options = {}
        options[:base_url] = env['ERD_REPORT_URL'] unless blank?(env['ERD_REPORT_URL'])
        options[:api_key] = env['ERD_REPORT_API_KEY'] unless blank?(env['ERD_REPORT_API_KEY'])
        options[:renderer_path] = env['ERD_REPORT_RENDERER'] unless blank?(env['ERD_REPORT_RENDERER'])
        mode = env['ERD_REPORT_MODE'].to_s
        options[:mode] = mode if %w[cloud container binary].include?(mode)
        timeout = env['ERD_REPORT_TIMEOUT_MS'].to_s
        options[:timeout_ms] = timeout.to_i if timeout.match?(/\A\d+\z/) && timeout.to_i.positive?
        new(**options)
      end

      def self.blank?(value)
        value.nil? || value.to_s.empty?
      end

      # Renders one document. The same call works on every transport.
      def render(request)
        prepared = prepare(request)
        ensure_limit
        attempt = 0
        loop do
          begin
            return dispatch(prepared)
          rescue ReportError => error
            raise if attempt >= prepared[:retries] || !error.retryable?

            sleep(@retry_delay_ms * (attempt + 1) / 1000.0)
            attempt += 1
          end
        end
      end

      # Renders every request and answers the results in request order. The pool is the
      # transport's concurrency, or `concurrency` — never more than the transport allows. The
      # first failure stops new renders; the ones already running finish and it is then raised.
      def render_many(requests, concurrency = nil)
        return [] if requests.empty?

        ensure_limit
        limit = concurrency.nil? ? @limit : [Integer(concurrency), 1].max
        # The binary's default of one process is a default, not a capacity: the caller owns this
        # machine, so an explicit number is the pool size.
        limit = [limit, @limit].min unless @mode == 'binary'
        results = Array.new(requests.size)
        failure = nil
        cursor = 0
        mutex = Mutex.new

        workers = Array.new([limit, requests.size].min) do
          Thread.new do
            loop do
              break if mutex.synchronize { failure }

              index = mutex.synchronize do
                current = cursor
                cursor += 1
                current
              end
              break if index >= requests.size

              begin
                results[index] = render(requests[index])
              rescue StandardError => error
                mutex.synchronize { failure ||= error }
                break
              end
            end
          end
        end
        workers.each(&:join)

        raise failure if failure

        results
      end

      # Streams one document: metadata from the response head, then the body as chunks. The HTTP
      # transports stream; the binary writes one buffered document and refuses.
      def render_stream(request)
        if @mode == 'binary'
          raise UnsupportedCapabilityError.new(
            'streaming',
            'the binary transport produces one buffered document; use render()',
            @mode
          )
        end
        values = request.to_h
        if !values.key?(:template) && !values.key?(:template_id)
          raise ClientConfigError, 'a template or a template_id is required'
        end
        if values.key?(:template_id) && @mode != 'cloud'
          raise UnsupportedCapabilityError.new(
            'templatesById',
            'rendering a stored template by id is a Cloud feature; send the template itself',
            @mode
          )
        end

        timeout = whole(values[:timeout_ms], @timeout_ms, 'timeout_ms')
        plan = http_plan(request)
        format = request.format_name

        RenderStream.new(
          lambda do |stream|
            http_stream(plan, timeout, format) do |metadata, chunk|
              metadata ? stream.push_metadata(metadata) : stream.push_chunk(chunk)
            end
          end,
          lambda do |document, raw|
            if (line = raw['_result_line'])
              RenderResult.new(line, document, 'container')
            else
              rebuilt = {
                'format' => format,
                'page_count' => raw['pages'].to_i,
                'duration_ms' => raw['durationMs'].to_i,
                'outputBytes' => document.bytesize
              }
              rebuilt['request_id'] = raw['requestId'] if raw['requestId']
              rebuilt['target'] = raw['target'] if raw['target']
              RenderResult.new(rebuilt, document, 'cloud')
            end
          end
        )
      end

      # Renders and writes the document to `path`; the result is the same one `render` answers.
      def render_to_file(path, request)
        result = render(request)
        result.save(path)
        result
      end

      # Submits a render to the container's job route; the id is polled with `job`.
      def render_async(request)
        unless @mode == 'container'
          raise UnsupportedCapabilityError.new(
            'asyncJobs', 'async jobs are served by the container transport', @mode
          )
        end
        values = request.to_h
        if values.key?(:template_id)
          raise UnsupportedCapabilityError.new(
            'templatesById',
            'the container has no template store; send the template itself',
            'container'
          )
        end
        if !values.key?(:template)
          raise ClientConfigError,
                'a template is required; template_id exists only on the Cloud transport'
        end
        payload = Protocol.encode(
          request,
          { signing_profiles_supported: capabilities['signingProfiles'] == true },
          'container'
        )
        status, _, body = http_request(
          'POST', "#{@base_url}/v1/jobs", { 'content-type' => 'application/octet-stream' },
          payload, @timeout_ms
        )
        raise container_error(status, {}, body) unless (200..299).cover?(status)

        parsed = begin
          JSON.parse(body)
        rescue JSON::ParserError
          raise ClientConfigError, 'the container accepted a job without an id'
        end
        id = parsed.is_a?(Hash) ? parsed['id'] : nil
        raise ReportError.new(code: 'EHTTP_JOB', message: 'the container accepted a job without an id', status: status) if blank?(id)

        id
      end

      # A job's state: 'running', or its result (or its refusal) once it finished.
      def job(id)
        unless @mode == 'container'
          raise UnsupportedCapabilityError.new(
            'asyncJobs', 'async jobs are served by the container transport', @mode
          )
        end
        status, headers, body = http_request(
          'GET', "#{@base_url}/v1/jobs/#{escape(id)}", {}, nil, @timeout_ms
        )
        return 'running' if status == 202
        raise container_error(status, headers, body) unless (200..299).cover?(status)

        container_result(headers, body)
      end

      # Health of the chosen transport, in one shape.
      def health
        if @mode == 'binary'
          path = @renderer_path.to_s
          unless File.file?(path) && File.executable?(path)
            raise ConnectionError, "no executable renderer at #{path}"
          end

          return {
            'mode' => 'binary', 'status' => 'ok', 'protocol' => Protocol::VERSION,
            'formats' => FORMATS
          }
        end

        url = @mode == 'cloud' ? "#{@base_url}/v1/health" : "#{@base_url}/"
        headers = {}
        headers['authorization'] = "Bearer #{@api_key}" if @mode == 'cloud' && @api_key
        status, _, body = http_request('GET', url, headers, nil, @timeout_ms)
        unless (200..299).cover?(status)
          raise ReportError.new(
            code: "EHTTP_#{status}", message: "the health route answered #{status}",
            status: status, retryable: [429, 503, 504].include?(status)
          )
        end
        parsed = begin
          JSON.parse(body)
        rescue JSON::ParserError
          raise ReportError.new(
            code: 'EHTTP_HEALTH', message: 'the health answer is not JSON', status: status
          )
        end
        normalise_health(parsed)
      end

      # What this transport can do; a container or Cloud answers from its health route.
      def capabilities
        return @capabilities if @capabilities

        if @mode == 'binary'
          @capabilities = {
            'mode' => 'binary', 'protocol' => Protocol::VERSION, 'formats' => FORMATS,
            'templatesById' => false, 'idempotency' => false, 'jsonRender' => false,
            'streaming' => false, 'usage' => false, 'signing' => 'paths',
            'signingProfiles' => true, 'maxConcurrency' => @max_concurrency_option || 1
          }
          return @capabilities
        end

        current = health
        concurrency = current['concurrency']
        @capabilities = {
          'mode' => @mode,
          'protocol' => current['protocol'],
          'formats' => current['formats'],
          'templatesById' => @mode == 'cloud',
          'idempotency' => @mode == 'cloud' || current['idempotency'] == true,
          'jsonRender' => @mode == 'container' && current['jsonRender'] == true,
          'streaming' => true,
          'usage' => @mode == 'cloud',
          'signing' => 'profile',
          'signingProfiles' => current.key?('signingProfiles') ? current['signingProfiles'] : @mode != 'container',
          'maxConcurrency' => (concurrency.is_a?(Hash) && concurrency['max']) || (@mode == 'cloud' ? 8 : 1),
          'version' => current['version'],
          'licensed' => current['licensed']
        }
        @capabilities
      end

      # How many renders run at once; the transport's health decides unless it was pinned.
      def max_concurrency
        @limit
      end

      private

      def dispatch(prepared)
        request = prepared[:request]
        timeout = prepared[:timeout_ms]
        case @mode
        when 'cloud'
          plan = http_plan(request)
          status, headers, body = http_request('POST', plan[:url], plan[:headers], plan[:body], timeout)
          raise cloud_error(status, headers, body) unless (200..299).cover?(status)

          cloud_result(request.format_name, headers, body)
        when 'container'
          plan = http_plan(request)
          status, headers, body = http_request('POST', plan[:url], plan[:headers], plan[:body], timeout)
          raise cloud_error(status, headers, body) unless (200..299).cover?(status)

          container_result(headers, body)
        else
          render_binary(request, timeout)
        end
      end

      # The preflight render() and render_many() share: capability refusals, the retry policy and
      # the generated idempotency key (one key for every attempt of the same request).
      def prepare(request)
        values = request.to_h
        if values.key?(:idempotency_key) && @mode == 'binary'
          raise UnsupportedCapabilityError.new(
            'idempotency',
            'a local renderer has no HTTP retry to make idempotent; the key is a Cloud and container feature',
            @mode
          )
        end
        if !values.key?(:template) && !values.key?(:template_id)
          raise ClientConfigError, 'a template or a template_id is required'
        end
        if values.key?(:template_id) && @mode != 'cloud'
          raise UnsupportedCapabilityError.new(
            'templatesById',
            'rendering a stored template by id is a Cloud feature; send the template itself',
            @mode
          )
        end
        if values.key?(:signing_profile) && @mode == 'container' && capabilities['signingProfiles'] != true
          raise UnsupportedCapabilityError.new(
            'signingProfile', 'the server does not advertise signing profiles', @mode
          )
        end

        retries = [whole(values[:max_retries], @retries, 'max_retries'), 0].max
        if retries.positive? && @mode != 'binary' && !values.key?(:idempotency_key)
          request = request.with_idempotency_key("erd-retry-#{SecureRandom.hex(16)}")
          values = request.to_h
        end

        {
          request: request,
          format: request.format_name,
          timeout_ms: whole(values[:timeout_ms], @timeout_ms, 'timeout_ms'),
          retries: retries
        }
      end

      # The Cloud-shaped render body: the members Cloud and a JSON-capable container share.
      def render_body(values, format)
        body = { 'format' => format, 'data' => values[:data] || {} }
        options = {}
        {
          'page' => :page, 'locale' => :locale, 'timeZone' => :time_zone,
          'password' => :password, 'encryptionType' => :encryption_type
        }.each do |member, key|
          options[member] = values[key] if values.key?(key)
        end
        (values[:options] || {}).each do |member, value|
          options[member.to_s] = value if %w[dpi quality].include?(member.to_s)
        end
        export_options = values[:export_options] || {}
        %w[pdf docx].each do |block|
          next unless export_options.key?(block.to_sym)

          raise UnsupportedCapabilityError.new(
            "exportOptions.#{block}",
            "the Cloud API takes only xlsx, html, facturX and tabular export options; #{block} goes into the template",
            'cloud'
          )
        end
        { 'xlsx' => 'xlsx', 'html' => 'html', 'facturX' => 'facturx', 'tabular' => 'tabular' }.each do |block, member|
          options[member] = export_options[block.to_sym] if export_options.key?(block.to_sym)
        end
        body['options'] = options unless options.empty?
        body['styleSheet'] = values[:style_sheet] if values.key?(:style_sheet)
        body['reports'] = values[:reports] if values.key?(:reports)
        body['parameters'] = values[:parameters] if values.key?(:parameters)
        body['now'] = values[:now] if values.key?(:now)
        body['signingProfile'] = values[:signing_profile] if values.key?(:signing_profile)
        body
      end

      # The HTTP request one render makes: the same body and path for a single call and a batch.
      def http_plan(request)
        values = request.to_h
        body = render_body(values, request.format_name)
        headers = { 'content-type' => 'application/json' }
        path = '/v1/render'
        if @mode == 'cloud'
          headers['accept'] = 'application/pdf'
          headers['authorization'] = "Bearer #{@api_key}" if @api_key
          if values.key?(:template_id)
            path = "/v1/render/template/#{escape(values[:template_id])}"
          else
            body['template'] = values[:template]
          end
        else
          if !values.key?(:template)
            raise ClientConfigError, 'a template is required; template_id exists only on Cloud'
          end

          body['template'] = values[:template]
        end
        headers['idempotency-key'] = values[:idempotency_key].to_s if values.key?(:idempotency_key)

        { url: "#{@base_url}#{path}", headers: headers, body: WireJson.generate(body) }
      end

      def cloud_result(format, headers, document)
        line = {
          'format' => format,
          'page_count' => headers['x-page-count'].to_i,
          'duration_ms' => headers['x-render-duration-ms'].to_i,
          'outputBytes' => document.bytesize
        }
        line['target'] = headers['x-render-target'] if headers['x-render-target']
        line['request_id'] = headers['x-request-id'] if headers['x-request-id']
        RenderResult.new(line, document, 'cloud')
      end

      def container_result(headers, document)
        declared = headers['x-erd-result']
        line = begin
          declared.nil? ? nil : JSON.parse(declared)
        rescue JSON::ParserError
          nil
        end
        raise ClientConfigError, "the container's X-Erd-Result is missing or not JSON" unless line.is_a?(Hash)

        line['target'] = headers['x-erd-target'] if headers['x-erd-target']
        line['request_id'] = headers['x-request-id'] if headers['x-request-id']
        RenderResult.new(line, document, 'container')
      end

      def cloud_error(status, headers, body)
        code = "EHTTP_#{status}"
        message = "the service answered #{status}"
        pointer = nil
        detail = nil
        request_id = headers['x-request-id']
        error = error_envelope(body)
        if error
          code = error['code'].to_s unless blank?(error['code'])
          message = error['message'].to_s unless blank?(error['message'])
          details = error['details'].is_a?(Hash) ? error['details'] : {}
          pointer = details['pointer']
          detail = details['detail']
          request_id = error['request_id'] || request_id
        elsif !body.to_s.empty?
          detail = body.to_s[0, 500]
        end
        ReportError.new(
          code: code, message: message, status: status,
          exit_code: headers['x-erd-exit'] && headers['x-erd-exit'].to_i,
          pointer: pointer, detail: detail, request_id: request_id,
          retryable: [429, 503, 504].include?(status)
        )
      end

      def container_error(status, headers, body)
        # The byte route answers the flat diagnostic; the JSON route answers the Cloud
        # envelope. Both keep the same code, pointer and detail.
        diagnostic = error_envelope(body) || Protocol.parse_diagnostic(body) || {}
        details = diagnostic['details'].is_a?(Hash) ? diagnostic['details'] : {}
        ReportError.new(
          code: blank?(diagnostic['code']) ? "EHTTP_#{status}" : diagnostic['code'].to_s,
          message: if blank?(diagnostic['message'])
                     diagnostic['detail'] || "the container answered #{status}"
                   else
                     diagnostic['message'].to_s
                   end,
          status: status,
          exit_code: headers['x-erd-exit'] && headers['x-erd-exit'].to_i,
          pointer: details['pointer'] || diagnostic['pointer'],
          detail: details['detail'] || diagnostic['detail'],
          request_id: diagnostic['request_id'] || headers['x-request-id'],
          retryable: [429, 503, 504].include?(status)
        )
      end

      # The JSON route wraps its failure in `error`; the byte route sends it flat.
      def error_envelope(body)
        parsed = begin
          body.to_s.empty? ? nil : JSON.parse(body)
        rescue JSON::ParserError
          nil
        end
        parsed.is_a?(Hash) && parsed['error'].is_a?(Hash) ? parsed['error'] : nil
      end

      def render_binary(request, timeout_ms)
        path = @renderer_path.to_s
        payload = Protocol.encode(
          request,
          {
            fonts_path: @fonts_path, resources_path: @resources_path,
            signing_profiles: @signing_profiles
          },
          'binary'
        )
        stdout = nil
        stderr = nil
        status = nil
        Open3.popen3(path) do |stdin, out, err, wait|
          writer = Thread.new do
            begin
              stdin.binmode
              stdin.write(payload)
            rescue Errno::EPIPE
              # the renderer refused before reading everything; its diagnostic explains why
            ensure
              stdin.close unless stdin.closed?
            end
          end
          stdout_reader = Thread.new { out.binmode; out.read.to_s }
          stderr_reader = Thread.new { err.binmode; err.read.to_s }
          if wait.join(timeout_ms / 1000.0).nil?
            begin
              Process.kill('KILL', wait.pid)
            rescue Errno::ESRCH
              # already gone
            end
            writer.join
            [stdout_reader, stderr_reader].each(&:kill)
            raise ConnectionError, 'the renderer did not finish in time and was stopped'
          end
          writer.join
          stdout = stdout_reader.value
          stderr = stderr_reader.value
          status = wait.value
        end

        code = status.exitstatus || 1
        if code != 0
          diagnostic = Protocol.parse_diagnostic(stderr) || {}
          raise ReportError.new(
            code: diagnostic['code'] || "EPROTOCOL_EXIT_#{code}",
            message: diagnostic['detail'] || "the renderer exited #{code}",
            status: Protocol.status_for_exit(code),
            exit_code: code,
            pointer: diagnostic['pointer'],
            detail: diagnostic['detail']
          )
        end

        decoded = Protocol.decode_stdout(stdout)
        unless decoded[:line]['format'].to_s == request.format_name
          raise ClientConfigError,
                "the renderer answered #{decoded[:line]['format'].inspect} " \
                "for a #{request.format_name} request"
        end
        RenderResult.new(decoded[:line], decoded[:document], 'binary')
      rescue Errno::ENOENT, Errno::EACCES, Errno::ENOEXEC => error
        raise ConnectionError, "cannot start #{path}: #{error.message}"
      end

      def http_request(method, url, headers, body, timeout_ms)
        uri = URI.parse(url)
        http = Net::HTTP.new(uri.host, uri.port)
        http.use_ssl = uri.scheme == 'https'
        seconds = timeout_ms / 1000.0
        http.open_timeout = [seconds, 10.0].min
        http.read_timeout = seconds
        http.write_timeout = seconds if http.respond_to?(:write_timeout=)
        request = method == 'GET' ? Net::HTTP::Get.new(uri.request_uri) : Net::HTTP::Post.new(uri.request_uri)
        headers.each { |name, value| request[name] = value.to_s }
        request.body = body if body
        response = http.start { |connection| connection.request(request) }
        response_headers = {}
        response.each_header { |name, value| response_headers[name.downcase] = value }
        [response.code.to_i, response_headers, response.body.to_s]
      rescue Errno::ECONNREFUSED, Errno::EHOSTUNREACH, Errno::ECONNRESET, Errno::EPIPE,
             SocketError, EOFError, IOError, Net::OpenTimeout, Net::ReadTimeout => error
        raise ConnectionError, "cannot reach #{url}: #{error.message}"
      end

      # Reads the response head, then pumps the body: metadata first, then every chunk.
      def http_stream(plan, timeout_ms, format, &block)
        uri = URI.parse(plan[:url])
        http = Net::HTTP.new(uri.host, uri.port)
        http.use_ssl = uri.scheme == 'https'
        seconds = timeout_ms / 1000.0
        http.open_timeout = [seconds, 10.0].min
        http.read_timeout = seconds
        request = Net::HTTP::Post.new(uri.request_uri)
        plan[:headers].each { |name, value| request[name] = value.to_s }
        request.body = plan[:body]
        http.start do |connection|
          connection.request(request) do |response|
            status = response.code.to_i
            headers = {}
            response.each_header { |name, value| headers[name.downcase] = value }
            unless (200..299).cover?(status)
              body = +''
              body.force_encoding(Encoding::BINARY)
              response.read_body { |chunk| body << chunk }
              raise cloud_error(status, headers, body)
            end
            block.call(stream_metadata(headers, format), nil)
            response.read_body { |chunk| block.call(nil, chunk) }
          end
        end
      rescue Errno::ECONNREFUSED, Errno::EHOSTUNREACH, Errno::ECONNRESET, Errno::EPIPE,
             SocketError, EOFError, IOError, Net::OpenTimeout, Net::ReadTimeout => error
        raise ConnectionError, "cannot reach #{plan[:url]}: #{error.message}"
      end

      def stream_metadata(headers, request_format)
        format = request_format.to_s
        metadata = {
          'format' => format,
          'contentType' => RenderResult::CONTENT_TYPES.fetch(format, 'application/octet-stream'),
          'mode' => @mode
        }
        if @mode == 'container'
          declared = headers['x-erd-result']
          line = begin
            declared.nil? ? nil : JSON.parse(declared)
          rescue JSON::ParserError
            nil
          end
          raise ClientConfigError, "the container's X-Erd-Result is missing or not JSON" unless line.is_a?(Hash)

          line['target'] = headers['x-erd-target'] if headers['x-erd-target']
          line['request_id'] = headers['x-request-id'] if headers['x-request-id']
          metadata['_result_line'] = line
          metadata['pages'] = line['page_count'].to_i if line['page_count']
          metadata['durationMs'] = line['duration_ms'].to_i if line['duration_ms']
        else
          metadata['pages'] = headers['x-page-count'].to_i if headers['x-page-count']
          metadata['durationMs'] = headers['x-render-duration-ms'].to_i if headers['x-render-duration-ms']
        end
        metadata['requestId'] = headers['x-request-id'] if headers['x-request-id']
        target = headers['x-erd-target'] || headers['x-render-target']
        metadata['target'] = target if target
        metadata
      end

      def normalise_health(parsed)
        unless parsed.is_a?(Hash)
          raise ReportError.new(code: 'EHTTP_HEALTH', message: 'the health answer is not an object')
        end
        if @mode == 'cloud'
          return {
            'mode' => 'cloud',
            'status' => parsed['status'] == 'ok' ? 'ok' : 'unavailable',
            'protocol' => Protocol::VERSION,
            'formats' => FORMATS
          }
        end

        health = {
          'mode' => 'container',
          'status' => parsed['status'] == 'ok' ? 'ok' : 'unavailable',
          'protocol' => (parsed['protocol'] || Protocol::VERSION).to_i,
          'formats' => parsed['formats'].is_a?(Array) ? parsed['formats'] : FORMATS
        }
        health['version'] = parsed['version'] if parsed['version'].is_a?(String)
        health['licensed'] = parsed['licensed'] if [true, false].include?(parsed['licensed'])
        concurrency = parsed['concurrency']
        if concurrency.is_a?(Integer) && concurrency.positive?
          health['concurrency'] = { 'max' => concurrency }
        elsif concurrency.is_a?(Hash) && concurrency['max'].to_i.positive?
          block = { 'max' => concurrency['max'].to_i }
          block['inFlight'] = concurrency['inFlight'].to_i if concurrency.key?('inFlight')
          block['queued'] = concurrency['queued'].to_i if concurrency.key?('queued')
          health['concurrency'] = block
        end
        if [true, false].include?(parsed['signingProfiles'])
          health['signingProfiles'] = parsed['signingProfiles']
        elsif parsed['features'].is_a?(Array)
          health['signingProfiles'] = parsed['features'].include?('signingProfiles')
        end
        %w[jsonRender idempotency].each do |member|
          health[member] = parsed[member] if [true, false].include?(parsed[member])
        end
        health
      end

      def ensure_limit
        return if @limit_resolved

        if @max_concurrency_option
          @limit = @max_concurrency_option
        elsif @mode == 'binary'
          @limit = 1
        else
          @limit = capabilities['maxConcurrency'].to_i
          @limit = 1 if @limit < 1
        end
        @limit_resolved = true
      end

      def infer_mode(base_url, api_key, renderer_path)
        has_url = !base_url.nil?
        has_renderer = !blank?(renderer_path)
        if has_url && has_renderer
          raise ClientConfigError,
                'both base_url and renderer_path were given; pass mode: "cloud", "container" or "binary"'
        end
        return api_key.nil? ? 'container' : 'cloud' if has_url

        'binary'
      end

      def blank?(value)
        self.class.blank?(value)
      end

      def whole(value, default, name)
        return default if value.nil?

        Integer(value)
      rescue ArgumentError, TypeError
        raise ClientConfigError, "#{name} must be a whole number"
      end

      # Escapes a path segment: a template id may contain anything the caller sent.
      def escape(value)
        URI.encode_www_form_component(value.to_s).gsub('+', '%20')
      end
    end
  end
end
