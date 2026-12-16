<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/CrossTabGroupInterval.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of CrossTabGroupInterval. */
enum CrossTabGroupInterval: string
{
    /** Unique values. */
    case Default = 'default';

    /** The date part of an instant. */
    case Date = 'date';

    /** Day of the month, 1 to 31. */
    case DateDay = 'dateDay';

    /** Day of the week, named in the effective locale. */
    case DateDayOfWeek = 'dateDayOfWeek';

    /** Day of the year, 1 to 366. */
    case DateDayOfYear = 'dateDayOfYear';

    /** Week of the month, 1 to 6. */
    case DateWeekOfMonth = 'dateWeekOfMonth';

    /** Week of the year, 1 to 53. */
    case DateWeekOfYear = 'dateWeekOfYear';

    /** Month, named in the effective locale. */
    case DateMonth = 'dateMonth';

    /** Quarter, 1 to 4. */
    case DateQuarter = 'dateQuarter';

    /** Year. */
    case DateYear = 'dateYear';

    /** Full years elapsed up to the print instant, in groups of groupIntervalRange. */
    case YearAge = 'yearAge';

    /** Full months elapsed up to the print instant, in groups of groupIntervalRange. */
    case MonthAge = 'monthAge';

    /** Full weeks elapsed up to the print instant, in groups of groupIntervalRange. */
    case WeekAge = 'weekAge';

    /** Full days elapsed up to the print instant, in groups of groupIntervalRange. */
    case DayAge = 'dayAge';

    /** The first character of the value. */
    case Alphabetical = 'alphabetical';

    /** Intervals of groupIntervalRange. */
    case Numeric = 'numeric';

    /** Hour of the day, whatever the date. */
    case Hour = 'hour';

    /** Minute of the hour, whatever the date. */
    case Minute = 'minute';

    /** Second of the minute, whatever the date. */
    case Second = 'second';

    /** Month and year. */
    case DateMonthYear = 'dateMonthYear';

    /** Quarter and year. */
    case DateQuarterYear = 'dateQuarterYear';

    /** The date with the hour. */
    case DateHour = 'dateHour';
}
