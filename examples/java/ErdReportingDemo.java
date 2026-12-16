// Demo server for the Java SDK.
//
// It serves three pages, one per target (reports, labels, receipts). Each page
// embeds the report designer from /designer, so a visitor edits a template in
// the browser and renders it with the Java SDK in sdk/java. The SDK talks to
// the report-server container named by ERD_REPORT_URL.
//
// It uses only the JDK (com.sun.net.httpserver) and the SDK, so it runs in
// eclipse-temurin:21-jdk without Maven or extra jars.
//
// Routes:
//   GET  /, /reports, /labels, /receipts   the demo pages
//   GET  /assets/*                          demo stylesheet and page script
//   GET  /designer/*                        vendored designer v2.9.5 and fonts
//   GET  /api/examples/:kind                example templates with sample data
//   POST /api/render                        { template, data, format } -> bytes

import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import eu.erdesigns.reportclient.ConnectionException;
import eu.erdesigns.reportclient.Json;
import eu.erdesigns.reportclient.RenderRequest;
import eu.erdesigns.reportclient.RenderResult;
import eu.erdesigns.reportclient.ReportClient;
import eu.erdesigns.reportclient.ReportException;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.CharsetDecoder;
import java.nio.charset.CodingErrorAction;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.Executors;

public final class ErdReportingDemo {
    private static final int MAX_BODY_BYTES = 32 * 1024 * 1024;
    private static final String DEFAULT_REPORT_URL = "http://127.0.0.1:8080";
    // Language name shown on the demo pages.
    private static final String LANGUAGE = "Java";
    private static final String VERSION_SLOT = "<span class=\"demo-badge\" data-demo-versions></span>";
    private static final String LANGUAGE_SLOT = "<span data-demo-language></span>";
    private static final long VERSION_TTL_NANOS = 10_000_000_000L;

    private static final Map<String, String> PAGES = Map.ofEntries(
            Map.entry("/", "index.html"),
            Map.entry("/index.html", "index.html"),
            Map.entry("/reports", "reports.html"),
            Map.entry("/reports.html", "reports.html"),
            Map.entry("/labels", "labels.html"),
            Map.entry("/labels.html", "labels.html"),
            Map.entry("/receipts", "receipts.html"),
            Map.entry("/receipts.html", "receipts.html"));

    private static final Map<String, String> MIME_TYPES = Map.ofEntries(
            Map.entry("html", "text/html; charset=utf-8"),
            Map.entry("js", "text/javascript; charset=utf-8"),
            Map.entry("mjs", "text/javascript; charset=utf-8"),
            Map.entry("css", "text/css; charset=utf-8"),
            Map.entry("json", "application/json; charset=utf-8"),
            Map.entry("txt", "text/plain; charset=utf-8"),
            Map.entry("png", "image/png"),
            Map.entry("jpg", "image/jpeg"),
            Map.entry("jpeg", "image/jpeg"),
            Map.entry("gif", "image/gif"),
            Map.entry("svg", "image/svg+xml"),
            Map.entry("webp", "image/webp"),
            Map.entry("ico", "image/x-icon"),
            Map.entry("woff", "font/woff"),
            Map.entry("woff2", "font/woff2"),
            Map.entry("ttf", "font/ttf"),
            Map.entry("otf", "font/otf"));

    private static final Set<String> EXAMPLE_KINDS = Set.of("reports", "labels", "receipts");

    private static final List<String> FORMATS = List.of(
            "pdf", "docx", "xlsx", "html", "peppol", "facturx", "iso20022", "csv", "tsv", "json", "png",
            "jpeg", "webp", "zpl", "tspl", "epl2", "cpcl", "dymo", "escpos");

    private static final Map<Integer, String> STATUS_TEXT = Map.of(
            200, "OK",
            400, "Bad Request",
            403, "Forbidden",
            404, "Not Found",
            405, "Method Not Allowed",
            413, "Content Too Large",
            422, "Unprocessable Entity",
            500, "Internal Server Error",
            502, "Bad Gateway");

