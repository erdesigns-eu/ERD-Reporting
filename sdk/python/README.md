# erd-report-client (Python)

One client for the three ERD Report transports. The constructor decides from what you give it, and
the request, result and errors are the same whichever it is.

Python 3.10+, standard library only (no `requests`).

```python
from erd_report_client import Client, RenderRequest

client = Client(renderer_path="/usr/local/bin/erd-report-render")
# or: Client(base_url="http://127.0.0.1:8080")                       # container, no key
# or: Client(base_url="https://report.example.com", api_key=key)     # Cloud

result = (
    RenderRequest.pdf(template)
    .with_data({"name": "Ada"})
    .with_locale("nl-NL")
    .with_signing_profile("acme")
)

result.bytes          # the document
result.content_type   # application/pdf
result.pages
result.save("/tmp/invoice.pdf")
client.render(...)    # synchronous; one call is one render
```

## How the constructor picks a transport

| Given | Transport |
| --- | --- |
| `base_url` + `api_key` | `cloud` |
| `base_url` without `api_key` | `container` |
| `renderer_path`, or neither | `binary` (default `erd-report-render`, or `$ERD_REPORT_RENDERER`) |

`base_url` and `renderer_path` together are refused; pass `mode="cloud"`, `"container"` or
`"binary"` to disambiguate. `Client.from_env()` reads `ERD_REPORT_URL`, `ERD_REPORT_API_KEY`,
`ERD_REPORT_RENDERER`, `ERD_REPORT_MODE` and `ERD_REPORT_TIMEOUT_MS`.

Options: `timeout_ms` (default 120000), `max_concurrency`, `signing_profiles` (binary only),
`fonts_path`, `resources_path` (binary only).

## Signing

A request names a signing profile; it never carries PEM paths.

- **Cloud and container** resolve the profile server-side. A container that does not advertise the
  capability refuses with `UnsupportedCapabilityError` before anything is sent — it never renders
  unsigned instead.
- **Binary** resolves the name locally against `signing_profiles`:

```python
Client(
    renderer_path=path,
    signing_profiles={
        "acme": {"certificate": "/etc/erd/acme.pem", "privateKey": "/etc/erd/acme.key"},
    },
)
```

An unknown profile is `ClientConfigError`. Profiles belong to `pdf`; signing an image is refused.

A signed PDF needs a signing time: the container's renderer has no clock, so pass `with_now()` (an ISO-8601
timestamp) with the request; without it the engine refuses with `EPDF_SIGNATURE`.


## Typed report builder

`define_report` builds a template from typed values instead of hand-written JSON. Every element,
band, property and vocabulary value comes from the template SSoT (`scripts/sdk-gen`), and the
generated `TypedDict`s and `Literal` aliases let a type checker refuse a wrong member name or value.
The built report's `template` is the document a render request already carries.

```python
from erd_report_client import Client, RenderRequest
from erd_report_client.builder import band, bind, define_report, el, page

report = define_report(
    metadata={"id": "invoice", "name": "Invoice"},
    pages=[
        page(
            width=595.28,
            height=841.89,
            elements=[],
            bands=[
                band.page_header(
                    height=40,
                    elements=[
                        el.text(
                            **bind("'Invoice ' + order.id"),
                            size=18,
                            frame={"x": 40, "y": 8, "width": 300, "height": 24},
                        ),
                    ],
                ),
            ],
        ),
    ],
)

result = client.render(RenderRequest.pdf(report.template).with_data(data))
```

`el.<kind>(...)`, `band.<kind>(...)` and `page(...)` take keyword arguments in snake_case; the
required members are required arguments, the rest default to `None` (unset). They return immutable
drafts; each draft also has one setter per property (`el.text(...).bold(True)`). Vocabulary values
are constants (`ReportVocabulary.ImageFit.CONTAIN`). Nested objects (`frame`, `media`, table columns)
are plain dictionaries with the wire names. Identifiers you leave out are proposed (`text-1`,
`detail-1`, `page-1`). `report.template` returns a copy, `report.to_json()` the text. Units:
`mm(25.4)` and `inch(1)` give points. The generated code is `erd_report_client/builder/generated/`.

