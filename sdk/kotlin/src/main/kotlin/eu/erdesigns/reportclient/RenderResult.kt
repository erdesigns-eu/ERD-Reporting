// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

import java.nio.file.Files
import java.nio.file.Path

/** What a successful render answers, whichever transport produced it. */
class RenderResult internal constructor(
    private val line: Map<String, Any?>,
    val bytes: ByteArray,
    val mode: String,
) {
    val format: String = Json.asString(line["format"]) ?: "pdf"
    val pages: Int? = Json.asInt(line["page_count"])
    val durationMs: Int? = Json.asInt(line["duration_ms"])
    val pageWidthPt: Double? = number(line["page_width_pt"])
    val pageHeightPt: Double? = number(line["page_height_pt"])
    val dpi: Int? = Json.asInt(line["dpi"])
    val pixelWidth: Int? = Json.asInt(line["pixel_width"])
    val pixelHeight: Int? = Json.asInt(line["pixel_height"])
    val styleSha256: String? = Json.asString(line["style_sha256"])
    val contentWidth: Double? = number(line["content_width"])
    val contentHeight: Double? = number(line["content_height"])
    val target: String? = Json.asString(line["target"])
    val requestId: String? = Json.asString(line["request_id"])

    private fun number(value: Any?): Double? = (value as? Number)?.toDouble()

    fun outputBytes(): Int = bytes.size

    fun contentType(): String = contentTypeFor(format)

    /** The raw result line, for a member this client does not name yet. */
    fun line(): Map<String, Any?> = line

    fun save(path: String) {
        Files.write(Path.of(path), bytes)
    }

    companion object {
        @JvmStatic
        fun contentTypeFor(format: String): String = when (format) {
            "pdf" -> "application/pdf"
            "docx" -> "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            "xlsx" -> "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            "html" -> "text/html; charset=utf-8"
            "peppol" -> "application/xml"
            "facturx" -> "application/pdf"
            "iso20022" -> "application/xml"
            "csv" -> "text/csv; charset=utf-8"
            "tsv" -> "text/tab-separated-values; charset=utf-8"
            "json" -> "application/json"
            "png" -> "image/png"
            "jpeg" -> "image/jpeg"
            "webp" -> "image/webp"
            "zpl" -> "application/vnd.erdesigns.zpl"
            "tspl" -> "application/vnd.erdesigns.tspl"
            "epl2" -> "application/vnd.erdesigns.epl2"
            "cpcl" -> "application/vnd.erdesigns.cpcl"
            "dymo" -> "application/vnd.erdesigns.dymo"
            "escpos" -> "application/vnd.erdesigns.escpos"
            else -> "application/octet-stream"
        }
    }
}
