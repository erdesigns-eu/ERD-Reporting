// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Iterator;
import java.util.Map;
import java.util.NoSuchElementException;

/**
 * A document as it arrives: metadata from the response head, the body as chunks, and one call that
 * buffers the remaining chunks into the same {@link RenderResult} {@code render} answers. It is
 * consumed once: either iterate the chunks or call {@code toResult()}.
 */
public final class ReportStream implements AutoCloseable {
    /** Metadata the transport knows before the document's first byte. */
    public static final class Metadata {
        public final String format;
        public final String contentType;
        public final String mode;
        public final Integer pages;
        public final Integer durationMs;
        public final String requestId;
        public final String target;

        public Metadata(String format, String contentType, String mode, Integer pages, Integer durationMs,
                        String requestId, String target) {
            this.format = format;
            this.contentType = contentType;
            this.mode = mode;
            this.pages = pages;
            this.durationMs = durationMs;
            this.requestId = requestId;
            this.target = target;
        }
    }

    private final InputStream body;
    private final Map<String, Object> line;
    private final Metadata metadata;
    private boolean consumed;

    ReportStream(InputStream body, Map<String, Object> line, Metadata metadata) {
        this.body = body;
        this.line = line;
        this.metadata = metadata;
    }

    public Metadata metadata() {
        return metadata;
    }

    /** The body as it arrives. Consuming the chunks makes {@code toResult()} refuse. */
    public Iterable<byte[]> chunks() {
        if (consumed) {
            throw new ClientConfigException("a stream is consumed once");
        }
        consumed = true;
        return () -> new Iterator<>() {
            private final byte[] buffer = new byte[64 * 1024];
            private byte[] pending;
            private boolean fetched;
            private boolean done;

            private void fetch() {
                if (fetched || done) {
                    return;
                }
                fetched = true;
                try {
                    int read = body.read(buffer);
                    if (read < 0) {
                        pending = null;
                        done = true;
                        return;
                    }
                    pending = new byte[read];
                    System.arraycopy(buffer, 0, pending, 0, read);
                } catch (IOException error) {
                    done = true;
                    throw new ConnectionException("the response broke off: " + error.getMessage());
                }
            }

            @Override
            public boolean hasNext() {
                fetch();
                return pending != null;
            }

            @Override
            public byte[] next() {
                fetch();
                if (pending == null) {
                    throw new NoSuchElementException();
                }
                byte[] chunk = pending;
                pending = null;
                fetched = false;
                return chunk;
            }
        };
    }

    /** Buffers the document into the result shape {@code render} answers. */
    public RenderResult toResult() {
        if (consumed) {
            throw new ClientConfigException(
                    "a stream is consumed once; call toResult before iterating its chunks");
        }
        consumed = true;
        try {
            ByteArrayOutputStream document = new ByteArrayOutputStream();
            body.transferTo(document);
            Map<String, Object> resultLine;
            if (line != null) {
                resultLine = line;
            } else {
                resultLine = Json.obj(
                        "format", metadata.format,
                        "page_count", metadata.pages == null ? 0 : metadata.pages,
                        "duration_ms", metadata.durationMs == null ? 0 : metadata.durationMs,
                        "outputBytes", document.size(),
                        "target", metadata.target,
                        "request_id", metadata.requestId);
            }
            return new RenderResult(resultLine, document.toByteArray(), metadata.mode);
        } catch (IOException error) {
            throw new ConnectionException("the response broke off: " + error.getMessage());
        }
    }

    @Override
    public void close() {
        try {
            body.close();
        } catch (IOException ignored) {
            // Already closed.
        }
    }
}
