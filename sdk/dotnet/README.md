# ERD Report Client — C#/.NET

The .NET SDK for `erd-report` protocol version 2: the same request, result and errors as the
TypeScript, PHP, Python and Ruby clients, over the three transports (Cloud, container, local
binary). It targets the current LTS (`net10.0`) and has **no package dependencies**: JSON is
`System.Text.Json`, HTTP is `HttpClient`, the local renderer is a `Process`.

The contract is [`protocol/report-protocol.md`](../../protocol/report-protocol.md); the fixtures in
`protocol/fixtures` are the executable version of it, and this client's suite runs all of them.

## Use

```csharp
using ERDesigns.ReportClient;

var client = new ReportClient(new ReportClientOptions
{
    BaseUrl = "http://192.168.1.20:8080",   // Cloud: https://api.erd.example + ApiKey
});

var template = JsonNode.Parse(File.ReadAllText("invoice.erd-report-template.json"))!.AsObject();
var request = RenderRequest.Pdf(template).WithData(new JsonObject
{
    ["order"] = new JsonObject { ["id"] = "2026-000142" },
});

var result = await client.RenderAsync(request);
result.Save("factuur.pdf");
```

The constructor picks the transport from what it was given: `BaseUrl` + `ApiKey` is Cloud,
`BaseUrl` alone is a container, `RendererPath` (or nothing) is the local binary. `Mode` pins it
when a machine has both.

| This client | The contract's name | What it does |
|---|---|---|
| `RenderAsync` / `Render` | `render` | One document; awaits or blocks |
| `RenderManyAsync(requests, concurrency)` | `renderMany` | Ordered results, first failure stops new renders |
| `RenderStreamAsync` | `renderStream` | Metadata, chunks, `ToResultAsync()` |
| `RenderToFileAsync` | `renderToFile` | Render and write |
| `RenderJobAsync` / `JobAsync` | `renderAsync` / `job` | The container's async jobs |
| `HealthAsync` / `CapabilitiesAsync` | `health` / `capabilities` | What the transport can do |
| `FromEnv` | `fromEnv` | `ERD_REPORT_URL`, `ERD_REPORT_API_KEY`, `ERD_REPORT_RENDERER` |

The `Async` suffix is the C# convention: `RenderAsync` is the awaited `render`, and the contract's
`renderAsync` (submit a job) is therefore `RenderJobAsync`. Everything else keeps its meaning,
including the capabilities that are refused before anything is sent (`ECLIENT_UNSUPPORTED` names
the capability) and the binary's explicit concurrency, which may exceed its default of one process.

One error type: `ReportException` with `Code`, `Status`, `ExitCode`, `Pointer`, `Detail`,
`RequestId` and `Retryable`. `ClientConfigException`, `UnsupportedCapabilityException` and
`ConnectionException` are the three client-side cases.

## Typed report builder

`ERDesigns.ReportClient.Builder` builds the template document with typed values instead of JSON by
hand. Every vocabulary (an `enum` each, written as its wire text), every plain object (a sealed
`record`, `required` members enforced by the compiler), every block variant and every setter is
generated from the report template SSoT; the layer around it is small and hand-written.

```csharp
using ERDesigns.ReportClient.Builder;

var report = Report.Define(new ReportTemplate
{
    Metadata = new ReportMetadata { Id = "invoice", Name = "Invoice" },
    Pages =
    [
        Page.Of(elements: [])
            .WithId("a4").WithWidth(595.28).WithHeight(841.89)
            .WithBands(
            [
                Band.PageHeader(height: 80, elements:
                [
                    El.Text(new ReportFrame { X = 120, Y = 12, Width = 220, Height = 24 }, "")
                        .Bind("'Invoice ' + order.id")
                        .WithSize(18).WithBold(true).WithAlign(TextAlign.End),
                ]),
            ]),
    ],
});

var request = RenderRequest.Pdf(report.Template);   // a copy of the wire document
```

- Blocks (`Page`, `Band`, `El`) are immutable drafts: `Page.Of`, `Band.<Kind>` and `El.<Kind>` take
  the required members; each `With<Member>` returns a new draft. A draft refuses a member its kind
  does not have and a `null`.
- Plain unions are records built by `Target.<Kind>`, `Watermark.<Kind>` and `Sparkline.<Kind>`;
  set the other members with a `with` expression.
- `Report.Define` writes `format` and `templateVersion`, defaults the target to paper, proposes
  identifiers (`<kind>-<n>`) for blocks without one, and leaves out members that are not set.
  `BuiltReport` holds the document: `Template` (a copy), `ToJson()`, `Kind`, `With(patch)`.
- A label's or a receipt's page is written with `LabelPage.Of(elements)` or `ReceiptPage.Of(height, elements)`
  and states no size: `Report.Define` derives it from the target (`PageSize`, generated from the engine's
  media rules). A label page takes its width and height from `Media.Width` and `Media.Height` in
  millimetres, or from the DYMO roll catalogue by `Media.Sku`; a receipt page takes its width from
  `PaperWidth` and `Density` and states its design `height`. A `width` or `height` the author states
  anyway, a `paperKind` or `landscape`, a page for the wrong target kind, and a target that cannot size
  the page (an unknown sku, no media size, no usable density) throw `ClientConfigException`. `Page.Of`
  stays the raw form and sends what you wrote.
- `DraftBinding.Bind(expression, preview)` sets `text` and `expression` together; `Units.Mm` and
  `Units.Inch` convert to points.
- Everything under `ERDesigns.ReportClient/Builder/Generated/` is written by
  `node scripts/sdk-gen/generate.mjs --lang csharp`; do not edit it.
