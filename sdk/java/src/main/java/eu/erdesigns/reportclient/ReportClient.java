// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.net.URI;
import java.net.http.HttpResponse;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

/**
 * One client, three transports. The constructor decides which one from what it was given; the
 * request, the result and the errors are the same whichever it is.
 */
public final class ReportClient {
    private static final int DEFAULT_TIMEOUT_MS = 120_000;

    /** Constructor options: pass what the deployment has, the client picks the transport. */
    public static final class Options {
        private String baseUrl;
        private String apiKey;
        private String rendererPath;
        private String mode;
        private int timeoutMs = DEFAULT_TIMEOUT_MS;
        private Integer maxConcurrency;
        private Map<String, Map<String, Object>> signingProfiles;
        private String fontsPath;
        private String resourcesPath;
        private int retries;
        private int retryDelayMs = 250;

        public Options baseUrl(String value) {
            this.baseUrl = value;
            return this;
        }

        public Options apiKey(String value) {
            this.apiKey = value;
            return this;
        }

        public Options rendererPath(String value) {
            this.rendererPath = value;
            return this;
        }

        public Options mode(String value) {
            this.mode = value;
            return this;
        }

        public Options timeoutMs(int value) {
            this.timeoutMs = value;
            return this;
        }

        public Options maxConcurrency(Integer value) {
            this.maxConcurrency = value;
            return this;
        }

        public Options signingProfiles(Map<String, Map<String, Object>> value) {
            this.signingProfiles = value;
            return this;
        }

        public Options fontsPath(String value) {
            this.fontsPath = value;
            return this;
        }

        public Options resourcesPath(String value) {
            this.resourcesPath = value;
            return this;
        }

        public Options retries(int value) {
            this.retries = value;
            return this;
        }

        public Options retryDelayMs(int value) {
            this.retryDelayMs = value;
            return this;
        }
    }

    /** How many renders the server runs at once, and how many wait. */
    public static final class Concurrency {
        public final int max;
        public final Integer inFlight;
        public final Integer queued;

        Concurrency(int max, Integer inFlight, Integer queued) {
            this.max = max;
            this.inFlight = inFlight;
            this.queued = queued;
        }
    }

    /** A normalised answer to {@code health()}. */
    public static final class Health {
        public final String mode;
        public final String status;
        public final int protocol;
        public final List<String> formats;
        public final String version;
        public final Boolean licensed;
        public final Concurrency concurrency;
        public final Boolean signingProfiles;
        public final Boolean jsonRender;
        public final Boolean idempotency;

        Health(String mode, String status, int protocol, List<String> formats, String version,
               Boolean licensed, Concurrency concurrency, Boolean signingProfiles, Boolean jsonRender,
               Boolean idempotency) {
            this.mode = mode;
            this.status = status;
            this.protocol = protocol;
            this.formats = formats;
            this.version = version;
            this.licensed = licensed;
            this.concurrency = concurrency;
            this.signingProfiles = signingProfiles;
            this.jsonRender = jsonRender;
            this.idempotency = idempotency;
        }
    }

    /** What the chosen transport can actually do. */
    public static final class Capabilities {
        public final String mode;
        public final int protocol;
        public final List<String> formats;
        public final boolean templatesById;
        public final boolean idempotency;
        public final boolean jsonRender;
        public final boolean streaming;
        public final boolean usage;
        public final String signing;
        public final boolean signingProfiles;
        public final int maxConcurrency;
        public final String version;
        public final Boolean licensed;

        Capabilities(String mode, int protocol, List<String> formats, boolean templatesById, boolean idempotency,
                     boolean jsonRender, boolean streaming, boolean usage, String signing,
                     boolean signingProfiles, int maxConcurrency, String version, Boolean licensed) {
            this.mode = mode;
            this.protocol = protocol;
            this.formats = formats;
            this.templatesById = templatesById;
            this.idempotency = idempotency;
            this.jsonRender = jsonRender;
            this.streaming = streaming;
            this.usage = usage;
            this.signing = signing;
            this.signingProfiles = signingProfiles;
            this.maxConcurrency = maxConcurrency;
            this.version = version;
            this.licensed = licensed;
        }
    }

    /** A job's state: still running, or its result once it finished. */
    public static final class JobState {
        public final boolean running;
        public final RenderResult result;

