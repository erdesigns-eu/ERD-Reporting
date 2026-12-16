// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

/** Length units; the template's unit is the point. */
public final class Units {
    /** Points in an inch. */
    private static final double POINTS_PER_INCH = 72;
    /** Points in a millimetre. */
    private static final double POINTS_PER_MILLIMETRE = POINTS_PER_INCH / 25.4;

    private Units() {
    }

    /**
     * Millimetres to points, rounded to a thousandth of a point.
     *
     * @param millimetres Length in millimetres.
     * @return Length in points.
     */
    public static double mm(double millimetres) {
        return Math.round(millimetres * POINTS_PER_MILLIMETRE * 1000) / 1000.0;
    }

    /**
     * Inches to points.
     *
     * @param inches Length in inches.
     * @return Length in points.
     */
    public static double inch(double inches) {
        return inches * POINTS_PER_INCH;
    }
}