    private final Path root;
    private final Path publicDir;
    private final Path designerDir;
    private final Path examplesDir;
    private final ReportClient client;
    private final ServerVersionReader versions;

    private ErdReportingDemo(Path root, ReportClient client) {
        this.root = root;
        this.publicDir = root.resolve("examples").resolve("shared").resolve("public");
        this.designerDir = root.resolve("designer");
        this.examplesDir = root.resolve("shared").resolve("examples");
        this.client = client;
        this.versions = new ServerVersionReader(client);
    }

    public static void main(String[] args) {
        try {
            Path root = findRepoRoot();
            String reportUrl = envOr("ERD_REPORT_URL", DEFAULT_REPORT_URL);
            ReportClient client = createClient(reportUrl);
            ErdReportingDemo demo = new ErdReportingDemo(root, client);
            String host = envOr("HOST", "127.0.0.1");
            int port = parsePort(envOr("PORT", "3000"));
            HttpServer server = HttpServer.create(new InetSocketAddress(host, port), 0);
            server.createContext("/", demo::handle);
            server.setExecutor(Executors.newVirtualThreadPerTaskExecutor());
            server.start();
            String shownHost = host.equals("0.0.0.0") ? "127.0.0.1" : host;
            System.out.printf("ERD Reporting Java demo: http://%s:%d%n", shownHost, server.getAddress().getPort());
            System.out.printf("report-server: %s (client mode: %s)%n", reportUrl, client.mode());
            System.out.flush();
        } catch (Exception error) {
            System.err.println(error.getMessage());
            System.exit(1);
        }
    }

    private static Path findRepoRoot() {
        Path dir = Path.of(System.getProperty("user.dir")).toAbsolutePath().normalize();
        while (dir != null) {
            if (Files.isRegularFile(dir.resolve("designer").resolve("PROVENANCE"))) {
                return dir;
            }
            dir = dir.getParent();
        }
        throw new IllegalStateException("cannot find the repo root: designer/PROVENANCE is missing");
    }

    private static ReportClient createClient(String reportUrl) {
        ReportClient.Options options = new ReportClient.Options().baseUrl(reportUrl);
        String apiKey = System.getenv("ERD_REPORT_API_KEY");
        if (apiKey != null && !apiKey.isEmpty()) {
            options.apiKey(apiKey);
        }
        String mode = System.getenv("ERD_REPORT_MODE");
        if (mode != null && (mode.equals("cloud") || mode.equals("container") || mode.equals("binary"))) {
            options.mode(mode);
        }
        String timeout = System.getenv("ERD_REPORT_TIMEOUT_MS");
        if (timeout != null && timeout.matches("\\d+")) {
            try {
                int value = Integer.parseInt(timeout);
                if (value > 0) {
                    options.timeoutMs(value);
                }
            } catch (NumberFormatException ignored) {
                // An out-of-range timeout is ignored, as in the SDK's fromEnv.
            }
        }
        return new ReportClient(options);
    }

    private static String envOr(String name, String fallback) {
        String value = System.getenv(name);
        return value == null || value.isEmpty() ? fallback : value;
    }

    private static int parsePort(String raw) {
        if (!raw.matches("\\d+")) {
            throw new IllegalArgumentException("PORT must be a whole number between 0 and 65535, got \"" + raw + "\"");
        }
        int port;
        try {
            port = Integer.parseInt(raw);
        } catch (NumberFormatException error) {
            throw new IllegalArgumentException("PORT must be a whole number between 0 and 65535, got \"" + raw + "\"");
        }
        if (port > 65535) {
            throw new IllegalArgumentException("PORT must be a whole number between 0 and 65535, got \"" + raw + "\"");
        }
        return port;
    }

    /** A request that fails before the demo server calls the SDK. */
    private static final class HttpError extends RuntimeException {
        private static final long serialVersionUID = 1L;
        private final int status;

