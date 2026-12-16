// Demo server for the Kotlin SDK.
//
// It serves three pages, one per target (reports, labels, receipts). Each page
// embeds the report designer from /designer, so a visitor edits a template in
// the browser and renders it with the Kotlin SDK in sdk/kotlin. The SDK talks
// to the report-server container named by ERD_REPORT_URL.
//
// It uses only the JDK (com.sun.net.httpserver) and the SDK (with the Kotlin
// standard library), so it runs in eclipse-temurin:21-jdk without Gradle or
// extra jars.
//
// Routes:
//   GET  /, /reports, /labels, /receipts   the demo pages
//   GET  /assets/*                          demo stylesheet and page script
//   GET  /designer/*                        vendored designer v2.9.6 and fonts
//   GET  /api/examples/:kind                example templates with sample data
//   POST /api/render                        { template, data, format } -> bytes

import com.sun.net.httpserver.HttpExchange
import com.sun.net.httpserver.HttpHandler
import com.sun.net.httpserver.HttpServer
import eu.erdesigns.reportclient.ConnectionException
import eu.erdesigns.reportclient.Json
import eu.erdesigns.reportclient.Protocol
import eu.erdesigns.reportclient.RenderRequest
import eu.erdesigns.reportclient.RenderResult
import eu.erdesigns.reportclient.ReportClient
import eu.erdesigns.reportclient.ReportException
import java.io.ByteArrayOutputStream
import java.io.IOException
import java.io.InputStream
import java.net.InetSocketAddress
import java.nio.ByteBuffer
import java.nio.charset.CharacterCodingException
import java.nio.charset.CodingErrorAction
import java.nio.charset.StandardCharsets
import java.nio.file.Files
import java.nio.file.Path
import java.util.Locale
import java.util.concurrent.Executors
import kotlin.system.exitProcess

private const val MAX_BODY_BYTES = 32 * 1024 * 1024
private const val DEFAULT_REPORT_URL = "http://127.0.0.1:8080"
// Language name shown on the demo pages.
private const val LANGUAGE = "Kotlin"
private const val VERSION_SLOT = "<span class=\"demo-badge\" data-demo-versions></span>"
private const val LANGUAGE_SLOT = "<span data-demo-language></span>"
private const val VERSION_TTL_NANOS = 10_000_000_000L

private val PAGES = mapOf(
    "/" to "index.html",
    "/index.html" to "index.html",
    "/reports" to "reports.html",
    "/reports.html" to "reports.html",
    "/labels" to "labels.html",
    "/labels.html" to "labels.html",
    "/receipts" to "receipts.html",
    "/receipts.html" to "receipts.html",
)

private val MIME_TYPES = mapOf(
    "html" to "text/html; charset=utf-8",
    "js" to "text/javascript; charset=utf-8",
    "mjs" to "text/javascript; charset=utf-8",
    "css" to "text/css; charset=utf-8",
    "json" to "application/json; charset=utf-8",
    "txt" to "text/plain; charset=utf-8",
    "png" to "image/png",
    "jpg" to "image/jpeg",
    "jpeg" to "image/jpeg",
    "gif" to "image/gif",
    "svg" to "image/svg+xml",
    "webp" to "image/webp",
    "ico" to "image/x-icon",
    "woff" to "font/woff",
    "woff2" to "font/woff2",
    "ttf" to "font/ttf",
    "otf" to "font/otf",
)

private val EXAMPLE_KINDS = setOf("reports", "labels", "receipts")

/** A request that fails before the demo server calls the SDK. */
private class HttpError(val status: Int, message: String) : RuntimeException(message)

private class DemoServer(private val root: Path, private val client: ReportClient) {
    private val publicDir = root.resolve("examples").resolve("shared").resolve("public")
    private val designerDir = root.resolve("designer")
    private val examplesDir = root.resolve("shared").resolve("examples")
    private val versions = ServerVersionReader(client)

    fun handle(exchange: HttpExchange) {
        val method = exchange.requestMethod ?: "GET"
        try {
            val rawPath = exchange.requestURI.rawPath
            val path = if (rawPath.isNullOrEmpty()) "/" else rawPath
            route(exchange, method, path)
        } catch (error: HttpError) {
            sendJsonMessage(exchange, method, error.status, error.message ?: "")
        } catch (error: ConnectionException) {
            sendJsonMessage(exchange, method, 502, "The report server could not be reached: ${error.message}")
        } catch (error: ReportException) {
            sendJsonMessage(exchange, method, 422, error.message ?: "")
        } catch (error: Throwable) {
            error.printStackTrace(System.err)
            try {
                sendJsonMessage(exchange, method, 500, "Internal error")
            } catch (_: Throwable) {
                // The client may already be gone.
            }
        } finally {
            exchange.close()
        }
    }

