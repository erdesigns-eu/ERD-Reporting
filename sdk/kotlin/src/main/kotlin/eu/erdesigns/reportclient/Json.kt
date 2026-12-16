// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

/**
 * The smallest JSON reader and writer that keeps the manifest byte-exact with the other clients:
 * members keep their insertion order, unicode and slashes stay as they are, and a number written
 * as an integer stays an integer.
 */
object Json {
    /** An ordered object from alternating names and values. */
    fun obj(vararg pairs: Any?): MutableMap<String, Any?> {
        require(pairs.size % 2 == 0) { "an object needs name/value pairs" }
        val objectValue = LinkedHashMap<String, Any?>()
        var index = 0
        while (index < pairs.size) {
            objectValue[pairs[index] as String] = pairs[index + 1]
            index += 2
        }
        return objectValue
    }

    fun arr(vararg items: Any?): MutableList<Any?> = items.toMutableList()

    @Suppress("UNCHECKED_CAST")
    fun asObject(value: Any?): MutableMap<String, Any?>? {
        if (value !is Map<*, *>) {
            return null
        }
        if (value is MutableMap<*, *>) {
            return value as MutableMap<String, Any?>
        }
        val copied = LinkedHashMap<String, Any?>()
        for ((name, member) in value) {
            copied[name as String] = member
        }
        return copied
    }

    @Suppress("UNCHECKED_CAST")
    fun asArray(value: Any?): List<Any?>? = value as? List<Any?>

    fun asString(value: Any?): String? = value as? String

    fun asInt(value: Any?): Int? = (value as? Number)?.toInt()

    fun asBoolean(value: Any?, fallback: Boolean): Boolean = value as? Boolean ?: fallback

    /** A member of an object, or null when the object or the member is missing. */
    fun get(objectValue: Map<String, Any?>?, member: String): Any? = objectValue?.get(member)

    fun parse(text: String): Any? {
        val parser = Parser(text)
        val value = parser.value()
        parser.skipSpace()
        if (!parser.done()) {
            throw IllegalArgumentException("trailing content at " + parser.at)
        }
        return value
    }

    fun write(value: Any?): String {
        val out = StringBuilder()
        write(out, value)
        return out.toString()
    }

    /**
     * Spells a floating-point number the way ECMAScript's `Number::toString` does, so a number reads the same in every
     * SDK's JSON text: no `.0` on an integral value (`288`, not `288.0`), plain digits from `1e-6` up to `1e21`
     * (the JVM's `Double.toString` switches to an exponent at `1e7`), and the shortest digits that read back as the
     * same value, which `Double.toString` already yields.
     *
     * @param shortest the text of `Double.toString` or `Float.toString`: a finite number, `NaN` or `Infinity`
     * @return the ECMAScript spelling; a non-finite number is returned unchanged
     */
    internal fun number(shortest: String): String {
        if (shortest.endsWith("N") || shortest.endsWith("y")) {
            return shortest
        }
        val negative = shortest.startsWith("-")
        val magnitude = java.math.BigDecimal(if (negative) shortest.substring(1) else shortest)
        if (magnitude.signum() == 0) {
            return "0"
        }
        val trimmed = magnitude.stripTrailingZeros()
        val digits = trimmed.unscaledValue().toString()
        val count = digits.length
        val point = count - trimmed.scale()
        val text = StringBuilder(if (negative) "-" else "")
        if (point in count..21) {
            text.append(digits).append("0".repeat(point - count))
        } else if (point in 1..21) {
            text.append(digits, 0, point).append('.').append(digits, point, count)
        } else if (point in -5..0) {
            text.append("0.").append("0".repeat(-point)).append(digits)
        } else {
            val exponent = point - 1
            text.append(digits[0])
            if (count > 1) {
                text.append('.').append(digits, 1, count)
            }
            text.append('e').append(if (exponent < 0) '-' else '+').append(Math.abs(exponent))
        }

        return text.toString()
    }

    private fun write(out: StringBuilder, value: Any?) {
        when (value) {
            null -> out.append("null")
            is String -> string(out, value)
            is Boolean -> out.append(if (value) "true" else "false")
            is Double -> out.append(number(value.toString()))
            is Float -> out.append(number(value.toString()))
            is Number -> out.append(value.toLong())
            is Map<*, *> -> {
                out.append('{')
                var first = true
                for ((name, member) in value) {
                    if (!first) {
                        out.append(',')
                    }
                    first = false
                    string(out, name as String)
                    out.append(':')
                    write(out, member)
                }
                out.append('}')
            }

            is Iterable<*> -> {
                out.append('[')
                var first = true
                for (item in value) {
                    if (!first) {
                        out.append(',')
                    }
                    first = false
                    write(out, item)
                }
                out.append(']')
            }

            else -> throw IllegalArgumentException("not serialisable as JSON: " + value.javaClass)
        }
    }

