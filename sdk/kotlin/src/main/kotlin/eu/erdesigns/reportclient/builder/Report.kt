// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder

import eu.erdesigns.reportclient.ClientConfigException
import eu.erdesigns.reportclient.Json
import eu.erdesigns.reportclient.builder.generated.PageSize
import eu.erdesigns.reportclient.builder.generated.ReportLabelTarget
import eu.erdesigns.reportclient.builder.generated.ReportTarget
import eu.erdesigns.reportclient.builder.generated.ReportTemplate
import eu.erdesigns.reportclient.builder.generated.Tables

/** Proposes identifiers for nodes whose author wrote none, in document order. */
internal class IdentifierScope(used: Set<String>) {
    private val used = HashSet(used)
    private val counters = HashMap<String, Int>()

    /** The next free `<prefix>-<n>`. */
    fun next(prefix: String): String {
        var count = counters.getOrDefault(prefix, 0)
        var id: String
        do {
            count++
            id = "$prefix-$count"
        } while (id in used)
        counters[prefix] = count
        used.add(id)
        return id
    }
}

/** A built template: the wire document, read-only. */
class BuiltReport internal constructor(template: Map<String, Any?>) {
    /**
     * The wire document: exactly what a render request's `template` carries
     * (`RenderRequest.pdf(report.template)`). A read-only ordered map of maps, lists, strings,
     * numbers and booleans.
     */
    val template: Map<String, Any?> = Wires.freeze(template).let {
        @Suppress("UNCHECKED_CAST")
        it as Map<String, Any?>
    }

    /** The target kind: `paper`, `label` or `receipt`. */
    val kind: String
        get() = (template["target"] as Map<*, *>)["kind"] as String

    /** The wire document as JSON text. */
    fun toJson(): String = Json.write(template)

    override fun toString(): String = toJson()

    /**
     * A new report with top-level members replaced. Values may be model classes or plain JSON
     * values; identifiers of added pages are proposed again.
     *
     * @param patch Members to replace, by wire name.
     * @return The new report; this one is unchanged.
     * @throws IllegalArgumentException for a fixed member (`format`, `templateVersion`) or an unknown one.
     */
    fun with(patch: Map<String, Any?>): BuiltReport {
        val next = LinkedHashMap(template)
        for ((key, value) in patch) {
            require(key !in Tables.TEMPLATE_CONSTANTS) { "the fixed member $key cannot be replaced" }
            require(key in Tables.TEMPLATE_MEMBERS) { "the template has no member $key" }
            if (value == null) {
                next.remove(key)
            } else {
                next[key] = Wires.value(value)
            }
        }
        return BuiltReport(Report.finish(next))
    }
}

/**
 * `Report.define`: a template as typed values, ending in the exact JSON document a render request
 * carries.
 *
 * The thin layer does five things: it writes the fixed members, defaults the target to paper,
 * proposes identifiers the author left out, gives a page written with `labelPage` or `receiptPage`
 * the size its target fixes, and freezes the result. It does not rename a member,
 * nest differently from the wire, or invent a member: the member names, types and vocabularies all
 * come from the generated package.
 */
object Report {
    /**
     * Defines a report template.
     *
     * @throws ClientConfigException when a page written with `labelPage` or `receiptPage` does not fit the target.
     */
    fun define(template: ReportTemplate): BuiltReport {
        val wire = LinkedHashMap(template.toWire())
        val target: ReportTarget = template.target ?: Tables.DEFAULT_TARGET
        val pages = wire["pages"] as List<*>
        wire["pages"] = pages.mapIndexed { index, page ->
            val sizing = template.pages[index].pageSizing
            if (sizing == PageSizing.None) page else sizeFromTarget(sizing, obj(page), target)
        }
        return BuiltReport(finish(wire))
    }

