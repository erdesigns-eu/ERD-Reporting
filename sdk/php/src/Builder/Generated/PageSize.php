<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output PageSize.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/**
 * The page size a label's or a receipt's target fixes. A target is the wire array
 * (`Target::label([...])`): the members are read by their wire names.
 */
final class PageSize
{
    /** Points per millimetre: a label's media is declared in millimetres, a page in points. */
    public const POINTS_PER_MILLIMETRE = 72 / 25.4;

    /** Decimal places a derived page size is rounded to. */
    public const DECIMALS = 3;

    /** How far the engine lets a page sit from its media's size, in points; the rounding stays well inside it. */
    public const ENGINE_TOLERANCE = 0.01;

    /** Hundredths of a point in a point: the unit of the roll catalogue. */
    public const CATALOGUE_UNITS_PER_POINT = 100;

    /** The label languages whose page is the media's size in millimetres, in points. */
    public const MEDIA_SIZED_LANGUAGES = ['zpl', 'tspl', 'epl2', 'cpcl'];

    /** The label languages whose page is a roll's printable rectangle, by the media's `sku`. */
    public const CATALOGUE_LANGUAGES = ['dymo'];

    /** The rolls of the catalogue by sku: the printable rectangle, in hundredths of a point. */
    public const DYMO_MEDIA = [
        '11351' => ['printWidth' => 15072, 'printHeight' => 5448],
        '11352' => ['printWidth' => 6504, 'printHeight' => 14232],
        '11353' => ['printWidth' => 6504, 'printHeight' => 6096],
        '11354' => ['printWidth' => 15624, 'printHeight' => 8136],
        '11355' => ['printWidth' => 4704, 'printHeight' => 12336],
        '11356' => ['printWidth' => 11016, 'printHeight' => 23112],
        '14681' => ['printWidth' => 15720, 'printHeight' => 15336],
        '1744907' => ['printWidth' => 28800, 'printHeight' => 43200],
        '1933081' => ['printWidth' => 7176, 'printHeight' => 23112],
        '1933083' => ['printWidth' => 6504, 'printHeight' => 6048],
        '1933084' => ['printWidth' => 15624, 'printHeight' => 8136],
        '1933085' => ['printWidth' => 4704, 'printHeight' => 15936],
        '1933086' => ['printWidth' => 28800, 'printHeight' => 43200],
        '1933087' => ['printWidth' => 15960, 'printHeight' => 51840],
        '1933088' => ['printWidth' => 15960, 'printHeight' => 26688],
        '2166659' => ['printWidth' => 28416, 'printHeight' => 59520],
        '30252' => ['printWidth' => 7176, 'printHeight' => 23112],
        '30253' => ['printWidth' => 15936, 'printHeight' => 23136],
        '30256' => ['printWidth' => 15960, 'printHeight' => 26688],
        '30258' => ['printWidth' => 14616, 'printHeight' => 17784],
        '30277' => ['printWidth' => 7392, 'printHeight' => 22872],
        '30299' => ['printWidth' => 15072, 'printHeight' => 5448],
        '30320' => ['printWidth' => 7176, 'printHeight' => 23112],
        '30321' => ['printWidth' => 9408, 'printHeight' => 23064],
        '30323' => ['printWidth' => 14592, 'printHeight' => 26616],
        '30324' => ['printWidth' => 14736, 'printHeight' => 17784],
        '30325' => ['printWidth' => 4824, 'printHeight' => 40296],
        '30326' => ['printWidth' => 12360, 'printHeight' => 20040],
        '30327' => ['printWidth' => 5352, 'printHeight' => 22728],
        '30330' => ['printWidth' => 4704, 'printHeight' => 12336],
        '30332' => ['printWidth' => 6504, 'printHeight' => 6048],
        '30333' => ['printWidth' => 6504, 'printHeight' => 6048],
        '30334' => ['printWidth' => 15624, 'printHeight' => 8136],
        '30335' => ['printWidth' => 7008, 'printHeight' => 7680],
        '30336' => ['printWidth' => 6504, 'printHeight' => 14232],
        '30337' => ['printWidth' => 11016, 'printHeight' => 23112],
        '30339' => ['printWidth' => 4704, 'printHeight' => 18240],
        '30345' => ['printWidth' => 4704, 'printHeight' => 15936],
        '30346' => ['printWidth' => 2904, 'printHeight' => 11448],
        '30347' => ['printWidth' => 6504, 'printHeight' => 8736],
        '30348' => ['printWidth' => 5688, 'printHeight' => 6936],
        '30364' => ['printWidth' => 15960, 'printHeight' => 26688],
        '30365' => ['printWidth' => 16128, 'printHeight' => 22080],
        '30370' => ['printWidth' => 13680, 'printHeight' => 14856],
        '30373' => ['printWidth' => 6744, 'printHeight' => 5424],
        '30374' => ['printWidth' => 13248, 'printHeight' => 22080],
        '30376' => ['printWidth' => 6768, 'printHeight' => 11712],
        '30383' => ['printWidth' => 15504, 'printHeight' => 48384],
        '30384' => ['printWidth' => 15960, 'printHeight' => 51984],
        '30387' => ['printWidth' => 15960, 'printHeight' => 73584],
        '30854' => ['printWidth' => 15720, 'printHeight' => 15336],
        '30856' => ['printWidth' => 16128, 'printHeight' => 26040],
        '30857' => ['printWidth' => 15960, 'printHeight' => 26688],
        '30886' => ['printWidth' => 9792, 'printHeight' => 9216],
        '99010' => ['printWidth' => 7176, 'printHeight' => 23112],
        '99012' => ['printWidth' => 9408, 'printHeight' => 23064],
        '99014' => ['printWidth' => 14592, 'printHeight' => 26616],
        '99015' => ['printWidth' => 14736, 'printHeight' => 17784],
        '99017' => ['printWidth' => 3024, 'printHeight' => 12360],
        '99018' => ['printWidth' => 10080, 'printHeight' => 51840],
        '99019' => ['printWidth' => 15960, 'printHeight' => 51840],
        'S0904980' => ['printWidth' => 28800, 'printHeight' => 43200],
    ];

