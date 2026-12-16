// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

/**
 * `exportOptions.facturX`: the Factur-X (CII) profile and the BT-11 project name. A null member
 * is not sent, so the engine's default stays in force.
 *
 * @property ciiProfile `"facturx"` (the default) or `"cend16b"`.
 * @property projectName A literal, not an expression; non-empty.
 */
data class FacturXOptions(val ciiProfile: String? = null, val projectName: String? = null) {
    internal fun toMap(): Map<String, Any?> = linkedMapOf<String, Any?>().also {
        ciiProfile?.let { value -> it["ciiProfile"] = value }
        projectName?.let { value -> it["projectName"] = value }
    }
}

/**
 * `exportOptions.tabular`: the table to export and how csv, tsv and json write it. A null member
 * is not sent; which members apply to which format is the service's rule.
 *
 * @property table Element id of the `table` to export.
 * @property lineEnding `"crlf"` or `"lf"`.
 * @property quote `"minimal"` or `"all"`.
 */
data class TabularOptions(
    val table: String? = null,
    val header: Boolean? = null,
    val totals: Boolean? = null,
    val nullText: String? = null,
    val lineEnding: String? = null,
    val quote: String? = null,
    val bom: Boolean? = null,
    val formulaGuard: Boolean? = null,
    val typedValues: Boolean? = null,
    val pretty: Boolean? = null,
) {
    internal fun toMap(): Map<String, Any?> = linkedMapOf<String, Any?>().also {
        table?.let { value -> it["table"] = value }
        header?.let { value -> it["header"] = value }
        totals?.let { value -> it["totals"] = value }
        nullText?.let { value -> it["nullText"] = value }
        lineEnding?.let { value -> it["lineEnding"] = value }
        quote?.let { value -> it["quote"] = value }
        bom?.let { value -> it["bom"] = value }
        formulaGuard?.let { value -> it["formulaGuard"] = value }
        typedValues?.let { value -> it["typedValues"] = value }
        pretty?.let { value -> it["pretty"] = value }
    }
}
