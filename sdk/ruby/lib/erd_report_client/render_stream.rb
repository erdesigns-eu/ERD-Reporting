module ERDesigns
  module ReportClient
    # A document as it arrives: metadata from the response head, then the body as chunks, and one
    # buffered result. It is consumed once: either iterate `chunks` or call `result`.
    class RenderStream
      def initialize(producer, builder)
        @head = Queue.new
        @body = Queue.new
        @metadata = nil
        @raw = nil
        @builder = builder
        @consumed = false
        @thread = Thread.new do
          begin
            producer.call(self)
          rescue StandardError => error
            @head << [:error, error]
            @body << [:error, error]
          ensure
            @body << [:done]
          end
        end
      end

      # Called by the producer when the response head arrived.
      def push_metadata(metadata)
        @raw = metadata
        @metadata = metadata.reject { |key, _| key.to_s.start_with?('_') }
        @head << [:ok, @metadata]
      end

      # Called by the producer for every body chunk.
      def push_chunk(chunk)
        @body << [:chunk, chunk]
      end

      def metadata
        return @metadata if @metadata

        kind, value = @head.pop
        raise value if kind == :error

        value
      end

      # The body as it arrives. Consuming the chunks makes `result` refuse.
      def chunks
        raise ClientConfigError, 'a stream is consumed once' if @consumed

        @consumed = true
        Enumerator.new do |yielder|
          loop do
            kind, value = @body.pop
            break if kind == :done
            raise value if kind == :error

            yielder << value
          end
        end
      end

      # Buffers the document into the same result shape `render` answers.
      def result
        raise ClientConfigError,
              'a stream is consumed once; call result before iterating its chunks' if @consumed

        metadata
        document = +''
        document.force_encoding(Encoding::BINARY)
        loop do
          kind, value = @body.pop
          break if kind == :done
          raise value if kind == :error

          document << value
        end
        @consumed = true
        @builder.call(document, @raw)
      end

      def close
        @thread.kill
      end
    end
  end
end
