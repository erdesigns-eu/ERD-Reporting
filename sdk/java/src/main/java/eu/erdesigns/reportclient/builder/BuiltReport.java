// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

import eu.erdesigns.reportclient.Json;
import eu.erdesigns.reportclient.builder.generated.Tables;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Objects;

/** A built template: the wire document, read-only. */
public final class BuiltReport {
    private final Map<String, Object> template;

    @SuppressWarnings("unchecked")
    BuiltReport(Map<String, Object> template) {
        this.template = (Map<String, Object>) Wires.freeze(template);
    }

    /**
     * The wire document: exactly what a render request's {@code template} carries
     * ({@code RenderRequest.pdf(report.template())}).
     *
     * @return A read-only ordered map of maps, lists, strings, numbers and booleans.
     */
    public Map<String, Object> template() {
        return template;
    }

    /**
     * The target kind.
     *
     * @return {@code paper}, {@code label} or {@code receipt}.
     */
    public String kind() {
        return (String) ((Map<?, ?>) template.get("target")).get("kind");
    }

    /**
     * The wire document as JSON text.
     *
     * @return The template text.
     */
    public String toJson() {
        return Json.write(template);
    }

    @Override
    public String toString() {
        return toJson();
    }

    /**
     * A new report with top-level members replaced. Values may be model records, drafts or plain
     * JSON values; identifiers of added pages are proposed again.
     *
     * @param patch Members to replace, by wire name.
     * @return The new report; this one is unchanged.
     * @throws IllegalArgumentException for a fixed member ({@code format}, {@code templateVersion}) or an unknown one.
     */
    public BuiltReport with(Map<String, Object> patch) {
        Objects.requireNonNull(patch, "patch");
        Map<String, Object> next = new LinkedHashMap<>(template);
        for (Map.Entry<String, Object> entry : patch.entrySet()) {
            String key = entry.getKey();
            if (Tables.TEMPLATE_CONSTANTS.containsKey(key)) {
                throw new IllegalArgumentException("the fixed member " + key + " cannot be replaced");
            }
            if (!Tables.TEMPLATE_MEMBERS.contains(key)) {
                throw new IllegalArgumentException("the template has no member " + key);
            }
            Wires.put(next, key, entry.getValue());
            if (entry.getValue() == null) {
                next.remove(key);
            }
        }
        return new BuiltReport(Report.finish(next));
    }
}
