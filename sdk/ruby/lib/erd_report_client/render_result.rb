module ERDesigns
  module ReportClient
    # What a successful render answers, whichever transport produced it.
    class RenderResult
      CONTENT_TYPES = {
        'pdf' => 'application/pdf',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'html' => 'text/html; charset=utf-8',
        'peppol' => 'application/xml',
        'facturx' => 'application/pdf',
        'iso20022' => 'application/xml',
        'csv' => 'text/csv; charset=utf-8',
        'tsv' => 'text/tab-separated-values; charset=utf-8',
        'json' => 'application/json',
        'png' => 'image/png',
        'jpeg' => 'image/jpeg',
        'webp' => 'image/webp',
        'zpl' => 'application/vnd.erdesigns.zpl',
        'tspl' => 'application/vnd.erdesigns.tspl',
        'epl2' => 'application/vnd.erdesigns.epl2',
        'cpcl' => 'application/vnd.erdesigns.cpcl',
        'dymo' => 'application/vnd.erdesigns.dymo',
        'escpos' => 'application/vnd.erdesigns.escpos'
      }.freeze

      attr_reader :bytes, :format, :mode, :pages, :duration_ms, :page_width_pt, :page_height_pt,
                  :dpi, :pixel_width, :pixel_height, :style_sha256, :content_width,
                  :content_height, :target, :request_id

      def initialize(line, document, mode)
        @bytes = document
        @format = line['format'].to_s
        @mode = mode
        @pages = line['page_count'] && line['page_count'].to_i
        @duration_ms = line['duration_ms'] && line['duration_ms'].to_i
        @page_width_pt = line['page_width_pt'] && line['page_width_pt'].to_f
        @page_height_pt = line['page_height_pt'] && line['page_height_pt'].to_f
        @dpi = line['dpi'] && line['dpi'].to_i
        @pixel_width = line['pixel_width'] && line['pixel_width'].to_i
        @pixel_height = line['pixel_height'] && line['pixel_height'].to_i
        @style_sha256 = line['style_sha256']
        @content_width = line['content_width'] && line['content_width'].to_f
        @content_height = line['content_height'] && line['content_height'].to_f
        @target = line['target']
        @request_id = line['request_id']
      end

      def output_bytes
        @bytes.bytesize
      end

      def content_type
        CONTENT_TYPES.fetch(@format, 'application/octet-stream')
      end

      def save(path)
        File.binwrite(path, @bytes)
      end
    end
  end
end
