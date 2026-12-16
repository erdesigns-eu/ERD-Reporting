# ERD Reporting: end-to-end examples

This repo shows the full reporting stack in a TypeScript, Python, Go, PHP, Ruby, Java, C# (.NET) and Kotlin example:

1. **Designer**: the report designer embedded in our own web pages, not its stock demo page.
2. **Report server**: a container that turns a template and data into a document.
3. **SDK**: the TypeScript client in `sdk/typescript/`, the Python client in `sdk/python/`, the Go client in `sdk/go/`, the PHP client in `sdk/php/`, the Ruby client in `sdk/ruby/`, the Java client in `sdk/java/`, the C# client in `sdk/dotnet/` and the Kotlin client in `sdk/kotlin/`.
   The demo server of each language calls its SDK to render.

The demo has three pages that use the same designer with another target:

| Page | Target | Output formats |
|---|---|---|
| `/reports` | Paper report (`composition: { mode: 'report' }`) | PDF, HTML, DOCX, XLSX, PNG, JPEG, WebP and mapped exports below |
| `/labels` | Label (`composition: { mode: 'label' }`) | PNG, PDF and the label's printer language: ZPL, TSPL, EPL2, CPCL or DYMO |
| `/receipts` | Receipt (`composition.targets: { paper: false, label: false, receipt: true }`) | PNG, PDF, ESC/POS |

On every page you can pick an example, edit the template in the designer, change the sample
data, press **Render**, see the result in the browser and **Download** it with the right file
extension. The designer runs fully in the browser; rendering happens on the demo server with
the SDK of that language. The page shows which language it runs.

You need Docker. No API key is needed. The repo has everything: the pages, the SDKs and the
report server release in `report-server/`.

## Which example to open

The report picker offers standard page formats for every design. Additional formats depend on
the mappings in the template. Use **Download** for XML, delimited files, JSON and Office files.

| Design | Output | Data to edit |
|---|---|---|
| European invoice | Peppol BIS Billing 3.0 UBL XML or Factur-X PDF with EN 16931 XML | Invoice dates, seller, buyer and lines |
| SEPA payment run | ISO 20022 pain.001 | Transfers |
| SEPA direct debit run | ISO 20022 pain.008 | Collections and mandates |
| Bank statement (camt.053) | ISO 20022 camt.053 | Balances and movements |
| Sales lines export | CSV, TSV or JSON | The rows of the sales table |
| PDF/UA-1 and PDF/UA-2 service notices | PDF with language, heading levels and a single reading column | Service window |
| PDF/A-2u service notice | Archival PDF with Unicode text | Service window |
| Mobile shipping label | CPCL | Recipient and town |

The XML and invoice exports generate files locally. They do not submit payments or send invoices.
The PDF variants use `format: 'pdf'` with `template.exportOptions.pdf`. To render the full set of
PDF/A levels (1a, 1b, 2a, 2b, 2u, 3a, 3b, 3u, 4, 4e, 4f) and both PDF/UA versions, use the local
binary with Node 26 from `examples/typescript`:

```sh
ERD_REPORT_RENDERER=/path/to/erd-report-render node pdf-profiles.ts
```

The script prints the temporary output directory. It supplies `resources/notes.txt` as a
supplement for PDF/A-4f. Validate the generated files separately with a conformance checker
such as veraPDF before relying on them for archival or accessibility requirements.

## Quick start

1. Clone this repo and start the report server and the demo server of the language you want:

   ```bash
   git clone https://github.com/erdesigns-eu/ERD-Reporting.git
   cd ERD-Reporting/examples/typescript   # or examples/python, examples/go, examples/php, examples/ruby, examples/java, examples/dotnet or examples/kotlin
   docker compose up -d
   ```

   The first start builds `erd-report-server:1.3.0` from `report-server/` (a `FROM scratch`
   image; no report server download or second checkout is needed). Later starts reuse the image.

2. Open <http://127.0.0.1:3000>.
3. Stop everything:

   ```bash
   docker compose down
   ```

All examples use the same ports (3000 and 8080), so run one at a time.

Set `ERD_REPORT_IMAGE` to build the report server image under another tag, for example
`ERD_REPORT_IMAGE=erd-report-server:my-tag`.

The demo server listens on port 3000 (`PORT` and `HOST` change that). It reaches the report
server through `ERD_REPORT_URL`; inside compose that is `http://report-server:8080`.

## How the demo is built

The pages and assets are the same for every language. Only the backend differs.

