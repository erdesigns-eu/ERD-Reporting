// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

import java.io.ByteArrayOutputStream
import java.io.IOException
import java.io.InputStream
import java.io.OutputStream
import java.net.URLEncoder
import java.net.http.HttpResponse
import java.nio.charset.StandardCharsets
import java.nio.file.Files
import java.nio.file.Path
import java.util.UUID
import java.util.concurrent.Semaphore
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicInteger
import java.util.concurrent.atomic.AtomicReference

/**
 * One client, three transports. The constructor decides which one from what it was given; the
 * request, the result and the errors are the same whichever it is.
 */
class ReportClient(options: Options) {
    companion object {
        private const val DEFAULT_TIMEOUT_MS = 120_000

        @JvmStatic
        fun fromEnv(): ReportClient = fromEnv(System.getenv())

        @JvmStatic
        fun fromEnv(env: Map<String, String>): ReportClient {
            val options = Options()
                .baseUrl(env["ERD_REPORT_URL"])
                .apiKey(env["ERD_REPORT_API_KEY"])
                .rendererPath(env["ERD_REPORT_RENDERER"])
            val mode = env["ERD_REPORT_MODE"]
            if (mode == "cloud" || mode == "container" || mode == "binary") {
                options.mode(mode)
            }
            val timeout = env["ERD_REPORT_TIMEOUT_MS"]
            if (timeout != null && timeout.matches(Regex("\\d+")) && timeout.toInt() > 0) {
                options.timeoutMs(timeout.toInt())
            }
            return ReportClient(options)
        }

        private fun blank(value: String?): Boolean = value.isNullOrEmpty()

        private fun inferMode(baseUrl: String?, apiKey: String?, rendererPath: String?): String {
            if (baseUrl != null && rendererPath != null) {
                throw ClientConfigException(
                    "both baseUrl and rendererPath were given; pass mode \"cloud\", " +
                        "\"container\" or \"binary\"",
                )
            }
            if (baseUrl != null) {
                return if (apiKey != null) "cloud" else "container"
            }
            return "binary"
        }
    }

    /** Constructor options: pass what the deployment has, the client picks the transport. */
    class Options {
        internal var baseUrl: String? = null
        internal var apiKey: String? = null
        internal var rendererPath: String? = null
        internal var mode: String? = null
        internal var timeoutMs: Int = DEFAULT_TIMEOUT_MS
        internal var maxConcurrency: Int? = null
        internal var signingProfiles: Map<String, Map<String, Any?>>? = null
        internal var fontsPath: String? = null
        internal var resourcesPath: String? = null
        internal var retries: Int = 0
        internal var retryDelayMs: Int = 250

        fun baseUrl(value: String?): Options = apply { baseUrl = value }

        fun apiKey(value: String?): Options = apply { apiKey = value }

        fun rendererPath(value: String?): Options = apply { rendererPath = value }

        fun mode(value: String?): Options = apply { mode = value }

        fun timeoutMs(value: Int): Options = apply { timeoutMs = value }

        fun maxConcurrency(value: Int?): Options = apply { maxConcurrency = value }

        fun signingProfiles(value: Map<String, Map<String, Any?>>?): Options = apply {
            signingProfiles = value
        }

        fun fontsPath(value: String?): Options = apply { fontsPath = value }

        fun resourcesPath(value: String?): Options = apply { resourcesPath = value }

        fun retries(value: Int): Options = apply { retries = value }

        fun retryDelayMs(value: Int): Options = apply { retryDelayMs = value }
    }

    /** How many renders the server runs at once, and how many wait. */
    data class Concurrency(val max: Int, val inFlight: Int? = null, val queued: Int? = null)

    /** A normalised answer to `health()`. */
    data class Health(
        val mode: String,
        val status: String,
        val protocol: Int,
        val formats: List<String>,
        val version: String?,
        val licensed: Boolean?,
        val concurrency: Concurrency?,
        val signingProfiles: Boolean?,
        val jsonRender: Boolean?,
        val idempotency: Boolean?,
    )