        JobState(boolean running, RenderResult result) {
            this.running = running;
            this.result = result;
        }
    }

    private final String mode;
    private final int timeoutMs;
    private final int retries;
    private final int retryDelayMs;
    private final Integer maxConcurrencyOption;
    private final String rendererPath;
    private final Http http;
    private final Protocol.Host host;
    private Capabilities capabilities;
    private Semaphore slots;
    private int limit = 1;
    private boolean limitResolved;

    public ReportClient(Options options) {
        if (options.timeoutMs <= 0) {
            throw new ClientConfigException("timeoutMs must be a positive number of milliseconds");
        }
        if (options.retries < 0) {
            throw new ClientConfigException("retries must be a non-negative whole number");
        }
        if (options.retryDelayMs < 0) {
            throw new ClientConfigException("retryDelayMs must be zero or a positive number");
        }
        this.timeoutMs = options.timeoutMs;
        this.retries = options.retries;
        this.retryDelayMs = options.retryDelayMs;
        this.maxConcurrencyOption = options.maxConcurrency == null
                ? null
                : Math.max(1, options.maxConcurrency);

        String baseUrl = blank(options.baseUrl) ? null : options.baseUrl.replaceAll("/+$", "");
        String apiKey = blank(options.apiKey) ? null : options.apiKey;
        String renderer = blank(options.rendererPath) ? null : options.rendererPath;
        this.mode = (blank(options.mode)
                ? inferMode(baseUrl, apiKey, renderer)
                : options.mode).toLowerCase();

        this.host = new Protocol.Host()
                .fontsPath(options.fontsPath)
                .resourcesPath(options.resourcesPath)
                .signingProfiles(options.signingProfiles);

        switch (this.mode) {
            case "cloud" -> {
                if (baseUrl == null) {
                    throw new ClientConfigException("the cloud transport needs baseUrl");
                }
                if (apiKey == null) {
                    throw new ClientConfigException("the cloud transport needs apiKey");
                }
                this.http = new Http(baseUrl, apiKey, true);
                this.rendererPath = null;
            }
            case "container" -> {
                if (baseUrl == null) {
                    throw new ClientConfigException("the container transport needs baseUrl");
                }
                this.http = new Http(baseUrl, apiKey, false);
                this.rendererPath = null;
            }
            case "binary" -> {
                this.http = null;
                String fromEnvironment = System.getenv("ERD_REPORT_RENDERER");
                this.rendererPath = renderer != null
                        ? renderer
                        : fromEnvironment == null || fromEnvironment.isEmpty()
                        ? "erd-report-render"
                        : fromEnvironment;
            }
            default -> throw new ClientConfigException("unknown mode \"" + this.mode + "\"");
        }
    }

    private static boolean blank(String value) {
        return value == null || value.isEmpty();
    }

    private static String inferMode(String baseUrl, String apiKey, String rendererPath) {
        if (baseUrl != null && rendererPath != null) {
            throw new ClientConfigException(
                    "both baseUrl and rendererPath were given; pass mode \"cloud\", \"container\" or \"binary\"");
        }
        if (baseUrl != null) {
            return apiKey != null ? "cloud" : "container";
        }
        return "binary";
    }

    /** Builds a client from ERD_REPORT_URL, ERD_REPORT_API_KEY and ERD_REPORT_RENDERER. */
    public static ReportClient fromEnv() {
        return fromEnv(System.getenv());
    }

    static ReportClient fromEnv(Map<String, String> env) {
        Options options = new Options()
                .baseUrl(env.get("ERD_REPORT_URL"))
                .apiKey(env.get("ERD_REPORT_API_KEY"))
                .rendererPath(env.get("ERD_REPORT_RENDERER"));
        String mode = env.get("ERD_REPORT_MODE");
        if ("cloud".equals(mode) || "container".equals(mode) || "binary".equals(mode)) {
            options.mode(mode);
        }
        String timeout = env.get("ERD_REPORT_TIMEOUT_MS");
        if (timeout != null && timeout.matches("\\d+") && Integer.parseInt(timeout) > 0) {
            options.timeoutMs(Integer.parseInt(timeout));
        }
        return new ReportClient(options);
    }

    public String mode() {
        return mode;
    }

    /** How many renders run at once; the transport's health decides unless it was pinned. */
    public int maxConcurrency() {
        return limit;
    }