    private fun route(exchange: HttpExchange, method: String, path: String) {
        val readMethod = method == "GET" || method == "HEAD"
        if (readMethod) {
            val page = PAGES[path]
            if (page != null) {
                servePage(exchange, method, page)
                return
            }
            if (path.startsWith("/assets/")) {
                val relative = "assets/" + decodePath(path.removePrefix("/assets/"))
                serveStatic(exchange, method, publicDir, relative, "no-cache")
                return
            }
            if (path.startsWith("/designer/")) {
                val relative = decodePath(path.removePrefix("/designer/"))
                val cache = if (relative.contains("/")) "public, max-age=86400" else "public, max-age=3600"
                serveStatic(exchange, method, designerDir, relative, cache)
                return
            }
            if (path.startsWith("/api/examples/")) {
                val kind = path.removePrefix("/api/examples/")
                if (kind !in EXAMPLE_KINDS) {
                    throw HttpError(404, "unknown example kind")
                }
                sendJsonValue(exchange, method, 200, loadExamples(kind))
                return
            }
        }
        if (path == "/api/render") {
            if (method != "POST") {
                throw HttpError(405, "use POST for /api/render")
            }
            serveRender(exchange)
            return
        }
        if (path.startsWith("/api/examples/") && !readMethod) {
            throw HttpError(405, "use GET for /api/examples")
        }
        throw HttpError(404, "not found")
    }

    private fun servePage(exchange: HttpExchange, method: String, page: String) {
        val document = try {
            Files.readString(publicDir.resolve(page), StandardCharsets.UTF_8)
        } catch (_: IOException) {
            throw HttpError(404, "not found")
        }
        if (!document.contains(VERSION_SLOT)) {
            throw HttpError(500, "$page has no version badge slot")
        }
        if (!document.contains(LANGUAGE_SLOT)) {
            throw HttpError(500, "$page has no language slot")
        }
        val badge = formatVersionBadge(readDesignerVersion(), readSdkVersion(), versions.read())
        val slot = document.indexOf(VERSION_SLOT)
        val badgeHtml = "<span class=\"demo-badge\">${escapeHtml(badge)}</span>"
        var body = document.substring(0, slot) + badgeHtml + document.substring(slot + VERSION_SLOT.length)
        body = body.replace(LANGUAGE_SLOT, escapeHtml(LANGUAGE))
        sendBytes(
            exchange, method, 200,
            linkedMapOf(
                "Content-Type" to "text/html; charset=utf-8",
                "Cache-Control" to "no-store",
            ),
            body.toByteArray(StandardCharsets.UTF_8),
        )
    }

    private fun serveStatic(
        exchange: HttpExchange,
        method: String,
        rootDir: Path,
        relative: String,
        cacheControl: String,
    ) {
        if (relative.indexOf('\u0000') >= 0) {
            throw HttpError(400, "invalid path")
        }
        val rootReal = try {
            rootDir.toRealPath()
        } catch (_: IOException) {
            throw HttpError(404, "not found")
        }
        val normalized = relative.replace('\\', '/')
        for (segment in normalized.split("/")) {
            if (segment == "..") {
                throw HttpError(403, "path is outside the served folder")
            }
        }
        val target = rootReal.resolve(normalized).normalize()
        if (!target.startsWith(rootReal)) {
            throw HttpError(403, "path is outside the served folder")
        }
        if (!Files.isRegularFile(target)) {
            throw HttpError(404, "not found")
        }
        val real: Path
        val data: ByteArray
        try {
            real = target.toRealPath()
            if (!real.startsWith(rootReal)) {
                throw HttpError(403, "path is outside the served folder")
            }
            data = Files.readAllBytes(real)
        } catch (_: IOException) {
            throw HttpError(404, "not found")
        }
        val name = real.fileName.toString()
        val dot = name.lastIndexOf('.')
        val extension = if (dot < 0) "" else name.substring(dot + 1).lowercase(Locale.ROOT)
        val contentType = MIME_TYPES[extension] ?: "application/octet-stream"
        sendBytes(
            exchange, method, 200,
            linkedMapOf(
                "Content-Type" to contentType,
                "Cache-Control" to cacheControl,
            ),
            data,
        )
    }

