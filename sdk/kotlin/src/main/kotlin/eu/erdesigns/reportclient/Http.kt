// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

import java.io.IOException
import java.io.InputStream
import java.net.URI
import java.net.URLEncoder
import java.net.http.HttpClient
import java.net.http.HttpHeaders
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import java.net.http.HttpTimeoutException
import java.nio.charset.StandardCharsets
import java.time.Duration

/** The Cloud and container transports: one POST per render, the answer beside the body. */
internal class Http(baseUrl: String, apiKey: String?, private val cloud: Boolean) {
    private val client: HttpClient = HttpClient.newBuilder().build()
    private val baseUrl: String = baseUrl.replace(Regex("/+$"), "")
    private val apiKey: String? = apiKey?.takeIf { it.isNotEmpty() }

    fun cloud(): Boolean = cloud

    fun mode(): String = if (cloud) "cloud" else "container"

    /** The Cloud-shaped render body: the members Cloud and a JSON-capable container share. */
    fun renderBody(request: RenderRequest): MutableMap<String, Any?> {
        val body = Json.obj(
            "format", request.format(),
            "data", request.data()?.let { RenderRequest.copy(it) } ?: Json.obj(),
        )
        val options = Json.obj()
        for (member in listOf("page", "locale", "timeZone", "password", "encryptionType")) {
            val value = request.values()[member]
            if (value != null) {
                options[member] = value
            }
        }
        val raster = request.options()
        if (raster != null) {
            for (member in listOf("dpi", "quality")) {
                if (raster[member] != null) {
                    options[member] = raster[member]
                }
            }
        }
        val export = request.exportOptions()
        if (export != null) {
            for (block in listOf("pdf", "docx")) {
                if (export[block] != null) {
                    throw UnsupportedCapabilityException(
                        "exportOptions.$block",
                        "the Cloud API takes only xlsx, html, facturX and tabular export options; $block" +
                            " goes into the template",
                        mode(),
                    )
                }
            }
            for ((block, member) in listOf("xlsx" to "xlsx", "html" to "html", "facturX" to "facturx", "tabular" to "tabular")) {
                if (export[block] != null) {
                    options[member] = export[block]!!
                }
            }
        }
        if (options.isNotEmpty()) {
            body["options"] = options
        }
        for (member in listOf("styleSheet", "reports", "parameters", "now", "signingProfile")) {
            val value = request.values()[member]
            if (value != null) {
                body[member] = value
            }
        }
        return body
    }

    /** The request one render makes: path, headers and JSON body, identical per attempt. */
    fun plan(request: RenderRequest, timeoutMs: Int): HttpRequest {
        val body = renderBody(request)
        var path = "/v1/render"
        if (cloud) {
            if (request.templateId() != null) {
                path = "/v1/render/template/" + encode(request.templateId()!!)
            } else {
                body["template"] = request.template()?.let { RenderRequest.copy(it) }
            }
        } else {
            if (request.template() == null) {
                throw ClientConfigException(
                    "a template is required; templateId exists only on Cloud",
                )
            }
            body["template"] = RenderRequest.copy(request.template()!!)
        }

        val builder = HttpRequest.newBuilder(URI.create(baseUrl + path))
            .timeout(Duration.ofMillis(timeoutMs.toLong()))
            .header("Content-Type", "application/json")
            .POST(
                HttpRequest.BodyPublishers.ofString(
                    Json.write(body),
                    StandardCharsets.UTF_8,
                ),
            )
        if (cloud) {
            builder.header("Accept", "application/pdf")
            if (apiKey != null) {
                builder.header("Authorization", "Bearer $apiKey")
            }
        }
        if (request.idempotencyKey() != null) {
            builder.header("Idempotency-Key", request.idempotencyKey()!!)
        }
        return builder.build()
    }

    fun render(request: RenderRequest, timeoutMs: Int): HttpResponse<ByteArray> =
        send(plan(request, timeoutMs))

    fun openStream(request: RenderRequest, timeoutMs: Int): HttpResponse<InputStream> {
        return try {
            client.send(plan(request, timeoutMs), HttpResponse.BodyHandlers.ofInputStream())
        } catch (error: HttpTimeoutException) {
            throw ConnectionException("the service did not answer within $timeoutMs ms")
        } catch (error: IOException) {
            throw ConnectionException("cannot reach the service: " + error.message)
        } catch (error: InterruptedException) {
            Thread.currentThread().interrupt()
            throw ConnectionException("the render was interrupted")
        }
    }

    fun get(path: String, timeoutMs: Int): HttpResponse<ByteArray> {
        val builder = HttpRequest.newBuilder(URI.create(baseUrl + path))
            .timeout(Duration.ofMillis(timeoutMs.toLong()))
            .GET()
        if (cloud && apiKey != null) {
            builder.header("Authorization", "Bearer $apiKey")
        }
        return send(builder.build())
    }

    fun postBytes(path: String, payload: ByteArray, timeoutMs: Int): HttpResponse<ByteArray> {
        val builder = HttpRequest.newBuilder(URI.create(baseUrl + path))
            .timeout(Duration.ofMillis(timeoutMs.toLong()))
            .header("Content-Type", "application/octet-stream")
            .POST(HttpRequest.BodyPublishers.ofByteArray(payload))
        return send(builder.build())
    }

