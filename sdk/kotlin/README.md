# ERD Report Client — Kotlin

The Kotlin/JVM SDK for `erd-report` protocol version 2: the same request, result and errors as the
other seven clients, over the three transports (Cloud, container, local binary). No dependencies:
`java.net.http` for HTTP, `ProcessBuilder` for the local renderer, and a small order-preserving
JSON reader/writer so the manifest is byte-exact.

The contract is [`protocol/report-protocol.md`](../../protocol/report-protocol.md); the fixtures in
`protocol/fixtures` are the executable version of it, and this client's suite runs all of them.

## Use

```kotlin
import eu.erdesigns.reportclient.*

val client = ReportClient(ReportClient.Options()
    .baseUrl("http://192.168.1.20:8080"))          // Cloud: .baseUrl(...).apiKey("...")

val template = Json.asObject(Json.parse(File("invoice.json").readText()))!!
val request = RenderRequest.pdf(template)
    .withData(Json.obj("order", Json.obj("id", "2026-000142")))

val result = client.render(request)
result.save("factuur.pdf")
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

The names match the contract exactly, `renderAsync` included: Kotlin has no collision between the
blocking render and the job submission, which C# does (there it is `RenderJobAsync`).

One error type: `ReportException` with `code`, `status`, `exitCode`, `pointer`, `detail`,
`requestId` and `retryable`. `ClientConfigException`, `UnsupportedCapabilityException` and
`ConnectionException` are the three client-side cases.

## Typed report builder

`eu.erdesigns.reportclient.builder` builds a template as typed values and ends in the exact JSON
document a render request carries. The types come from the template model that the engine's
validator uses (`scripts/sdk-gen`); there is no hand-written copy of a member name.

```kotlin
import eu.erdesigns.reportclient.builder.Report
import eu.erdesigns.reportclient.builder.generated.*

val report = Report.define(
    ReportTemplate(
        metadata = ReportMetadata(id = "invoice", name = "Invoice"),
        defaults = ReportDefaults(locale = "nl-BE"),
        pages = listOf(
            ReportPage(
                elements = listOf(),
                width = 595.28,
                height = 841.89,
                bands = listOf(
                    ReportPageHeaderBand(
                        height = 80.0,
                        elements = listOf(
                            ReportTextElement(
                                text = "",
                                expression = "'Invoice ' + order.id",
                                size = 18.0,
                                align = TextAlign.End,
                                frame = ReportFrame(x = 120.0, y = 12.0, width = 220.0, height = 24.0),
                            ),
                        ),
                    ),
                ),
            ),
        ),
    ),
)

val result = client.render(RenderRequest.pdf(report.template))
```

- Every object is a data class with named constructor arguments: a member without a default is
  required, an optional one defaults to `null` and is not written, and `copy(...)` is the setter. A
  union such as the target is a sealed interface with a class per variant (`ReportPaperTarget`,
  `ReportLabelTarget(language = ..., media = ...)`); pages, bands and elements are the same
  (`ReportPage`, `ReportDetailBand`, `ReportTextElement`, ...). Vocabularies are enums with a
  `wire` value (`ImageFit.Contain`) and `fromWire`.
- `Report.define` writes the fixed members (`format`, `templateVersion`), defaults the target to
  paper, proposes `<kind>-<n>` identifiers for the pages, bands and elements that have none (never
  one the author wrote), and returns a `BuiltReport` whose `template` is a read-only map. `with(patch)`
  replaces top-level members; `toJson()` is the document text. A number member is a `Double`
  (`size = 18.0`), an integer member a `Long`.
- `Units.mm(...)` and `Units.inch(...)` convert to points, the template's unit.
- `labelPage(elements, ...)` and `receiptPage(height, elements, ...)` (in `builder.generated`) write a page whose size
  the report's target fixes: neither takes `width`, `height` (the receipt's `height` is its design height),
  `paperKind` or `landscape`, and `Report.define` gives a label page its media's size (millimetres, or the DYMO
  roll's printable rectangle by `media.sku`) and a receipt page the width of its roll at the target's density. A
  `copy(...)` that states one of those members anyway, a page of the wrong target kind, an unknown sku and an
  unusable media, roll or density are refused with a `ClientConfigException` that names the member or the sku.
  `ReportPage(...)` stays the raw form, which sends what the author wrote. The roll tables and the derivation are
  generated into `generated/PageSize.kt`.

The classes in `builder/generated/` are written by `node scripts/sdk-gen/generate.mjs`; edit the model,
not them.