    private fun serveRender(exchange: HttpExchange) {
        val body = readBody(exchange)
        val parsed = try {
            Json.parse(String(body, StandardCharsets.UTF_8))
        } catch (_: RuntimeException) {
            throw HttpError(400, "request body is not valid JSON")
        }
        val raw = Json.asObject(parsed) ?: throw HttpError(400, "request body must be a JSON object")
        val template = Json.asObject(raw["template"])
            ?: throw HttpError(400, "`template` must be the parsed template object")
        val data = if (raw.containsKey("data")) {
            Json.asObject(raw["data"]) ?: throw HttpError(400, "`data` must be a JSON object")
        } else {
            Json.obj()
        }
        val format = Json.asString(raw["format"])
        if (format == null || format !in Protocol.FORMATS) {
            throw HttpError(400, "`format` must be one of: ${Protocol.FORMATS.joinToString(", ")}")
        }

        val result: RenderResult = client.render(RenderRequest.inFormat(format, template).withData(data))
        val headers = linkedMapOf(
            "Content-Type" to result.contentType(),
            "Content-Disposition" to "inline; filename=\"render.${result.format}\"",
            "Cache-Control" to "no-store",
            "X-Erd-Format" to result.format,
            "X-Erd-Mode" to client.mode(),
            "X-Erd-Output-Bytes" to result.outputBytes().toString(),
        )
        result.pages?.let { headers["X-Erd-Pages"] = it.toString() }
        result.durationMs?.let { headers["X-Erd-Duration-Ms"] = it.toString() }
        sendBytes(exchange, "POST", 200, headers, result.bytes)
    }

    private fun readBody(exchange: HttpExchange): ByteArray {
        val declared = exchange.requestHeaders.getFirst("Content-Length")
        var length = 0L
        if (declared != null) {
            val trimmed = declared.trim()
            if (!trimmed.matches(Regex("\\d+"))) {
                throw HttpError(400, "invalid Content-Length header")
            }
            length = try {
                trimmed.toLong()
            } catch (_: NumberFormatException) {
                throw HttpError(400, "invalid Content-Length header")
            }
        }
        val input = exchange.requestBody
        if (length > MAX_BODY_BYTES) {
            drain(input, length)
            throw HttpError(413, "request body is larger than $MAX_BODY_BYTES bytes")
        }
        val body = ByteArrayOutputStream()
        val buffer = ByteArray(65_536)
        var remaining = length
        while (remaining > 0) {
            val read = input.read(buffer, 0, minOf(buffer.size.toLong(), remaining).toInt())
            if (read < 0) {
                throw HttpError(400, "cannot read the request body")
            }
            body.write(buffer, 0, read)
            remaining -= read
        }
        return body.toByteArray()
    }

    private fun sendJsonMessage(exchange: HttpExchange, method: String, status: Int, message: String) {
        sendJsonValue(exchange, method, status, Json.obj("error", message))
    }

    private fun sendJsonValue(exchange: HttpExchange, method: String, status: Int, value: Any?) {
        val body = Json.write(value).toByteArray(StandardCharsets.UTF_8)
        sendBytes(
            exchange, method, status,
            linkedMapOf(
                "Content-Type" to "application/json; charset=utf-8",
                "Cache-Control" to "no-store",
            ),
            body,
        )
    }

    private fun sendBytes(
        exchange: HttpExchange,
        method: String,
        status: Int,
        headers: Map<String, String>,
        body: ByteArray,
    ) {
        if (exchange.responseCode != -1) {
            return
        }
        val target = exchange.responseHeaders
        for ((name, value) in headers) {
            target.set(name, value)
        }
        try {
            if (method == "HEAD") {
                target.set("Content-Length", body.size.toString())
                exchange.sendResponseHeaders(status, -1)
                return
            }
            if (body.isEmpty()) {
                target.set("Content-Length", "0")
                exchange.sendResponseHeaders(status, -1)
                return
            }
            exchange.sendResponseHeaders(status, body.size.toLong())
            exchange.responseBody.use { output -> output.write(body) }
        } catch (error: IOException) {
            throw RuntimeException(error)
        }
    }