        private HttpError(int status, String message) {
            super(message);
            this.status = status;
        }
    }

    private void handle(HttpExchange exchange) {
        String method = exchange.getRequestMethod();
        try {
            String rawPath = exchange.getRequestURI().getRawPath();
            String path = rawPath == null || rawPath.isEmpty() ? "/" : rawPath;
            route(exchange, method, path);
        } catch (HttpError error) {
            sendJsonMessage(exchange, method, error.status, error.getMessage());
        } catch (ConnectionException error) {
            sendJsonMessage(exchange, method, 502, "The report server could not be reached: " + error.getMessage());
        } catch (ReportException error) {
            sendJsonMessage(exchange, method, 422, error.getMessage());
        } catch (Throwable error) {
            error.printStackTrace(System.err);
            try {
                sendJsonMessage(exchange, method, 500, "Internal error");
            } catch (Throwable ignored) {
                // The client may already be gone.
            }
        } finally {
            exchange.close();
        }
    }

    private void route(HttpExchange exchange, String method, String path) throws IOException {
        boolean readMethod = method.equals("GET") || method.equals("HEAD");
        if (readMethod) {
            String page = PAGES.get(path);
            if (page != null) {
                servePage(exchange, method, page);
                return;
            }
            if (path.startsWith("/assets/")) {
                String relative = "assets/" + decodePath(path.substring("/assets/".length()));
                serveStatic(exchange, method, publicDir, relative, "no-cache");
                return;
            }
            if (path.startsWith("/designer/")) {
                String relative = decodePath(path.substring("/designer/".length()));
                String cache = relative.contains("/") ? "public, max-age=86400" : "public, max-age=3600";
                serveStatic(exchange, method, designerDir, relative, cache);
                return;
            }
            if (path.startsWith("/api/examples/")) {
                String kind = path.substring("/api/examples/".length());
                if (!EXAMPLE_KINDS.contains(kind)) {
                    throw new HttpError(404, "unknown example kind");
                }
                sendJsonValue(exchange, method, 200, loadExamples(kind));
                return;
            }
        }
        if (path.equals("/api/render")) {
            if (!method.equals("POST")) {
                throw new HttpError(405, "use POST for /api/render");
            }
            serveRender(exchange);
            return;
        }
        if (path.startsWith("/api/examples/") && !readMethod) {
            throw new HttpError(405, "use GET for /api/examples");
        }
        throw new HttpError(404, "not found");
    }

    private String showPath(Path path) {
        return root.relativize(path).toString().replace('\\', '/');
    }

    private Object readJsonFile(Path path) {
        String text;
        try {
            text = Files.readString(path, StandardCharsets.UTF_8);
        } catch (IOException error) {
            throw new HttpError(500, "example file is missing: " + showPath(path));
        }
        try {
            return Json.parse(text);
        } catch (RuntimeException error) {
            throw new HttpError(500, "example file is not valid JSON: " + showPath(path));
        }
    }

    /** Reads one example folder and returns its entries with template and data inlined. */
    private List<Object> loadExamples(String kind) {
        Path directory = examplesDir.resolve(kind);
        Object indexValue = readJsonFile(directory.resolve("index.json"));
        if (!(indexValue instanceof List<?> index)) {
            throw new HttpError(500, "example index for " + kind + " is not an array");
        }
        List<Object> examples = new ArrayList<>();
        for (Object item : index) {
            Map<String, Object> entry = Json.asObject(item);
            String slug = entry == null ? null : Json.asString(entry.get("slug"));
            if (slug == null || !slug.matches("[a-z0-9-]+")) {
                throw new HttpError(500, "example index for " + kind + " has an entry without a valid slug");
            }
            Map<String, Object> merged = new LinkedHashMap<>(entry);
            merged.put("template", readJsonFile(directory.resolve(slug + ".json")));
            merged.put("data", readJsonFile(directory.resolve(slug + ".data.json")));
            examples.add(merged);
        }
        return examples;
    }

