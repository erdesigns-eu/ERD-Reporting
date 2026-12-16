module ERDesigns
  module ReportClient
    # One error type for all three transports: `code` is the stable part.
    class ReportError < StandardError
      attr_reader :code, :status, :exit_code, :pointer, :detail, :request_id

      def initialize(code:, message:, status: nil, exit_code: nil, pointer: nil, detail: nil,
                     request_id: nil, retryable: false)
        super(message)
        @code = code
        @status = status
        @exit_code = exit_code
        @pointer = pointer
        @detail = detail
        @request_id = request_id
        @retryable = retryable
      end

      def retryable?
        @retryable
      end
    end

    # The client cannot use this configuration at all (bad mode, missing template, ...).
    class ClientConfigError < ReportError
      def initialize(message)
        super(code: 'ECLIENT_CONFIG', message: message)
      end
    end

    # The request asks for something this transport cannot do. Nothing was sent.
    class UnsupportedCapabilityError < ReportError
      attr_reader :capability

      def initialize(capability, message, mode)
        @capability = capability
        super(code: 'ECLIENT_UNSUPPORTED', message: "#{message} (transport: #{mode})")
      end
    end

    # The transport never reached the engine: DNS, refused connection, spawn failure, timeout.
    class ConnectionError < ReportError
      def initialize(message)
        super(code: 'ECLIENT_CONNECTION', message: message, retryable: true)
      end
    end
  end
end
