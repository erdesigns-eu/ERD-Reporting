# ERD Reporting: end-to-end example

This repo shows the full reporting stack in one TypeScript example:

1. **Designer**: the report designer embedded in our own web pages, not its stock demo page.
2. **Report server**: a container that turns a template and data into a document.
3. **SDK**: the TypeScript client in `sdk/typescript/`. The demo server calls it to render.

The demo has three pages that use the same designer with another target:

| Page | Target | Output formats |
|---|---|---|
| `/reports` | Paper report (`composition: { mode: 'report' }`) | PNG, PDF, DOCX, XLSX, HTML |
| `/labels` | Label (`composition: { mode: 'label' }`) | PNG, PDF and the label's printer language: ZPL, TSPL, EPL2 or DYMO |
| `/receipts` | Receipt (`composition.targets: { paper: false, label: false, receipt: true }`) | PNG, PDF, ESC/POS |

On every page you can pick an example, edit the template in the designer, change the sample
data, press **Render**, see the result in the browser and **Download** it with the right file
extension. The designer runs fully in the browser; rendering happens on the demo server with
the TypeScript SDK.

You need Docker. No API key is needed.

## Quick start

1. Get the report server image. It is built locally; it is not on a registry yet.
   Build it from the Report Cloud repo, then tag it `erd-report-server:1.3.0`.
2. Start the report server and the demo server:

   ```bash
   cd examples/typescript
   docker compose up -d
   ```

3. Open <http://127.0.0.1:3000>.
4. Stop everything:

   ```bash
   docker compose down
   ```

If your image has another tag, set `ERD_REPORT_IMAGE` first, for example
`ERD_REPORT_IMAGE=erd-report-server:1.3.0`.

The demo server listens on port 3000 (`PORT` and `HOST` change that). It reaches the report
server through `ERD_REPORT_URL`; inside compose that is `http://report-server:8080`.

## How the demo is built

| File | Role |
|---|---|
| `examples/typescript/server.ts` | Node HTTP server: serves the pages, the designer files and `/assets`, and exposes `GET /api/examples/:kind`, `POST /api/render`. The render route calls `client.render({ template, data, format })` from `sdk/typescript`. No npm dependencies. |
| `examples/typescript/public/index.html` | Overview page with links to the three target demos. |
| `examples/typescript/public/reports.html` | Demo page for paper reports. |
| `examples/typescript/public/labels.html` | Demo page for labels. |
| `examples/typescript/public/receipts.html` | Demo page for receipts. |
| `examples/typescript/public/assets/demo.js` | Shared page code: loads an example, calls `ErdReportDesigner.mountReportDesigner({ root, template, composition, fonts })`, reads `designer.documentJson()`, posts it to `/api/render`, previews the response and offers the download. |
| `examples/typescript/public/assets/demo.css` | Layout and styling for the demo pages. |
| `examples/typescript/server.test.ts` | Tests for the server routes and the three targets, against a real report server. |
| `examples/typescript/compose.yaml` | Starts `report-server` and the demo server. |

The page embeds the designer like this (the full snippet is in the "How this page embeds the
designer" block on each page):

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
| `designer/` | The report designer v2.9.5 (browser script, stylesheet, fonts, schema). |
| `sdk/typescript/` | The TypeScript SDK and its own tests. |
| `examples/typescript/` | The TypeScript demo: server, pages, assets, tests and `compose.yaml`. |
| `shared/examples/` | Example templates with sample data for reports, labels and receipts. |
| `shared/template.json`, `shared/data.json` | The shared invoice template and data. |
| `protocol/`, `sdk/golden/` | Test data that the SDK tests use. |

Each language has its own compose file. A new language adds `sdk/<language>/` and
`examples/<language>/`. It does not change the others.

## Tests

The demo tests run against a running report server (`ERD_REPORT_URL`, default
`http://127.0.0.1:8080`). Start the stack first, then run:

```bash
cd examples/typescript
docker compose up -d
docker compose exec typescript node --test server.test.ts
npm run typecheck   # needs npm install in sdk/typescript once
```

The tests check the pages, the designer assets, path traversal, the example endpoints, and
real renders for each target: report PDF/PNG/DOCX/XLSX, label PNG/PDF/ZPL, receipt PNG/PDF/ESC/POS.

Test the TypeScript SDK itself:

```bash
cd sdk/typescript
npm install
npm run typecheck
npm test
```

## Licence

A licence for this repo is not added yet; it will be added last. The files in `designer/`
keep the terms of the designer release they come from (see `designer/NOTICE.txt` and
`designer/PROVENANCE`). Host the designer with your own application; do not publish it on a
public CDN.
