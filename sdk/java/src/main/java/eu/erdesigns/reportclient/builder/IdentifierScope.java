// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

/** Proposes identifiers for nodes whose author wrote none, in document order. */
final class IdentifierScope {
    private final Set<String> used;
    private final Map<String, Integer> counters = new HashMap<>();

    /** @param used Identifiers the author wrote; they are never proposed. */
    IdentifierScope(Set<String> used) {
        this.used = new HashSet<>(used);
    }

    /**
     * The next free {@code <prefix>-<n>}.
     *
     * @param prefix A prefix that starts with a letter.
     * @return An identifier no node of the scope uses.
     */
    String next(String prefix) {
        int count = counters.getOrDefault(prefix, 0);
        String id;
        do {
            count++;
            id = prefix + "-" + count;
        } while (used.contains(id));
        counters.put(prefix, count);
        used.add(id);
        return id;
    }
}
