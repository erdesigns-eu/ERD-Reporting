<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/**
 * JSON text with every number spelled as ECMAScript's `Number::toString` spells it.
 *
 * `json_encode` writes `1.0e-5` and `1.0e+20` (and `288.0`) where JavaScript, Go, Java and Kotlin
 * write `0.00001`, `100000000000000000000` and `288`. A template or request body must read the
 * same in every SDK, so every document this package writes goes through {@see WireJson::encode}.
 */
final class WireJson
{
    private function __construct()
    {
    }

    /**
     * Spells a finite float the way `Number.prototype.toString` does: no `.0` on an integral value,
     * plain digits from `1e-6` up to (not including) `1e21`, an exponent as `1e-7` or `1.5e+300`
     * otherwise, and the shortest digits that read back as the same double. Negative zero is `0`.
     *
     * The shortest digits are found by `sprintf('%e')` at growing precision until the text reads
     * back as the same double, so the result does not depend on the `precision` or
     * `serialize_precision` ini settings.
     *
     * @param float $value A finite number.
     * @return string The ECMAScript spelling.
     *
     * @throws \JsonException The number is NaN or infinite.
     */
    public static function number(float $value): string
    {
        if (!is_finite($value)) {
            throw new \JsonException('Inf and NaN cannot be JSON encoded');
        }
        if ($value == 0.0) {
            return '0';
        }
        $magnitude = abs($value);
        $parts = null;
        for ($decimals = 0; $decimals <= 16; $decimals++) {
            $text = sprintf('%.' . $decimals . 'e', $magnitude);
            if ((float) $text === $magnitude) {
                $parts = $text;
                break;
            }
        }
        if ($parts === null || preg_match('/^(\d)(?:\.(\d+))?e([+-]\d+)$/', $parts, $match) !== 1) {
            throw new \LogicException('no shortest round-trip digits for ' . $magnitude);
        }
        $digits = rtrim($match[1] . ($match[2] ?? ''), '0');
        if ($digits === '') {
            $digits = '0';
        }
        $count = strlen($digits);
        $point = 1 + (int) $match[3];
        $text = $value < 0 ? '-' : '';
        if ($count <= $point && $point <= 21) {
            $text .= $digits . str_repeat('0', $point - $count);
        } elseif (0 < $point && $point <= 21) {
            $text .= substr($digits, 0, $point) . '.' . substr($digits, $point);
        } elseif (-6 < $point && $point <= 0) {
            $text .= '0.' . str_repeat('0', -$point) . $digits;
        } else {
            $exponent = $point - 1;
            $text .= $digits[0] . ($count > 1 ? '.' . substr($digits, 1) : '');
            $text .= 'e' . ($exponent < 0 ? '-' : '+') . abs($exponent);
        }

        return $text;
    }

    /**
     * Writes compact JSON with {@see WireJson::number} spelling every float.
     *
     * Strings go through `json_encode` with the given flags. A list array is a JSON array and any
     * other array, and a `stdClass`, an object (an empty array is `[]`); a `JsonSerializable` is
     * written as its `jsonSerialize()` result and a backed enum as its value.
     *
     * @param mixed $value The document.
     * @param int $flags `JSON_UNESCAPED_SLASHES` and `JSON_UNESCAPED_UNICODE` apply to strings; others are ignored.
     * @return string The JSON text.
     *
     * @throws \JsonException A float that is not finite, a string that is not UTF-8, or a value of a type JSON cannot carry.
     */
    public static function encode(mixed $value, int $flags = JSON_UNESCAPED_SLASHES): string
    {
        $out = '';
        self::write($out, $value, ($flags & (JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)) | JSON_THROW_ON_ERROR);

        return $out;
    }

    private static function write(string &$out, mixed $value, int $flags): void
    {
        if ($value === null) {
            $out .= 'null';
        } elseif (is_bool($value)) {
            $out .= $value ? 'true' : 'false';
        } elseif (is_int($value)) {
            $out .= (string) $value;
        } elseif (is_float($value)) {
            $out .= self::number($value);
        } elseif (is_string($value)) {
            $out .= json_encode($value, $flags);
        } elseif ($value instanceof \JsonSerializable) {
            self::write($out, $value->jsonSerialize(), $flags);
        } elseif ($value instanceof \BackedEnum) {
            self::write($out, $value->value, $flags);
        } elseif (is_array($value) && array_is_list($value)) {
            $out .= '[';
            foreach ($value as $index => $item) {
                if ($index > 0) {
                    $out .= ',';
                }
                self::write($out, $item, $flags);
            }
            $out .= ']';
        } elseif (is_array($value) || $value instanceof \stdClass) {
            $out .= '{';
            $first = true;
            foreach ((array) $value as $key => $item) {
                if (!$first) {
                    $out .= ',';
                }
                $first = false;
                $out .= json_encode((string) $key, $flags) . ':';
                self::write($out, $item, $flags);
            }
            $out .= '}';
        } else {
            throw new \JsonException('a ' . get_debug_type($value) . ' cannot be JSON encoded');
        }
    }
}
