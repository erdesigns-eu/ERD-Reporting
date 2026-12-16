using System.Text.Json.Nodes;

namespace ERDesigns.ReportClient.Builder;

/// <summary>A built template: the wire document, as the JSON a render request's <c>template</c> carries.</summary>
public sealed class BuiltReport
{
    private readonly JsonObject _template;

    internal BuiltReport(JsonObject template)
    {
        _template = template;
    }

    /// <summary>A copy of the wire document; pass it to <see cref="RenderRequest.Pdf"/>.</summary>
    public JsonObject Template => (JsonObject)_template.DeepClone();

    /// <summary>The target kind: <c>paper</c>, <c>label</c> or <c>receipt</c>.</summary>
    public string Kind => _template["target"]?["kind"]?.GetValue<string>()
        ?? throw new InvalidOperationException("a built report always has a target kind");

    /// <summary>The template as compact JSON text.</summary>
    /// <returns>The text.</returns>
    public string ToJson() => EcmaJson.Serialize(_template);

    /// <inheritdoc/>
    public override string ToString() => ToJson();

    /// <summary>A new report with top-level members replaced; this one is unchanged.</summary>
    /// <param name="patch">Members by wire name; a <c>null</c> value removes the member. Values are built values (see <see cref="WireJson.Of"/>); a page list must be plain JSON.</param>
    /// <returns>The new report.</returns>
    /// <exception cref="ArgumentException">A fixed member (<c>format</c>, <c>templateVersion</c>) is patched.</exception>
    public BuiltReport With(IReadOnlyDictionary<string, object?> patch)
    {
        ArgumentNullException.ThrowIfNull(patch);
        var next = Template;
        foreach (var (key, value) in patch)
        {
            if (Blocks.TemplateConstants.ContainsKey(key))
            {
                throw new ArgumentException($"the fixed member \"{key}\" cannot be replaced", nameof(patch));
            }

            if (value is null)
            {
                next.Remove(key);
            }
            else
            {
                next[key] = WireJson.Of(value);
            }
        }

        return new BuiltReport(next);
    }
}

/// <summary>
/// Defines a report template. The layer does five things: it writes the fixed members, defaults the
/// target to paper, proposes identifiers the author left out, drops members that are not set, and
/// returns an immutable result. It never renames a member, nests differently from the wire or
/// invents a member: names, types and vocabularies all come from the generated files.
/// </summary>
public static class Report
{
    /// <summary>Defines a report template.</summary>
    /// <param name="template">The template members; pages are drafts from <c>Page.Of(...)</c>. The target defaults to paper.</param>
    /// <returns>The built report.</returns>
    /// <exception cref="ClientConfigException">A page written with <see cref="LabelPage.Of"/> or <see cref="ReceiptPage.Of"/> does not fit the target.</exception>
    public static BuiltReport Define(ReportTemplate template)
    {
        ArgumentNullException.ThrowIfNull(template);
        var members = template.Members().ToList();
        var drafts = members.Where((m) => m.Key == "pages").Select((m) => m.Value).OfType<IEnumerable<object?>>().SingleOrDefault()
            ?? throw new ArgumentException("a template needs its pages", nameof(template));
        var pages = drafts.Cast<IDraft>().ToList();
        var pageScope = new IdentifierScope(pages.Select((p) => p.Get("id")).OfType<string>());

        var result = new JsonObject();
        foreach (var (key, value) in members)
        {
            if (key != "pages" && value is not null)
            {
                result[key] = WireJson.Of(value);
            }
        }

        var target = members.Where((m) => m.Key == "target").Select((m) => m.Value).OfType<IReportTarget>().FirstOrDefault()
            ?? new ReportPaperTarget();
        if (!result.ContainsKey("target"))
        {
            result["target"] = new JsonObject { ["kind"] = TargetKind.Paper.ToWire() };
        }

        var wirePages = new JsonArray();
        foreach (var page in pages)
        {
            var used = new HashSet<string>();
            CollectIds(page, used);
            var scope = new IdentifierScope(used);
            var wirePage = Materialise(page, scope, page.Get("id") is string ? null : pageScope.Next("page"));
            SizeFromTarget(page, wirePage, target);
            wirePages.Add(wirePage);
        }

        result["pages"] = wirePages;

        return new BuiltReport(result);
    }