    /**
     * Gives a page written with `labelPage` or `receiptPage` the size its target fixes. A size the author stated
     * is refused, not overridden: two sources for one number can only disagree.
     */
    private fun sizeFromTarget(sizing: PageSizing, page: Map<String, Any?>, target: ReportTarget): Map<String, Any?> {
        val label = sizing == PageSizing.Label
        val entry = if (label) "labelPage" else "receiptPage"
        val needed = if (label) "label" else "receipt"
        val kind = target.toWire()["kind"] as String
        if (kind != needed) {
            throw ClientConfigException("$entry needs a $needed target, and this report's target is $kind")
        }
        for (member in if (label) listOf("width", "height", "paperKind", "landscape") else listOf("width", "paperKind", "landscape")) {
            if (member in page) {
                if (member == "paperKind" || member == "landscape") {
                    throw ClientConfigException("$entry takes no $member: it is for paper pages")
                }
                throw ClientConfigException(
                    if (label) {
                        "a label page takes its size from the target's media: $member is stated, omit it"
                    } else {
                        "a receipt page takes its width from the roll: $member is stated, omit it" + if (member == "width") " and state the design height" else ""
                    },
                )
            }
        }
        val out = LinkedHashMap(page)
        if (label) {
            val labelTarget = target as ReportLabelTarget
            val size = PageSize.labelPageSize(target)
                ?: throw ClientConfigException(
                    if (labelTarget.language == PageSize.CATALOGUE_LABEL_LANGUAGE) {
                        "the roll catalogue has no media.sku ${quote(labelTarget.media.sku)}, so a ${labelTarget.language.wire} label page cannot be sized"
                    } else {
                        "a ${labelTarget.language.wire} label needs a positive target.media.width and target.media.height to derive its page size"
                    },
                )
            out["width"] = Wires.value(size.width)
            out["height"] = Wires.value(size.height)
            return out
        }
        if (page["height"] !is Number) {
            throw ClientConfigException("a receipt page states its design height")
        }
        val width = PageSize.receiptPageWidth(target)
            ?: throw ClientConfigException("a receipt needs target.paperWidth (58mm or 80mm) and a positive target.density to derive its page width")
        out["width"] = Wires.value(width)
        return out
    }

    private fun quote(text: String?): String = if (text == null) "null" else "\"$text\""

    /** Applies the target default and proposes identifiers, in document order, one scope per page. */
    internal fun finish(wire: Map<String, Any?>): Map<String, Any?> {
        val out = LinkedHashMap(wire)
        if ("target" !in out) {
            out["target"] = Tables.DEFAULT_TARGET.toWire()
        }
        val pages = out["pages"] as? List<*> ?: throw IllegalArgumentException("a report needs a pages list")
        val authored = HashSet<String>()
        for (page in pages) {
            (obj(page)["id"] as? String)?.let { authored.add(it) }
        }
        val pageScope = IdentifierScope(authored)
        out["pages"] = pages.map { item ->
            var page = obj(item)
            val used = HashSet<String>()
            collect(page, "page", used)
            val scope = IdentifierScope(used)
            if (page["id"] !is String) {
                page = withId(page, pageScope.next("page"))
            }
            materialise(page, "page", scope)
        }
        return out
    }

    @Suppress("UNCHECKED_CAST")
    private fun obj(value: Any?): Map<String, Any?> =
        value as? Map<String, Any?> ?: throw IllegalArgumentException("a block is a JSON object, not " + (value?.javaClass?.name ?: "null"))

    private fun withId(node: Map<String, Any?>, id: String): Map<String, Any?> {
        val out = LinkedHashMap<String, Any?>()
        out["id"] = id
        for ((key, value) in node) {
            if (key != "id") {
                out[key] = value
            }
        }
        return out
    }

    /** Collects the identifiers the author wrote in a block tree. */
    private fun collect(node: Map<String, Any?>, block: String, into: MutableSet<String>) {
        (node["id"] as? String)?.let { into.add(it) }
        for (child in Tables.BLOCKS.getValue(block).children) {
            (node[child.member] as? List<*>)?.forEach { collect(obj(it), child.child, into) }
        }
    }

    /** Gives every block of the tree an identifier, proposing one where the author wrote none. */
    private fun materialise(node: Map<String, Any?>, block: String, scope: IdentifierScope): Map<String, Any?> {
        val info = Tables.BLOCKS.getValue(block)
        var out = node
        if (out["id"] !is String) {
            val prefix = if (info.idPrefix == "kind") out["kind"] as? String else info.idPrefix
            requireNotNull(prefix) { "a $block without a kind cannot take a proposed identifier" }
            out = withId(out, scope.next(prefix))
        }
        val copy = LinkedHashMap(out)
        for (child in info.children) {
            val list = copy[child.member] as? List<*> ?: continue
            copy[child.member] = list.map { materialise(obj(it), child.child, scope) }
        }
        return copy
    }
}
