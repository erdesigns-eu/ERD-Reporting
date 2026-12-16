// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Conversions between the typed model and the JSON values the template document is made of. The
 * generated records and drafts call these; nothing here knows a member name.
 */
public final class Wires {
    /** Integral doubles below this magnitude are written as integers ({@code 80.0} becomes {@code 80}). */
    private static final double EXACT_INTEGER_LIMIT = 9.007199254740992E15;

    private Wires() {
    }

    /**
     * Writes a member into a wire object, skipping {@code null} (an unset optional member).
     *
     * @param target The object being written.
     * @param key The wire name.
     * @param value The member's value, or {@code null}.
     */
    public static void put(Map<String, Object> target, String key, Object value) {
        if (value != null) {
            target.put(key, value(value));
        }
    }

    /**
     * Converts one model value to its JSON form: a {@link Wire} to an object, a {@link WireValue} to its
     * string, a list or map to a copy of converted members, an integral number to an integer.
     *
     * @param value A model value.
     * @return A string, boolean, {@code Long}, {@code Double}, {@code List} or {@code Map}.
     * @throws IllegalArgumentException when the value is not a JSON value, or a number is not finite.
     */
    public static Object value(Object value) {
        if (value instanceof Wire wire) {
            return wire.toWire();
        }
        if (value instanceof WireValue constant) {
            return constant.wire();
        }
        if (value instanceof String || value instanceof Boolean) {
            return value;
        }
        if (value instanceof Double || value instanceof Float) {
            double number = ((Number) value).doubleValue();
            if (Double.isNaN(number) || Double.isInfinite(number)) {
                throw new IllegalArgumentException("a template number must be finite: " + value);
            }
            if (number == Math.rint(number) && Math.abs(number) < EXACT_INTEGER_LIMIT) {
                return (long) number;
            }
            return number;
        }
        if (value instanceof Number number) {
            return number.longValue();
        }
        if (value instanceof Map<?, ?> map) {
            Map<String, Object> copy = new LinkedHashMap<>();
            for (Map.Entry<?, ?> entry : map.entrySet()) {
                if (entry.getValue() != null) {
                    copy.put((String) entry.getKey(), value(entry.getValue()));
                }
            }
            return copy;
        }
        if (value instanceof Iterable<?> items) {
            List<Object> copy = new ArrayList<>();
            for (Object item : items) {
                copy.add(value(item));
            }
            return copy;
        }
        throw new IllegalArgumentException("not a template value: " + value.getClass().getName());
    }

    /**
     * A read-only copy of a list, so a record or draft stays immutable.
     *
     * @param <T> The element type.
     * @param list A list, or {@code null}.
     * @return An unmodifiable copy, or {@code null}.
     */
    public static <T> List<T> copyList(List<? extends T> list) {
        if (list == null) {
            return null;
        }
        List<T> copy = new ArrayList<>(list.size());
        for (T item : list) {
            copy.add(requireItem(item));
        }
        return Collections.unmodifiableList(copy);
    }

    /**
     * A read-only copy of an opaque JSON object (members stay in order).
     *
     * @param map An object, or {@code null}.
     * @return An unmodifiable copy, or {@code null}.
     */
    public static Map<String, Object> copyMap(Map<String, Object> map) {
        if (map == null) {
            return null;
        }
        @SuppressWarnings("unchecked")
        Map<String, Object> copy = (Map<String, Object>) value(map);
        return Collections.unmodifiableMap(copy);
    }

    /**
     * Makes a JSON value read-only all the way down.
     *
     * @param value A map, list or scalar produced by {@link #value}.
     * @return The same structure, unmodifiable.
     */
    public static Object freeze(Object value) {
        if (value instanceof Map<?, ?> map) {
            Map<String, Object> copy = new LinkedHashMap<>();
            for (Map.Entry<?, ?> entry : map.entrySet()) {
                copy.put((String) entry.getKey(), freeze(entry.getValue()));
            }
            return Collections.unmodifiableMap(copy);
        }
        if (value instanceof List<?> list) {
            List<Object> copy = new ArrayList<>(list.size());
            for (Object item : list) {
                copy.add(freeze(item));
            }
            return Collections.unmodifiableList(copy);
        }
        return value;
    }

    private static <T> T requireItem(T item) {
        if (item == null) {
            throw new NullPointerException("a list holds no null item");
        }
        return item;
    }
}
