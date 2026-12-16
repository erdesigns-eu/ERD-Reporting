// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

import java.io.ByteArrayOutputStream
import java.nio.charset.StandardCharsets

/**
 * Protocol version 2: the request the binary reads on standard input and the result line it
 * answers.
 *
 * ```
 *   request  = manifest "\n" template data {reports} [password] EOF
 *   response = result-line "\n" document
 * ```
 */
object Protocol {
    const val VERSION = 2

    /** Every output format the engine renders. */
    @JvmField
    val FORMATS: List<String> = listOf(
        "pdf", "docx", "xlsx", "html", "peppol", "facturx", "iso20022", "csv", "tsv", "json", "png", "jpeg", "webp",
        "zpl", "tspl", "epl2", "cpcl", "dymo", "escpos",
    )

    private val IMAGE_FORMATS = setOf("png", "jpeg", "webp")
    private val MANIFEST_MEMBERS = listOf(
        "protocol", "sections", "format", "page", "options", "resources", "fonts", "locale",
        "timeZone", "styleSheet", "exportOptions", "parameters", "now", "signing",
        "signingProfile", "encryptionType",
    )

    /** Host-side configuration; a request can never name these, least of all PEM paths. */
    class Host(
        var fontsPath: String? = null,
        var resourcesPath: String? = null,
        var signingProfiles: Map<String, Map<String, Any?>>? = null,
        var signingProfilesSupported: Boolean = false,
    ) {
        fun fontsPath(value: String?): Host = apply { fontsPath = value }

        fun resourcesPath(value: String?): Host = apply { resourcesPath = value }

        fun signingProfiles(value: Map<String, Map<String, Any?>>?): Host = apply {
            signingProfiles = value
        }

        fun signingProfilesSupported(value: Boolean): Host = apply {
            signingProfilesSupported = value
        }
    }

    /** A copy of any JSON value: an object, an array or a scalar. */
    private fun deepCopy(value: Any?): Any? = Json.parse(Json.write(value))

    private fun jsonBytes(value: Any?, what: String): ByteArray {
        return try {
            Json.write(value).toByteArray(StandardCharsets.UTF_8)
        } catch (error: RuntimeException) {
            throw ClientConfigException(what + " is not serialisable as JSON: " + error.message)
        }
    }

    /** Builds the whole protocol-2 request: the manifest line and its sections. */
    fun encode(request: RenderRequest, host: Host?, mode: String): ByteArray {
        val actualHost = host ?: Host()
        val format = request.format()

        if (request.template() == null) {
            throw ClientConfigException(
                "a template is required; templateId exists only on the Cloud transport",
            )
        }
        if (request.page() != null && format !in IMAGE_FORMATS) {
            throw ClientConfigException(
                "page belongs to png, jpeg and webp; a $format render carries every page",
            )
        }
        if (request.options() != null && format !in IMAGE_FORMATS) {
            throw ClientConfigException(
                "options belongs to png, jpeg and webp; a $format render takes none",
            )
        }
        if (request.password() != null) {
            if (format != "xlsx") {
                throw ClientConfigException(
                    "a password belongs to xlsx; a $format render takes none",
                )
            }
            if (request.password()!!.isEmpty()) {
                throw ClientConfigException("a password must not be empty")
            }
        }
        if (request.encryptionType() != null && request.password() == null) {
            throw ClientConfigException("encryptionType needs a password")
        }

        var signingMember: MutableMap<String, Any?>? = null
        val signingProfile = request.signingProfile()
        if (signingProfile != null) {
            if (format != "pdf") {
                throw ClientConfigException(
                    "a signing profile belongs to pdf; a $format render cannot be signed",
                )
            }
            if (mode == "binary") {
                val profile = actualHost.signingProfiles?.get(signingProfile)
                if (profile == null) {
                    throw ClientConfigException(
                        "no signing profile \"$signingProfile\" is configured for the binary",
                    )
                }
                signingMember = RenderRequest.copy(profile)
            } else if (!actualHost.signingProfilesSupported) {
                throw UnsupportedCapabilityException(
                    "signingProfile",
                    "the installed server does not advertise signing profiles",
                    mode,
                )
            }
        }

        val templateBytes = jsonBytes(request.template(), "the template")
        val dataBytes = jsonBytes(request.data() ?: Json.obj(), "data")

        val sections = Json.obj("template", templateBytes.size, "data", dataBytes.size)
        val reportBytes = ArrayList<ByteArray>()
        val reports = request.reports()
        if (reports != null && reports.isNotEmpty()) {
            val sizes = Json.obj()
            for ((name, value) in reports) {
                val report = Json.asObject(value)
                    ?: throw ClientConfigException("the subreport \"$name\" is not an object")
                if (report.size == 1 && report["templateId"] != null) {
                    throw UnsupportedCapabilityException(
                        "reports.templateId",
                        "a subreport by template id is a Cloud feature; send the template itself",
                        mode,
                    )
                }
                val bytes = jsonBytes(report, "the subreport \"$name\"")
                reportBytes.add(bytes)
                sizes[name] = bytes.size
            }
            sections["reports"] = sizes
        }

        val passwordBytes = request.password()?.toByteArray(StandardCharsets.UTF_8)
        if (passwordBytes != null) {
            sections["password"] = passwordBytes.size
        }

        val manifest = Json.obj(
            "protocol", VERSION,
            "sections", sections,
            "format", format,
        )
        if (request.page() != null) {
            manifest["page"] = request.page()
        }
        if (request.options() != null) {
            // Passed through as given: a value range (dpi, quality) is the engine's decision.
            manifest["options"] = RenderRequest.copy(request.options()!!)
        }
        if (actualHost.resourcesPath != null) {
            manifest["resources"] = actualHost.resourcesPath
        }
        if (actualHost.fontsPath != null) {
            manifest["fonts"] = actualHost.fontsPath
        }
        for (member in listOf("locale", "timeZone", "styleSheet", "exportOptions", "parameters", "now")) {
            val value = request.values()[member]
            if (value != null) {
                manifest[member] = deepCopy(value)
            }
        }
        if (signingMember != null) {
            manifest["signing"] = signingMember
        } else if (signingProfile != null) {
            manifest["signingProfile"] = signingProfile
        }
        if (request.encryptionType() != null) {
            manifest["encryptionType"] = request.encryptionType()
        }

        for (member in manifest.keys) {
            if (member !in MANIFEST_MEMBERS) {
                throw ClientConfigException("unknown manifest member \"$member\"")
            }
        }

        val manifestBytes = jsonBytes(manifest, "the manifest")
        val out = ByteArrayOutputStream()
        out.write(manifestBytes)
        out.write('\n'.code)
        out.write(templateBytes)
        out.write(dataBytes)
        for (bytes in reportBytes) {
            out.write(bytes)
        }
        if (passwordBytes != null) {
            out.write(passwordBytes)
        }
        return out.toByteArray()
    }

