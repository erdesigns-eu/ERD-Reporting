// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * {@code exportOptions.tabular}: the table to export and how csv, tsv and json write it. A
 * {@code null} member is not sent, so the engine's default stays in force; which members apply to
 * which format is the service's rule.
 *
 * @param table Element id of the {@code table} to export.
 * @param lineEnding {@code "crlf"} or {@code "lf"}.
 * @param quote {@code "minimal"} or {@code "all"}.
 */
public record TabularOptions(
        String table,
        Boolean header,
        Boolean totals,
        String nullText,
        String lineEnding,
        String quote,
        Boolean bom,
        Boolean formulaGuard,
        Boolean typedValues,
        Boolean pretty) {
    /** Only the table is stated. */
    public static TabularOptions ofTable(String table) {
        return new TabularOptions(table, null, null, null, null, null, null, null, null, null);
    }

    Map<String, Object> toMap() {
        Map<String, Object> map = new LinkedHashMap<>();
        put(map, "table", table);
        put(map, "header", header);
        put(map, "totals", totals);
        put(map, "nullText", nullText);
        put(map, "lineEnding", lineEnding);
        put(map, "quote", quote);
        put(map, "bom", bom);
        put(map, "formulaGuard", formulaGuard);
        put(map, "typedValues", typedValues);
        put(map, "pretty", pretty);
        return map;
    }

    private static void put(Map<String, Object> map, String name, Object value) {
        if (value != null) {
            map.put(name, value);
        }
    }
}