A label's or a receipt's page size follows from its target, so write those pages with `label_page(...)` and
`receipt_page(...)` and state no size: `define_report` derives the width and height from the media (millimetres,
or the DYMO roll's `sku`) or the receipt's `paper_width` and `density`. `receipt_page` takes the design `height`
in points. A `width` or `height` you state anyway, a page entry point against the wrong target kind, and a target
that cannot size the page (an unknown `sku`, a missing density) raise `ClientConfigError`, which names the member
or sku. `page(...)` stays the raw form and sends what you wrote.

## Concurrency

`client.max_concurrency` is what the transport advertises: the container's `concurrency.max`, 8 for
Cloud until its API reports a number, 1 for the binary, or your `max_concurrency`. `render()` is
synchronous, so the client does not queue renders itself; the number is for sizing the caller's
thread or process pool.

Health is part of the contract: when it cannot be reached the render fails with the health route's
error instead of guessing a limit. A `signing_profile` is refused unless the server advertises it,
never rendered unsigned.

## Async jobs

The container can hold a render and hand back a job id:

```python
job_id = client.render_async(RenderRequest.pdf({"pages": pages}))
state = client.job(job_id)
while state == "running":
    time.sleep(0.5)
    state = client.job(job_id)
# state is a RenderResult, or the refusal's ReportError was raised
```

`render_async()` and `job()` exist on the container transport only. A refusal - a full registry
(`EHTTP_JOBS_FULL`), a queue over its byte bound (`EHTTP_JOBS_BYTES`) or a render the engine
rejects - is accepted as a job and reported by `job()` as the same `ReportError` the synchronous
call would raise. Finished jobs are forgotten ten minutes later.

## The container's render route

A container 1.1 renders through the Cloud-shaped `POST /v1/render`: `render()` always posts the
JSON body, never the protocol-2 byte stream. There is no route switch and no health-dependent
fallback — a server that cannot serve the route reports its refusal, and a failing health route
fails the render. The result carries the server's `X-Request-ID` as `result.request_id`.

```python
client.capabilities().json_render    # True on a 1.1 container
client.capabilities().streaming      # False on the binary, True on Cloud and the container
client.capabilities().idempotency    # True on Cloud and a 1.1 container
```

`with_idempotency_key()` is accepted on Cloud and on the container. One key may be reused only
with the same body: a repeat replays the first answer, a different body answers 409
`idempotency_conflict`. The binary has no HTTP retry to protect, so it refuses the key.

## Streaming, batches and retries

```python
stream = client.render_stream(RenderRequest.pdf({"pages": pages}))
stream.metadata.pages                 # known before the first body byte
with open("invoice.pdf", "wb") as handle:
    for chunk in stream.chunks():
        handle.write(chunk)
# or, for a document that fits in memory:
result = stream.result()
```

A stream is consumed once. Cloud and the container stream; the binary writes one buffered
document, so `render_stream()` refuses it with `UnsupportedCapabilityError`.

`render_many()` renders a list in request order with a thread pool sized to the transport's
concurrency (or `concurrency=`; on the HTTP transports never more than that number, on the binary
the default of one process is only a default, so there the number you pass is the pool); the first
failure stops new renders, lets the running ones finish and is then raised.

```python
results = client.render_many([invoice, label, receipt])
```

`Client(retries=2, retry_delay_ms=250)` retries a render that failed with `retryable` (429/503/504
or a connection failure). On the HTTP transports a retried request without a key gets a generated
one, so the engine never renders the same request twice; `with_max_retries()` overrides the count
per request. `render_to_file(path, request)` renders and writes the document, returning the same
result.

## Errors

Every failure is a `ReportError` with the same fields:

```python
from erd_report_client import ReportError

try:
    client.render(request)
except ReportError as error:
    error.code        # ETEMPLATE_INVALID, template_not_found, ECLIENT_UNSUPPORTED, ...
    error.status      # HTTP status, or the status the exit code maps to
    error.exit_code   # the engine's exit code, when a binary produced it
    error.pointer     # the JSON pointer the engine blamed
    error.detail
    error.request_id
    error.retryable    # 429/503/504, or a connection failure
```

`ClientConfigError`, `UnsupportedCapabilityError` and `ReportConnectionError` are the subclasses;
`ClientConfigError` also covers malformed requests (a password on a PDF, a page on a PDF, ...).