    /** What the chosen transport can actually do. */
    data class Capabilities(
        val mode: String,
        val protocol: Int,
        val formats: List<String>,
        val templatesById: Boolean,
        val idempotency: Boolean,
        val jsonRender: Boolean,
        val streaming: Boolean,
        val usage: Boolean,
        val signing: String,
        val signingProfiles: Boolean,
        val maxConcurrency: Int,
        val version: String?,
        val licensed: Boolean?,
    )

    /** A job's state: still running, or its result once it finished. */
    data class JobState(val running: Boolean, val result: RenderResult?)

    private val mode: String
    private val timeoutMs: Int
    private val retries: Int
    private val retryDelayMs: Int
    private val maxConcurrencyOption: Int?
    private val rendererPath: String?
    private val http: Http?
    private val host: Protocol.Host
    @Volatile private var capabilities: Capabilities? = null
    @Volatile private var slots: Semaphore? = null
    @Volatile private var limit = 1
    @Volatile private var limitResolved = false

    init {
        if (options.timeoutMs <= 0) {
            throw ClientConfigException("timeoutMs must be a positive number of milliseconds")
        }
        if (options.retries < 0) {
            throw ClientConfigException("retries must be a non-negative whole number")
        }
        if (options.retryDelayMs < 0) {
            throw ClientConfigException("retryDelayMs must be zero or a positive number")
        }
        this.timeoutMs = options.timeoutMs
        this.retries = options.retries
        this.retryDelayMs = options.retryDelayMs
        this.maxConcurrencyOption = options.maxConcurrency?.let { maxOf(1, it) }

        val baseUrl = if (blank(options.baseUrl)) {
            null
        } else {
            options.baseUrl!!.replace(Regex("/+$"), "")
        }
        val apiKey = if (blank(options.apiKey)) null else options.apiKey
        val renderer = if (blank(options.rendererPath)) null else options.rendererPath
        this.mode = (
            if (blank(options.mode)) {
                inferMode(baseUrl, apiKey, renderer)
            } else {
                options.mode!!
            }
            ).lowercase()

        this.host = Protocol.Host()
            .fontsPath(options.fontsPath)
            .resourcesPath(options.resourcesPath)
            .signingProfiles(options.signingProfiles)

        when (this.mode) {
            "cloud" -> {
                if (baseUrl == null) {
                    throw ClientConfigException("the cloud transport needs baseUrl")
                }
                if (apiKey == null) {
                    throw ClientConfigException("the cloud transport needs apiKey")
                }
                this.http = Http(baseUrl, apiKey, true)
                this.rendererPath = null
            }

            "container" -> {
                if (baseUrl == null) {
                    throw ClientConfigException("the container transport needs baseUrl")
                }
                this.http = Http(baseUrl, apiKey, false)
                this.rendererPath = null
            }

            "binary" -> {
                this.http = null
                val fromEnvironment = System.getenv("ERD_REPORT_RENDERER")
                this.rendererPath = renderer
                    ?: if (fromEnvironment.isNullOrEmpty()) "erd-report-render" else fromEnvironment
            }

            else -> throw ClientConfigException("unknown mode \"${this.mode}\"")
        }
    }

    fun mode(): String = mode

    /** How many renders run at once; the transport's health decides unless it was pinned. */
    fun maxConcurrency(): Int {
        if (limitResolved) {
            return limit
        }
        // Asking for the capabilities already tells the pool, before a render resolved it.
        maxConcurrencyOption?.let { return it }
        capabilities?.let { if (it.maxConcurrency > 0) return it.maxConcurrency }
        return 1
    }

    /** Renders one document. The same call works on every transport. */
    fun render(request: RenderRequest): RenderResult {
        val prepared = prepare(request)
        ensureLimit()
        return withRetries(prepared) { withSlot { execute(prepared) } }
    }