    /** A decoded result line and the document it announced. */
    data class Decoded(val line: MutableMap<String, Any?>, val document: ByteArray)

    /** Splits the binary's standard output into its result line and the document. */
    fun decodeStdout(stdout: ByteArray): Decoded {
        var newline = -1
        for (index in stdout.indices) {
            if (stdout[index] == '\n'.code.toByte()) {
                newline = index
                break
            }
        }
        if (newline < 0) {
            throw ClientConfigException("the renderer wrote no result line")
        }
        val text = String(stdout, 0, newline, StandardCharsets.UTF_8)
        val line = try {
            Json.asObject(Json.parse(text))
                ?: throw ClientConfigException("the renderer's result line is not an object: $text")
        } catch (error: RuntimeException) {
            if (error is ClientConfigException) {
                throw error
            }
            throw ClientConfigException(
                "the renderer's result line is not JSON: " +
                    text.substring(0, minOf(text.length, 200)),
            )
        }
        val start = newline + 1
        val outputBytes = Json.asInt(line["outputBytes"]) ?: 0
        if (outputBytes < 0) {
            throw ClientConfigException("the renderer promised a negative number of bytes")
        }
        val end = start + outputBytes
        if (stdout.size < end) {
            throw ClientConfigException(
                "the renderer promised $outputBytes bytes but wrote " + (stdout.size - start),
            )
        }
        return Decoded(line, stdout.copyOfRange(start, end))
    }

    /** A refusal line, from the binary's standard error or a container's body. */
    fun parseDiagnostic(text: String?): MutableMap<String, Any?>? {
        val trimmed = text?.trim().orEmpty()
        if (trimmed.isEmpty()) {
            return null
        }
        val firstLine = trimmed.split("\n")[0].trim()
        val candidate = if (firstLine.startsWith("{")) firstLine else trimmed
        try {
            Json.asObject(Json.parse(candidate))?.let { return it }
        } catch (ignored: RuntimeException) {
            // Not JSON: the text is the detail.
        }
        return Json.obj("detail", trimmed.substring(0, minOf(trimmed.length, 500)))
    }

    /** The HTTP status a protocol exit code answers. */
    @JvmStatic
    fun statusForExit(exitCode: Int): Int = when (exitCode) {
        0 -> 200
        2 -> 400
        3, 4, 5 -> 422
        else -> 500
    }
}
