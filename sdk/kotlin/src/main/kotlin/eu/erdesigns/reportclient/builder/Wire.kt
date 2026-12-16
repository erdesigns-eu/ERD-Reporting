// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder

/** A vocabulary constant: it knows the value the template document writes for it. */
interface WireValue {
    /** The value as the template document writes it. */
    val wire: String
}

/** A model value that is written into the template document as a JSON object. */
interface Wire {
    /** The members as the template document writes them: a new ordered map the caller may modify. */
    fun toWire(): Map<String, Any?>
}

/**
 * Where one block (page, band, element) holds other blocks, as the generated `Tables` state it.
 *
 * @property idPrefix The identifier prefix: a literal, or `"kind"` for "the node's own kind".
 * @property children The members holding child blocks, and which block each child is.
 */
data class BlockInfo(val idPrefix: String, val children: List<Child>) {
    /**
     * One member that holds child blocks.
     *
     * @property member The wire name of the list member.
     * @property child The block the list's items are (`page`, `band` or `element`).
     */
    data class Child(val member: String, val child: String)
}
