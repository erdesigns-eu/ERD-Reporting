// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

/** What a successful render answers, whichever transport produced it. */
public final class RenderResult {
    private final Map<String, Object> line;

    public final byte[] bytes;
    public final String format;
    public final String mode;
    public final Integer pages;
    public final Integer durationMs;
    public final Double pageWidthPt;
    public final Double pageHeightPt;
    public final Integer dpi;
    public final Integer pixelWidth;
    public final Integer pixelHeight;
    public final String styleSha256;
    public final Double contentWidth;
    public final Double contentHeight;
    public final String target;
    public final String requestId;

    RenderResult(Map<String, Object> line, byte[] document, String mode) {
        this.line = line;
        this.bytes = document;
        this.mode = mode;
        this.format = Json.asString(line.get("format")) == null ? "pdf" : Json.asString(line.get("format"));
        this.pages = Json.asInt(line.get("page_count"));
        this.durationMs = Json.asInt(line.get("duration_ms"));
        this.pageWidthPt = number(line.get("page_width_pt"));
        this.pageHeightPt = number(line.get("page_height_pt"));
        this.dpi = Json.asInt(line.get("dpi"));
        this.pixelWidth = Json.asInt(line.get("pixel_width"));
        this.pixelHeight = Json.asInt(line.get("pixel_height"));
        this.styleSha256 = Json.asString(line.get("style_sha256"));
        this.contentWidth = number(line.get("content_width"));
        this.contentHeight = number(line.get("content_height"));
        this.target = Json.asString(line.get("target"));
        this.requestId = Json.asString(line.get("request_id"));
    }

    private static Double number(Object value) {
        return value instanceof Number number ? number.doubleValue() : null;
    }

    public int outputBytes() {
        return bytes.length;
    }

    public String contentType() {
        return contentTypeFor(format);
    }

    /** The Content-Type a document of {@code format} has. */
    public static String contentTypeFor(String format) {
        return switch (format) {
            case "pdf" -> "application/pdf";
            case "docx" -> "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
            case "xlsx" -> "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            case "html" -> "text/html; charset=utf-8";
            case "peppol" -> "application/xml";
            case "facturx" -> "application/pdf";
            case "iso20022" -> "application/xml";
            case "csv" -> "text/csv; charset=utf-8";
            case "tsv" -> "text/tab-separated-values; charset=utf-8";
            case "json" -> "application/json";
            case "png" -> "image/png";
            case "jpeg" -> "image/jpeg";
            case "webp" -> "image/webp";
            case "zpl" -> "application/vnd.erdesigns.zpl";
            case "tspl" -> "application/vnd.erdesigns.tspl";
            case "epl2" -> "application/vnd.erdesigns.epl2";
            case "cpcl" -> "application/vnd.erdesigns.cpcl";
            case "dymo" -> "application/vnd.erdesigns.dymo";
            case "escpos" -> "application/vnd.erdesigns.escpos";
            default -> "application/octet-stream";
        };
    }

    /** The raw result line, for a member this client does not name yet. */
    public Map<String, Object> line() {
        return line;
    }

    public void save(String path) throws IOException {
        Files.write(Path.of(path), bytes);
    }
}
