# erd-report-client (PHP)

One client for the three ERD Report transports. The constructor decides from what you give it, and
the request, result and errors are the same whichever it is — so moving a service from the local
binary to the container to Cloud is a configuration change, not a rewrite.

Requires PHP 8.2+, `ext-curl` and `ext-json`; no other dependencies.

```php
require 'clients/report-client-php/autoload.php';   // or composer's autoloader

use ERDesigns\ReportClient\Client;
use ERDesigns\ReportClient\RenderRequest;

$client = new Client(['rendererPath' => '/usr/local/bin/erd-report-render']);
// or: new Client(['baseUrl' => 'http://127.0.0.1:8080'])        // container, no key
// or: new Client(['baseUrl' => 'https://report.example.com', 'apiKey' => $key])

$result = $client->render(
    RenderRequest::pdf($template)
        ->withData(['name' => 'Ada'])
        ->withLocale('nl-NL')
        ->withSigningProfile('acme')
);

$result->bytes();        // the document
$result->contentType();  // application/pdf
$result->pages();
$result->save('/tmp/invoice.pdf');
```

## How the constructor picks a transport

| Given | Transport |
| --- | --- |
| `baseUrl` + `apiKey` | `cloud` |
| `baseUrl` without `apiKey` | `container` |
| `rendererPath`, or neither of the above | `binary` (default path `erd-report-render`, or `$ERD_REPORT_RENDERER`) |

`baseUrl` and `rendererPath` together are refused, because the intent is ambiguous; pass
`mode` (`'cloud'`, `'container'` or `'binary'`) to say which one you mean. `Client::fromEnv()`
reads `ERD_REPORT_URL`, `ERD_REPORT_API_KEY`, `ERD_REPORT_RENDERER`, `ERD_REPORT_MODE` and
`ERD_REPORT_TIMEOUT_MS`.

Options: `timeoutMs` (default 120000), `maxConcurrency`, `signingProfiles` (binary only),
`fontsPath`, `resourcesPath` (binary only).

## Signing

A request names a signing profile; it never carries PEM paths.

- **Cloud and container** resolve the profile server-side. A container that does not advertise the
  capability refuses the request with `ECLIENT_UNSUPPORTED` before anything is sent — it never
  renders unsigned instead.
- **Binary** resolves the name locally against `signingProfiles`:

```php
new Client([
    'rendererPath' => $path,
    'signingProfiles' => [
        'acme' => ['certificate' => '/etc/erd/acme.pem', 'privateKey' => '/etc/erd/acme.key'],
    ],
]);
```

An unknown profile is `ECLIENT_CONFIG`. Profiles belong to `pdf`; signing an image is refused.

A signed PDF needs a signing time: the container's renderer has no clock, so pass `withNow()` (an ISO-8601
timestamp) with the request; without it the engine refuses with `EPDF_SIGNATURE`.


## Concurrency

`render()` is one request. `renderMany()` is the concurrent call: it runs up to the transport's
concurrency at once — 8 for Cloud until its API reports one, the container's `concurrency.max`, 1
for the binary, or what you passed as `maxConcurrency`. An explicit number is capped at that
maximum on the HTTP transports; for the binary the default of one process is only a default, so
there the number you pass is the pool. HTTP
batches share one `curl_multi` handle; binary batches run several renderer processes at once.
`$client->maxConcurrency()` reports the number the batch is paced by.

Health is part of the contract: when `health()` cannot be reached, the render or batch fails with
the health route's error instead of guessing a limit. A signing profile is refused unless the server
advertises it, never rendered unsigned.

## Async jobs

The container can hold a render and hand back a job id:

```php
$id = $client->renderAsync(RenderRequest::pdf(['pages' => $pages]));
$state = $client->job($id);
while ($state === 'running') {
    usleep(500_000);
    $state = $client->job($id);
}
// $state is a RenderResult, or the refusal's ReportException was thrown
```

`renderAsync()` and `job()` exist on the container transport only. A refusal - a full registry
(`EHTTP_JOBS_FULL`), a queue over its byte bound (`EHTTP_JOBS_BYTES`) or a render the engine
rejects - is accepted as a job and reported by `job()` as the same `ReportException` the
synchronous call would throw. Finished jobs are forgotten ten minutes later.

## The container's render route

A container 1.1 renders through the Cloud-shaped `POST /v1/render`: `render()` always posts the
JSON body, never the protocol-2 byte stream. There is no route switch and no health-dependent
fallback — a server that cannot serve the route reports its refusal, and a failing health route
fails the render. The result carries the server's `X-Request-ID` as `$result->requestId()`.

```php
$client->capabilities()['jsonRender'];   // true on a 1.1 container
$client->capabilities()['streaming'];    // false on the binary, true on Cloud and the container
$client->capabilities()['idempotency'];  // true on Cloud and a 1.1 container
```

`withIdempotencyKey()` is accepted on Cloud and on the container. One key may be reused only with
the same body: a repeat replays the first answer, a different body answers 409
`idempotency_conflict`. The binary has no HTTP retry to protect, so it refuses the key.

