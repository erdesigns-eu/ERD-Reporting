// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Objects;

/**
 * The root of every generated draft.
 *
 * <p>A draft is an immutable record of the members an author has written so far. The generated
 * subclasses add one {@code withX} setter per property; each calls {@link #set}, which returns the
 * members of a new draft and leaves this one unchanged.
 */
public abstract class Draft implements Wire {
    private final Map<String, Object> members;
    private final String block;
    private final String kind;

    /**
     * @param block The block name: {@code page}, {@code band} or {@code element}.
     * @param kind The discriminating {@code kind} value, or {@code null} for a block with none.
     * @param members The members written so far; copied.
     */
    protected Draft(String block, String kind, Map<String, Object> members) {
        this.block = Objects.requireNonNull(block, "block");
        this.kind = kind;
        this.members = Collections.unmodifiableMap(new LinkedHashMap<>(members));
    }

    /**
     * Members for a new draft, from alternating names and values.
     *
     * @param pairs Alternating wire names and values.
     * @return A new ordered map.
     */
    protected static Map<String, Object> seed(Object... pairs) {
        if (pairs.length % 2 != 0) {
            throw new IllegalArgumentException("members need name/value pairs");
        }
        Map<String, Object> map = new LinkedHashMap<>();
        for (int index = 0; index < pairs.length; index += 2) {
            map.put((String) pairs[index], pairs[index + 1]);
        }
        return map;
    }

    /**
     * The members of a copy of this draft with one member replaced.
     *
     * @param key The wire name.
     * @param value The new value.
     * @return The members for the new draft.
     */
    protected final Map<String, Object> set(String key, Object value) {
        Map<String, Object> next = new LinkedHashMap<>(members);
        next.put(key, value);
        return next;
    }

    /** The members the author wrote, in the order they were first written; read-only. */
    public final Map<String, Object> members() {
        return members;
    }

    /** The block this draft is: {@code page}, {@code band} or {@code element}. */
    public final String block() {
        return block;
    }

    /** The discriminating {@code kind} value, or {@code null} for a block with none. */
    public final String kind() {
        return kind;
    }

    /**
     * The draft as the template document writes it: the identifier (when written), the kind, then
     * the other members; child drafts are converted too. No identifier is proposed here.
     *
     * @return A new ordered map.
     */
    @Override
    public final Map<String, Object> toWire() {
        Map<String, Object> wire = new LinkedHashMap<>();
        Wires.put(wire, "id", members.get("id"));
        if (kind != null) {
            wire.put("kind", kind);
        }
        for (Map.Entry<String, Object> entry : members.entrySet()) {
            if (!entry.getKey().equals("id")) {
                Wires.put(wire, entry.getKey(), entry.getValue());
            }
        }
        return wire;
    }
}
