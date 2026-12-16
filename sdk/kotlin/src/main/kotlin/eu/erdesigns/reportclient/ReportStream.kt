// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

import java.io.ByteArrayOutputStream
import java.io.IOException
import java.io.InputStream

/**
 * A document as it arrives: metadata from the response head, the body as chunks, and one call that
 * buffers the remaining chunks into the same [RenderResult] `render` answers. It is consumed once:
 * either iterate the chunks or call `toResult()`.
 */
class ReportStream internal constructor(
    private val body: InputStream,
    private val line: MutableMap<String, Any?>?,
    private val metadataValue: Metadata,
) : AutoCloseable {
    /** Metadata the transport knows before the document's first byte. */
    data class Metadata(
        val format: String,
        val contentType: String,
        val mode: String,
        val pages: Int?,
        val durationMs: Int?,
        val requestId: String?,
        val target: String?,
    )

    private var consumed = false

    fun metadata(): Metadata = metadataValue

    /** The body as it arrives. Consuming the chunks makes `toResult()` refuse. */
    fun chunks(): Iterable<ByteArray> {
        if (consumed) {
            throw ClientConfigException("a stream is consumed once")
        }
        consumed = true
        return object : Iterable<ByteArray> {
            override fun iterator(): Iterator<ByteArray> = object : Iterator<ByteArray> {
                private val buffer = ByteArray(64 * 1024)
                private var pending: ByteArray? = null
                private var fetched = false
                private var done = false

                private fun fetch() {
                    if (fetched || done) {
                        return
                    }
                    fetched = true
                    try {
                        val read = body.read(buffer)
                        if (read < 0) {
                            pending = null
                            done = true
                            return
                        }
                        pending = buffer.copyOf(read)
                    } catch (error: IOException) {
                        done = true
                        throw ConnectionException("the response broke off: " + error.message)
                    }
                }

                override fun hasNext(): Boolean {
                    fetch()
                    return pending != null
                }

                override fun next(): ByteArray {
                    fetch()
                    val chunk = pending ?: throw NoSuchElementException()
                    pending = null
                    fetched = false
                    return chunk
                }
            }
        }
    }

    /** Buffers the document into the result shape `render` answers. */
    fun toResult(): RenderResult {
        if (consumed) {
            throw ClientConfigException(
                "a stream is consumed once; call toResult before iterating its chunks",
            )
        }
        consumed = true
        try {
            val document = ByteArrayOutputStream()
            body.copyTo(document)
            val resultLine = line ?: Json.obj(
                "format", metadataValue.format,
                "page_count", metadataValue.pages ?: 0,
                "duration_ms", metadataValue.durationMs ?: 0,
                "outputBytes", document.size(),
                "target", metadataValue.target,
                "request_id", metadataValue.requestId,
            )
            return RenderResult(resultLine, document.toByteArray(), metadataValue.mode)
        } catch (error: IOException) {
            throw ConnectionException("the response broke off: " + error.message)
        }
    }

    override fun close() {
        try {
            body.close()
        } catch (ignored: IOException) {
            // Already closed.
        }
    }
}
