// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder

/** Length units; the template's unit is the point. */
object Units {
    private const val POINTS_PER_INCH = 72.0
    private const val POINTS_PER_MILLIMETRE = POINTS_PER_INCH / 25.4

    /** Millimetres to points, rounded to a thousandth of a point. */
    fun mm(millimetres: Double): Double = Math.round(millimetres * POINTS_PER_MILLIMETRE * 1000) / 1000.0

    /** Inches to points. */
    fun inch(inches: Double): Double = inches * POINTS_PER_INCH
}
