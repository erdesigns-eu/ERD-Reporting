// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

import eu.erdesigns.reportclient.ClientConfigException;
import eu.erdesigns.reportclient.builder.generated.PageDraft;
import eu.erdesigns.reportclient.builder.generated.PageNode;
import eu.erdesigns.reportclient.builder.generated.PageSize;
import eu.erdesigns.reportclient.builder.generated.ReportLabelTarget;
import eu.erdesigns.reportclient.builder.generated.ReportTarget;
import eu.erdesigns.reportclient.builder.generated.ReportTemplate;
import eu.erdesigns.reportclient.builder.generated.Tables;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.OptionalDouble;
import java.util.Set;

/**
 * {@code Report.define}: a template as typed values, ending in the exact JSON document a render
 * request carries.
 *
 * <p>The thin layer does five things: it writes the fixed members, defaults the target to paper,
 * proposes identifiers the author left out, gives a page written with {@link Pages#labelPage} or
 * {@link Pages#receiptPage} the size its target fixes, and freezes the result. It does not rename a member,
 * nest differently from the wire, or invent a member: the member names, types and vocabularies all
 * come from the generated package.
 */
public final class Report {
    private Report() {
    }

    /**
     * Defines a report template.
     *
     * @param template The template members.
     * @return The built report.
     * @throws ClientConfigException when a page written with {@code labelPage} or {@code receiptPage} does not fit the target.
     */
    public static BuiltReport define(ReportTemplate template) {
        Objects.requireNonNull(template, "template");
        Map<String, Object> wire = template.toWire();
        ReportTarget target = template.target() == null ? Tables.DEFAULT_TARGET : template.target();
        List<?> pages = (List<?>) wire.get("pages");
        List<Object> sized = new ArrayList<>();
        for (int index = 0; index < pages.size(); index++) {
            PageNode node = template.pages().get(index);
            Map<String, Object> page = object(pages.get(index));
            if (node instanceof PageDraft draft && draft.sizing() != PageSizing.NONE) {
                page = sizeFromTarget(draft.sizing(), page, target);
            }
            sized.add(page);
        }
        wire.put("pages", sized);
        return new BuiltReport(finish(wire));
    }

    /**
     * Gives a page written with {@code labelPage} or {@code receiptPage} the size its target fixes. A size the author
     * stated is refused, not overridden: two sources for one number can only disagree.
     */
    private static Map<String, Object> sizeFromTarget(PageSizing sizing, Map<String, Object> page, ReportTarget target) {
        boolean label = sizing == PageSizing.LABEL;
        String entry = label ? "labelPage" : "receiptPage";
        String needed = label ? "label" : "receipt";
        String kind = (String) target.toWire().get("kind");
        if (!needed.equals(kind)) {
            throw new ClientConfigException(entry + " needs a " + needed + " target, and this report's target is " + kind);
        }
        for (String member : label ? List.of("width", "height", "paperKind", "landscape") : List.of("width", "paperKind", "landscape")) {
            if (page.containsKey(member)) {
                if (member.equals("paperKind") || member.equals("landscape")) {
                    throw new ClientConfigException(entry + " takes no " + member + ": it is for paper pages");
                }
                throw new ClientConfigException(label
                        ? "a label page takes its size from the target's media: " + member + " is stated, omit it"
                        : "a receipt page takes its width from the roll: " + member + " is stated, omit it"
                                + (member.equals("width") ? " and state the design height" : ""));
            }
        }
        Map<String, Object> out = new LinkedHashMap<>(page);
        if (label) {
            ReportLabelTarget labelTarget = (ReportLabelTarget) target;
            Optional<PageSize.Size> size = PageSize.labelPageSize(target);
            if (size.isEmpty()) {
                throw new ClientConfigException(labelTarget.language() == PageSize.CATALOGUE_LABEL_LANGUAGE
                        ? "the roll catalogue has no media.sku " + quote(labelTarget.media().sku()) + ", so a " + labelTarget.language().wire() + " label page cannot be sized"
                        : "a " + labelTarget.language().wire() + " label needs a positive target.media.width and target.media.height to derive its page size");
            }
            out.put("width", Wires.value(size.get().width()));
            out.put("height", Wires.value(size.get().height()));
            return out;
        }
        OptionalDouble width = PageSize.receiptPageWidth(target);
        if (width.isEmpty()) {
            throw new ClientConfigException("a receipt needs target.paperWidth (58mm or 80mm) and a positive target.density to derive its page width");
        }
        out.put("width", Wires.value(width.getAsDouble()));
        return out;
    }

