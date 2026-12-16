// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

/**
 * One render request, immutable and built fluently. The members mirror the protocol-2 manifest: a
 * field the engine accepts has a name here, and a format-dependent combination is refused before
 * anything is sent.
 */
class RenderRequest internal constructor(private val values: Map<String, Any?>) {
    companion object {
        /** A paper (pdf) render of [template]. */
        @JvmStatic
        fun pdf(template: Map<String, Any?>): RenderRequest = inFormat("pdf", template)

        /** A render of [template] in any of the nineteen formats. */
        @JvmStatic
        fun inFormat(format: String, template: Map<String, Any?>): RenderRequest =
            RenderRequest(Json.obj("format", format, "template", copy(template)))

        /** A stored template by id (Cloud only). */
        @JvmStatic
        fun templateById(templateId: String): RenderRequest =
            RenderRequest(Json.obj("format", "pdf", "templateId", templateId))

        internal fun copy(value: Map<String, Any?>): MutableMap<String, Any?> {
            @Suppress("UNCHECKED_CAST")
            return Json.parse(Json.write(value)) as MutableMap<String, Any?>
        }

        internal fun copyList(value: List<Any?>): MutableList<Any?> {
            @Suppress("UNCHECKED_CAST")
            return Json.parse(Json.write(value)) as MutableList<Any?>
        }
    }

    internal fun values(): Map<String, Any?> = values

    internal fun format(): String = Json.asString(values["format"]) ?: "pdf"

    internal fun template(): MutableMap<String, Any?>? = Json.asObject(values["template"])

    internal fun data(): MutableMap<String, Any?>? = Json.asObject(values["data"])

    internal fun templateId(): String? = Json.asString(values["templateId"])

    internal fun page(): Int? = Json.asInt(values["page"])

    internal fun options(): MutableMap<String, Any?>? = Json.asObject(values["options"])

    internal fun password(): String? = Json.asString(values["password"])

    internal fun encryptionType(): String? = Json.asString(values["encryptionType"])

    internal fun exportOptions(): MutableMap<String, Any?>? = Json.asObject(values["exportOptions"])

    internal fun reports(): MutableMap<String, Any?>? = Json.asObject(values["reports"])

    internal fun signingProfile(): String? = Json.asString(values["signingProfile"])

    internal fun idempotencyKey(): String? = Json.asString(values["idempotencyKey"])

    internal fun timeoutMs(): Int? = Json.asInt(values["timeoutMs"])

    internal fun maxRetries(): Int? = Json.asInt(values["maxRetries"])

    private fun with(member: String, value: Any?): RenderRequest {
        val next = copy(values)
        next[member] = value
        return RenderRequest(next)
    }

    fun withData(data: Map<String, Any?>): RenderRequest = with("data", copy(data))

    fun withLocale(locale: String): RenderRequest = with("locale", locale)

    fun withTimeZone(timeZone: String): RenderRequest = with("timeZone", timeZone)

    fun withStyleSheet(styles: List<Any?>): RenderRequest = with("styleSheet", copyList(styles))

    fun withExportOptions(options: Map<String, Any?>): RenderRequest =
        with("exportOptions", copy(options))

    /** Sets `exportOptions.facturX`, keeping any other export block already set. */
    fun withFacturX(options: FacturXOptions): RenderRequest = withExportBlock("facturX", options.toMap())

    /** Sets `exportOptions.tabular`, keeping any other export block already set. */
    fun withTabular(options: TabularOptions): RenderRequest = withExportBlock("tabular", options.toMap())

    @Suppress("UNCHECKED_CAST")
    private fun withExportBlock(name: String, block: Map<String, Any?>): RenderRequest {
        val export = (values["exportOptions"] as? Map<String, Any?>)?.let { copy(it) } ?: linkedMapOf()
        export[name] = block
        return with("exportOptions", export)
    }

    fun withParameters(parameters: Map<String, Any?>): RenderRequest =
        with("parameters", copy(parameters))

    /** The one instant `now()` answers: epoch milliseconds or ISO-8601 with offset. */
    fun withNow(now: Any?): RenderRequest = with("now", now)

    fun withReports(reports: Map<String, Any?>): RenderRequest = with("reports", copy(reports))

    /** A profile the host configured; a request never names PEM paths. */
    fun withSigningProfile(profile: String): RenderRequest = with("signingProfile", profile)

    @JvmOverloads
    fun withPassword(password: String, encryptionType: String = "strong"): RenderRequest {
        val next = copy(values)
        next["password"] = password
        next["encryptionType"] = encryptionType
        return RenderRequest(next)
    }

    fun withPage(page: Int): RenderRequest = with("page", page)

    fun withDpi(dpi: Int): RenderRequest {
        val options = options()?.let { copy(it) } ?: Json.obj()
        options["dpi"] = dpi
        return with("options", options)
    }

    /** Passed through as given: a value range is the engine's decision. */
    fun withOptions(options: Map<String, Any?>): RenderRequest = with("options", copy(options))

    fun withIdempotencyKey(key: String): RenderRequest = with("idempotencyKey", key)

    fun withTimeoutMs(timeoutMs: Int): RenderRequest = with("timeoutMs", timeoutMs)

    /** Per-call override of the client's automatic retry count. */
    fun withMaxRetries(maxRetries: Int): RenderRequest = with("maxRetries", maxRetries)
}
