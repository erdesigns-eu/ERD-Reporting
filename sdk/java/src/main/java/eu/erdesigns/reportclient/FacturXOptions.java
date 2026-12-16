// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * {@code exportOptions.facturX}: the Factur-X (CII) profile and the BT-11 project name. A
 * {@code null} member is not sent, so the engine's default stays in force.
 *
 * @param ciiProfile {@code "facturx"} (the default) or {@code "cend16b"}.
 * @param projectName A literal, not an expression; non-empty.
 */
public record FacturXOptions(String ciiProfile, String projectName) {
    Map<String, Object> toMap() {
        Map<String, Object> map = new LinkedHashMap<>();
        if (ciiProfile != null) {
            map.put("ciiProfile", ciiProfile);
        }
        if (projectName != null) {
            map.put("projectName", projectName);
        }
        return map;
    }
}
