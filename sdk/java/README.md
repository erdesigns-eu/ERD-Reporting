# ERD Report Client — Java

The Java SDK for `erd-report` protocol version 2: the same request, result and errors as the
other five clients, over the three transports (Cloud, container, local binary). No dependencies:
`java.net.http` for HTTP, `ProcessBuilder` for the local renderer, and a small order-preserving
JSON reader/writer so the manifest is byte-exact.

The contract is [`protocol/report-protocol.md`](../../protocol/report-protocol.md); the fixtures in
`protocol/fixtures` are the executable version of it, and this client's suite runs all of them.

## Use

```java
import eu.erdesigns.reportclient.*;

ReportClient client = new ReportClient(new ReportClient.Options()
        .baseUrl("http://192.168.1.20:8080"));   // Cloud: .baseUrl(...).apiKey("...")

Map<String, Object> template = Json.asObject(Json.parse(Files.readString(Path.of("invoice.json"))));
RenderRequest request = RenderRequest.pdf(template)
        .withData(Json.obj("order", Json.obj("id", "2026-000142")));

RenderResult result = client.render(request);
result.save("factuur.pdf");
```

The constructor picks the transport from what it was given: `baseUrl` + `apiKey` is Cloud,
`baseUrl` alone is a container, `rendererPath` (or nothing) is the local binary. `mode` pins it.

| This client | The contract's name | What it does |
|---|---|---|
| `render` | `render` | One document |
| `renderMany(requests, concurrency)` | `renderMany` | Ordered results, first failure stops new renders |
| `renderStream` | `renderStream` | Metadata, chunks, `toResult()` |
| `renderToFile` | `renderToFile` | Render and write |
| `renderAsync` / `job` | `renderAsync` / `job` | The container's async jobs |
| `health` / `capabilities` | `health` / `capabilities` | What the transport can do |
| `maxConcurrency` / `mode` | `maxConcurrency` / `mode` | The pool the client resolved, the chosen transport |
| `fromEnv` | `fromEnv` | `ERD_REPORT_URL`, `ERD_REPORT_API_KEY`, `ERD_REPORT_RENDERER` |

The names match the contract exactly, `renderAsync` included: Java has no collision between the
awaited render and the job submission, which C# does (there it is `RenderJobAsync`).

One error type: `ReportException` with `code()`, `status()`, `exitCode()`, `pointer()`,
`detail()`, `requestId()` and `retryable()`. `ClientConfigException`,
`UnsupportedCapabilityException` and `ConnectionException` are the three client-side cases.

## Typed report builder

`eu.erdesigns.reportclient.builder` builds a template as typed values and ends in the exact JSON
document a render request carries. The types come from the template model that the engine's
validator uses (`scripts/sdk-gen`); there is no hand-written copy of a member name.

```java
import eu.erdesigns.reportclient.builder.*;
import eu.erdesigns.reportclient.builder.generated.*;

BuiltReport report = Report.define(ReportTemplate.of(
        ReportMetadata.of("invoice", "Invoice"),
        List.of(Page.of(List.of()).withWidth(595.28).withHeight(841.89).withBands(List.of(
                Band.pageHeader(80, List.of(
                        El.text(ReportFrame.of(120, 12, 220, 24), "")
                                .withExpression("'Invoice ' + order.id")
                                .withSize(18)
                                .withAlign(TextAlign.END)))))))
        .withDefaults(ReportDefaults.of().withLocale("nl-BE")));

RenderResult result = client.render(RenderRequest.pdf(report.template()));
```

- Plain objects (`ReportFrame`, `ReportTableColumn`, `ReportTemplate`, ...) are immutable records:
  `of(...)` takes the required members and `withX(...)` returns a copy. A union such as the target is a
  sealed interface with a record per variant (`Target.paper()`, `Target.label(language, media)`).
- Pages, bands and elements are drafts: `Page.of(elements)`, `Band.<kind>(...)` and `El.<kind>(...)`
  take the required members and each `withX(...)` returns a new draft. Vocabularies are enums
  with a `wire()` value (`ImageFit.CONTAIN`) and `fromWire`.
- `Report.define` writes the fixed members (`format`, `templateVersion`), defaults the target to
  paper, proposes `<kind>-<n>` identifiers for the pages, bands and elements that have none (never
  one the author wrote), and returns a `BuiltReport` whose `template()` is a read-only map. `with(patch)`
  replaces top-level members; `toJson()` is the document text.
- `Units.mm(...)` and `Units.inch(...)` convert to points, the template's unit.
- `Pages.labelPage(elements)` and `Pages.receiptPage(height, elements)` start a page whose size the report's target
  fixes: `Report.define` gives a label page its media's size (millimetres, or the DYMO roll's printable rectangle by
  `media.sku`) and a receipt page the width of its roll at the target's density; the receipt states its design
  height. A `width`, `height`, `paperKind` or `landscape` stated on a label page, a `width`, `paperKind` or `landscape`
  on a receipt page, a page of the wrong target kind, an unknown sku and an unusable media, roll or density are
  refused with a `ClientConfigException` that names the member or the sku. `Page.of(...)` stays the raw form, which
  sends what the author wrote. The roll tables and the derivation are generated into `generated/PageSize.java`.

The classes in `builder/generated/` are written by `node scripts/sdk-gen/generate.mjs`; edit the model,
not them.