    /** Reads the designer version from designer/PROVENANCE (`release=designer-v2.9.5`). */
    private String readDesignerVersion() {
        List<String> lines;
        try {
            lines = Files.readAllLines(designerDir.resolve("PROVENANCE"), StandardCharsets.UTF_8);
        } catch (IOException error) {
            throw new HttpError(500, "designer/PROVENANCE is missing");
        }
        String prefix = "release=designer-v";
        for (String line : lines) {
            if (line.startsWith(prefix)) {
                String version = line.substring(prefix.length()).trim();
                if (!version.isEmpty()) {
                    return version;
                }
            }
        }
        throw new HttpError(500, "designer/PROVENANCE has no designer release line");
    }

    /** Reads the SDK version from sdk/java/VERSION. */
    private String readSdkVersion() {
        String text;
        try {
            text = Files.readString(root.resolve("sdk").resolve("java").resolve("VERSION"), StandardCharsets.UTF_8);
        } catch (IOException error) {
            throw new HttpError(500, "sdk/java/VERSION is missing");
        }
        String version = text.strip();
        if (version.isEmpty()) {
            throw new HttpError(500, "sdk/java/VERSION has no version");
        }
        return version;
    }

    /** Reads the report server version from its health answer, with a short cache. */
    private static final class ServerVersionReader {
        private final ReportClient client;
        private boolean cached;
        private String value = "";
        private long readAt;

        private ServerVersionReader(ReportClient client) {
            this.client = client;
        }

        private String read() {
            synchronized (this) {
                if (cached && System.nanoTime() - readAt < VERSION_TTL_NANOS) {
                    return value;
                }
            }
            String next = "";
            try {
                ReportClient.Health health = client.health();
                if (health != null && health.version != null && !health.version.isEmpty()) {
                    next = health.version;
                }
            } catch (RuntimeException ignored) {
                // A down report server shows "?" in the badge.
            }
            synchronized (this) {
                value = next;
                readAt = System.nanoTime();
                cached = true;
            }
            return next;
        }
    }

    /** Builds the badge text, e.g. `Designer v2.9.5 · SDK 1.3.0 · ERD-Report Server 1.3.0`. */
    private static String formatVersionBadge(String designer, String sdk, String server) {
        String serverPart = server == null || server.isEmpty() ? "ERD-Report Server ?" : "ERD-Report Server " + server;
        return "Designer v" + designer + " · SDK " + sdk + " · " + serverPart;
    }

    private static String escapeHtml(String value) {
        StringBuilder out = new StringBuilder();
        for (int index = 0; index < value.length(); index++) {
            char c = value.charAt(index);
            switch (c) {
                case '&' -> out.append("&amp;");
                case '<' -> out.append("&lt;");
                case '>' -> out.append("&gt;");
                case '"' -> out.append("&quot;");
                case '\'' -> out.append("&#x27;");
                default -> out.append(c);
            }
        }
        return out.toString();
    }

    private static String decodePath(String value) {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        int index = 0;
        while (index < value.length()) {
            char c = value.charAt(index);
            if (c == '%') {
                if (index + 2 >= value.length()) {
                    throw new HttpError(400, "invalid percent-encoding in the path");
                }
                int high = Character.digit(value.charAt(index + 1), 16);
                int low = Character.digit(value.charAt(index + 2), 16);
                if (high < 0 || low < 0) {
                    throw new HttpError(400, "invalid percent-encoding in the path");
                }
                bytes.write((high << 4) | low);
                index += 3;
            } else {
                int codePoint = value.codePointAt(index);
                byte[] encoded = new String(Character.toChars(codePoint)).getBytes(StandardCharsets.UTF_8);
                bytes.write(encoded, 0, encoded.length);
                index += Character.charCount(codePoint);
            }
        }
        CharsetDecoder decoder = StandardCharsets.UTF_8.newDecoder()
                .onMalformedInput(CodingErrorAction.REPORT)
                .onUnmappableCharacter(CodingErrorAction.REPORT);
        try {
            return decoder.decode(ByteBuffer.wrap(bytes.toByteArray())).toString();
        } catch (CharacterCodingException error) {
            throw new HttpError(400, "invalid percent-encoding in the path");
        }
    }