    private fun readJsonFile(path: Path): Any? {
        val text = try {
            Files.readString(path, StandardCharsets.UTF_8)
        } catch (_: IOException) {
            throw HttpError(500, "example file is missing: ${showPath(path)}")
        }
        return try {
            Json.parse(text)
        } catch (_: RuntimeException) {
            throw HttpError(500, "example file is not valid JSON: ${showPath(path)}")
        }
    }

    /** Reads one example folder and returns its entries with template and data inlined. */
    private fun loadExamples(kind: String): List<Any?> {
        val directory = examplesDir.resolve(kind)
        val index = Json.asArray(readJsonFile(directory.resolve("index.json")))
            ?: throw HttpError(500, "example index for $kind is not an array")
        val examples = ArrayList<Any?>()
        for (item in index) {
            val entry = Json.asObject(item)
                ?: throw HttpError(500, "example index for $kind has an entry without a valid slug")
            val slug = Json.asString(entry["slug"])
            if (slug == null || !slug.matches(Regex("[a-z0-9-]+"))) {
                throw HttpError(500, "example index for $kind has an entry without a valid slug")
            }
            val merged = LinkedHashMap(entry)
            merged["template"] = readJsonFile(directory.resolve("$slug.json"))
            merged["data"] = readJsonFile(directory.resolve("$slug.data.json"))
            examples.add(merged)
        }
        return examples
    }

    private fun showPath(path: Path): String = root.relativize(path).toString().replace('\\', '/')

    /** Reads the designer version from designer/PROVENANCE (`release=designer-v2.9.6`). */
    private fun readDesignerVersion(): String {
        val lines = try {
            Files.readAllLines(designerDir.resolve("PROVENANCE"), StandardCharsets.UTF_8)
        } catch (_: IOException) {
            throw HttpError(500, "designer/PROVENANCE is missing")
        }
        val prefix = "release=designer-v"
        for (line in lines) {
            if (line.startsWith(prefix)) {
                val version = line.substring(prefix.length).trim()
                if (version.isNotEmpty()) {
                    return version
                }
            }
        }
        throw HttpError(500, "designer/PROVENANCE has no designer release line")
    }

    /** Reads the SDK version from sdk/kotlin/VERSION. */
    private fun readSdkVersion(): String {
        val text = try {
            Files.readString(root.resolve("sdk").resolve("kotlin").resolve("VERSION"), StandardCharsets.UTF_8)
        } catch (_: IOException) {
            throw HttpError(500, "sdk/kotlin/VERSION is missing")
        }
        val version = text.trim()
        if (version.isEmpty()) {
            throw HttpError(500, "sdk/kotlin/VERSION has no version")
        }
        return version
    }
}

/** Reads the report server version from its health answer, with a short cache. */
private class ServerVersionReader(private val client: ReportClient) {
    private val gate = Any()
    private var cached = false
    private var value = ""
    private var readAt = 0L

    fun read(): String {
        synchronized(gate) {
            if (cached && System.nanoTime() - readAt < VERSION_TTL_NANOS) {
                return value
            }
        }
        var next = ""
        try {
            val version = client.health().version
            if (!version.isNullOrEmpty()) {
                next = version
            }
        } catch (_: RuntimeException) {
            // A down report server shows "?" in the badge.
        }
        synchronized(gate) {
            value = next
            readAt = System.nanoTime()
            cached = true
        }
        return next
    }
}

/** Builds the badge text, e.g. `Designer v2.9.6 · SDK 1.3.0 · ERD-Report Server 1.3.0`. */
private fun formatVersionBadge(designer: String, sdk: String, server: String): String {
    val serverPart = if (server.isEmpty()) "ERD-Report Server ?" else "ERD-Report Server $server"
    return "Designer v$designer · SDK $sdk · $serverPart"
}

private fun escapeHtml(value: String): String {
    val out = StringBuilder()
    for (c in value) {
        when (c) {
            '&' -> out.append("&amp;")
            '<' -> out.append("&lt;")
            '>' -> out.append("&gt;")
            '"' -> out.append("&quot;")
            '\'' -> out.append("&#x27;")
            else -> out.append(c)
        }
    }
    return out.toString()
}