    /** The rolls a receipt prints on, by wire value: the paper's width and the dots its head prints across it. */
    public const RECEIPT_PAPER = [
        '58mm' => ['widthMm' => 58, 'printableDots' => 384],
        '80mm' => ['widthMm' => 80, 'printableDots' => 576],
    ];

    /**
     * @param int|float $millimetres A length in millimetres.
     * @return float The length in points, rounded to 3 decimals (halves round up).
     */
    private static function points(int|float $millimetres): float
    {
        $scale = 10 ** self::DECIMALS;

        return floor($millimetres * self::POINTS_PER_MILLIMETRE * $scale + 0.5) / $scale;
    }

    /**
     * The size every page of a label must have, in points: for a language in MEDIA_SIZED_LANGUAGES the
     * media's positive width and height in millimetres; for a language in CATALOGUE_LANGUAGES the printable
     * rectangle of the roll the media's `sku` names, which is exact and not rounded.
     *
     * @param array<string, mixed> $target The report's target.
     * @return array{width: float, height: float}|null The page size, or null for any other target, for media without a usable size, and for a roll the catalogue does not have.
     */
    public static function labelPageSize(array $target): ?array
    {
        if (($target['kind'] ?? null) !== 'label') {
            return null;
        }
        $language = $target['language'] ?? null;
        $media = $target['media'] ?? null;
        if (!is_string($language) || !is_array($media)) {
            return null;
        }
        if (in_array($language, self::CATALOGUE_LANGUAGES, true)) {
            $sku = $media['sku'] ?? null;
            if (!is_string($sku) || !array_key_exists($sku, self::DYMO_MEDIA)) {
                return null;
            }
            $roll = self::DYMO_MEDIA[$sku];

            return [
                'width' => (float) $roll['printWidth'] / self::CATALOGUE_UNITS_PER_POINT,
                'height' => (float) $roll['printHeight'] / self::CATALOGUE_UNITS_PER_POINT,
            ];
        }
        if (!in_array($language, self::MEDIA_SIZED_LANGUAGES, true)) {
            return null;
        }
        $width = $media['width'] ?? null;
        $height = $media['height'] ?? null;
        if (!(is_int($width) || is_float($width)) || !(is_int($height) || is_float($height)) || !($width > 0) || !($height > 0)) {
            return null;
        }

        return ['width' => self::points($width), 'height' => self::points($height)];
    }

    /**
     * The width every page of a receipt must have, in points: the dots the roll's head prints at the
     * target's density, in millimetres.
     *
     * @param array<string, mixed> $target The report's target.
     * @return float|null The width, or null for any other target and for a roll or density that is not usable.
     */
    public static function receiptPageWidth(array $target): ?float
    {
        if (($target['kind'] ?? null) !== 'receipt') {
            return null;
        }
        $paperWidth = $target['paperWidth'] ?? null;
        $density = $target['density'] ?? null;
        if (!is_string($paperWidth) || !array_key_exists($paperWidth, self::RECEIPT_PAPER)) {
            return null;
        }
        if (!(is_int($density) || is_float($density)) || !is_finite((float) $density) || !($density > 0)) {
            return null;
        }

        return self::points(self::RECEIPT_PAPER[$paperWidth]['printableDots'] / $density);
    }
}