    private byte[] readBody(HttpExchange exchange) throws IOException {
        String declared = exchange.getRequestHeaders().getFirst("Content-Length");
        long length = 0;
        if (declared != null) {
            String trimmed = declared.trim();
            if (!trimmed.matches("\\d+")) {
                throw new HttpError(400, "invalid Content-Length header");
            }
            try {
                length = Long.parseLong(trimmed);
            } catch (NumberFormatException error) {
                throw new HttpError(400, "invalid Content-Length header");
            }
        }
        InputStream input = exchange.getRequestBody();
        if (length > MAX_BODY_BYTES) {
            drain(input, length);
            throw new HttpError(413, "request body is larger than " + MAX_BODY_BYTES + " bytes");
        }
        ByteArrayOutputStream body = new ByteArrayOutputStream();
        byte[] buffer = new byte[65_536];
        long remaining = length;
        while (remaining > 0) {
            int read = input.read(buffer, 0, (int) Math.min(buffer.length, remaining));
            if (read < 0) {
                throw new HttpError(400, "cannot read the request body");
            }
            body.write(buffer, 0, read);
            remaining -= read;
        }
        return body.toByteArray();
    }

    private static void drain(InputStream input, long length) throws IOException {
        byte[] buffer = new byte[65_536];
        long remaining = length;
        while (remaining > 0) {
            int read = input.read(buffer, 0, (int) Math.min(buffer.length, remaining));
            if (read < 0) {
                break;
            }
            remaining -= read;
        }
    }

    private void sendJsonMessage(HttpExchange exchange, String method, int status, String message) {
        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("error", message);
        sendJsonValue(exchange, method, status, payload);
    }

    private void sendJsonValue(HttpExchange exchange, String method, int status, Object value) {
        byte[] body = Json.write(value).getBytes(StandardCharsets.UTF_8);
        Map<String, String> headers = new LinkedHashMap<>();
        headers.put("Content-Type", "application/json; charset=utf-8");
        headers.put("Cache-Control", "no-store");
        sendBytes(exchange, method, status, headers, body);
    }

    private void sendBytes(HttpExchange exchange, String method, int status, Map<String, String> headers, byte[] body) {
        if (exchange.getResponseCode() != -1) {
            return;
        }
        Headers target = exchange.getResponseHeaders();
        headers.forEach(target::set);
        try {
            if (method.equals("HEAD")) {
                target.set("Content-Length", Integer.toString(body.length));
                exchange.sendResponseHeaders(status, -1);
                return;
            }
            if (body.length == 0) {
                target.set("Content-Length", "0");
                exchange.sendResponseHeaders(status, -1);
                return;
            }
            exchange.sendResponseHeaders(status, body.length);
            try (OutputStream output = exchange.getResponseBody()) {
                output.write(body);
            }
        } catch (IOException error) {
            throw new RuntimeException(error);
        }
    }

    private void servePage(HttpExchange exchange, String method, String page) {
        String document;
        try {
            document = Files.readString(publicDir.resolve(page), StandardCharsets.UTF_8);
        } catch (IOException error) {
            throw new HttpError(404, "not found");
        }
        if (!document.contains(VERSION_SLOT)) {
            throw new HttpError(500, page + " has no version badge slot");
        }
        if (!document.contains(LANGUAGE_SLOT)) {
            throw new HttpError(500, page + " has no language slot");
        }
        String badge = formatVersionBadge(readDesignerVersion(), readSdkVersion(), versions.read());
        int slot = document.indexOf(VERSION_SLOT);
        String badgeHtml = "<span class=\"demo-badge\">" + escapeHtml(badge) + "</span>";
        String body = document.substring(0, slot) + badgeHtml + document.substring(slot + VERSION_SLOT.length());
        body = body.replace(LANGUAGE_SLOT, escapeHtml(LANGUAGE));
        Map<String, String> headers = new LinkedHashMap<>();
        headers.put("Content-Type", "text/html; charset=utf-8");
        headers.put("Cache-Control", "no-store");
        sendBytes(exchange, method, 200, headers, body.getBytes(StandardCharsets.UTF_8));
    }