## Streaming, batches and retries

```php
$stream = $client->renderStream(RenderRequest::pdf(['pages' => $pages]));
$stream->metadata()['pages'];            // known before the first body byte
foreach ($stream->chunks() as $chunk) {
    fwrite($handle, $chunk);
}
// or, for a document that fits in memory:
$result = $stream->result();
```

A stream is consumed once. Cloud and the container stream; the binary writes one buffered
document, so `renderStream()` refuses it with `ECLIENT_UNSUPPORTED`.

`renderMany()` renders a list in parallel and answers the results in request order. Its pool is
the transport's concurrency; pass a second argument to cap the batch yourself. The first failure
stops new renders and is thrown once the ones already running have finished. A retry takes a slot
like any other render, so a batch never exceeds its limit; a retry still waiting for its backoff
when another request fails is dropped rather than started.

```php
$results = $client->renderMany([$invoice, $label, $receipt]);
$results = $client->renderMany($many, 4);   // four at a time
```

`new Client(['retries' => 2, 'retryDelayMs' => 250])` retries a render that failed with
`retryable()` (429/503/504 or a connection failure). On the HTTP transports a retried request
without a key gets a generated one, so the engine never renders the same request twice;
`withMaxRetries()` overrides the count per request. `renderToFile($path, $request)` renders and
writes the document, returning the same result.

## Errors

Every failure is a `ReportException` with one shape:

```php
try {
    $client->render($request);
} catch (ReportException $error) {
    $error->errorCode();  // ETEMPLATE_INVALID, template_not_found, ECLIENT_UNSUPPORTED, ...
    $error->status();     // HTTP status, or the status the exit code maps to
    $error->exitCode();   // the engine's exit code, when a binary produced it
    $error->pointer();    // the JSON pointer the engine blamed
    $error->detail();
    $error->requestId();
    $error->retryable();  // 429/503/504, or a connection failure
}
```

## Differences from the reference client

- `render()` is one synchronous request; `renderMany()` is the concurrent call, with a
  `curl_multi` pool on the HTTP transports and parallel renderer processes on the binary.
- `render()` takes a `RenderRequest`; there is no shortcut taking a bare array, so a typo in a
  manifest member cannot slip through.

## Typed report builder

`ERDesigns\ReportClient\Builder` builds the report template as typed values and ends in the exact
JSON document a render request carries. Vocabularies are string-backed enums, drafts are `readonly`
immutable classes with one setter per property, and the model is checked when the report is defined.

```php
use ERDesigns\ReportClient\Builder\Report;
use ERDesigns\ReportClient\Builder\Generated\{Band, El, Page};
use ERDesigns\ReportClient\Builder\Generated\Vocabulary\TextAlign;
use ERDesigns\ReportClient\RenderRequest;

$report = Report::define([
    'metadata' => ['id' => 'invoice', 'name' => 'Invoice'],
    'pages' => [Page::of([
        'width' => 595.28,
        'height' => 841.89,
        'elements' => [],
        'bands' => [Band::detail([
            'height' => 18,
            'dataSource' => 'order.lines',
            'elements' => [
                El::text([...Report::bind('line.description'), 'frame' => ['x' => 40, 'y' => 2, 'width' => 300, 'height' => 14]])
                    ->align(TextAlign::End),
            ],
        ])],
    ])],
]);

$result = $client->render(RenderRequest::pdf($report->template));
```

- Members use the wire names (`dataSource`, `assetId`). `Page::of`, `Band::<kind>`, `El::<kind>` and
  `Target::<kind>` start a draft; every setter returns a new draft and leaves the first unchanged.
- An unknown member, an unknown `kind`, a value outside its vocabulary, a value of the wrong type and
  a missing required member throw `InvalidArgumentException` naming the path. A `null` member is
  dropped.
- Identifiers you leave out are proposed per page (`text-1`, `detail-1`, `page-1`); the target defaults
  to paper. `Units::mm()` and `Units::inch()` give points.
- A label's or a receipt's page is written with `LabelPage::of([...])` or `ReceiptPage::of([...])`, and
  states no size: `Report::define` derives it from the target (`Generated\PageSize`, generated from the
  engine's media rules). A label page takes its width and height from `media.width` and `media.height`
  in millimetres, or from the DYMO roll catalogue by `media.sku`; a receipt page takes its width from
  `paperWidth` and `density` and states its design `height`. A `width` or `height` the author states
  anyway, a `paperKind` or `landscape`, a page for the wrong target kind, and a target that cannot
  size the page (an unknown sku, no media size, no usable density) throw `ClientConfigException`.
  `Page::of` stays the raw form and sends what you wrote.
- `BuiltReport` is `JsonSerializable`; `->template` is the array, `->toJson()` the text, `->with([...])` a
  patched copy.
- `src/Builder/Generated/` is written by `node scripts/sdk-gen/generate.mjs --lang php` from the template
  model; do not edit it. `Draft`, `Wire`, `Report`, `BuiltReport`, `IdentifierScope` and `Units` in
  `src/Builder/` are the hand-written layer.
