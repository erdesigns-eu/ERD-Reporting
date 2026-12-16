# frozen_string_literal: true

# Demo server for the Ruby SDK.
#
# It serves three pages, one per target (reports, labels, receipts). Each page
# embeds the report designer from /designer, so a visitor edits a template in
# the browser and renders it with the Ruby SDK in sdk/ruby. The SDK talks to
# the report-server container named by ERD_REPORT_URL.
#
# It uses only the Ruby standard library (socket, json, and the SDK's own
# net/http), so it runs in ruby:3.3-slim without gems.
#
# Routes:
#   GET  /, /reports, /labels, /receipts   the demo pages
#   GET  /assets/*                          demo stylesheet and page script
#   GET  /designer/*                        vendored designer v2.9.6 and fonts
#   GET  /api/examples/:kind                example templates with sample data
#   POST /api/render                        { template, data, format } -> bytes

require 'json'
require 'socket'

ROOT = File.expand_path('../..', __dir__)
$LOAD_PATH.unshift(File.join(ROOT, 'sdk', 'ruby', 'lib'))
require 'erd_report_client'

PUBLIC_DIR = File.join(ROOT, 'examples', 'shared', 'public')
DESIGNER_DIR = File.join(ROOT, 'designer')
EXAMPLES_DIR = File.join(ROOT, 'shared', 'examples')
MAX_BODY_BYTES = 32 * 1024 * 1024
DEFAULT_REPORT_URL = 'http://127.0.0.1:8080'
# Language name shown on the demo pages.
LANGUAGE = 'Ruby'
VERSION_SLOT = '<span class="demo-badge" data-demo-versions></span>'
LANGUAGE_SLOT = '<span data-demo-language></span>'

PAGES = {
  '/' => 'index.html',
  '/index.html' => 'index.html',
  '/reports' => 'reports.html',
  '/reports.html' => 'reports.html',
  '/labels' => 'labels.html',
  '/labels.html' => 'labels.html',
  '/receipts' => 'receipts.html',
  '/receipts.html' => 'receipts.html'
}.freeze

MIME_TYPES = {
  '.html' => 'text/html; charset=utf-8',
  '.js' => 'text/javascript; charset=utf-8',
  '.mjs' => 'text/javascript; charset=utf-8',
  '.css' => 'text/css; charset=utf-8',
  '.json' => 'application/json; charset=utf-8',
  '.txt' => 'text/plain; charset=utf-8',
  '.png' => 'image/png',
  '.jpg' => 'image/jpeg',
  '.jpeg' => 'image/jpeg',
  '.gif' => 'image/gif',
  '.svg' => 'image/svg+xml',
  '.webp' => 'image/webp',
  '.ico' => 'image/x-icon',
  '.woff' => 'font/woff',
  '.woff2' => 'font/woff2',
  '.ttf' => 'font/ttf',
  '.otf' => 'font/otf'
}.freeze

EXAMPLE_KINDS = %w[reports labels receipts].freeze

STATUS_TEXT = {
  200 => 'OK',
  400 => 'Bad Request',
  403 => 'Forbidden',
  404 => 'Not Found',
  405 => 'Method Not Allowed',
  413 => 'Content Too Large',
  422 => 'Unprocessable Entity',
  500 => 'Internal Server Error',
  502 => 'Bad Gateway'
}.freeze

HTML_ESCAPES = {
  '&' => '&amp;',
  '<' => '&lt;',
  '>' => '&gt;',
  '"' => '&quot;',
  "'" => '&#x27;'
}.freeze

Client = ERDesigns::ReportClient::Client
RenderRequest = ERDesigns::ReportClient::RenderRequest
ConnectionError = ERDesigns::ReportClient::ConnectionError
ReportError = ERDesigns::ReportClient::ReportError

# A request that fails before the demo server calls the SDK.
class HttpError < StandardError
  attr_reader :status

  def initialize(status, message)
    super(message)
    @status = status
  end
end

def decode_path(value)
  if value.match?(/%(?![0-9A-Fa-f]{2})/)
    raise HttpError.new(400, 'invalid percent-encoding in the path')
  end

  decoded = value.b.gsub(/%([0-9A-Fa-f]{2})/) do
    Regexp.last_match(1).to_i(16).chr(Encoding::BINARY)
  end.force_encoding(Encoding::UTF_8)
  raise HttpError.new(400, 'invalid percent-encoding in the path') unless decoded.valid_encoding?

  decoded
end

def relative_path(path)
  root = ROOT.end_with?('/') ? ROOT : "#{ROOT}/"
  shown = path.to_s
  shown.start_with?(root) ? shown.delete_prefix(root) : shown