    /**
     * Renders every request and answers the results in request order. The pool is the transport's
     * own limit, or [concurrency] — never more than the transport allows, except on the binary
     * where the default of one process is a default, not a capacity. The first failure stops new
     * renders; the ones already running finish and the first failure is then thrown.
     */
    @JvmOverloads
    fun renderMany(requests: List<RenderRequest>, concurrency: Int? = null): List<RenderResult> {
        if (requests.isEmpty()) {
            return emptyList()
        }
        ensureLimit()
        var pool = concurrency?.let { maxOf(1, it) } ?: limit
        if (mode != "binary") {
            pool = minOf(pool, limit)
        }
        pool = minOf(pool, requests.size)

        val results = arrayOfNulls<RenderResult>(requests.size)
        val cursor = AtomicInteger()
        val failure = AtomicReference<RuntimeException?>()
        val workers = ArrayList<Thread>()
        for (index in 0 until pool) {
            val worker = Thread {
                while (failure.get() == null) {
                    val next = cursor.getAndIncrement()
                    if (next >= requests.size) {
                        return@Thread
                    }
                    try {
                        val prepared = prepare(requests[next])
                        results[next] = withRetries(prepared) { execute(prepared) }
                    } catch (error: RuntimeException) {
                        failure.compareAndSet(null, error)
                        return@Thread
                    }
                }
            }
            workers.add(worker)
            worker.start()
        }
        for (worker in workers) {
            try {
                worker.join()
            } catch (error: InterruptedException) {
                Thread.currentThread().interrupt()
                throw ConnectionException("the batch was interrupted")
            }
        }
        failure.get()?.let { throw it }
        return results.map { it!! }
    }