    /** Renders one document. The same call works on every transport. */
    public RenderResult render(RenderRequest request) {
        Prepared prepared = prepare(request);
        ensureLimit();
        return withRetries(prepared, () -> withSlot(() -> execute(prepared)));
    }

    /**
     * Renders every request and answers the results in request order. The pool is the transport's
     * own limit, or {@code concurrency} — never more than the transport allows, except on the
     * binary where the default of one process is a default, not a capacity. The first failure
     * stops new renders; the ones already running finish and the first failure is then thrown.
     */
    public List<RenderResult> renderMany(List<RenderRequest> requests) {
        return renderMany(requests, null);
    }

    public List<RenderResult> renderMany(List<RenderRequest> requests, Integer concurrency) {
        if (requests.isEmpty()) {
            return List.of();
        }
        ensureLimit();
        int pool = concurrency == null ? limit : Math.max(1, concurrency);
        if (!"binary".equals(mode)) {
            pool = Math.min(pool, limit);
        }
        pool = Math.min(pool, requests.size());

        RenderResult[] results = new RenderResult[requests.size()];
        AtomicInteger cursor = new AtomicInteger();
        AtomicReference<RuntimeException> failure = new AtomicReference<>();
        List<Thread> workers = new ArrayList<>();
        for (int index = 0; index < pool; index++) {
            Thread worker = new Thread(() -> {
                while (failure.get() == null) {
                    int next = cursor.getAndIncrement();
                    if (next >= requests.size()) {
                        return;
                    }
                    try {
                        Prepared prepared = prepare(requests.get(next));
                        results[next] = withRetries(prepared, () -> execute(prepared));
                    } catch (RuntimeException error) {
                        failure.compareAndSet(null, error);
                        return;
                    }
                }
            });
            workers.add(worker);
            worker.start();
        }
        for (Thread worker : workers) {
            try {
                worker.join();
            } catch (InterruptedException error) {
                Thread.currentThread().interrupt();
                throw new ConnectionException("the batch was interrupted");
            }
        }
        if (failure.get() != null) {
            throw failure.get();
        }
        return List.of(results);
    }