end

def read_json_file(path)
  text = begin
    File.read(path)
  rescue SystemCallError
    raise HttpError.new(500, "example file is missing: #{relative_path(path)}")
  end
  begin
    JSON.parse(text)
  rescue JSON::ParserError
    raise HttpError.new(500, "example file is not valid JSON: #{relative_path(path)}")
  end
end

# Reads one example folder and returns its entries with template and data inlined.
def load_examples(kind)
  directory = File.join(EXAMPLES_DIR, kind)
  index = read_json_file(File.join(directory, 'index.json'))
  raise HttpError.new(500, "example index for #{kind} is not an array") unless index.is_a?(Array)

  index.map do |entry|
    slug = entry.is_a?(Hash) ? entry['slug'] : nil
    unless slug.is_a?(String) && slug.match?(/\A[a-z0-9-]+\z/)
      raise HttpError.new(500, "example index for #{kind} has an entry without a valid slug")
    end

    entry.merge(
      'template' => read_json_file(File.join(directory, "#{slug}.json")),
      'data' => read_json_file(File.join(directory, "#{slug}.data.json"))
    )
  end
end

# Reads the designer version from designer/PROVENANCE (`release=designer-v2.9.6`).
def read_designer_version
  text = begin
    File.read(File.join(DESIGNER_DIR, 'PROVENANCE'))
  rescue SystemCallError
    raise HttpError.new(500, 'designer/PROVENANCE is missing')
  end
  match = text.match(/^release=designer-v(.+)$/)
  version = match ? match[1].strip : ''
  raise HttpError.new(500, 'designer/PROVENANCE has no designer release line') if version.empty?

  version
end

# Reads the SDK version from sdk/ruby/VERSION.
def read_sdk_version
  text = begin
    File.read(File.join(ROOT, 'sdk', 'ruby', 'VERSION'))
  rescue SystemCallError
    raise HttpError.new(500, 'sdk/ruby/VERSION is missing')
  end
  version = text.strip
  raise HttpError.new(500, 'sdk/ruby/VERSION has no version') if version.empty?

  version
end

# Reads the report server version from its health answer, with a short cache.
class ServerVersionReader
  TTL_SECONDS = 10.0

  def initialize(client)
    @client = client
    @mutex = Mutex.new
    @cached = false
    @value = nil
    @read_at = nil
  end

  def read
    @mutex.synchronize do
      if @cached && monotonic - @read_at < TTL_SECONDS
        return @value
      end
    end
    value = begin
      version = @client.health['version']
      version.is_a?(String) && !version.empty? ? version : nil
    rescue StandardError
      nil
    end
    @mutex.synchronize do
      @value = value
      @read_at = monotonic
      @cached = true
    end
    value
  end

  private

  def monotonic
    Process.clock_gettime(Process::CLOCK_MONOTONIC)
  end
end

# Builds the badge text, e.g. `Designer v2.9.6 · SDK 1.3.0 · ERD-Report Server 1.3.0`.
def format_version_badge(designer, sdk, server)
  server_part = server.nil? || server.empty? ? 'ERD-Report Server ?' : "ERD-Report Server #{server}"
  "Designer v#{designer} · SDK #{sdk} · #{server_part}"
end

