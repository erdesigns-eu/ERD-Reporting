# ERD Reporting

Build reports, shipping labels and receipts into your app. Design a template in the browser, fill it with JSON data and generate a file using the ERD Reporting SDK for your language.

![ERD Reporting designer with the European invoice template on the left and its sample data and PDF preview on the right](docs/designer.png)

## Run the demo

You need Git and Docker with Docker Compose. Docker runs both the app and the report server locally. No API key or local language runtime is required.

### 1. Clone the repository

```sh
git clone https://github.com/erdesigns-eu/ERD-Reporting.git
cd ERD-Reporting
```

### 2. Choose your language

To run the TypeScript demo from the repository root, use

```sh
cd examples/typescript
docker compose up
```

For another language, use the matching `cd` command below, then run `docker compose up`.

| Language | Open the folder | Backend code |
|---|---|---|
| TypeScript | `cd examples/typescript` | [server.ts](examples/typescript/server.ts) |
| PHP | `cd examples/php` | [server.php](examples/php/server.php) |
| Go | `cd examples/go` | [server.go](examples/go/server.go) |
| Python | `cd examples/python` | [server.py](examples/python/server.py) |
| Ruby | `cd examples/ruby` | [server.rb](examples/ruby/server.rb) |
| Java | `cd examples/java` | [ErdReportingDemo.java](examples/java/ErdReportingDemo.java) |
| C# (.NET) | `cd examples/dotnet` | [Program.cs](examples/dotnet/Program.cs) |
| Kotlin | `cd examples/kotlin` | [ErdReportingDemo.kt](examples/kotlin/ErdReportingDemo.kt) |

Docker downloads missing images on the first run. The Kotlin demo also downloads its compiler. Once the app starts, open [the demo](http://127.0.0.1:3000) in your browser. Leave the terminal running.

All demos use ports **3000** and **8080**. Press **Ctrl+C** to stop the demo before starting another one.

### 3. Create your first PDF

1. Open [Reports](http://127.0.0.1:3000/reports) and select **Invoice** under **Example template**.
2. In **Sample data (JSON)**, change the invoice number from `2026-0042` to `INV-001`.
3. Choose **PDF** under **Output format** and click **Render**.
4. Check the new invoice number in the preview and click **Download**.

To see how the app creates the file, open the backend code for your language above and find `/api/render`. This is where the app passes the template, data and output format to the SDK.

## What else can I make?

| Open | Try | Output |
|---|---|---|
| [Reports](http://127.0.0.1:3000/reports) | European invoice | Peppol XML or Factur-X PDF |
| [Reports](http://127.0.0.1:3000/reports) | SEPA payments, direct debits or bank statements | ISO 20022 XML |
| [Reports](http://127.0.0.1:3000/reports) | Sales lines export | CSV, TSV or JSON |
| [Reports](http://127.0.0.1:3000/reports) | Service notices | PDF/A or PDF/UA |
| [Labels](http://127.0.0.1:3000/labels) | Shipping labels and price tags | PDF, PNG, ZPL, TSPL, EPL2, CPCL or DYMO |
| [Receipts](http://127.0.0.1:3000/receipts) | Till receipts and kitchen tickets | PDF, PNG or ESC/POS |

Reports also support DOCX, XLSX, HTML, PNG, JPEG and WebP. Available formats depend on the selected template.

## Licence

A licence for this repo is not added yet; it will be added last. The files in `designer/`
keep the terms of the designer release they come from (see `designer/NOTICE.txt` and
`designer/PROVENANCE`). Host the designer with its own application; do not publish it on a
public CDN.