| File | Role |
|---|---|
| `examples/typescript/server.ts` | Node HTTP server: serves the pages, the designer files and `/assets`, and exposes `GET /api/examples/:kind`, `POST /api/render`. The render route calls `client.render({ template, data, format })` from `sdk/typescript`. No npm dependencies. |
| `examples/python/server.py` | Python HTTP server with the same routes and headers. The render route calls `client.render()` from `sdk/python`. Standard library only. |
| `examples/go/server.go` | Go HTTP server with the same routes and headers. The render route calls `client.Render()` from `sdk/go`. Standard library only. |
| `examples/php/server.php` | PHP built-in server router with the same routes and headers. The render route calls `Client::render()` from `sdk/php`. Needs PHP 8.2+ with curl and json; no other dependencies. |
| `examples/ruby/server.rb` | Ruby HTTP server with the same routes and headers. The render route calls `client.render()` from `sdk/ruby`. Standard library only; no gems, so it runs in `ruby:3.3-slim`. |
| `examples/java/ErdReportingDemo.java` | Java HTTP server with the same routes and headers, on the JDK's `com.sun.net.httpserver`. The render route calls `client.render()` from `sdk/java`. `examples/java/run.sh` compiles the SDK and the demo and starts the server; no Maven or extra jars. |
| `examples/dotnet/Program.cs` | C# HTTP server with the same routes and headers, on ASP.NET Core (part of .NET). The render route calls `client.RenderAsync()` from `sdk/dotnet`. `examples/dotnet/run.sh` builds the SDK and the demo into `/tmp` and starts the server; no NuGet packages. |
| `examples/kotlin/ErdReportingDemo.kt` | Kotlin HTTP server with the same routes and headers, on the JDK's `com.sun.net.httpserver`. The render route calls `client.render()` from `sdk/kotlin`. `examples/kotlin/run.sh` downloads the official Kotlin compiler when it is missing, compiles the SDK and the demo into `/tmp` and starts the server; no Gradle or extra jars. |
| `examples/shared/public/index.html` | Overview page with links to the three target demos. |
| `examples/shared/public/reports.html` | Demo page for paper reports. |
| `examples/shared/public/labels.html` | Demo page for labels. |
| `examples/shared/public/receipts.html` | Demo page for receipts. |
| `examples/shared/public/assets/demo.js` | Shared page code: loads an example, calls `ErdReportDesigner.mountReportDesigner({ root, template, composition, fonts })`, reads `designer.documentJson()`, posts it to `/api/render`, previews the response and offers the download. |
| `examples/shared/public/assets/demo.css` | Layout and styling for the demo pages. |
| `examples/<language>/compose.yaml` | Builds `report-server` from `report-server/` and starts it with the demo server. |

Each server fills two slots in the pages: the language name (`<span data-demo-language></span>`)
and the version badge (`<span class="demo-badge" data-demo-versions></span>`). The badge joins
the designer version from `designer/PROVENANCE`, the SDK version from the SDK package file and
the report server version from its health answer.

The page embeds the designer like this:

```html
<link rel="stylesheet" href="/designer/report-designer.css" />
<div id="designer"></div>
<script src="/designer/report-designer.js"></script>
<script>
  const designer = ErdReportDesigner.mountReportDesigner({
    root: document.getElementById('designer'),
    template,                                  // parsed template object
    composition: { mode: 'report' },           // or { mode: 'label' } / receipt targets
    fonts: [/* families from /designer/fonts/index.json */],
  });
  const templateAfterEdits = designer.documentJson();
</script>
```

```js
// examples/typescript/server.ts
const client = ReportClient.fromEnv();            // ERD_REPORT_URL, container mode
const result = await client.render({ template, data, format });
res.end(result.bytes);                           // PDF, DOCX, PNG, ZPL, ESC/POS, ...
```

```python
# examples/python/server.py
client = Client.from_env()                        # ERD_REPORT_URL, container mode
result = client.render(RenderRequest.in_format(format, template).with_data(data))
# result.bytes: PDF, DOCX, PNG, ZPL, ESC/POS, ...
```

```go
// examples/go/server.go
client, err := reportclient.FromEnv()             // ERD_REPORT_URL, container mode
result, err := client.Render(reportclient.NewRequest(format, template).WithData(data))
// result.Bytes: PDF, DOCX, PNG, ZPL, ESC/POS, ...
```

```php
// examples/php/server.php
$client = Client::fromEnv();                      // ERD_REPORT_URL, container mode
$result = $client->render(RenderRequest::format($format, $template)->withData($data));
// $result->bytes(): PDF, DOCX, PNG, ZPL, ESC/POS, ...
```

```ruby
# examples/ruby/server.rb
client = ERDesigns::ReportClient::Client.from_env   # ERD_REPORT_URL, container mode
result = client.render(ERDesigns::ReportClient::RenderRequest.format(format, template).with_data(data))
# result.bytes: PDF, DOCX, PNG, ZPL, ESC/POS, ...
```

```java
// examples/java/ErdReportingDemo.java
ReportClient client = new ReportClient(new ReportClient.Options().baseUrl(reportUrl));
RenderResult result = client.render(RenderRequest.inFormat(format, template).withData(data));
// result.bytes: PDF, DOCX, PNG, ZPL, ESC/POS, ...
```