    /**
     * Streams one document: metadata from the response head, then the body as chunks. The HTTP
     * transports stream; the binary writes one buffered document and refuses.
     */
    public ReportStream renderStream(RenderRequest request) {
        if ("binary".equals(mode)) {
            throw new UnsupportedCapabilityException(
                    "streaming", "the binary transport produces one buffered document; use render", mode);
        }
        if (request.template() == null && request.templateId() == null) {
            throw new ClientConfigException("a template or a templateId is required");
        }
        if (request.templateId() != null && !"cloud".equals(mode)) {
            throw new UnsupportedCapabilityException(
                    "templatesById",
                    "rendering a stored template by id is a Cloud feature; send the template itself",
                    mode);
        }
        int requestTimeout = request.timeoutMs() == null ? timeoutMs : request.timeoutMs();
        HttpResponse<InputStream> response = http.openStream(request, requestTimeout);
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            byte[] body;
            try {
                body = response.body().readAllBytes();
            } catch (IOException error) {
                body = new byte[0];
            }
            throw http.error(response.statusCode(), response.headers(), body);
        }
        Map<String, Object> line = http.cloud()
                ? null
                : Http.containerLine(response.headers());
        int status = response.statusCode();
        Integer pages = http.cloud()
                ? Http.headerInt(response.headers(), "X-Page-Count")
                : Json.asInt(Json.get(line, "page_count"));
        Integer duration = http.cloud()
                ? Http.headerInt(response.headers(), "X-Render-Duration-Ms")
                : Json.asInt(Json.get(line, "duration_ms"));
        ReportStream.Metadata metadata = new ReportStream.Metadata(
                request.format(),
                RenderResult.contentTypeFor(request.format()),
                mode,
                pages,
                duration,
                Http.header(response.headers(), "X-Request-Id"),
                Http.header(response.headers(), "X-Erd-Target") != null
                        ? Http.header(response.headers(), "X-Erd-Target")
                        : Http.header(response.headers(), "X-Render-Target"));
        return new ReportStream(response.body(), line, metadata);
    }

    /** Renders and writes the document to {@code path}; the result is the same one render answers. */
    public RenderResult renderToFile(String path, RenderRequest request) throws IOException {
        RenderResult result = render(request);
        Files.write(Path.of(path), result.bytes);
        return result;
    }

    /** Submits a render to the container's job route; the id is polled with {@code job}. */
    public String renderAsync(RenderRequest request) {
        if (!"container".equals(mode)) {
            throw new UnsupportedCapabilityException(
                    "asyncJobs", "async jobs are served by the container transport", mode);
        }
        if (request.idempotencyKey() != null) {
            throw new UnsupportedCapabilityException(
                    "idempotency",
                    "an async job is addressed by its own id; Idempotency-Key belongs to render",
                    mode);
        }
        if (request.templateId() != null) {
            throw new UnsupportedCapabilityException(
                    "templatesById", "the container has no template store; send the template itself", "container");
        }
        if (request.template() == null) {
            throw new ClientConfigException("a template is required; templateId exists only on Cloud");
        }
        Protocol.Host jobHost = new Protocol.Host()
                .signingProfilesSupported(capabilities().signingProfiles);
        byte[] payload = Protocol.encode(request, jobHost, "container");
        HttpResponse<byte[]> response = http.postBytes("/v1/jobs", payload, timeoutMs);
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            throw http.error(response.statusCode(), response.headers(), response.body());
        }
        Map<String, Object> parsed = null;
        try {
            parsed = Json.asObject(Json.parse(new String(response.body(), StandardCharsets.UTF_8)));
        } catch (RuntimeException ignored) {
            parsed = null;
        }
        String id = Json.asString(Json.get(parsed, "id"));
        if (blank(id)) {
            throw new ReportException("EHTTP_JOB", "the container accepted a job without an id");
        }
        return id;
    }

    /** A job's state: still running, or its result (or its refusal) once it finished. */
    public JobState job(String id) {
        if (!"container".equals(mode)) {
            throw new UnsupportedCapabilityException(
                    "asyncJobs", "async jobs are served by the container transport", mode);
        }
        String escaped = java.net.URLEncoder.encode(id, StandardCharsets.UTF_8).replace("+", "%20");
        HttpResponse<byte[]> response = http.get("/v1/jobs/" + escaped, timeoutMs);
        if (response.statusCode() == 202) {
            return new JobState(true, null);
        }
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            throw http.error(response.statusCode(), response.headers(), response.body());
        }
        return new JobState(false, new RenderResult(
                Http.containerLine(response.headers()), response.body(), "container"));
    }

    /** Health of the chosen transport, in one shape. */
    public Health health() {
        if ("binary".equals(mode)) {
            if (!Files.isRegularFile(Path.of(rendererPath))) {
                throw new ConnectionException("no executable renderer at " + rendererPath);
            }
            return new Health("binary", "ok", Protocol.VERSION, Protocol.FORMATS, null, null, null, null, null, null);
        }
        String path = "cloud".equals(mode) ? "/v1/health" : "/";
        HttpResponse<byte[]> response = http.get(path, timeoutMs);
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            throw new ReportException(
                    "EHTTP_" + response.statusCode(),
                    "the health route answered " + response.statusCode(),
                    response.statusCode(),
                    null, null, null, null,
                    Http.retryable(response.statusCode()));
        }
        Map<String, Object> parsed;
        try {
            parsed = Json.asObject(Json.parse(new String(response.body(), StandardCharsets.UTF_8)));
        } catch (RuntimeException error) {
            parsed = null;
        }
        if (parsed == null) {
            throw new ReportException("EHTTP_HEALTH", "the health answer is not an object");
        }
        return normaliseHealth(parsed);
    }

    private Health normaliseHealth(Map<String, Object> parsed) {
        if ("cloud".equals(mode)) {
            return new Health(
                    "cloud",
                    "ok".equals(Json.asString(parsed.get("status"))) ? "ok" : "unavailable",
                    Protocol.VERSION,
                    Protocol.FORMATS,
                    null, null, null, null, null, null);
        }
        Concurrency concurrency = null;
        Object declared = parsed.get("concurrency");
        if (declared instanceof Number number) {
            concurrency = new Concurrency(number.intValue(), null, null);
        } else if (declared instanceof Map<?, ?> map) {
            Map<String, Object> block = Json.asObject(map);
            Integer max = Json.asInt(block.get("max"));
            if (max != null && max > 0) {
                concurrency = new Concurrency(max, Json.asInt(block.get("inFlight")), Json.asInt(block.get("queued")));
            }
        }
        List<String> formats = Protocol.FORMATS;
        List<Object> declaredFormats = Json.asArray(parsed.get("formats"));
        if (declaredFormats != null) {
            formats = declaredFormats.stream().map(String::valueOf).toList();
        }
        return new Health(
                "container",
                "ok".equals(Json.asString(parsed.get("status"))) ? "ok" : "unavailable",
                Json.asInt(parsed.get("protocol")) == null ? Protocol.VERSION : Json.asInt(parsed.get("protocol")),
                formats,
                Json.asString(parsed.get("version")),
                flag(parsed, "licensed"),
                concurrency,
                flag(parsed, "signingProfiles"),
                flag(parsed, "jsonRender"),
                flag(parsed, "idempotency"));
    }

    private static Boolean flag(Map<String, Object> parsed, String member) {
        return parsed.get(member) instanceof Boolean value ? value : null;
    }

    /** What this transport can do; a container or Cloud answers from its health route. */
    public Capabilities capabilities() {
        if (capabilities != null) {
            return capabilities;
        }
        if ("binary".equals(mode)) {
            capabilities = new Capabilities(
                    "binary", Protocol.VERSION, Protocol.FORMATS,
                    false, false, false, false, false, "paths", true,
                    maxConcurrencyOption == null ? 1 : maxConcurrencyOption, null, null);
            return capabilities;
        }
        Health health = health();
        capabilities = new Capabilities(
                mode,
                health.protocol,
                health.formats,
                "cloud".equals(mode),
                "cloud".equals(mode) || Boolean.TRUE.equals(health.idempotency),
                "container".equals(mode) && Boolean.TRUE.equals(health.jsonRender),
                true,
                "cloud".equals(mode),
                "profile",
                health.signingProfiles == null ? !"container".equals(mode) : health.signingProfiles,
                health.concurrency != null ? health.concurrency.max : ("cloud".equals(mode) ? 8 : 1),
                health.version,
                health.licensed);
        return capabilities;
    }

    private record Prepared(RenderRequest request, int timeoutMs, int retries) {
    }

    /**
     * What render and renderMany share: capability refusals, the retry policy and the generated
     * idempotency key (one key for every attempt of the same request).
     */
    private Prepared prepare(RenderRequest request) {
        if (request.idempotencyKey() != null && "binary".equals(mode)) {
            throw new UnsupportedCapabilityException(
                    "idempotency",
                    "a local renderer has no HTTP retry to make idempotent; the key is a Cloud and container feature",
                    mode);
        }
        if (request.template() == null && request.templateId() == null) {
            throw new ClientConfigException("a template or a templateId is required");
        }
        if (request.templateId() != null && !"cloud".equals(mode)) {
            throw new UnsupportedCapabilityException(
                    "templatesById",
                    "rendering a stored template by id is a Cloud feature; send the template itself",
                    mode);
        }
        if (request.signingProfile() != null && "container".equals(mode)
                && !capabilities().signingProfiles) {
            throw new UnsupportedCapabilityException(
                    "signingProfile", "the server does not advertise signing profiles", mode);
        }

        int requestRetries = Math.max(0, request.maxRetries() == null ? retries : request.maxRetries());
        RenderRequest prepared = request;
        if (requestRetries > 0 && !"binary".equals(mode) && request.idempotencyKey() == null) {
            prepared = request.withIdempotencyKey("erd-retry-" + java.util.UUID.randomUUID().toString().replace("-", ""));
        }
        int requestTimeout = request.timeoutMs() == null ? timeoutMs : request.timeoutMs();
        if (requestTimeout <= 0) {
            throw new ClientConfigException("timeoutMs must be a positive number of milliseconds");
        }
        return new Prepared(prepared, requestTimeout, requestRetries);
    }

    private <T> T withRetries(Prepared prepared, java.util.function.Supplier<T> action) {
        for (int attempt = 0; ; attempt++) {
            try {
                return action.get();
            } catch (ReportException error) {
                if (attempt >= prepared.retries || !error.retryable()) {
                    throw error;
                }
                try {
                    Thread.sleep((long) retryDelayMs * (attempt + 1));
                } catch (InterruptedException interrupted) {
                    Thread.currentThread().interrupt();
                    throw new ConnectionException("the retry was interrupted");
                }
            }
        }
    }

    private <T> T withSlot(java.util.function.Supplier<T> action) {
        try {
            slots.acquire();
        } catch (InterruptedException error) {
            Thread.currentThread().interrupt();
            throw new ConnectionException("the render was interrupted");
        }
        try {
            return action.get();
        } finally {
            slots.release();
        }
    }

    private void ensureLimit() {
        if (limitResolved) {
            return;
        }
        if (maxConcurrencyOption != null) {
            limit = maxConcurrencyOption;
        } else if ("binary".equals(mode)) {
            limit = 1;
        } else {
            limit = Math.max(1, capabilities().maxConcurrency);
        }
        slots = new Semaphore(limit);
        limitResolved = true;
    }

    private RenderResult execute(Prepared prepared) {
        if ("binary".equals(mode)) {
            return binaryRender(prepared.request(), prepared.timeoutMs());
        }
        HttpResponse<byte[]> response = http.render(prepared.request(), prepared.timeoutMs());
        if (response.statusCode() < 200 || response.statusCode() > 299) {
            throw http.error(response.statusCode(), response.headers(), response.body());
        }
        Map<String, Object> line = http.cloud()
                ? Http.cloudLine(prepared.request().format(), response.headers(), response.body().length)
                : Http.containerLine(response.headers());
        return new RenderResult(line, response.body(), mode);
    }

    /** The local renderer: the request on stdin, the result line and the document on stdout. */
    private RenderResult binaryRender(RenderRequest request, int requestTimeout) {
        byte[] payload = Protocol.encode(request, host, "binary");
        Process process;
        try {
            process = new ProcessBuilder(rendererPath).start();
        } catch (IOException error) {
            throw new ConnectionException("cannot start " + rendererPath + ": " + error.getMessage());
        }
        try {
            ByteArrayOutputStream stdout = new ByteArrayOutputStream();
            ByteArrayOutputStream stderr = new ByteArrayOutputStream();
            Thread out = new Thread(() -> copy(process.getInputStream(), stdout));
            Thread err = new Thread(() -> copy(process.getErrorStream(), stderr));
            out.start();
            err.start();
            try (OutputStream stdin = process.getOutputStream()) {
                stdin.write(payload);
                stdin.flush();
            } catch (IOException ignored) {
                // The renderer refused before reading everything; its diagnostic explains why.
            }
            boolean finished;
            try {
                finished = process.waitFor(requestTimeout, TimeUnit.MILLISECONDS);
            } catch (InterruptedException error) {
                Thread.currentThread().interrupt();
                process.destroyForcibly();
                throw new ConnectionException("the renderer was interrupted");
            }
            if (!finished) {
                process.destroyForcibly();
                throw new ConnectionException("the renderer did not finish in time and was stopped");
            }
            try {
                out.join();
                err.join();
            } catch (InterruptedException error) {
                Thread.currentThread().interrupt();
                throw new ConnectionException("the renderer was interrupted");
            }
            int exitCode = process.exitValue();
            if (exitCode != 0) {
                Map<String, Object> diagnostic = Protocol.parseDiagnostic(
                        stderr.toString(StandardCharsets.UTF_8));
                String code = Json.asString(Json.get(diagnostic, "code"));
                String detail = Json.asString(Json.get(diagnostic, "detail"));
                throw new ReportException(
                        code == null ? "EPROTOCOL_EXIT_" + exitCode : code,
                        detail == null ? "the renderer exited " + exitCode : detail,
                        Protocol.statusForExit(exitCode),
                        exitCode,
                        Json.asString(Json.get(diagnostic, "pointer")),
                        detail,
                        null,
                        false);
            }
            Protocol.Decoded decoded = Protocol.decodeStdout(stdout.toByteArray());
            if (!request.format().equals(Json.asString(decoded.line().get("format")))) {
                throw new ClientConfigException("the renderer answered \""
                        + Json.asString(decoded.line().get("format")) + "\" for a " + request.format()
                        + " request");
            }
            return new RenderResult(decoded.line(), decoded.document(), "binary");
        } finally {
            process.destroy();
        }
    }

    private static void copy(InputStream input, ByteArrayOutputStream output) {
        try (input) {
            input.transferTo(output);
        } catch (IOException ignored) {
            // The process ended; whatever arrived is what the caller gets.
        }
    }
}