private fun decodePath(value: String): String {
    val bytes = ByteArrayOutputStream()
    var index = 0
    while (index < value.length) {
        val c = value[index]
        if (c == '%') {
            if (index + 2 >= value.length) {
                throw HttpError(400, "invalid percent-encoding in the path")
            }
            val high = Character.digit(value[index + 1], 16)
            val low = Character.digit(value[index + 2], 16)
            if (high < 0 || low < 0) {
                throw HttpError(400, "invalid percent-encoding in the path")
            }
            bytes.write((high shl 4) or low)
            index += 3
        } else {
            val codePoint = value.codePointAt(index)
            val encoded = String(Character.toChars(codePoint)).toByteArray(StandardCharsets.UTF_8)
            bytes.write(encoded, 0, encoded.size)
            index += Character.charCount(codePoint)
        }
    }
    val decoder = StandardCharsets.UTF_8.newDecoder()
        .onMalformedInput(CodingErrorAction.REPORT)
        .onUnmappableCharacter(CodingErrorAction.REPORT)
    return try {
        decoder.decode(ByteBuffer.wrap(bytes.toByteArray())).toString()
    } catch (_: CharacterCodingException) {
        throw HttpError(400, "invalid percent-encoding in the path")
    }
}

private fun drain(input: InputStream, length: Long) {
    val buffer = ByteArray(65_536)
    var remaining = length
    while (remaining > 0) {
        val read = input.read(buffer, 0, minOf(buffer.size.toLong(), remaining).toInt())
        if (read < 0) {
            break
        }
        remaining -= read
    }
}

private fun findRepoRoot(): Path {
    var dir: Path? = Path.of(System.getProperty("user.dir")).toAbsolutePath().normalize()
    while (dir != null) {
        if (Files.isRegularFile(dir.resolve("designer").resolve("PROVENANCE"))) {
            return dir
        }
        dir = dir.parent
    }
    throw IllegalStateException("cannot find the repo root: designer/PROVENANCE is missing")
}

private fun createClient(reportUrl: String): ReportClient {
    val options = ReportClient.Options().baseUrl(reportUrl)
    val apiKey = System.getenv("ERD_REPORT_API_KEY")
    if (!apiKey.isNullOrEmpty()) {
        options.apiKey(apiKey)
    }
    val mode = System.getenv("ERD_REPORT_MODE")
    if (mode != null && (mode == "cloud" || mode == "container" || mode == "binary")) {
        options.mode(mode)
    }
    val timeout = System.getenv("ERD_REPORT_TIMEOUT_MS")
    if (timeout != null && timeout.matches(Regex("\\d+"))) {
        try {
            val value = timeout.toInt()
            if (value > 0) {
                options.timeoutMs(value)
            }
        } catch (_: NumberFormatException) {
            // An out-of-range timeout is ignored, as in the SDK's fromEnv.
        }
    }
    return ReportClient(options)
}

private fun envOr(name: String, fallback: String): String {
    val value = System.getenv(name)
    return if (value.isNullOrEmpty()) fallback else value
}

private fun parsePort(raw: String): Int {
    if (!raw.matches(Regex("\\d+"))) {
        throw IllegalArgumentException("PORT must be a whole number between 0 and 65535, got \"$raw\"")
    }
    val port = try {
        raw.toInt()
    } catch (_: NumberFormatException) {
        throw IllegalArgumentException("PORT must be a whole number between 0 and 65535, got \"$raw\"")
    }
    if (port > 65535) {
        throw IllegalArgumentException("PORT must be a whole number between 0 and 65535, got \"$raw\"")
    }
    return port
}

fun main() {
    try {
        val root = findRepoRoot()
        val reportUrl = envOr("ERD_REPORT_URL", DEFAULT_REPORT_URL)
        val client = createClient(reportUrl)
        val demo = DemoServer(root, client)
        val host = envOr("HOST", "127.0.0.1")
        val port = parsePort(envOr("PORT", "3000"))
        val server = HttpServer.create(InetSocketAddress(host, port), 0)
        server.createContext("/", HttpHandler { exchange -> demo.handle(exchange) })
        server.executor = Executors.newVirtualThreadPerTaskExecutor()
        server.start()
        val shownHost = if (host == "0.0.0.0") "127.0.0.1" else host
        println("ERD Reporting Kotlin demo: http://$shownHost:${server.address.port}")
        println("report-server: $reportUrl (client mode: ${client.mode()})")
        System.out.flush()
    } catch (error: Exception) {
        System.err.println(error.message)
        exitProcess(1)
    }
}
