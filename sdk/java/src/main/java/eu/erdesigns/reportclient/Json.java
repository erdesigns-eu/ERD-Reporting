// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * The smallest JSON reader and writer that keeps the manifest byte-exact with the other clients:
 * members keep their insertion order, unicode and slashes stay as they are, and a number written
 * as an integer stays an integer.
 */
public final class Json {
    private Json() {
    }

    /** An empty ordered object. */
    public static Map<String, Object> obj() {
        return new LinkedHashMap<>();
    }

    /** An ordered object from alternating names and values. */
    public static Map<String, Object> obj(Object... pairs) {
        if (pairs.length % 2 != 0) {
            throw new IllegalArgumentException("an object needs name/value pairs");
        }
        Map<String, Object> object = new LinkedHashMap<>();
        for (int index = 0; index < pairs.length; index += 2) {
            object.put((String) pairs[index], pairs[index + 1]);
        }
        return object;
    }

    public static List<Object> arr(Object... items) {
        List<Object> list = new ArrayList<>();
        for (Object item : items) {
            list.add(item);
        }
        return list;
    }

    @SuppressWarnings("unchecked")
    public static Map<String, Object> asObject(Object value) {
        return value instanceof Map<?, ?> map ? (Map<String, Object>) map : null;
    }

    @SuppressWarnings("unchecked")
    public static List<Object> asArray(Object value) {
        return value instanceof List<?> list ? (List<Object>) list : null;
    }

    public static String asString(Object value) {
        return value instanceof String text ? text : null;
    }

    public static Integer asInt(Object value) {
        return value instanceof Number number ? number.intValue() : null;
    }

    public static boolean asBoolean(Object value, boolean fallback) {
        return value instanceof Boolean flag ? flag : fallback;
    }

    /** A member of an object, or null when the object or the member is missing. */
    public static Object get(Map<String, Object> object, String member) {
        return object == null ? null : object.get(member);
    }

    public static Object parse(String text) {
        Parser parser = new Parser(text);
        Object value = parser.value();
        parser.skipSpace();
        if (!parser.done()) {
            throw new IllegalArgumentException("trailing content at " + parser.at);
        }
        return value;
    }

    public static String write(Object value) {
        StringBuilder out = new StringBuilder();
        write(out, value);
        return out.toString();
    }

    /**
     * Spells a floating-point number the way ECMAScript's {@code Number::toString} does, so a number reads the same in
     * every SDK's JSON text: no {@code .0} on an integral value ({@code 288}, not {@code 288.0}), plain digits from
     * {@code 1e-6} up to {@code 1e21} (Java's {@code Double.toString} switches to an exponent at {@code 1e7}), and the
     * shortest digits that read back as the same value, which {@code Double.toString} already yields.
     *
     * @param shortest the digits of {@code Double.toString} or {@code Float.toString}: a finite number or {@code NaN} / {@code Infinity}
     * @return the ECMAScript spelling; a non-finite number is returned unchanged
     */
    static String number(String shortest) {
        if (shortest.endsWith("N") || shortest.endsWith("y")) {
            return shortest;
        }
        boolean negative = shortest.startsWith("-");
        BigDecimal magnitude = new BigDecimal(negative ? shortest.substring(1) : shortest);
        if (magnitude.signum() == 0) {
            return "0";
        }
        BigDecimal trimmed = magnitude.stripTrailingZeros();
        String digits = trimmed.unscaledValue().toString();
        int count = digits.length();
        int point = count - trimmed.scale();
        StringBuilder text = new StringBuilder(negative ? "-" : "");
        if (count <= point && point <= 21) {
            text.append(digits).append("0".repeat(point - count));
        } else if (0 < point && point <= 21) {
            text.append(digits, 0, point).append('.').append(digits, point, count);
        } else if (-6 < point && point <= 0) {
            text.append("0.").append("0".repeat(-point)).append(digits);
        } else {
            int exponent = point - 1;
            text.append(digits.charAt(0));
            if (count > 1) {
                text.append('.').append(digits, 1, count);
            }
            text.append('e').append(exponent < 0 ? '-' : '+').append(Math.abs(exponent));
        }

        return text.toString();
    }

    private static void write(StringBuilder out, Object value) {
        if (value == null) {
            out.append("null");
        } else if (value instanceof String text) {
            string(out, text);
        } else if (value instanceof Boolean flag) {
            out.append(flag ? "true" : "false");
        } else if (value instanceof Double number) {
            out.append(number(Double.toString(number)));
        } else if (value instanceof Float number) {
            out.append(number(Float.toString(number)));
        } else if (value instanceof Number number) {
            out.append(number.longValue());
        } else if (value instanceof Map<?, ?> map) {
            out.append('{');
            boolean first = true;
            for (Map.Entry<?, ?> entry : map.entrySet()) {
                if (!first) {
                    out.append(',');
                }
                first = false;
                string(out, (String) entry.getKey());
                out.append(':');
                write(out, entry.getValue());
            }
            out.append('}');
        } else if (value instanceof Iterable<?> items) {
            out.append('[');
            boolean first = true;
            for (Object item : items) {
                if (!first) {
                    out.append(',');
                }
                first = false;
                write(out, item);
            }
            out.append(']');
        } else {
            throw new IllegalArgumentException("not serialisable as JSON: " + value.getClass());
        }
    }

