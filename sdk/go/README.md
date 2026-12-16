# ERD Report Client — Go

The Go SDK for `erd-report` protocol version 2: the same request, result and errors as the other
six clients, over the three transports (Cloud, container, local binary). Standard library only.

The contract is [`protocol/report-protocol.md`](../../protocol/report-protocol.md); the fixtures in
`protocol/fixtures` are the executable version of it, and this client's suite runs all of them.

## Use

```go
client, err := reportclient.New(reportclient.Options{
    BaseURL: "http://192.168.1.20:8080", // Cloud: also APIKey
})

template, err := os.ReadFile("invoice.json")
result, err := client.Render(
    reportclient.PDF(template).WithDataValue(map[string]any{
        "order": map[string]any{"id": "2026-000142"},
    }),
)
if err != nil { /* *reportclient.ReportError */ }
fmt.Println(result.Pages, result.ContentType())
err = result.Save("factuur.pdf")
```

The constructor picks the transport from what it was given: `BaseURL` + `APIKey` is Cloud,
`BaseURL` alone is a container, `RendererPath` (or nothing) is the local binary. `Mode` pins it.

Every JSON member is carried as its exact bytes and written compactly, so the manifest is
byte-identical to the other clients' and a template's key order is never rewritten. `WithDataValue`
marshals a Go value for callers who build data in code.

| This client | The contract's name | What it does |
|---|---|---|
| `Render` | `render` | One document |
| `RenderMany(requests, concurrency)` | `renderMany` | Ordered results, first failure stops new renders |
| `RenderStream` | `renderStream` | Metadata, `Chunks()`, `Result()` |
| `RenderToFile` | `renderToFile` | Render and write |
| `RenderAsync` / `Job` | `renderAsync` / `job` | The container's async jobs |
| `Health` / `Capabilities` | `health` / `capabilities` | What the transport can do |
| `MaxConcurrency` / `Mode` | `maxConcurrency` / `mode` | The pool the client resolved, the chosen transport |
| `FromEnv` | `fromEnv` | `ERD_REPORT_URL`, `ERD_REPORT_API_KEY`, `ERD_REPORT_RENDERER` |

One error type: `*ReportError` with `Code`, `Message`, `Status`, `ExitCode`, `Pointer`, `Detail`,
`RequestID` and `Retryable`.

## Typed report builder

`builder.Define` builds a template from typed values instead of hand-written JSON. Every element,
band, property and vocabulary value is generated from the template SSoT (`scripts/sdk-gen`), so a
wrong member name or value is a compile error. The built report's `JSON()` is the document a render
request already carries. The builder is three packages under `builder/`: `builder` (this API),
`builder/gen` (generated: structs, vocabularies, drafts, constructors) and `builder/draft` (the
draft base type).

```go
import (
	reportclient "github.com/erdesigns-eu/erd-report-client-go"
	"github.com/erdesigns-eu/erd-report-client-go/builder"
	"github.com/erdesigns-eu/erd-report-client-go/builder/gen"
)

report, err := builder.Define(gen.ReportTemplate{
	Metadata: gen.ReportMetadata{ID: "invoice", Name: "Invoice"},
	Pages: []gen.PageNode{
		gen.Page([]gen.ElementNode{}).Width(595.28).Height(841.89).Bands([]gen.BandNode{
			gen.Band.PageHeader(40, []gen.ElementNode{
				gen.El.Text(gen.ReportFrame{X: 40, Y: 8, Width: 300, Height: 24}, "").
					Expression("'Invoice ' + order.id").Size(18),
			}),
		}),
	},
})
if err != nil {
	return err
}
result, err := client.Render(reportclient.PDF(report.JSON()))
```

`gen.El.<Kind>(...)`, `gen.Band.<Kind>(...)` and `gen.Page(...)` take the required members as
arguments and return immutable drafts; every other property is a setter that returns a new draft.
Plain structs (`gen.ReportPage`, `gen.ReportTextElement`) work wherever a draft does. An optional
scalar is a pointer in a struct (`gen.Ptr(203.0)`); an unset member is not written. Identifiers you
leave out are proposed (`text-1`, `detail-1`, `page-1`), and a target left nil is paper.
`builder.Mm` and `builder.Inch` give points.

A label's or a receipt's page size follows from its target, so write those pages with `gen.LabelPage(elements)`
and `gen.ReceiptPage(height, elements)`: they have no width setter, and `Define` derives the size from the media
(millimetres, or the DYMO roll's `Sku`) or the receipt's `PaperWidth` and `Density`. A width or height that gets
into such a page anyway, a page constructor against the wrong target kind, and a target that cannot size the
page (an unknown sku, no density) make `Define` return a `*reportclient.ReportError` with code `ECLIENT_CONFIG`
that names the member or sku. `gen.Page` stays the raw form and sends what you wrote.