    /**
     * Streams one document: metadata from the response head, then the body as chunks. The HTTP
     * transports stream; the binary writes one buffered document and refuses.
     */
    fun renderStream(request: RenderRequest): ReportStream {
        if (mode == "binary") {
            throw UnsupportedCapabilityException(
                "streaming",
                "the binary transport produces one buffered document; use render",
                mode,
            )
        }
        if (request.template() == null && request.templateId() == null) {
            throw ClientConfigException("a template or a templateId is required")
        }
        if (request.templateId() != null && mode != "cloud") {
            throw UnsupportedCapabilityException(
                "templatesById",
                "rendering a stored template by id is a Cloud feature; send the template itself",
                mode,
            )
        }
        val http = this.http!!
        val requestTimeout = request.timeoutMs() ?: timeoutMs
        val response = http.openStream(request, requestTimeout)
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            val body = try {
                response.body().readBytes()
            } catch (error: IOException) {
                ByteArray(0)
            }
            throw http.error(response.statusCode(), response.headers(), body)
        }
        val line = if (http.cloud()) null else Http.containerLine(response.headers())
        val pages = if (http.cloud()) {
            Http.headerInt(response.headers(), "X-Page-Count")
        } else {
            Json.asInt(line?.get("page_count"))
        }
        val duration = if (http.cloud()) {
            Http.headerInt(response.headers(), "X-Render-Duration-Ms")
        } else {
            Json.asInt(line?.get("duration_ms"))
        }
        val metadata = ReportStream.Metadata(
            request.format(),
            RenderResult.contentTypeFor(request.format()),
            mode,
            pages,
            duration,
            Http.header(response.headers(), "X-Request-Id"),
            Http.header(response.headers(), "X-Erd-Target")
                ?: Http.header(response.headers(), "X-Render-Target"),
        )
        return ReportStream(response.body(), line, metadata)
    }

    /** Renders and writes the document to [path]; the result is the same one render answers. */
    fun renderToFile(path: String, request: RenderRequest): RenderResult {
        val result = render(request)
        Files.write(Path.of(path), result.bytes)
        return result
    }

    /** Submits a render to the container's job route; the id is polled with [job]. */
    fun renderAsync(request: RenderRequest): String {
        if (mode != "container") {
            throw UnsupportedCapabilityException(
                "asyncJobs", "async jobs are served by the container transport", mode,
            )
        }
        if (request.idempotencyKey() != null) {
            throw UnsupportedCapabilityException(
                "idempotency",
                "an async job is addressed by its own id; Idempotency-Key belongs to render",
                mode,
            )
        }
        if (request.templateId() != null) {
            throw UnsupportedCapabilityException(
                "templatesById",
                "the container has no template store; send the template itself",
                "container",
            )
        }
        if (request.template() == null) {
            throw ClientConfigException("a template is required; templateId exists only on Cloud")
        }
        val jobHost = Protocol.Host()
            .signingProfilesSupported(capabilities().signingProfiles)
        val payload = Protocol.encode(request, jobHost, "container")
        val response = http!!.postBytes("/v1/jobs", payload, timeoutMs)
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            throw http.error(response.statusCode(), response.headers(), response.body())
        }
        val parsed = try {
            Json.asObject(Json.parse(String(response.body(), StandardCharsets.UTF_8)))
        } catch (ignored: RuntimeException) {
            null
        }
        val id = Json.asString(Json.get(parsed, "id"))
        if (id.isNullOrEmpty()) {
            throw ReportException("EHTTP_JOB", "the container accepted a job without an id")
        }
        return id
    }

    /** A job's state: still running, or its result (or its refusal) once it finished. */
    fun job(id: String): JobState {
        if (mode != "container") {
            throw UnsupportedCapabilityException(
                "asyncJobs", "async jobs are served by the container transport", mode,
            )
        }
        val escaped = URLEncoder.encode(id, StandardCharsets.UTF_8).replace("+", "%20")
        val response = http!!.get("/v1/jobs/$escaped", timeoutMs)
        if (response.statusCode() == 202) {
            return JobState(true, null)
        }
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            throw http.error(response.statusCode(), response.headers(), response.body())
        }
        return JobState(
            false,
            RenderResult(Http.containerLine(response.headers()), response.body(), "container"),
        )
    }

    /** Health of the chosen transport, in one shape. */
    fun health(): Health {
        if (mode == "binary") {
            val renderer = rendererPath ?: "erd-report-render"
            if (!Files.isRegularFile(Path.of(renderer))) {
                throw ConnectionException("no executable renderer at $renderer")
            }
            return Health(
                "binary", "ok", Protocol.VERSION, Protocol.FORMATS,
                null, null, null, null, null, null,
            )
        }
        val path = if (mode == "cloud") "/v1/health" else "/"
        val response = http!!.get(path, timeoutMs)
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            throw ReportException(
                "EHTTP_" + response.statusCode(),
                "the health route answered " + response.statusCode(),
                response.statusCode(),
                null, null, null, null,
                Http.retryable(response.statusCode()),
            )
        }
        val parsed = try {
            Json.asObject(Json.parse(String(response.body(), StandardCharsets.UTF_8)))
        } catch (error: RuntimeException) {
            null
        } ?: throw ReportException("EHTTP_HEALTH", "the health answer is not an object")
        return normaliseHealth(parsed)
    }

    private fun normaliseHealth(parsed: Map<String, Any?>): Health {
        if (mode == "cloud") {
            return Health(
                "cloud",
                if (Json.asString(parsed["status"]) == "ok") "ok" else "unavailable",
                Protocol.VERSION,
                Protocol.FORMATS,
                null, null, null, null, null, null,
            )
        }
        var concurrency: Concurrency? = null
        when (val declared = parsed["concurrency"]) {
            is Number -> concurrency = Concurrency(declared.toInt())
            is Map<*, *> -> {
                val block = Json.asObject(declared)!!
                val max = Json.asInt(block["max"])
                if (max != null && max > 0) {
                    concurrency = Concurrency(
                        max,
                        Json.asInt(block["inFlight"]),
                        Json.asInt(block["queued"]),
                    )
                }
            }
        }
        var formats = Protocol.FORMATS
        val declaredFormats = Json.asArray(parsed["formats"])
        if (declaredFormats != null) {
            formats = declaredFormats.map { it.toString() }
        }
        return Health(
            "container",
            if (Json.asString(parsed["status"]) == "ok") "ok" else "unavailable",
            Json.asInt(parsed["protocol"]) ?: Protocol.VERSION,
            formats,
            Json.asString(parsed["version"]),
            flag(parsed, "licensed"),
            concurrency,
            flag(parsed, "signingProfiles"),
            flag(parsed, "jsonRender"),
            flag(parsed, "idempotency"),
        )
    }

    private fun flag(parsed: Map<String, Any?>, member: String): Boolean? =
        parsed[member] as? Boolean

    /** What this transport can do; a container or Cloud answers from its health route. */
    fun capabilities(): Capabilities {
        capabilities?.let { return it }
        if (mode == "binary") {
            val binary = Capabilities(
                "binary", Protocol.VERSION, Protocol.FORMATS,
                false, false, false, false, false, "paths", true,
                maxConcurrencyOption ?: 1, null, null,
            )
            capabilities = binary
            return binary
        }
        val health = health()
        val resolved = Capabilities(
            mode,
            health.protocol,
            health.formats,
            mode == "cloud",
            mode == "cloud" || health.idempotency == true,
            mode == "container" && health.jsonRender == true,
            true,
            mode == "cloud",
            "profile",
            health.signingProfiles ?: (mode != "container"),
            health.concurrency?.max ?: (if (mode == "cloud") 8 else 1),
            health.version,
            health.licensed,
        )
        capabilities = resolved
        return resolved
    }

    private data class Prepared(
        val request: RenderRequest,
        val timeoutMs: Int,
        val retries: Int,
    )

    /**
     * What render and renderMany share: capability refusals, the retry policy and the generated
     * idempotency key (one key for every attempt of the same request).
     */
    private fun prepare(request: RenderRequest): Prepared {
        if (request.idempotencyKey() != null && mode == "binary") {
            throw UnsupportedCapabilityException(
                "idempotency",
                "a local renderer has no HTTP retry to make idempotent; the key is a Cloud " +
                    "and container feature",
                mode,
            )
        }
        if (request.template() == null && request.templateId() == null) {
            throw ClientConfigException("a template or a templateId is required")
        }
        if (request.templateId() != null && mode != "cloud") {
            throw UnsupportedCapabilityException(
                "templatesById",
                "rendering a stored template by id is a Cloud feature; send the template itself",
                mode,
            )
        }
        if (request.signingProfile() != null && mode == "container" &&
            !capabilities().signingProfiles
        ) {
            throw UnsupportedCapabilityException(
                "signingProfile", "the server does not advertise signing profiles", mode,
            )
        }

        val requestRetries = maxOf(0, request.maxRetries() ?: retries)
        var prepared = request
        if (requestRetries > 0 && mode != "binary" && request.idempotencyKey() == null) {
            prepared = request.withIdempotencyKey(
                "erd-retry-" + UUID.randomUUID().toString().replace("-", ""),
            )
        }
        val requestTimeout = request.timeoutMs() ?: timeoutMs
        if (requestTimeout <= 0) {
            throw ClientConfigException("timeoutMs must be a positive number of milliseconds")
        }
        return Prepared(prepared, requestTimeout, requestRetries)
    }

    private fun <T> withRetries(prepared: Prepared, action: () -> T): T {
        var attempt = 0
        while (true) {
            try {
                return action()
            } catch (error: ReportException) {
                if (attempt >= prepared.retries || !error.retryable) {
                    throw error
                }
                try {
                    Thread.sleep(retryDelayMs.toLong() * (attempt + 1))
                } catch (interrupted: InterruptedException) {
                    Thread.currentThread().interrupt()
                    throw ConnectionException("the retry was interrupted")
                }
            }
            attempt++
        }
    }

    private fun <T> withSlot(action: () -> T): T {
        try {
            slots!!.acquire()
        } catch (error: InterruptedException) {
            Thread.currentThread().interrupt()
            throw ConnectionException("the render was interrupted")
        }
        try {
            return action()
        } finally {
            slots!!.release()
        }
    }

    @Synchronized
    private fun ensureLimit() {
        if (limitResolved) {
            return
        }
        limit = when {
            maxConcurrencyOption != null -> maxConcurrencyOption
            mode == "binary" -> 1
            else -> maxOf(1, capabilities().maxConcurrency)
        }
        slots = Semaphore(limit)
        limitResolved = true
    }

    private fun execute(prepared: Prepared): RenderResult {
        if (mode == "binary") {
            return binaryRender(prepared.request, prepared.timeoutMs)
        }
        val response = http!!.render(prepared.request, prepared.timeoutMs)
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            throw http.error(response.statusCode(), response.headers(), response.body())
        }
        val line = if (http.cloud()) {
            Http.cloudLine(prepared.request.format(), response.headers(), response.body().size)
        } else {
            Http.containerLine(response.headers())
        }
        return RenderResult(line, response.body(), mode)
    }

    /** The local renderer: the request on stdin, the result line and the document on stdout. */
    private fun binaryRender(request: RenderRequest, requestTimeout: Int): RenderResult {
        val payload = Protocol.encode(request, host, "binary")
        val renderer = rendererPath ?: "erd-report-render"
        val process = try {
            ProcessBuilder(renderer).start()
        } catch (error: IOException) {
            throw ConnectionException("cannot start $renderer: " + error.message)
        }
        try {
            val stdout = ByteArrayOutputStream()
            val stderr = ByteArrayOutputStream()
            val out = Thread { copy(process.inputStream, stdout) }
            val err = Thread { copy(process.errorStream, stderr) }
            out.start()
            err.start()
            try {
                process.outputStream.use { stdin: OutputStream ->
                    stdin.write(payload)
                    stdin.flush()
                }
            } catch (ignored: IOException) {
                // The renderer refused before reading everything; its diagnostic explains why.
            }
            val finished = try {
                process.waitFor(requestTimeout.toLong(), TimeUnit.MILLISECONDS)
            } catch (error: InterruptedException) {
                Thread.currentThread().interrupt()
                process.destroyForcibly()
                throw ConnectionException("the renderer was interrupted")
            }
            if (!finished) {
                process.destroyForcibly()
                throw ConnectionException("the renderer did not finish in time and was stopped")
            }
            try {
                out.join()
                err.join()
            } catch (error: InterruptedException) {
                Thread.currentThread().interrupt()
                throw ConnectionException("the renderer was interrupted")
            }
            val exitCode = process.exitValue()
            if (exitCode != 0) {
                val diagnostic = Protocol.parseDiagnostic(stderr.toString(StandardCharsets.UTF_8))
                val code = Json.asString(Json.get(diagnostic, "code"))
                val detail = Json.asString(Json.get(diagnostic, "detail"))
                throw ReportException(
                    code ?: "EPROTOCOL_EXIT_$exitCode",
                    detail ?: "the renderer exited $exitCode",
                    Protocol.statusForExit(exitCode),
                    exitCode,
                    Json.asString(Json.get(diagnostic, "pointer")),
                    detail,
                    null,
                    false,
                )
            }
            val decoded = Protocol.decodeStdout(stdout.toByteArray())
            if (request.format() != Json.asString(decoded.line["format"])) {
                throw ClientConfigException(
                    "the renderer answered \"" + Json.asString(decoded.line["format"]) +
                        "\" for a " + request.format() + " request",
                )
            }
            return RenderResult(decoded.line, decoded.document, "binary")
        } finally {
            process.destroy()
        }
    }

    private fun copy(input: InputStream, output: ByteArrayOutputStream) {
        try {
            input.use { it.copyTo(output) }
        } catch (ignored: IOException) {
            // The process ended; whatever arrived is what the caller gets.
        }
    }
}