    private static void string(StringBuilder out, String value) {
        out.append('"');
        for (int index = 0; index < value.length(); index++) {
            char character = value.charAt(index);
            switch (character) {
                case '"' -> out.append("\\\"");
                case '\\' -> out.append("\\\\");
                case '\n' -> out.append("\\n");
                case '\r' -> out.append("\\r");
                case '\t' -> out.append("\\t");
                case '\b' -> out.append("\\b");
                case '\f' -> out.append("\\f");
                default -> {
                    if (character < 0x20) {
                        out.append(String.format("\\u%04x", (int) character));
                    } else {
                        out.append(character);
                    }
                }
            }
        }
        out.append('"');
    }

    private static final class Parser {
        private final String text;
        private int at;

        private Parser(String text) {
            this.text = text;
        }

        private boolean done() {
            return at >= text.length();
        }

        private void skipSpace() {
            while (at < text.length() && Character.isWhitespace(text.charAt(at))) {
                at++;
            }
        }

        private Object value() {
            skipSpace();
            if (done()) {
                throw new IllegalArgumentException("unexpected end of JSON");
            }
            char character = text.charAt(at);
            return switch (character) {
                case '{' -> object();
                case '[' -> array();
                case '"' -> string();
                case 't' -> literal("true", Boolean.TRUE);
                case 'f' -> literal("false", Boolean.FALSE);
                case 'n' -> literal("null", null);
                default -> number();
            };
        }

        private Object literal(String word, Object value) {
            if (!text.startsWith(word, at)) {
                throw new IllegalArgumentException("unexpected token at " + at);
            }
            at += word.length();
            return value;
        }

        private Map<String, Object> object() {
            Map<String, Object> object = new LinkedHashMap<>();
            at++;
            skipSpace();
            if (peek('}')) {
                at++;
                return object;
            }
            while (true) {
                skipSpace();
                String name = string();
                skipSpace();
                expect(':');
                object.put(name, value());
                skipSpace();
                if (peek(',')) {
                    at++;
                    continue;
                }
                expect('}');
                return object;
            }
        }

        private List<Object> array() {
            List<Object> list = new ArrayList<>();
            at++;
            skipSpace();
            if (peek(']')) {
                at++;
                return list;
            }
            while (true) {
                list.add(value());
                skipSpace();
                if (peek(',')) {
                    at++;
                    continue;
                }
                expect(']');
                return list;
            }
        }

        private String string() {
            expect('"');
            StringBuilder out = new StringBuilder();
            while (true) {
                if (done()) {
                    throw new IllegalArgumentException("unterminated string");
                }
                char character = text.charAt(at++);
                if (character == '"') {
                    return out.toString();
                }
                if (character != '\\') {
                    out.append(character);
                    continue;
                }
                char escape = text.charAt(at++);
                switch (escape) {
                    case '"' -> out.append('"');
                    case '\\' -> out.append('\\');
                    case '/' -> out.append('/');
                    case 'b' -> out.append('\b');
                    case 'f' -> out.append('\f');
                    case 'n' -> out.append('\n');
                    case 'r' -> out.append('\r');
                    case 't' -> out.append('\t');
                    case 'u' -> {
                        out.append((char) Integer.parseInt(text.substring(at, at + 4), 16));
                        at += 4;
                    }
                    default -> throw new IllegalArgumentException("bad escape at " + at);
                }
            }
        }

        private Object number() {
            int start = at;
            if (peek('-')) {
                at++;
            }
            while (!done() && "0123456789.eE+-".indexOf(text.charAt(at)) >= 0) {
                at++;
            }
            String slice = text.substring(start, at);
            if (slice.isEmpty()) {
                throw new IllegalArgumentException("unexpected token at " + start);
            }
            if (slice.indexOf('.') >= 0 || slice.indexOf('e') >= 0 || slice.indexOf('E') >= 0) {
                return Double.parseDouble(slice);
            }
            return Long.parseLong(slice);
        }

        private boolean peek(char character) {
            return !done() && text.charAt(at) == character;
        }

        private void expect(char character) {
            if (!peek(character)) {
                throw new IllegalArgumentException("expected " + character + " at " + at);
            }
            at++;
        }
    }
}