    private fun string(out: StringBuilder, value: String) {
        out.append('"')
        for (character in value) {
            when (character) {
                '"' -> out.append("\\\"")
                '\\' -> out.append("\\\\")
                '\n' -> out.append("\\n")
                '\r' -> out.append("\\r")
                '\t' -> out.append("\\t")
                '\b' -> out.append("\\b")
                '\u000C' -> out.append("\\f")
                else -> {
                    if (character.code < 0x20) {
                        out.append("\\u")
                        out.append(Integer.toHexString(character.code).padStart(4, '0'))
                    } else {
                        out.append(character)
                    }
                }
            }
        }
        out.append('"')
    }

    private class Parser(private val text: String) {
        var at = 0
            private set

        fun done(): Boolean = at >= text.length

        fun skipSpace() {
            while (at < text.length && text[at].isWhitespace()) {
                at++
            }
        }

        fun value(): Any? {
            skipSpace()
            if (done()) {
                throw IllegalArgumentException("unexpected end of JSON")
            }
            return when (text[at]) {
                '{' -> objectValue()
                '[' -> array()
                '"' -> string()
                't' -> literal("true", true)
                'f' -> literal("false", false)
                'n' -> literal("null", null)
                else -> number()
            }
        }

        private fun literal(word: String, value: Any?): Any? {
            if (!text.startsWith(word, at)) {
                throw IllegalArgumentException("unexpected token at $at")
            }
            at += word.length
            return value
        }

        private fun objectValue(): MutableMap<String, Any?> {
            val objectValue = LinkedHashMap<String, Any?>()
            at++
            skipSpace()
            if (peek('}')) {
                at++
                return objectValue
            }
            while (true) {
                skipSpace()
                val name = string()
                skipSpace()
                expect(':')
                objectValue[name] = value()
                skipSpace()
                if (peek(',')) {
                    at++
                    continue
                }
                expect('}')
                return objectValue
            }
        }

        private fun array(): MutableList<Any?> {
            val list = ArrayList<Any?>()
            at++
            skipSpace()
            if (peek(']')) {
                at++
                return list
            }
            while (true) {
                list.add(value())
                skipSpace()
                if (peek(',')) {
                    at++
                    continue
                }
                expect(']')
                return list
            }
        }

        private fun string(): String {
            expect('"')
            val out = StringBuilder()
            while (true) {
                if (done()) {
                    throw IllegalArgumentException("unterminated string")
                }
                val character = text[at++]
                if (character == '"') {
                    return out.toString()
                }
                if (character != '\\') {
                    out.append(character)
                    continue
                }
                if (done()) {
                    throw IllegalArgumentException("unterminated escape")
                }
                when (val escape = text[at++]) {
                    '"' -> out.append('"')
                    '\\' -> out.append('\\')
                    '/' -> out.append('/')
                    'b' -> out.append('\b')
                    'f' -> out.append('\u000C')
                    'n' -> out.append('\n')
                    'r' -> out.append('\r')
                    't' -> out.append('\t')
                    'u' -> {
                        if (at + 4 > text.length) {
                            throw IllegalArgumentException("bad unicode escape at $at")
                        }
                        out.append(text.substring(at, at + 4).toInt(16).toChar())
                        at += 4
                    }

                    else -> throw IllegalArgumentException("bad escape at $at: $escape")
                }
            }
        }

        private fun number(): Any {
            val start = at
            if (peek('-')) {
                at++
            }
            while (!done() && "0123456789.eE+-".indexOf(text[at]) >= 0) {
                at++
            }
            val slice = text.substring(start, at)
            if (slice.isEmpty()) {
                throw IllegalArgumentException("unexpected token at $start")
            }
            return if (slice.contains('.') || slice.contains('e') || slice.contains('E')) {
                slice.toDouble()
            } else {
                slice.toLong()
            }
        }

        private fun peek(character: Char): Boolean = !done() && text[at] == character

        private fun expect(character: Char) {
            if (!peek(character)) {
                throw IllegalArgumentException("expected $character at $at")
            }
            at++
        }
    }
}
