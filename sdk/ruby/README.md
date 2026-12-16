# ERD Report client — Ruby

One client, three transports: Cloud, the self-hosted container and the local renderer binary.
The constructor decides from what it was given, and the request, result and errors are the same
whichever it is — like the TypeScript, PHP and Python clients.

No gems: standard library only (`net/http`, `json`, `open3`).

```ruby
$LOAD_PATH.unshift 'clients/report-client-ruby/lib'
require 'erd_report_client'

client = ERDesigns::ReportClient::Client.new(renderer_path: '/opt/erd/bin/erd-report-render')
```

## Choosing the transport

| Constructor key | Cloud | Container (LAN/local) | Binary |
|---|---|---|---|
| `base_url:` | required | required | — |
| `api_key:` | required | optional (only behind a proxy that asks for it) | — |
| `renderer_path:` | — | — | optional; defaults to `ERD_REPORT_RENDERER` or `erd-report-render` |
| `mode:` | `'cloud'` | `'container'` | `'binary'` |
| `timeout_ms:` | request timeout | request timeout | process timeout (kill) |
| `max_concurrency:` | optional; default from health | optional; default from health | optional; default 1 |
| `signing_profiles:` | — | — | name → PEM paths on this machine |

The mode is inferred: `base_url` plus `api_key` is Cloud, `base_url` alone is the container,
`renderer_path` (or the environment default) is the binary. Passing both `base_url` and
`renderer_path` is an error — the client does not guess. `Client.from_env` reads
`ERD_REPORT_URL`, `ERD_REPORT_API_KEY`, `ERD_REPORT_RENDERER`, `ERD_REPORT_MODE` and
`ERD_REPORT_TIMEOUT_MS`.

## One request, every transport

```ruby
request = ERDesigns::ReportClient::RenderRequest
          .pdf(template)
          .with_data(customer: customer, total: 1234.50)
          .with_locale('nl-BE')
          .with_time_zone('Europe/Brussels')
          .with_now('2026-11-26T09:00:00Z')
          .with_signing_profile('acme-2026')

result = client.render(request)
result.bytes          # the document
result.pages          # 2
result.content_type   # application/pdf
result.request_id     # the server's X-Request-ID
result.save('invoice.pdf')
```

`render_to_file(path, request)` renders and writes in one call. `render_stream(request)` starts a
document stream: `metadata` comes from the response head, `chunks` is an enumerator over the body,
and `result` buffers it into the same shape as `render`. A stream is consumed once; the binary
transport refuses streaming with `UnsupportedCapabilityError('streaming')` instead of buffering
and pretending to stream.

`capabilities` (fed by `health`) answers what the transport can do, including `maxConcurrency` and
whether signing profiles are advertised. A request that asks for something the chosen transport
cannot do — `template_id` on a container, a `signing_profile` the server does not advertise —
fails *before* sending with one `UnsupportedCapabilityError`, rather than silently dropping the
member.

## Batches

`render_many(requests, concurrency = nil)` renders a list and answers the results in request
order. The pool is the transport's concurrency (8 for Cloud until its API reports one, the
container's `concurrency.max`, 1 for the binary, or `max_concurrency`). An explicit number is capped
at that maximum on the HTTP transports; on the binary the default of one process is only a default,
so there the number you pass is the pool. Each request runs on its own thread, so an HTTP batch and a binary batch
are both genuinely parallel.

The first failure stops new renders; the ones already running finish and that first failure is
then raised. A retry takes a slot like any other render, so a batch never exceeds its limit.

```ruby
results = client.render_many([invoice, label, receipt])
results = client.render_many(many, 4)   # four at a time, never more than the transport allows
```

`Client.new(..., retries: 2, retry_delay_ms: 250)` retries a render that failed with a retryable
error; a request without an `Idempotency-Key` gets one generated (`erd-retry-…`) for every attempt
of the same request, so a timeout after the engine accepted the work cannot render the document
twice.

## Async jobs

```ruby
id = client.render_async(request)   # POST /v1/jobs, 202 + Location
client.job(id)                       # 'running', or a RenderResult once it finished
```

Jobs exist on the container only; asking Cloud or the binary raises
`UnsupportedCapabilityError('asyncJobs')`.

## Errors

Every refusal is a `ReportError` with `code`, `status`, `exit_code`, `pointer`, `detail`,
`request_id` and `retryable?`. Client-side refusals are `ClientConfigError` and
`UnsupportedCapabilityError`; an unreachable transport is a `ConnectionError`.

## Typed report builder

`ERDesigns::ReportClient::Builder` builds the report template as typed values and ends in the exact
JSON document a render request carries. Vocabularies are modules of string constants, drafts are
frozen value objects with one setter per property, and the model is checked when the report is
defined. It needs only the standard library.

```ruby
B = ERDesigns::ReportClient::Builder

report = B.define_report(
  metadata: { id: 'invoice', name: 'Invoice' },
  pages: [B::Page.of(
    width: 595.28, height: 841.89, elements: [],
    bands: [B::Band.detail(
      height: 18, data_source: 'order.lines',
      elements: [B::El.text(**B.bind('line.description'), frame: { x: 40, y: 2, width: 300, height: 14 })
                      .align(B::Vocabulary::TextAlign::End)]
    )]
  )]
)

result = client.render(ERDesigns::ReportClient::RenderRequest.pdf(report.template))
```

- Keys are snake_case (`data_source`, `asset_id`); the wire names are accepted too. `Page.of`,
  `Band.<kind>`, `El.<kind>` and `Target.<kind>` start a draft; every setter returns a new draft.
- An unknown member, an unknown `kind`, a value outside its vocabulary, a value of the wrong type and a
  missing required member raise `ArgumentError` naming the path. A `nil` member is dropped.
- Identifiers you leave out are proposed per page (`text-1`, `detail-1`, `page-1`); the target defaults
  to paper. `Builder::Units.mm` and `Units.inch` give points.
- A label's or a receipt's page size follows from its target: write those pages with `Builder.label_page(...)`
  and `Builder.receipt_page(...)` and state no size. `define_report` derives the width and height from the
  media (millimetres, or the DYMO roll's `sku`) or the receipt's `paper_width` and `density`; `receipt_page`
  takes the design `height` in points. A `width` or `height` you state anyway, a page entry point against the
  wrong target kind, and a target that cannot size the page (an unknown `sku`, a missing density) raise
  `ClientConfigError`, which names the member or sku. `Page.of` stays the raw form.
- `report.template` is the frozen wire hash, `JSON.generate(report)` the text, `report.with(...)` a
  patched copy.
- `lib/erd_report_client/builder/generated/` is written by `node scripts/sdk-gen/generate.mjs --lang ruby`
  from the template model; do not edit it. The rest of `lib/erd_report_client/builder/` is the
  hand-written layer.