```csharp
// examples/dotnet/Program.cs
var client = ReportClient.FromEnv();              // ERD_REPORT_URL, container mode
var result = await client.RenderAsync(RenderRequest.InFormat(format, template).WithData(data));
// result.Bytes: PDF, DOCX, PNG, ZPL, ESC/POS, ...
```

```kotlin
// examples/kotlin/ErdReportingDemo.kt
val client = ReportClient(ReportClient.Options().baseUrl(reportUrl))
val result = client.render(RenderRequest.inFormat(format, template).withData(data))
// result.bytes: PDF, DOCX, PNG, ZPL, ESC/POS, ...
```

Routes of the demo server:

| Route | Purpose |
|---|---|
| `GET /`, `/reports`, `/labels`, `/receipts` | Demo pages. |
| `GET /assets/*`, `GET /designer/*` | Static assets; path traversal is refused. |
| `GET /api/examples/:kind` | Example templates with sample data (`reports`, `labels`, `receipts`). |
| `POST /api/render` | Body `{ template, data, format }`. Answers the document bytes with `Content-Type` plus `X-Erd-Format`, `X-Erd-Mode`, `X-Erd-Pages`, `X-Erd-Duration-Ms` and `X-Erd-Output-Bytes`. Errors are JSON `{ "error": "..." }`: 400 for a bad request, 422 when the report server rejects the template or data, 502 when the report server is unreachable. |

## Folders

| Folder | What is in it |
|---|---|
| `designer/` | The report designer built from the TSVM revision in `PROVENANCE` (browser script, stylesheet, fonts, schema). |
| `report-server/` | The report server 1.3.0 release: binaries for linux/amd64 and linux/arm64, fonts, Dockerfile, licences and provenance. Compose builds `erd-report-server:1.3.0` from this folder. |
| `sdk/typescript/` | The TypeScript SDK. |
| `sdk/python/` | The Python SDK. |
| `sdk/go/` | The Go SDK (`sdk/go/VERSION` holds its version for the badge). |
| `sdk/php/` | The PHP SDK (`sdk/php/VERSION` holds its version for the badge). |
| `sdk/ruby/` | The Ruby SDK (`sdk/ruby/VERSION` holds its version for the badge). |
| `sdk/java/` | The Java SDK (`sdk/java/VERSION` holds its version for the badge). |
| `sdk/dotnet/` | The C#/.NET SDK (`sdk/dotnet/VERSION` holds its version for the badge). |
| `sdk/kotlin/` | The Kotlin SDK (`sdk/kotlin/VERSION` holds its version for the badge). |
| `examples/shared/public/` | The demo pages and assets, shared by all languages. |
| `examples/typescript/` | The TypeScript demo: server and `compose.yaml`. |
| `examples/python/` | The Python demo: server and `compose.yaml`. |
| `examples/go/` | The Go demo: server, `go.mod` and `compose.yaml`. |
| `examples/php/` | The PHP demo: server and `compose.yaml`. |
| `examples/ruby/` | The Ruby demo: server and `compose.yaml`. |
| `examples/java/` | The Java demo: server, `run.sh` and `compose.yaml`. |
| `examples/dotnet/` | The .NET demo: server, `run.sh` and `compose.yaml`. |
| `examples/kotlin/` | The Kotlin demo: server, `run.sh` and `compose.yaml`. |
| `shared/examples/` | Example templates with sample data for reports, labels and receipts. |
| `shared/template.json`, `shared/data.json` | The shared invoice template and data. |

Each language has its own compose file. A new language adds `sdk/<language>/` and
`examples/<language>/`. It uses the pages in `examples/shared/public/` and does not change
the others. The Go demo runs in `golang:1.27-alpine`, the PHP demo in `php:8.2-cli`,
the Ruby demo in `ruby:3.3-slim`, the Java and Kotlin demos in `eclipse-temurin:21-jdk`, and the
.NET demo in `mcr.microsoft.com/dotnet/sdk:10.0`. The Kotlin demo downloads the official Kotlin
compiler into the `kotlin-toolchain` Docker volume on its first start. `ERD_REPORT_IMAGE` sets
the tag of the report server image that compose builds, as in the other demos.

## Licence

A licence for this repo is not added yet; it will be added last. The files in `designer/`
keep the terms of the designer release they come from (see `designer/NOTICE.txt` and
`designer/PROVENANCE`). Host the designer with its own application; do not publish it on a
public CDN.

## Shared report examples

The canonical gallery is `ERD-TSVM/examples/reports/gallery/`. Read its README
before changing a design, its sample data or menu metadata. Treat `shared/examples/` as generated. All demo servers share these files.

From this repository root with Node 26 and sibling checkouts, run

```sh
node ../ERD-TSVM/scripts/sync-report-examples.mjs --write --reporting .
node ../ERD-TSVM/scripts/sync-report-examples.mjs --check --reporting .
```

Review local changes before writing. Run the full sync in ERD-TSVM for every
gallery change and include the generated files in each downstream release.
