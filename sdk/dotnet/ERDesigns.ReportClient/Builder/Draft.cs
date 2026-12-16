namespace ERDesigns.ReportClient.Builder;

/// <summary>An immutable draft of one block (page, band or element).</summary>
public interface IDraft
{
    /// <summary>The block name: <c>page</c>, <c>band</c> or <c>element</c>.</summary>
    string Block { get; }

    /// <summary>The discriminating <c>kind</c> wire value, or <c>null</c> for a block with none.</summary>
    string? Kind { get; }

    /// <summary>The members the author wrote, in the order they were first written, by wire name.</summary>
    IReadOnlyList<KeyValuePair<string, object?>> Members { get; }

    /// <summary>One member's value.</summary>
    /// <param name="key">The wire name.</param>
    /// <returns>The value, or <c>null</c> when the member was not written.</returns>
    object? Get(string key);
}

/// <summary>Where a block holds child blocks: a list member and which block its items are.</summary>
/// <param name="Member">The wire name of the list member.</param>
/// <param name="Child">The block the items are: <c>page</c>, <c>band</c> or <c>element</c>.</param>
public sealed record BlockChild(string Member, string Child);

/// <summary>What the report definition needs to know about one block, as the generated table states it.</summary>
/// <param name="IdPrefix">The identifier prefix: a literal, or <c>kind</c> for "the node's own kind".</param>
/// <param name="Children">The members holding child blocks.</param>
public sealed record BlockInfo(string IdPrefix, IReadOnlyList<BlockChild> Children);

/// <summary>
/// The root of every generated draft: an immutable record of the members written so far. The
/// generated subclasses add one <c>With&lt;Member&gt;</c> setter per property; each returns a new
/// draft and leaves this one unchanged.
/// </summary>
/// <typeparam name="TSelf">The generated draft class.</typeparam>
public abstract class Draft<TSelf> : IDraft, ISizedDraft
    where TSelf : Draft<TSelf>
{
    private readonly KeyValuePair<string, object?>[] _members;
    private readonly IReadOnlySet<string> _allowed;

    /// <summary>Starts a draft.</summary>
    /// <param name="block">The block name.</param>
    /// <param name="kind">The discriminant, when the block has one.</param>
    /// <param name="members">The members written so far.</param>
    /// <param name="allowed">The members a setter may write, by wire name.</param>
    protected Draft(string block, string? kind, IReadOnlyList<KeyValuePair<string, object?>> members, IReadOnlySet<string> allowed)
    {
        Block = block;
        Kind = kind;
        _members = members.ToArray();
        _allowed = allowed;
    }

    /// <inheritdoc/>
    public string Block { get; }

    /// <summary>How this draft's size is decided; every setter carries it to the copy it returns.</summary>
    internal PageSizing Sizing { get; private set; } = PageSizing.Stated;

    /// <inheritdoc/>
    PageSizing ISizedDraft.Sizing => Sizing;

    /// <inheritdoc/>
    public string? Kind { get; }

    /// <inheritdoc/>
    public IReadOnlyList<KeyValuePair<string, object?>> Members => _members;

    /// <inheritdoc/>
    public object? Get(string key)
    {
        foreach (var member in _members)
        {
            if (member.Key == key)
            {
                return member.Value;
            }
        }

        return null;
    }

    /// <summary>A draft of the same class over other members.</summary>
    /// <param name="members">The members.</param>
    /// <returns>The new draft.</returns>
    protected abstract TSelf Create(IReadOnlyList<KeyValuePair<string, object?>> members);

    /// <summary>A copy of this draft with one member written or replaced.</summary>
    /// <param name="key">The wire name; a name this draft has no setter for throws.</param>
    /// <param name="value">The new value, never <c>null</c>. Lists and JSON objects are copied.</param>
    /// <returns>The new draft; this one is unchanged.</returns>
    protected TSelf Set(string key, object value)
    {
        if (!_allowed.Contains(key))
        {
            throw new ArgumentException($"a {Block}{(Kind is null ? "" : $" of kind {Kind}")} has no member \"{key}\"", nameof(key));
        }

        ArgumentNullException.ThrowIfNull(value);
        var next = new List<KeyValuePair<string, object?>>(_members.Length + 1);
        var replaced = false;
        foreach (var member in _members)
        {
            if (member.Key == key)
            {
                next.Add(new(key, Freeze(value)));
                replaced = true;
            }
            else
            {
                next.Add(member);
            }
        }

        if (!replaced)
        {
            next.Add(new(key, Freeze(value)));
        }

        var copy = Create(next);
        copy.Sizing = Sizing;

        return copy;
    }

    /// <summary>A copy of this draft whose size is decided as given.</summary>
    /// <param name="sizing">How the size is decided.</param>
    /// <returns>The new draft; this one is unchanged.</returns>
    internal TSelf AsSized(PageSizing sizing)
    {
        var copy = Create(_members);
        copy.Sizing = sizing;

        return copy;
    }

    /// <summary>Writes <c>text</c> and <c>expression</c>; see <see cref="DraftBinding.Bind{TDraft}"/>.</summary>
    /// <param name="expression">The expression.</param>
    /// <param name="preview">The design-time text.</param>
    /// <returns>The new draft.</returns>
    internal TSelf SetBinding(string expression, string preview) => Set("text", preview).Set("expression", expression);

    private static object? Freeze(object? value) => value switch
    {
        null => null,
        System.Text.Json.Nodes.JsonNode node => node.DeepClone(),
        string => value,
        System.Collections.IEnumerable list => list.Cast<object?>().Select(Freeze).ToArray(),
        _ => value,
    };
}
