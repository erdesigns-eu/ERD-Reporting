using System.Collections;
using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient.Builder;

/// <summary>A plain object of the template (a frame, a margin, a column): it lists its members for the wire.</summary>
public interface IWireObject
{
    /// <summary>The members to write, in model order, by wire name. Members that are not set are absent.</summary>
    /// <returns>Each member that is set, with its fixed members.</returns>
    IEnumerable<KeyValuePair<string, object?>> Members();
}

/// <summary>Turns builder values into the JSON the engine reads.</summary>
public static class WireJson
{
    /// <summary>Converts one member value.</summary>
    /// <param name="value">A string, a number, a bool, a vocabulary enum, a <see cref="JsonNode"/>, a plain object or a list of those.</param>
    /// <returns>The JSON node; <c>null</c> for <c>null</c>.</returns>
    /// <exception cref="NotSupportedException">The value has a type the template cannot carry (a block draft outside a block list, say).</exception>
    /// <exception cref="ArgumentException">A number is not finite.</exception>
    public static JsonNode? Of(object? value)
    {
        switch (value)
        {
            case null:
                return null;
            case string text:
                return JsonValue.Create(text);
            case bool flag:
                return JsonValue.Create(flag);
            case int or long or short or byte or sbyte or ushort or uint:
                return JsonValue.Create(Convert.ToInt64(value, System.Globalization.CultureInfo.InvariantCulture));
            case ulong big:
                return JsonValue.Create(big);
            case double or float:
                {
                    var number = Convert.ToDouble(value, System.Globalization.CultureInfo.InvariantCulture);
                    if (!double.IsFinite(number))
                    {
                        throw new ArgumentException("a template number must be finite");
                    }

                    return JsonValue.Create(number);
                }

            case Enum vocabulary:
                return JsonValue.Create(Vocabularies.WireOf(vocabulary));
            case JsonNode node:
                return node.DeepClone();
            case IWireObject plain:
                return Object(plain.Members());
            case IEnumerable list:
                {
                    var array = new JsonArray();
                    foreach (var item in list)
                    {
                        array.Add(Of(item));
                    }

                    return array;
                }

            default:
                throw new NotSupportedException($"a {value.GetType().Name} cannot be written into a report template");
        }
    }

    /// <summary>Writes members into an object, skipping <c>null</c> ones.</summary>
    /// <param name="members">The members, by wire name.</param>
    /// <returns>The object.</returns>
    public static JsonObject Object(IEnumerable<KeyValuePair<string, object?>> members)
    {
        var result = new JsonObject();
        foreach (var (key, value) in members)
        {
            if (value is not null)
            {
                result[key] = Of(value);
            }
        }

        return result;
    }
}