def escape_html(value)
  value.to_s.gsub(/[&<>"']/, HTML_ESCAPES)
end

def parse_render_input(body)
  raw = begin
    JSON.parse(body.dup.force_encoding(Encoding::UTF_8))
  rescue JSON::ParserError, EncodingError
    raise HttpError.new(400, 'request body is not valid JSON')
  end
  raise HttpError.new(400, 'request body must be a JSON object') unless raw.is_a?(Hash)

  template = raw['template']
  raise HttpError.new(400, '`template` must be the parsed template object') unless template.is_a?(Hash)

  data = raw.key?('data') ? raw['data'] : {}
  raise HttpError.new(400, '`data` must be a JSON object') unless data.is_a?(Hash)

  format = raw['format']
  formats = ERDesigns::ReportClient::FORMATS
  unless format.is_a?(String) && formats.include?(format)
    raise HttpError.new(400, "`format` must be one of: #{formats.join(', ')}")
  end

  [template, data, format]
end

def drain(socket, length)
  remaining = length
  while remaining.positive?
    chunk = socket.read([remaining, 65_536].min)
    break if chunk.nil? || chunk.empty?

    remaining -= chunk.bytesize
  end
end

def read_body(socket, headers)
  declared = headers['content-length']
  length = 0
  unless declared.nil?
    raise HttpError.new(400, 'invalid Content-Length header') unless declared.match?(/\A\d+\z/)

    length = declared.to_i
  end
  expects_continue = headers['expect'].to_s.downcase == '100-continue'
  if length > MAX_BODY_BYTES
    drain(socket, length) unless expects_continue
    raise HttpError.new(413, "request body is larger than #{MAX_BODY_BYTES} bytes")
  end
  socket.write("HTTP/1.1 100 Continue\r\n\r\n") if expects_continue && length.positive?

  body = +''
  remaining = length
  while remaining.positive?
    chunk = socket.read([remaining, 65_536].min)
    raise HttpError.new(400, 'cannot read the request body') if chunk.nil? || chunk.empty?

    body << chunk
    remaining -= chunk.bytesize
  end
  body.force_encoding(Encoding::BINARY)
end

def send_response(socket, method, status, headers, body)
  payload = body.to_s.dup.force_encoding(Encoding::BINARY)
  output = headers.dup
  output['Content-Length'] = payload.bytesize.to_s
  output['Connection'] = 'close'
  head = +"HTTP/1.1 #{status} #{STATUS_TEXT.fetch(status, 'OK')}\r\n"
  output.each { |name, value| head << "#{name}: #{value}\r\n" }
  head << "\r\n"
  socket.write(head.b)
  socket.write(payload) unless method == 'HEAD' || payload.empty?
end

def send_json(socket, method, status, payload)
  body = JSON.generate(payload)
  send_response(socket, method, status, {
                  'Content-Type' => 'application/json; charset=utf-8',
                  'Cache-Control' => 'no-store'
                }, body)
end

def serve_page(versions, socket, method, page)
  document = begin
    File.read(File.join(PUBLIC_DIR, page))
  rescue SystemCallError
    raise HttpError.new(404, 'not found')
  end
  raise HttpError.new(500, "#{page} has no version badge slot") unless document.include?(VERSION_SLOT)
  raise HttpError.new(500, "#{page} has no language slot") unless document.include?(LANGUAGE_SLOT)

  badge = format_version_badge(read_designer_version, read_sdk_version, versions.read)
  body = document.sub(VERSION_SLOT) do
    %(<span class="demo-badge">#{escape_html(badge)}</span>)
  end
  body = body.gsub(LANGUAGE_SLOT, escape_html(LANGUAGE))
  send_response(socket, method, 200, {
                  'Content-Type' => 'text/html; charset=utf-8',
                  'Cache-Control' => 'no-store'
                }, body)
end

def serve_static(socket, method, root_dir, relative, cache_control)
  raise HttpError.new(400, 'invalid path') if relative.include?("\0")

  root = begin
    File.realpath(root_dir)
  rescue SystemCallError
    raise HttpError.new(404, 'not found')
  end
  normalized = relative.tr('\\', '/')
  raise HttpError.new(403, 'path is outside the served folder') if normalized.split('/', -1).include?('..')

  target = File.join(root, normalized)
  raise HttpError.new(404, 'not found') unless File.file?(target)

  real = begin
    File.realpath(target)
  rescue SystemCallError
    raise HttpError.new(404, 'not found')
  end
  root_prefix = root.end_with?(File::SEPARATOR) ? root : "#{root}#{File::SEPARATOR}"
  unless real == root || real.start_with?(root_prefix)
    raise HttpError.new(403, 'path is outside the served folder')
  end

  data = begin
    File.binread(real)
  rescue SystemCallError
    raise HttpError.new(404, 'not found')
  end
  content_type = MIME_TYPES.fetch(File.extname(real).downcase, 'application/octet-stream')
  send_response(socket, method, 200, {
                  'Content-Type' => content_type,
                  'Cache-Control' => cache_control
                }, data)
end

def serve_render(client, socket, headers)
  template, data, format = parse_render_input(read_body(socket, headers))
  request = RenderRequest.format(format, template).with_data(data)
  result = client.render(request)
  bytes = result.bytes
  headers_out = {
    'Content-Type' => result.content_type,
    'Content-Disposition' => %(inline; filename="render.#{result.format}"),
    'Cache-Control' => 'no-store',
    'X-Erd-Format' => result.format,
    'X-Erd-Mode' => client.mode,
    'X-Erd-Output-Bytes' => bytes.bytesize.to_s
  }
  headers_out['X-Erd-Pages'] = result.pages.to_s unless result.pages.nil?
  headers_out['X-Erd-Duration-Ms'] = result.duration_ms.to_s unless result.duration_ms.nil?
  send_response(socket, 'POST', 200, headers_out, bytes)
end

def route(client, versions, socket, method, path, headers)
  if method == 'GET' || method == 'HEAD'
    page = PAGES[path]
    return serve_page(versions, socket, method, page) if page

    if path.start_with?('/assets/')
      relative = "assets/#{decode_path(path.delete_prefix('/assets/'))}"
      return serve_static(socket, method, PUBLIC_DIR, relative, 'no-cache')
    end
    if path.start_with?('/designer/')
      relative = decode_path(path.delete_prefix('/designer/'))
      cache = relative.include?('/') ? 'public, max-age=86400' : 'public, max-age=3600'
      return serve_static(socket, method, DESIGNER_DIR, relative, cache)
    end
    if path.start_with?('/api/examples/')
      kind = path.delete_prefix('/api/examples/')
      raise HttpError.new(404, 'unknown example kind') unless EXAMPLE_KINDS.include?(kind)

      return send_json(socket, method, 200, load_examples(kind))
    end
  end

  if path == '/api/render'
    raise HttpError.new(405, 'use POST for /api/render') unless method == 'POST'

    return serve_render(client, socket, headers)
  end

  if path.start_with?('/api/examples/') && method != 'GET' && method != 'HEAD'
    raise HttpError.new(405, 'use GET for /api/examples')
  end

  raise HttpError.new(404, 'not found')
end

def read_request(socket)
  request_line = socket.gets
  return nil if request_line.nil?

  parts = request_line.chomp.split(' ', 3)
  return nil unless parts.length == 3 && parts[2].start_with?('HTTP/')

  headers = {}
  loop do
    line = socket.gets
    return nil if line.nil?

    line = line.chomp
    break if line.empty?

    name, value = line.split(':', 2)
    next if value.nil?

    headers[name.strip.downcase] = value.strip
  end
  [parts[0].upcase, parts[1], headers]
end

def handle_connection(socket, client, versions)
  method = 'GET'
  begin
    parsed = read_request(socket)
    return if parsed.nil?

    method, target, headers = parsed
    path = target.split('?', 2).first
    path = '/' if path.nil? || path.empty?
    route(client, versions, socket, method, path, headers)
  rescue HttpError => error
    send_json(socket, method, error.status, { 'error' => error.message })
  rescue ConnectionError => error
    send_json(socket, method, 502, { 'error' => "The report server could not be reached: #{error.message}" })
  rescue ReportError => error
    send_json(socket, method, 422, { 'error' => error.message })
  rescue Errno::EPIPE, Errno::ECONNRESET, IOError
    nil
  rescue StandardError => error
    warn "#{error.class}: #{error.message}\n#{Array(error.backtrace).join("\n")}"
    begin
      send_json(socket, method, 500, { 'error' => 'Internal error' })
    rescue StandardError
      nil
    end
  ensure
    begin
      socket.close unless socket.closed?
    rescue StandardError
      nil
    end
  end
end

def start_demo_server(client)
  raw_port = ENV.fetch('PORT', '3000')
  unless raw_port.match?(/\A\d+\z/) && raw_port.to_i <= 65_535
    raise ArgumentError, %(PORT must be a whole number between 0 and 65535, got "#{raw_port}")
  end

  port = raw_port.to_i
  host = ENV['HOST'].to_s.empty? ? '127.0.0.1' : ENV['HOST']
  server = TCPServer.new(host, port)
  shown_host = host == '0.0.0.0' ? '127.0.0.1' : host
  puts "ERD Reporting Ruby demo: http://#{shown_host}:#{server.addr[1]}"
  puts "report-server: #{ENV.fetch('ERD_REPORT_URL', DEFAULT_REPORT_URL)} (client mode: #{client.mode})"
  $stdout.flush
  versions = ServerVersionReader.new(client)
  Signal.trap('INT') { exit }
  Signal.trap('TERM') { exit }
  loop do
    socket = begin
      server.accept
    rescue IOError, Errno::EBADF
      break
    end
    Thread.new(socket) { |connection| handle_connection(connection, client, versions) }
  end
ensure
  server&.close unless server&.closed?
end

report_url = ENV['ERD_REPORT_URL'].to_s.empty? ? DEFAULT_REPORT_URL : ENV['ERD_REPORT_URL']
environment = ENV.to_h.merge('ERD_REPORT_URL' => report_url)
client = Client.from_env(environment)

begin
  start_demo_server(client)
rescue SystemExit
  nil
rescue StandardError => error
  warn error.message
  exit 1
end