    private void serveStatic(HttpExchange exchange, String method, Path rootDir, String relative, String cacheControl) {
        if (relative.indexOf('\0') >= 0) {
            throw new HttpError(400, "invalid path");
        }
        Path rootReal;
        try {
            rootReal = rootDir.toRealPath();
        } catch (IOException error) {
            throw new HttpError(404, "not found");
        }
        String normalized = relative.replace('\\', '/');
        for (String segment : normalized.split("/", -1)) {
            if (segment.equals("..")) {
                throw new HttpError(403, "path is outside the served folder");
            }
        }
        Path target = rootReal.resolve(normalized).normalize();
        if (!target.startsWith(rootReal)) {
            throw new HttpError(403, "path is outside the served folder");
        }
        if (!Files.isRegularFile(target)) {
            throw new HttpError(404, "not found");
        }
        Path real;
        byte[] data;
        try {
            real = target.toRealPath();
            if (!real.startsWith(rootReal)) {
                throw new HttpError(403, "path is outside the served folder");
            }
            data = Files.readAllBytes(real);
        } catch (IOException error) {
            throw new HttpError(404, "not found");
        }
        String name = real.getFileName().toString();
        int dot = name.lastIndexOf('.');
        String extension = dot < 0 ? "" : name.substring(dot + 1).toLowerCase(Locale.ROOT);
        String contentType = MIME_TYPES.getOrDefault(extension, "application/octet-stream");
        Map<String, String> headers = new LinkedHashMap<>();
        headers.put("Content-Type", contentType);
        headers.put("Cache-Control", cacheControl);
        sendBytes(exchange, method, 200, headers, data);
    }

    private void serveRender(HttpExchange exchange) throws IOException {
        byte[] body = readBody(exchange);
        Object parsed;
        try {
            parsed = Json.parse(new String(body, StandardCharsets.UTF_8));
        } catch (RuntimeException error) {
            throw new HttpError(400, "request body is not valid JSON");
        }
        Map<String, Object> raw = Json.asObject(parsed);
        if (raw == null) {
            throw new HttpError(400, "request body must be a JSON object");
        }
        Map<String, Object> template = Json.asObject(raw.get("template"));
        if (template == null) {
            throw new HttpError(400, "`template` must be the parsed template object");
        }
        Map<String, Object> data = Json.obj();
        if (raw.containsKey("data")) {
            Map<String, Object> given = Json.asObject(raw.get("data"));
            if (given == null) {
                throw new HttpError(400, "`data` must be a JSON object");
            }
            data = given;
        }
        String format = Json.asString(raw.get("format"));
        if (format == null || !FORMATS.contains(format)) {
            throw new HttpError(400, "`format` must be one of: " + String.join(", ", FORMATS));
        }
        RenderResult result = client.render(RenderRequest.inFormat(format, template).withData(data));
        Map<String, String> headers = new LinkedHashMap<>();
        headers.put("Content-Type", result.contentType());
        headers.put("Content-Disposition", "inline; filename=\"render." + result.format + "\"");
        headers.put("Cache-Control", "no-store");
        headers.put("X-Erd-Format", result.format);
        headers.put("X-Erd-Mode", client.mode());
        headers.put("X-Erd-Output-Bytes", Integer.toString(result.outputBytes()));
        if (result.pages != null) {
            headers.put("X-Erd-Pages", result.pages.toString());
        }
        if (result.durationMs != null) {
            headers.put("X-Erd-Duration-Ms", result.durationMs.toString());
        }
        sendBytes(exchange, "POST", 200, headers, result.bytes);
    }
}
