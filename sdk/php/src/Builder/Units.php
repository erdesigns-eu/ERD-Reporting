<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder;

/** Length units for the template, whose unit is the point. */
final class Units
{
    /** Points in an inch. */
    private const POINTS_PER_INCH = 72;

    /**
     * Millimetres to points, rounded to a thousandth of a point.
     *
     * @param int|float $millimetres Length in millimetres.
     * @return float Length in points.
     */
    public static function mm(int|float $millimetres): float
    {
        return round($millimetres * self::POINTS_PER_INCH / 25.4 * 1000) / 1000;
    }

    /**
     * Inches to points.
     *
     * @param int|float $inches Length in inches.
     * @return int|float Length in points.
     */
    public static function inch(int|float $inches): int|float
    {
        return $inches * self::POINTS_PER_INCH;
    }
}
