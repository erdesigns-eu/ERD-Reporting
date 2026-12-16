// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.net.http.HttpTimeoutException;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/** The Cloud and container transports: one POST per render, the answer beside the body. */
final class Http {
    private final HttpClient client = HttpClient.newBuilder().build();
    private final String baseUrl;
    private final String apiKey;
    private final boolean cloud;

    Http(String baseUrl, String apiKey, boolean cloud) {
        this.baseUrl = baseUrl.replaceAll("/+$", "");
        this.apiKey = apiKey == null || apiKey.isEmpty() ? null : apiKey;
        this.cloud = cloud;
    }

    boolean cloud() {
        return cloud;
    }

    /** The Cloud-shaped render body: the members Cloud and a JSON-capable container share. */
    Map<String, Object> renderBody(RenderRequest request) {
        Map<String, Object> body = Json.obj(
                "format", request.format(),
                "data", request.data() == null ? Json.obj() : RenderRequest.copy(request.data()));
        Map<String, Object> options = Json.obj();
        for (String member : List.of("page", "locale", "timeZone", "password", "encryptionType")) {
            Object value = request.values().get(member);
            if (value != null) {
                options.put(member, value);
            }
        }
        Map<String, Object> raster = request.options();
        if (raster != null) {
            for (String member : List.of("dpi", "quality")) {
                if (raster.get(member) != null) {
                    options.put(member, raster.get(member));
                }
            }
        }
        Map<String, Object> export = request.exportOptions();
        if (export != null) {
            for (String block : List.of("pdf", "docx")) {
                if (export.get(block) != null) {
                    throw new UnsupportedCapabilityException(
                            "exportOptions." + block,
                            "the Cloud API takes only xlsx, html, facturX and tabular export options; " + block
                                    + " goes into the template",
                            mode());
                }
            }
            for (String[] pair : new String[][] {
                    {"xlsx", "xlsx"}, {"html", "html"}, {"facturX", "facturx"}, {"tabular", "tabular"}}) {
                if (export.get(pair[0]) != null) {
                    options.put(pair[1], export.get(pair[0]));
                }
            }
        }
        if (!options.isEmpty()) {
            body.put("options", options);
        }
        for (String member : List.of("styleSheet", "reports", "parameters", "now", "signingProfile")) {
            Object value = request.values().get(member);
            if (value != null) {
                body.put(member, value);
            }
        }
        return body;
    }

    String mode() {
        return cloud ? "cloud" : "container";
    }

