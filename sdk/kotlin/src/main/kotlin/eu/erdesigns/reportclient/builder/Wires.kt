// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder

/**
 * Conversions between the typed model and the JSON values the template document is made of. The
 * generated classes call these; nothing here knows a member name.
 */
object Wires {
    /** Integral doubles below this magnitude are written as integers (`80.0` becomes `80`). */
    private const val EXACT_INTEGER_LIMIT = 9.007199254740992E15

    /** Writes a member into a wire object, skipping `null` (an unset optional member). */
    fun put(target: MutableMap<String, Any?>, key: String, value: Any?) {
        if (value != null) {
            target[key] = value(value)
        }
    }

    /**
     * Converts one model value to its JSON form: a [Wire] to an object, a [WireValue] to its string, a
     * list or map to a copy of converted members, an integral number to an integer.
     *
     * @throws IllegalArgumentException when the value is not a JSON value, or a number is not finite.
     */
    fun value(value: Any): Any = when (value) {
        is Wire -> value.toWire()
        is WireValue -> value.wire
        is String, is Boolean -> value
        is Double -> number(value)
        is Float -> number(value.toDouble())
        is Number -> value.toLong()
        is Map<*, *> -> {
            val copy = LinkedHashMap<String, Any?>()
            for ((name, member) in value) {
                if (member != null) {
                    copy[name as String] = value(member)
                }
            }
            copy
        }

        is Iterable<*> -> value.map { item -> value(requireNotNull(item) { "a list holds no null item" }) }
        else -> throw IllegalArgumentException("not a template value: " + value.javaClass.name)
    }

    private fun number(value: Double): Any {
        require(!value.isNaN() && !value.isInfinite()) { "a template number must be finite: $value" }
        return if (value == Math.rint(value) && Math.abs(value) < EXACT_INTEGER_LIMIT) value.toLong() else value
    }

    /** Makes a JSON value read-only all the way down. */
    fun freeze(value: Any?): Any? = when (value) {
        is Map<*, *> -> java.util.Collections.unmodifiableMap(LinkedHashMap<String, Any?>().also { copy ->
            for ((name, member) in value) {
                copy[name as String] = freeze(member)
            }
        })

        is List<*> -> java.util.Collections.unmodifiableList(value.map { freeze(it) })
        else -> value
    }
}
