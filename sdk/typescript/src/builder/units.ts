/** Points in an inch. */
const POINTS_PER_INCH = 72;
/** Points in a millimetre. */
const POINTS_PER_MILLIMETRE = POINTS_PER_INCH / 25.4;

/**
 * Millimetres to points, rounded to a thousandth of a point.
 *
 * @param millimetres Length in millimetres.
 * @returns Length in points, the template's unit.
 */
export function mm(millimetres: number): number {
  return Math.round(millimetres * POINTS_PER_MILLIMETRE * 1000) / 1000;
}

/**
 * Inches to points.
 *
 * @param inches Length in inches.
 * @returns Length in points, the template's unit.
 */
export function inch(inches: number): number {
  return inches * POINTS_PER_INCH;
}