    private static String quote(String text) {
        return text == null ? "null" : "\"" + text + "\"";
    }

    /**
     * Applies the target default and proposes identifiers, in document order, one scope per page.
     *
     * @param wire The template as written, modified by this call's copy only.
     * @return The finished template.
     */
    static Map<String, Object> finish(Map<String, Object> wire) {
        Map<String, Object> out = new LinkedHashMap<>(wire);
        if (!out.containsKey("target")) {
            out.put("target", Tables.DEFAULT_TARGET.toWire());
        }
        if (!(out.get("pages") instanceof List<?> pages)) {
            throw new IllegalArgumentException("a report needs a pages list");
        }
        Set<String> authored = new HashSet<>();
        for (Object page : pages) {
            if (object(page).get("id") instanceof String id) {
                authored.add(id);
            }
        }
        IdentifierScope pageScope = new IdentifierScope(authored);
        List<Object> finished = new ArrayList<>();
        for (Object item : pages) {
            Map<String, Object> page = object(item);
            Set<String> used = new HashSet<>();
            collect(page, "page", used);
            IdentifierScope scope = new IdentifierScope(used);
            if (!(page.get("id") instanceof String)) {
                page = withId(page, pageScope.next("page"));
            }
            finished.add(materialise(page, "page", scope));
        }
        out.put("pages", finished);
        return out;
    }

    @SuppressWarnings("unchecked")
    private static Map<String, Object> object(Object value) {
        if (!(value instanceof Map<?, ?>)) {
            throw new IllegalArgumentException("a block is a JSON object, not " + (value == null ? "null" : value.getClass().getName()));
        }
        return (Map<String, Object>) value;
    }

    private static Map<String, Object> withId(Map<String, Object> node, String id) {
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("id", id);
        for (Map.Entry<String, Object> entry : node.entrySet()) {
            if (!entry.getKey().equals("id")) {
                out.put(entry.getKey(), entry.getValue());
            }
        }
        return out;
    }

    /** Collects the identifiers the author wrote in a block tree. */
    private static void collect(Map<String, Object> node, String block, Set<String> into) {
        if (node.get("id") instanceof String id) {
            into.add(id);
        }
        for (BlockInfo.Child child : Tables.BLOCKS.get(block).children()) {
            if (node.get(child.member()) instanceof List<?> list) {
                for (Object item : list) {
                    collect(object(item), child.child(), into);
                }
            }
        }
    }

    /** Gives every block of the tree an identifier, proposing one where the author wrote none. */
    private static Map<String, Object> materialise(Map<String, Object> node, String block, IdentifierScope scope) {
        BlockInfo info = Tables.BLOCKS.get(block);
        Map<String, Object> out = node;
        if (!(out.get("id") instanceof String)) {
            String prefix = info.idPrefix().equals("kind") ? (String) out.get("kind") : info.idPrefix();
            if (prefix == null) {
                throw new IllegalArgumentException("a " + block + " without a kind cannot take a proposed identifier");
            }
            out = withId(out, scope.next(prefix));
        }
        out = new LinkedHashMap<>(out);
        for (BlockInfo.Child child : info.children()) {
            if (out.get(child.member()) instanceof List<?> list) {
                List<Object> items = new ArrayList<>();
                for (Object item : list) {
                    items.add(materialise(object(item), child.child(), scope));
                }
                out.put(child.member(), items);
            }
        }
        return out;
    }
}