    /** The request one render makes: path, headers and JSON body, identical per attempt. */
    HttpRequest plan(RenderRequest request, int timeoutMs) {
        Map<String, Object> body = renderBody(request);
        String path = "/v1/render";
        if (cloud) {
            if (request.templateId() != null) {
                path = "/v1/render/template/" + encode(request.templateId());
            } else {
                body.put("template", request.template() == null ? null : RenderRequest.copy(request.template()));
            }
        } else {
            if (request.template() == null) {
                throw new ClientConfigException("a template is required; templateId exists only on Cloud");
            }
            body.put("template", RenderRequest.copy(request.template()));
        }

        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(baseUrl + path))
                .timeout(Duration.ofMillis(timeoutMs))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(Json.write(body), StandardCharsets.UTF_8));
        if (cloud) {
            builder.header("Accept", "application/pdf");
            if (apiKey != null) {
                builder.header("Authorization", "Bearer " + apiKey);
            }
        }
        if (request.idempotencyKey() != null) {
            builder.header("Idempotency-Key", request.idempotencyKey());
        }
        return builder.build();
    }

    HttpResponse<byte[]> render(RenderRequest request, int timeoutMs) {
        return send(plan(request, timeoutMs));
    }

    HttpResponse<InputStream> openStream(RenderRequest request, int timeoutMs) {
        try {
            return client.send(plan(request, timeoutMs), HttpResponse.BodyHandlers.ofInputStream());
        } catch (HttpTimeoutException error) {
            throw new ConnectionException("the service did not answer within " + timeoutMs + " ms");
        } catch (IOException error) {
            throw new ConnectionException("cannot reach the service: " + error.getMessage());
        } catch (InterruptedException error) {
            Thread.currentThread().interrupt();
            throw new ConnectionException("the render was interrupted");
        }
    }

    HttpResponse<byte[]> get(String path, int timeoutMs) {
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(baseUrl + path))
                .timeout(Duration.ofMillis(timeoutMs))
                .GET();
        if (cloud && apiKey != null) {
            builder.header("Authorization", "Bearer " + apiKey);
        }
        return send(builder.build());
    }

    HttpResponse<byte[]> postBytes(String path, byte[] payload, int timeoutMs) {
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(baseUrl + path))
                .timeout(Duration.ofMillis(timeoutMs))
                .header("Content-Type", "application/octet-stream")
                .POST(HttpRequest.BodyPublishers.ofByteArray(payload));
        return send(builder.build());
    }

    private HttpResponse<byte[]> send(HttpRequest request) {
        try {
            return client.send(request, HttpResponse.BodyHandlers.ofByteArray());
        } catch (HttpTimeoutException error) {
            throw new ConnectionException("the service did not answer in time");
        } catch (IOException error) {
            throw new ConnectionException("cannot reach " + request.uri() + ": " + error.getMessage());
        } catch (InterruptedException error) {
            Thread.currentThread().interrupt();
            throw new ConnectionException("the render was interrupted");
        }
    }

    /** The one ReportException a failed answer becomes. */
    ReportException error(int status, java.net.http.HttpHeaders headers, byte[] body) {
        String text = body.length == 0 ? "" : new String(body, StandardCharsets.UTF_8);

        // The byte route answers the flat diagnostic; the JSON route answers the Cloud
        // envelope. Both keep the same code, pointer and detail.
        Map<String, Object> parsed = parseObject(text);
        Map<String, Object> envelope = Json.asObject(Json.get(parsed, "error"));
        if (envelope != null) {
            String code = Json.asString(envelope.get("code"));
            String message = Json.asString(envelope.get("message"));
            Map<String, Object> details = Json.asObject(envelope.get("details"));
            String requestId = Json.asString(envelope.get("request_id"));
            return new ReportException(
                    code == null || code.isEmpty() ? "EHTTP_" + status : code,
                    message == null || message.isEmpty()
                            ? (cloud ? "the service answered " : "the container answered ") + status
                            : message,
                    status,
                    headerInt(headers, "X-Erd-Exit"),
                    Json.asString(Json.get(details, "pointer")),
                    Json.asString(Json.get(details, "detail")),
                    requestId == null ? header(headers, "X-Request-Id") : requestId,
                    retryable(status));
        }

        if (cloud) {
            return new ReportException(
                    "EHTTP_" + status,
                    "the service answered " + status,
                    status,
                    headerInt(headers, "X-Erd-Exit"),
                    null,
                    text.isEmpty() ? null : text.substring(0, Math.min(text.length(), 500)),
                    header(headers, "X-Request-Id"),
                    retryable(status));
        }

        Map<String, Object> diagnostic = Protocol.parseDiagnostic(text);
        String code = Json.asString(Json.get(diagnostic, "code"));
        String detail = Json.asString(Json.get(diagnostic, "detail"));
        return new ReportException(
                code == null ? "EHTTP_" + status : code,
                detail == null ? "the container answered " + status : detail,
                status,
                headerInt(headers, "X-Erd-Exit"),
                Json.asString(Json.get(diagnostic, "pointer")),
                detail,
                header(headers, "X-Request-Id"),
                retryable(status));
    }

    private static Map<String, Object> parseObject(String text) {
        if (text.isEmpty()) {
            return null;
        }
        try {
            return Json.asObject(Json.parse(text));
        } catch (RuntimeException ignored) {
            return null;
        }
    }

    static boolean retryable(int status) {
        return status == 429 || status == 503 || status == 504;
    }

    static String header(java.net.http.HttpHeaders headers, String name) {
        Optional<String> value = headers.firstValue(name);
        return value.orElse(null);
    }

    static Integer headerInt(java.net.http.HttpHeaders headers, String name) {
        String value = header(headers, name);
        try {
            return value == null ? null : Integer.valueOf(value.trim());
        } catch (NumberFormatException error) {
            return null;
        }
    }

    /** The container's result line, from X-Erd-Result, plus the two headers that belong in it. */
    static Map<String, Object> containerLine(java.net.http.HttpHeaders headers) {
        String declared = header(headers, "X-Erd-Result");
        Map<String, Object> line = null;
        if (declared != null) {
            try {
                line = Json.asObject(Json.parse(declared));
            } catch (RuntimeException ignored) {
                line = null;
            }
        }
        if (line == null) {
            throw new ClientConfigException("the container's X-Erd-Result is missing or not JSON");
        }
        String target = header(headers, "X-Erd-Target");
        if (target != null) {
            line.put("target", target);
        }
        String requestId = header(headers, "X-Request-Id");
        if (requestId != null) {
            line.put("request_id", requestId);
        }
        return line;
    }

    /** The Cloud answer: the document, with its metadata in the headers. */
    static Map<String, Object> cloudLine(String format, java.net.http.HttpHeaders headers, int documentBytes) {
        return Json.obj(
                "format", format,
                "page_count", headerInt(headers, "X-Page-Count") == null ? 0 : headerInt(headers, "X-Page-Count"),
                "duration_ms", headerInt(headers, "X-Render-Duration-Ms") == null
                        ? 0
                        : headerInt(headers, "X-Render-Duration-Ms"),
                "outputBytes", documentBytes,
                "target", header(headers, "X-Render-Target"),
                "request_id", header(headers, "X-Request-Id"));
    }

    private static String encode(String value) {
        return java.net.URLEncoder.encode(value, StandardCharsets.UTF_8).replace("+", "%20");
    }
}
