// SPDX-License-Identifier: Apache-2.0

package builder

import "math"

const (
	pointsPerInch       = 72.0
	pointsPerMillimetre = pointsPerInch / 25.4
)

// Mm converts millimetres to points, rounded to a thousandth of a point.
//
// The rounding is half-up (floor(x+0.5)), the same as the TypeScript builder's Math.round.
func Mm(millimetres float64) float64 {
	return math.Floor(millimetres*pointsPerMillimetre*1000+0.5) / 1000
}

// Inch converts inches to points.
func Inch(inches float64) float64 {
	return inches * pointsPerInch
}
