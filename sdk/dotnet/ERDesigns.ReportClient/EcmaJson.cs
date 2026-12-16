using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient;

/// <summary>
/// JSON text with every number spelled as ECMAScript's <c>Number::toString</c> spells it.
/// <c>System.Text.Json</c> writes <c>1E-05</c> and <c>1E+20</c> where JavaScript, Go, Java and Kotlin write
/// <c>0.00001</c> and <c>100000000000000000000</c>. A template or request body must read the same in every SDK,
/// so every document this package writes goes through <see cref="Serialize"/>.
/// </summary>
public static class EcmaJson
{
    /// <summary>
    /// Spells a finite double the way <c>Number.prototype.toString</c> does: no <c>.0</c> on an integral value,
    /// plain digits from <c>1e-6</c> up to (not including) <c>1e21</c>, an exponent as <c>1e-7</c> or
    /// <c>1.5e+300</c> otherwise, and the shortest digits that read back as the same double (the round-trip
    /// <c>"R"</c> text). Negative zero is <c>0</c>.
    /// </summary>
    /// <param name="value">A finite number.</param>
    /// <returns>The ECMAScript spelling.</returns>
    /// <exception cref="ArgumentException">The number is NaN or infinite.</exception>
    public static string Number(double value)
    {
        if (!double.IsFinite(value))
        {
            throw new ArgumentException("a JSON number must be finite");
        }

        if (value == 0)
        {
            return "0";
        }

        var text = Math.Abs(value).ToString("R", CultureInfo.InvariantCulture);
        var exponentAt = text.IndexOfAny(new[] { 'E', 'e' });
        var mantissa = exponentAt < 0 ? text : text[..exponentAt];
        var exponent = exponentAt < 0 ? 0 : int.Parse(text[(exponentAt + 1)..], NumberStyles.AllowLeadingSign, CultureInfo.InvariantCulture);
        var dot = mantissa.IndexOf('.');
        var integerPart = dot < 0 ? mantissa : mantissa[..dot];
        var digits = integerPart + (dot < 0 ? string.Empty : mantissa[(dot + 1)..]);
        var point = integerPart.Length + exponent;
        var leading = digits.Length - digits.TrimStart('0').Length;
        digits = digits[leading..];
        point -= leading;
        digits = digits.TrimEnd('0');
        var count = digits.Length;
        var result = new StringBuilder(value < 0 ? "-" : string.Empty);
        if (count <= point && point <= 21)
        {
            result.Append(digits).Append('0', point - count);
        }
        else if (0 < point && point <= 21)
        {
            result.Append(digits, 0, point).Append('.').Append(digits, point, count - point);
        }
        else if (-6 < point && point <= 0)
        {
            result.Append("0.").Append('0', -point).Append(digits);
        }
        else
        {
            var shown = point - 1;
            result.Append(digits[0]);
            if (count > 1)
            {
                result.Append('.').Append(digits, 1, count - 1);
            }

            result.Append('e').Append(shown < 0 ? '-' : '+').Append(Math.Abs(shown).ToString(CultureInfo.InvariantCulture));
        }

        return result.ToString();
    }

    /// <summary>Writes a node as compact JSON with <see cref="Number"/> spelling every floating-point number.</summary>
    /// <param name="node">The document; <c>null</c> is written as <c>null</c>.</param>
    /// <param name="options">The encoder for strings; <c>null</c> for the default one.</param>
    /// <returns>The JSON text.</returns>
    /// <exception cref="ArgumentException">A number is not finite.</exception>
    public static string Serialize(JsonNode? node, JsonSerializerOptions? options = null)
    {
        using var stream = new MemoryStream();
        using (var writer = new Utf8JsonWriter(stream, new JsonWriterOptions { Encoder = options?.Encoder, Indented = false }))
        {
            Write(writer, node, options);
        }

        return Encoding.UTF8.GetString(stream.ToArray());
    }

    private static void Write(Utf8JsonWriter writer, JsonNode? node, JsonSerializerOptions? options)
    {
        switch (node)
        {
            case null:
                writer.WriteNullValue();
                break;
            case JsonObject members:
                writer.WriteStartObject();
                foreach (var (key, item) in members)
                {
                    writer.WritePropertyName(key);
                    Write(writer, item, options);
                }

                writer.WriteEndObject();
                break;
            case JsonArray items:
                writer.WriteStartArray();
                foreach (var item in items)
                {
                    Write(writer, item, options);
                }

                writer.WriteEndArray();
                break;
            case JsonValue value when TryNumber(value, out var text):
                writer.WriteRawValue(text, skipInputValidation: true);
                break;
            default:
                node.WriteTo(writer, options);
                break;
        }
    }

    private static bool TryNumber(JsonValue value, out string text)
    {
        text = string.Empty;
        if (value.TryGetValue<JsonElement>(out var element))
        {
            if (element.ValueKind != JsonValueKind.Number)
            {
                return false;
            }

            if (element.TryGetInt64(out var whole))
            {
                text = whole.ToString(CultureInfo.InvariantCulture);
            }
            else
            {
                var real = element.GetDouble();
                text = double.IsFinite(real) ? Number(real) : element.GetRawText();
            }

            return true;
        }

        if (value.TryGetValue<double>(out var number))
        {
            text = Number(number);
        }
        else if (value.TryGetValue<float>(out var single))
        {
            text = Number(Convert.ToDouble(single.ToString("R", CultureInfo.InvariantCulture), CultureInfo.InvariantCulture));
        }
        else
        {
            return false;
        }

        return true;
    }
}
