// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.util.Map;

/**
 * One render request, immutable and built fluently. The members mirror the protocol-2 manifest: a
 * field the engine accepts has a name here, and a format-dependent combination is refused before
 * anything is sent.
 */
public final class RenderRequest {
    private final Map<String, Object> values;

    private RenderRequest(Map<String, Object> values) {
        this.values = values;
    }

    /** A paper (pdf) render of {@code template}. */
    public static RenderRequest pdf(Map<String, Object> template) {
        return inFormat("pdf", template);
    }

    /** A render of {@code template} in any of the nineteen formats. */
    public static RenderRequest inFormat(String format, Map<String, Object> template) {
        return new RenderRequest(Json.obj("format", format, "template", copy(template)));
    }

    /** A stored template by id (Cloud only). */
    public static RenderRequest templateById(String templateId) {
        return new RenderRequest(Json.obj("format", "pdf", "templateId", templateId));
    }

    static Map<String, Object> copy(Map<String, Object> value) {
        @SuppressWarnings("unchecked")
        Map<String, Object> copied = (Map<String, Object>) Json.parse(Json.write(value));
        return copied;
    }

    Map<String, Object> values() {
        return values;
    }

    String format() {
        String format = Json.asString(values.get("format"));
        return format == null ? "pdf" : format;
    }

    Map<String, Object> template() {
        return Json.asObject(values.get("template"));
    }

    Map<String, Object> data() {
        return Json.asObject(values.get("data"));
    }

    String templateId() {
        return Json.asString(values.get("templateId"));
    }

    Integer page() {
        return Json.asInt(values.get("page"));
    }

    Map<String, Object> options() {
        return Json.asObject(values.get("options"));
    }

    String password() {
        return Json.asString(values.get("password"));
    }

    String encryptionType() {
        return Json.asString(values.get("encryptionType"));
    }

    Map<String, Object> exportOptions() {
        return Json.asObject(values.get("exportOptions"));
    }

    Map<String, Object> reports() {
        return Json.asObject(values.get("reports"));
    }

    String signingProfile() {
        return Json.asString(values.get("signingProfile"));
    }

    String idempotencyKey() {
        return Json.asString(values.get("idempotencyKey"));
    }

    Integer timeoutMs() {
        return Json.asInt(values.get("timeoutMs"));
    }

    Integer maxRetries() {
        return Json.asInt(values.get("maxRetries"));
    }

    private RenderRequest with(String member, Object value) {
        Map<String, Object> next = copy(values);
        next.put(member, value);
        return new RenderRequest(next);
    }

    public RenderRequest withData(Map<String, Object> data) {
        return with("data", copy(data));
    }

    public RenderRequest withLocale(String locale) {
        return with("locale", locale);
    }

    public RenderRequest withTimeZone(String timeZone) {
        return with("timeZone", timeZone);
    }

    public RenderRequest withStyleSheet(java.util.List<Object> styles) {
        return with("styleSheet", copyList(styles));
    }

    public RenderRequest withExportOptions(Map<String, Object> options) {
        return with("exportOptions", copy(options));
    }

    /** Sets {@code exportOptions.facturX}, keeping any other export block already set. */
    public RenderRequest withFacturX(FacturXOptions options) {
        return withExportBlock("facturX", options.toMap());
    }

    /** Sets {@code exportOptions.tabular}, keeping any other export block already set. */
    public RenderRequest withTabular(TabularOptions options) {
        return withExportBlock("tabular", options.toMap());
    }

    @SuppressWarnings("unchecked")
    private RenderRequest withExportBlock(String name, Map<String, Object> block) {
        Map<String, Object> export = values.get("exportOptions") instanceof Map<?, ?> existing
                ? copy((Map<String, Object>) existing)
                : new java.util.LinkedHashMap<>();
        export.put(name, block);
        return with("exportOptions", export);
    }

    public RenderRequest withParameters(Map<String, Object> parameters) {
        return with("parameters", copy(parameters));
    }

    /** The one instant {@code now()} answers: epoch milliseconds or ISO-8601 with offset. */
    public RenderRequest withNow(Object now) {
        return with("now", now);
    }

    public RenderRequest withReports(Map<String, Object> reports) {
        return with("reports", copy(reports));
    }

    /** A profile the host configured; a request never names PEM paths. */
    public RenderRequest withSigningProfile(String profile) {
        return with("signingProfile", profile);
    }

    public RenderRequest withPassword(String password) {
        return withPassword(password, "strong");
    }

    public RenderRequest withPassword(String password, String encryptionType) {
        Map<String, Object> next = copy(values);
        next.put("password", password);
        next.put("encryptionType", encryptionType);
        return new RenderRequest(next);
    }

    public RenderRequest withPage(int page) {
        return with("page", page);
    }

    public RenderRequest withDpi(int dpi) {
        Map<String, Object> options = options() == null ? Json.obj() : copy(options());
        options.put("dpi", dpi);
        return with("options", options);
    }

    /** Passed through as given: a value range is the engine's decision. */
    public RenderRequest withOptions(Map<String, Object> options) {
        return with("options", copy(options));
    }

    public RenderRequest withIdempotencyKey(String key) {
        return with("idempotencyKey", key);
    }

    public RenderRequest withTimeoutMs(int timeoutMs) {
        return with("timeoutMs", timeoutMs);
    }

    /** Per-call override of the client's automatic retry count. */
    public RenderRequest withMaxRetries(int maxRetries) {
        return with("maxRetries", maxRetries);
    }

    private static java.util.List<Object> copyList(java.util.List<Object> value) {
        @SuppressWarnings("unchecked")
        java.util.List<Object> copied = (java.util.List<Object>) Json.parse(Json.write(value));
        return copied;
    }
}