    private fun send(request: HttpRequest): HttpResponse<ByteArray> {
        return try {
            client.send(request, HttpResponse.BodyHandlers.ofByteArray())
        } catch (error: HttpTimeoutException) {
            throw ConnectionException("the service did not answer in time")
        } catch (error: IOException) {
            throw ConnectionException("cannot reach " + request.uri() + ": " + error.message)
        } catch (error: InterruptedException) {
            Thread.currentThread().interrupt()
            throw ConnectionException("the render was interrupted")
        }
    }

    /** The one ReportException a failed answer becomes. */
    fun error(status: Int, headers: HttpHeaders, body: ByteArray): ReportException {
        val text = if (body.isEmpty()) "" else String(body, StandardCharsets.UTF_8)
        if (cloud) {
            var code = "EHTTP_$status"
            var message = "the service answered $status"
            var pointer: String? = null
            var detail: String? = null
            var requestId = header(headers, "X-Request-Id")
            val parsed = try {
                if (text.isEmpty()) null else Json.asObject(Json.parse(text))
            } catch (ignored: RuntimeException) {
                null
            }
            val error = Json.asObject(Json.get(parsed, "error"))
            if (error != null) {
                val declaredCode = Json.asString(error["code"])
                val declaredMessage = Json.asString(error["message"])
                if (!declaredCode.isNullOrEmpty()) {
                    code = declaredCode
                }
                if (!declaredMessage.isNullOrEmpty()) {
                    message = declaredMessage
                }
                val details = Json.asObject(error["details"])
                pointer = Json.asString(Json.get(details, "pointer"))
                detail = Json.asString(Json.get(details, "detail"))
                val declaredId = Json.asString(error["request_id"])
                requestId = declaredId ?: requestId
            } else if (text.isNotEmpty()) {
                detail = text.substring(0, minOf(text.length, 500))
            }
            return ReportException(
                code, message, status, headerInt(headers, "X-Erd-Exit"),
                pointer, detail, requestId, retryable(status),
            )
        }

        // The byte route answers the flat diagnostic; the JSON route answers the Cloud
        // envelope. Both keep the same code, pointer and detail.
        val parsed = try {
            Json.asObject(Json.parse(text))
        } catch (ignored: RuntimeException) {
            null
        }
        val envelope = Json.asObject(Json.get(parsed, "error"))
        val diagnostic = envelope ?: parsed
        val details = Json.asObject(Json.get(diagnostic, "details"))
        val code = Json.asString(Json.get(diagnostic, "code"))
        val detail = Json.asString(Json.get(details, "detail"))
            ?: Json.asString(Json.get(diagnostic, "detail"))
            ?: if (envelope == null && text.isNotEmpty()) {
                text.substring(0, minOf(text.length, 500))
            } else {
                null
            }
        val message = Json.asString(Json.get(diagnostic, "message"))
            ?: detail
            ?: "the container answered $status"
        return ReportException(
            code ?: "EHTTP_$status",
            message,
            status,
            headerInt(headers, "X-Erd-Exit"),
            Json.asString(Json.get(details, "pointer"))
                ?: Json.asString(Json.get(diagnostic, "pointer")),
            detail,
            Json.asString(Json.get(diagnostic, "request_id"))
                ?: header(headers, "X-Request-Id"),
            retryable(status),
        )
    }

    companion object {
        fun retryable(status: Int): Boolean = status == 429 || status == 503 || status == 504

        fun header(headers: HttpHeaders, name: String): String? =
            headers.firstValue(name).orElse(null)

        fun headerInt(headers: HttpHeaders, name: String): Int? =
            header(headers, name)?.trim()?.toIntOrNull()

        /** The container's result line, from X-Erd-Result, plus the two headers that belong in it. */
        fun containerLine(headers: HttpHeaders): MutableMap<String, Any?> {
            val declared = header(headers, "X-Erd-Result")
            val line = if (declared == null) {
                null
            } else {
                try {
                    Json.asObject(Json.parse(declared))
                } catch (ignored: RuntimeException) {
                    null
                }
            }
            if (line == null) {
                throw ClientConfigException("the container's X-Erd-Result is missing or not JSON")
            }
            header(headers, "X-Erd-Target")?.let { line["target"] = it }
            header(headers, "X-Request-Id")?.let { line["request_id"] = it }
            return line
        }

        /** The Cloud answer: the document, with its metadata in the headers. */
        fun cloudLine(format: String, headers: HttpHeaders, documentBytes: Int): MutableMap<String, Any?> =
            Json.obj(
                "format", format,
                "page_count", headerInt(headers, "X-Page-Count") ?: 0,
                "duration_ms", headerInt(headers, "X-Render-Duration-Ms") ?: 0,
                "outputBytes", documentBytes,
                "target", header(headers, "X-Render-Target"),
                "request_id", header(headers, "X-Request-Id"),
            )

        private fun encode(value: String): String =
            URLEncoder.encode(value, StandardCharsets.UTF_8).replace("+", "%20")
    }
}