    /// <summary>
    /// Fills the size of a page written with <see cref="LabelPage.Of"/> or <see cref="ReceiptPage.Of"/> from the
    /// report's target. A size the author stated is refused, not overridden: two sources for one number can only
    /// disagree. A DYMO label page is sized from the engine's roll catalogue by the media's sku.
    /// </summary>
    private static void SizeFromTarget(IDraft draft, JsonObject page, IReportTarget target)
    {
        var sizing = (draft as ISizedDraft)?.Sizing ?? PageSizing.Stated;
        if (sizing == PageSizing.Stated)
        {
            return;
        }

        var isLabel = sizing == PageSizing.Label;
        var name = isLabel ? "LabelPage" : "ReceiptPage";
        var want = isLabel ? "label" : "receipt";
        var kind = WireJson.Of(target)?["kind"]?.GetValue<string>();
        if (kind != want)
        {
            throw new ClientConfigException($"{name} needs a {want} target, and this report's target is {kind}");
        }

        foreach (var member in new[] { "paperKind", "landscape" })
        {
            if (draft.Get(member) is not null)
            {
                throw new ClientConfigException($"{name} takes no {member}: it is for paper pages");
            }
        }

        if (isLabel)
        {
            var label = (ReportLabelTarget)target;
            if (draft.Get("width") is not null || draft.Get("height") is not null)
            {
                throw new ClientConfigException($"a {label.Language.ToWire()} label page takes its size from the target's media: omit width and height");
            }

            var size = PageSize.LabelPageSize(target)
                ?? throw new ClientConfigException(
                    PageSize.CatalogueLanguages.Contains(label.Language)
                        ? $"the roll catalogue has no media.sku {System.Text.Json.JsonSerializer.Serialize(label.Media.Sku)}, so a {label.Language.ToWire()} label page cannot be sized"
                        : $"a {label.Language.ToWire()} label needs a positive target.media.width and target.media.height to derive its page size");
            page["width"] = size.Width;
            page["height"] = size.Height;

            return;
        }

        if (draft.Get("width") is not null)
        {
            throw new ClientConfigException("a receipt page takes its width from the roll: omit width and state the design height");
        }

        if (draft.Get("height") is null)
        {
            throw new ClientConfigException("a receipt page states its design height");
        }

        page["width"] = PageSize.ReceiptPageWidth(target)
            ?? throw new ClientConfigException("a receipt needs target.paperWidth (58mm or 80mm) and a positive target.density to derive its page width");
    }

    private static void CollectIds(IDraft draft, HashSet<string> into)
    {
        if (draft.Get("id") is string id)
        {
            into.Add(id);
        }

        foreach (var child in Blocks.All[draft.Block].Children)
        {
            foreach (var item in ChildrenOf(draft, child))
            {
                CollectIds(item, into);
            }
        }
    }

    private static IEnumerable<IDraft> ChildrenOf(IDraft draft, BlockChild child)
    {
        if (draft.Get(child.Member) is not IEnumerable<object?> list)
        {
            return [];
        }

        return list.Select((item) => item as IDraft ?? throw new InvalidOperationException($"a member of {draft.Block}.{child.Member} is not a draft"));
    }

    private static JsonObject Materialise(IDraft draft, IdentifierScope scope, string? givenId)
    {
        var info = Blocks.All[draft.Block];
        var id = draft.Get("id") as string ?? givenId;
        if (id is null)
        {
            var prefix = info.IdPrefix == "kind" ? draft.Kind : info.IdPrefix;
            id = scope.Next(prefix ?? throw new InvalidOperationException($"a {draft.Block} without a kind cannot take a proposed identifier"));
        }

        // Children are materialised in the block table's order, so proposed identifiers follow
        // document order whatever order the author wrote the members in.
        var children = new Dictionary<string, JsonArray>();
        foreach (var child in info.Children)
        {
            if (draft.Get(child.Member) is not null)
            {
                var array = new JsonArray();
                foreach (var item in ChildrenOf(draft, child))
                {
                    array.Add(Materialise(item, scope, null));
                }

                children[child.Member] = array;
            }
        }

        var result = new JsonObject { ["id"] = id };
        if (draft.Kind is not null)
        {
            result["kind"] = draft.Kind;
        }

        foreach (var (key, value) in draft.Members)
        {
            if (key == "id" || value is null)
            {
                continue;
            }

            result[key] = children.TryGetValue(key, out var array) ? array : WireJson.Of(value);
        }

        return result;
    }
}

/// <summary>Pairs a literal with its expression: the two members of an element that prints data.</summary>
public static class DraftBinding
{
    /// <summary>
    /// Sets <c>text</c> and <c>expression</c> on a draft. The engine prints the expression's value;
    /// the text is only the design-time preview.
    /// </summary>
    /// <typeparam name="TDraft">A draft that has both members, such as a text or barcode element.</typeparam>
    /// <param name="draft">The draft.</param>
    /// <param name="expression">The expression the engine evaluates.</param>
    /// <param name="preview">The design-time text; defaults to the empty string.</param>
    /// <returns>The new draft.</returns>
    /// <exception cref="ArgumentException">The draft has no <c>text</c> or <c>expression</c> member.</exception>
    public static TDraft Bind<TDraft>(this TDraft draft, string expression, string preview = "")
        where TDraft : Draft<TDraft>
    {
        ArgumentNullException.ThrowIfNull(draft);
        ArgumentNullException.ThrowIfNull(expression);
        ArgumentNullException.ThrowIfNull(preview);

        return draft.SetBinding(expression, preview);
    }
}
