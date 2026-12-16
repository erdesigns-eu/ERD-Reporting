<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/**
 * One client, three transports: the constructor decides from what it was given, and the request,
 * result and errors are the same whichever it is.
 */
final class Client
{
    private const DEFAULT_TIMEOUT_MS = 120_000;

    private const FORMATS = [
        'pdf', 'docx', 'xlsx', 'html', 'peppol', 'facturx', 'iso20022', 'csv', 'tsv', 'json', 'png', 'jpeg', 'webp', 'zpl', 'tspl', 'epl2', 'cpcl', 'dymo', 'escpos',
    ];

    private string $mode;
    private ?string $baseUrl;
    private ?string $apiKey;
    private ?string $rendererPath;
    private int $timeoutMs;
    private int $retries;
    private int $retryDelayMs;
    private ?int $maxConcurrencyOption;
    /** @var array<string, array<string, mixed>> */
    private array $signingProfiles;
    private ?string $fontsPath;
    private ?string $resourcesPath;
    private int $limit = 1;
    private bool $limitResolved = false;
    /** @var array<string, mixed>|null */
    private ?array $capabilities = null;

    /**
     * @param array{baseUrl?: string, apiKey?: string, rendererPath?: string, mode?: string,
     *              timeoutMs?: int, maxConcurrency?: int, retries?: int, retryDelayMs?: int,
     *              signingProfiles?: array<string, array<string, mixed>>,
     *              fontsPath?: string, resourcesPath?: string} $options
     */
    public function __construct(array $options = [])
    {
        $timeoutMs = (int) ($options['timeoutMs'] ?? self::DEFAULT_TIMEOUT_MS);
        if ($timeoutMs <= 0) {
            throw new ClientConfigException('timeoutMs must be a positive number of milliseconds');
        }
        $this->timeoutMs = $timeoutMs;
        $this->retries = max(0, (int) ($options['retries'] ?? 0));
        $this->retryDelayMs = max(0, (int) ($options['retryDelayMs'] ?? 250));
        $this->maxConcurrencyOption = isset($options['maxConcurrency'])
            ? max(1, (int) $options['maxConcurrency'])
            : null;
        $this->baseUrl = isset($options['baseUrl']) ? (string) $options['baseUrl'] : null;
        $this->apiKey = isset($options['apiKey']) && $options['apiKey'] !== '' ? (string) $options['apiKey'] : null;
        $this->signingProfiles = $options['signingProfiles'] ?? [];
        $this->fontsPath = isset($options['fontsPath']) ? (string) $options['fontsPath'] : null;
        $this->resourcesPath = isset($options['resourcesPath']) ? (string) $options['resourcesPath'] : null;

        $mode = $options['mode'] ?? $this->inferMode($options);
        $this->mode = match ($mode) {
            'cloud', 'container', 'binary' => $mode,
            default => throw new ClientConfigException('unknown mode "' . (string) $mode . '"'),
        };
        if ($this->mode === 'cloud') {
            if ($this->baseUrl === null) {
                throw new ClientConfigException('the cloud transport needs baseUrl');
            }
            if ($this->apiKey === null) {
                throw new ClientConfigException('the cloud transport needs apiKey');
            }
            $this->rendererPath = null;
        } elseif ($this->mode === 'container') {
            if ($this->baseUrl === null) {
                throw new ClientConfigException('the container transport needs baseUrl');
            }
            $this->rendererPath = null;
        } else {
            $this->rendererPath = isset($options['rendererPath']) && $options['rendererPath'] !== ''
                ? (string) $options['rendererPath']
                : (getenv('ERD_REPORT_RENDERER') ?: 'erd-report-render');
        }
    }

    /** Builds a client from ERD_REPORT_URL, ERD_REPORT_API_KEY and ERD_REPORT_RENDERER. */
    public static function fromEnv(?array $env = null): self
    {
        $env ??= getenv();
        $options = [];
        if (($env['ERD_REPORT_URL'] ?? '') !== '') {
            $options['baseUrl'] = $env['ERD_REPORT_URL'];
        }
        if (($env['ERD_REPORT_API_KEY'] ?? '') !== '') {
            $options['apiKey'] = $env['ERD_REPORT_API_KEY'];
        }
        if (($env['ERD_REPORT_RENDERER'] ?? '') !== '') {
            $options['rendererPath'] = $env['ERD_REPORT_RENDERER'];
        }
        if (in_array($env['ERD_REPORT_MODE'] ?? '', ['cloud', 'container', 'binary'], true)) {
            $options['mode'] = $env['ERD_REPORT_MODE'];
        }
        if (isset($env['ERD_REPORT_TIMEOUT_MS']) && (int) $env['ERD_REPORT_TIMEOUT_MS'] > 0) {
            $options['timeoutMs'] = (int) $env['ERD_REPORT_TIMEOUT_MS'];
        }

        return new self($options);
    }

    /** Renders one document. The same call works on every transport. */
    public function render(RenderRequest $request): RenderResult
    {
        $prepared = $this->prepareRender($request);
        $this->ensureLimit();
        $retries = $prepared['retries'];
        $timeoutMs = $prepared['timeoutMs'];

        for ($attempt = 0; ; $attempt++) {
            try {
                return match ($this->mode) {
                    'cloud' => $this->renderCloud($prepared['request'], $timeoutMs),
                    'container' => $this->renderContainer($prepared['request'], $timeoutMs),
                    'binary' => $this->renderBinary($prepared['request'], $timeoutMs),
                };
            } catch (ReportException $error) {
                if ($attempt >= $retries || !$error->retryable()) {
                    throw $error;
                }
                usleep($this->retryDelayMs * 1000 * ($attempt + 1));
            }
        }
    }

    /**
     * Renders every request and answers the results in request order, with up to the transport's
     * concurrency (or $concurrency) running at once. The first failure stops new renders and is
     * thrown once the ones already running have finished.
     *
     * @param list<RenderRequest> $requests
     * @return list<RenderResult>
     */
    public function renderMany(array $requests, ?int $concurrency = null): array
    {
        if ($requests === []) {
            return [];
        }
        $prepared = [];
        foreach ($requests as $request) {
            if (!$request instanceof RenderRequest) {
                throw new ClientConfigException('renderMany() takes RenderRequest objects');
            }
            $prepared[] = $this->prepareRender($request);
        }
        $this->ensureLimit();
        if ($concurrency === null) {
            $limit = $this->limit;
        } elseif ($this->mode === 'binary') {
            // The binary's default of one process is a default, not a capacity: the caller owns
            // this machine, so an explicit number is the pool size.
            $limit = max(1, $concurrency);
        } else {
            $limit = max(1, min($concurrency, $this->limit));
        }

        return $this->mode === 'binary'
            ? $this->renderManyBinary($prepared, $limit)
            : $this->renderManyHttp($prepared, $limit);
    }

    /**
     * The preflight render() and renderMany() share: capability refusals, the retry policy and
     * the generated idempotency key (one key for every attempt of the same request).
     *
     * @return array{request: RenderRequest, format: string, timeoutMs: int, retries: int}
     */
    private function prepareRender(RenderRequest $request): array
    {
        $values = $request->toArray();
        if (isset($values['idempotencyKey']) && $this->mode === 'binary') {
            throw new UnsupportedCapabilityException(
                'idempotency',
                'a local renderer has no HTTP retry to make idempotent; the key is a Cloud and container feature',
                $this->mode
            );
        }
        if (!isset($values['template']) && !isset($values['templateId'])) {
            throw new ClientConfigException('a template or a templateId is required');
        }
        if (isset($values['templateId']) && $this->mode !== 'cloud') {
            throw new UnsupportedCapabilityException(
                'templatesById',
                'rendering a stored template by id is a Cloud feature; send the template itself',
                $this->mode
            );
        }
        if (isset($values['signingProfile']) && $this->mode === 'container') {
            $capabilities = $this->capabilities();
            if (($capabilities['signingProfiles'] ?? false) !== true) {
                throw new UnsupportedCapabilityException(
                    'signingProfile',
                    'the server does not advertise signing profiles',
                    $this->mode
                );
            }
        }

        $retries = max(0, (int) ($values['maxRetries'] ?? $this->retries));
        if ($retries > 0 && $this->mode !== 'binary' && !isset($values['idempotencyKey'])) {
            $request = $request->withIdempotencyKey('erd-retry-' . bin2hex(random_bytes(16)));
        }

        return [
            'request' => $request,
            'format' => $request->formatName(),
            'timeoutMs' => (int) ($values['timeoutMs'] ?? $this->timeoutMs),
            'retries' => $retries,
        ];
    }

    /**
     * Starts one document stream. The HTTP transports stream; the binary writes one buffered
     * document to stdout and refuses.
     */
    public function renderStream(RenderRequest $request): RenderStream
    {
        if ($this->mode === 'binary') {
            throw new UnsupportedCapabilityException(
                'streaming',
                'the binary transport produces one buffered document; use render()',
                $this->mode
            );
        }
        $values = $request->toArray();
        if (!isset($values['template']) && !isset($values['templateId'])) {
            throw new ClientConfigException('a template or a templateId is required');
        }
        if (isset($values['templateId']) && $this->mode !== 'cloud') {
            throw new UnsupportedCapabilityException(
                'templatesById',
                'rendering a stored template by id is a Cloud feature; send the template itself',
                $this->mode
            );
        }
        $format = $request->formatName();
        $body = $this->renderBody($values, $format);
        $headers = ['content-type' => 'application/json', 'accept' => 'application/pdf'];
        $path = '/v1/render';
        if ($this->mode === 'cloud') {
            if ($this->apiKey !== null) {
                $headers['authorization'] = 'Bearer ' . $this->apiKey;
            }
            if (isset($values['templateId'])) {
                $path = '/v1/render/template/' . rawurlencode((string) $values['templateId']);
            } else {
                $body['template'] = $values['template'];
            }
        } else {
            if (!isset($values['template'])) {
                throw new ClientConfigException('a template is required; templateId exists only on Cloud');
            }
            $body['template'] = $values['template'];
        }
        if (isset($values['idempotencyKey'])) {
            $headers['idempotency-key'] = (string) $values['idempotencyKey'];
        }

        $curl = curl_init($this->baseUrl . $path);
        if ($curl === false) {
            throw new ConnectionException('cannot initialise cURL');
        }
        $lines = [];
        foreach ($headers as $name => $value) {
            $lines[] = $name . ': ' . $value;
        }
        curl_setopt_array($curl, [
            CURLOPT_CUSTOMREQUEST => 'POST',
            CURLOPT_HTTPHEADER => $lines,
            CURLOPT_POSTFIELDS => WireJson::encode($body, JSON_UNESCAPED_SLASHES),
            CURLOPT_TIMEOUT_MS => (int) ($values['timeoutMs'] ?? $this->timeoutMs),
            CURLOPT_CONNECTTIMEOUT_MS => min((int) ($values['timeoutMs'] ?? $this->timeoutMs), 10_000),
        ]);
        $mode = $this->mode;

        return new RenderStream(
            $curl,
            function (array $responseHeaders) use ($format, $mode): array {
                $metadata = [
                    'format' => $format,
                    'contentType' => RenderResult::contentTypeFor($format),
                    'mode' => $mode,
                ];
                $declared = json_decode($responseHeaders['x-erd-result'] ?? '', true);
                if (is_array($declared) && isset($declared['page_count'])) {
                    $metadata['pages'] = (int) $declared['page_count'];
                    $metadata['durationMs'] = (int) ($declared['duration_ms'] ?? 0);
                } else {
                    if (isset($responseHeaders['x-page-count'])) {
                        $metadata['pages'] = (int) $responseHeaders['x-page-count'];
                    }
                    if (isset($responseHeaders['x-render-duration-ms'])) {
                        $metadata['durationMs'] = (int) $responseHeaders['x-render-duration-ms'];
                    }
                }
                if (isset($responseHeaders['x-request-id'])) {
                    $metadata['requestId'] = $responseHeaders['x-request-id'];
                }
                if (isset($responseHeaders['x-erd-target'])) {
                    $metadata['target'] = $responseHeaders['x-erd-target'];
                }

                return $metadata;
            },
            function (array $responseHeaders, int $status, string $document) use ($format, $mode): RenderResult {
                if ($mode === 'container') {
                    $declared = json_decode($responseHeaders['x-erd-result'] ?? '', true);
                    if (!is_array($declared)) {
                        throw new ClientConfigException('the container\'s X-Erd-Result is missing or not JSON');
                    }
                    $line = $declared;
                } else {
                    $line = [
                        'format' => $format,
                        'page_count' => (int) ($responseHeaders['x-page-count'] ?? 0),
                        'duration_ms' => (int) ($responseHeaders['x-render-duration-ms'] ?? 0),
                    ];
                }
                $line['outputBytes'] = strlen($document);
                if (isset($responseHeaders['x-request-id'])) {
                    $line['request_id'] = $responseHeaders['x-request-id'];
                }
                if (isset($responseHeaders['x-erd-target'])) {
                    $line['target'] = $responseHeaders['x-erd-target'];
                } elseif (isset($responseHeaders['x-render-target'])) {
                    $line['target'] = $responseHeaders['x-render-target'];
                }

                return new RenderResult($line, $document, $mode);
            },
            fn (int $status, array $responseHeaders, string $body): ReportException => $this->cloudError([
                'status' => $status,
                'headers' => $responseHeaders,
                'body' => $body,
            ])
        );
    }

    /** Renders and writes the document to $path; the result is the same one render() answers. */
    public function renderToFile(string $path, RenderRequest $request): RenderResult
    {
        $result = $this->render($request);
        if (file_put_contents($path, $result->bytes()) === false) {
            throw new ReportException('ECLIENT_FILE', 'cannot write ' . $path);
        }

        return $result;
    }

    /** @return array<string, mixed> */
    public function health(): array
    {
        if ($this->mode === 'binary') {
            $path = (string) $this->rendererPath;
            if (!is_file($path) || !is_executable($path)) {
                throw new ConnectionException('no executable renderer at ' . $path);
            }

            return ['mode' => 'binary', 'status' => 'ok', 'protocol' => 2, 'formats' => self::FORMATS];
        }

        $url = $this->mode === 'cloud'
            ? $this->baseUrl . '/v1/health'
            : $this->baseUrl . '/';
        $headers = [];
        if ($this->mode === 'cloud' && $this->apiKey !== null) {
            $headers['authorization'] = 'Bearer ' . $this->apiKey;
        }
        $response = $this->http('GET', $url, $headers, null);
        if ($response['status'] < 200 || $response['status'] > 299) {
            throw new ReportException('EHTTP_' . $response['status'], 'the health route answered ' . $response['status'], [
                'status' => $response['status'],
                'retryable' => in_array($response['status'], [429, 503, 504], true),
            ]);
        }
        $parsed = json_decode($response['body'], true);
        if (!is_array($parsed)) {
            throw new ReportException('EHTTP_HEALTH', 'the health answer is not JSON', [
                'status' => $response['status'],
            ]);
        }

        return $this->normaliseHealth($parsed);
    }

    /** @return array<string, mixed> */
    public function capabilities(): array
    {
        if ($this->capabilities !== null) {
            return $this->capabilities;
        }
        if ($this->mode === 'binary') {
            $this->capabilities = [
                'mode' => 'binary',
                'protocol' => 2,
                'formats' => self::FORMATS,
                'templatesById' => false,
                'idempotency' => false,
                'jsonRender' => false,
                'streaming' => false,
                'usage' => false,
                'signing' => 'paths',
                'signingProfiles' => true,
                'maxConcurrency' => $this->maxConcurrencyOption ?? 1,
            ];

            return $this->capabilities;
        }
        $health = $this->health();
        $this->capabilities = [
            'mode' => $this->mode,
            'protocol' => $health['protocol'],
            'formats' => $health['formats'],
            'templatesById' => $this->mode === 'cloud',
            'idempotency' => $this->mode === 'cloud' || ($health['idempotency'] ?? false) === true,
            'jsonRender' => $this->mode === 'container' && ($health['jsonRender'] ?? false) === true,
            'streaming' => true,
            'usage' => $this->mode === 'cloud',
            'signing' => 'profile',
            'signingProfiles' => $health['signingProfiles'] ?? $this->mode !== 'container',
            'maxConcurrency' => $health['concurrency']['max'] ?? ($this->mode === 'cloud' ? 8 : 1),
            'version' => $health['version'] ?? null,
            'licensed' => $health['licensed'] ?? null,
        ];

        return $this->capabilities;
    }

    public function mode(): string
    {
        return $this->mode;
    }

    /**
     * What the transport says it can run at once. renderMany() sizes its batch to this number (or
     * to the concurrency it was given); one render() call is still one request.
     */
    public function maxConcurrency(): int
    {
        return $this->limit;
    }

    /**
     * The Cloud-shaped render body: the members Cloud and a JSON-capable container share.
     *
     * @param array<string, mixed> $values The request's decoded members.
     * @param string $format The requested format.
     * @return array<string, mixed>
     */
    private function renderBody(array $values, string $format): array
    {
        // The engine requires a JSON object; an empty PHP array would encode as [] and be refused.
        $body = ['format' => $format, 'data' => $values['data'] ?? (object) []];
        $options = [];
        foreach (['page', 'locale', 'timeZone', 'password', 'encryptionType'] as $member) {
            if (isset($values[$member])) {
                $options[$member] = $values[$member];
            }
        }
        foreach (['dpi', 'quality'] as $member) {
            if (isset($values['options'][$member])) {
                $options[$member] = $values['options'][$member];
            }
        }
        if (isset($values['exportOptions'])) {
            foreach (['pdf', 'docx'] as $block) {
                if (isset($values['exportOptions'][$block])) {
                    throw new UnsupportedCapabilityException(
                        'exportOptions.' . $block,
                        'the Cloud API takes only xlsx, html, facturX and tabular export options; ' . $block . ' goes into the template',
                        'cloud'
                    );
                }
            }
            foreach (['xlsx' => 'xlsx', 'html' => 'html', 'facturX' => 'facturx', 'tabular' => 'tabular'] as $block => $member) {
                if (isset($values['exportOptions'][$block])) {
                    $options[$member] = $values['exportOptions'][$block];
                }
            }
        }
        if ($options !== []) {
            $body['options'] = $options;
        }
        if (isset($values['styleSheet'])) {
            $body['styleSheet'] = $values['styleSheet'];
        }
        if (isset($values['reports'])) {
            $body['reports'] = $values['reports'];
        }
        if (isset($values['parameters'])) {
            $body['parameters'] = $values['parameters'];
        }
        if (isset($values['now'])) {
            $body['now'] = $values['now'];
        }
        if (isset($values['signingProfile'])) {
            $body['signingProfile'] = $values['signingProfile'];
        }

        return $body;
    }

    /**
     * The HTTP request one render makes: the same body and path for a single call and for a batch.
     *
     * @return array{url: string, headers: array<string, string>, body: string}
     */
    private function httpPlan(RenderRequest $request): array
    {
        $values = $request->toArray();
        $body = $this->renderBody($values, $request->formatName());
        $headers = ['content-type' => 'application/json'];
        $path = '/v1/render';
        if ($this->mode === 'cloud') {
            $headers['accept'] = 'application/pdf';
            if ($this->apiKey !== null) {
                $headers['authorization'] = 'Bearer ' . $this->apiKey;
            }
            if (isset($values['templateId'])) {
                $path = '/v1/render/template/' . rawurlencode((string) $values['templateId']);
            } else {
                $body['template'] = $values['template'];
            }
        } else {
            if (!isset($values['template'])) {
                throw new ClientConfigException('a template is required; templateId exists only on Cloud');
            }
            $body['template'] = $values['template'];
        }
        if (isset($values['idempotencyKey'])) {
            $headers['idempotency-key'] = (string) $values['idempotencyKey'];
        }

        return [
            'url' => $this->baseUrl . $path,
            'headers' => $headers,
            'body' => WireJson::encode($body, JSON_UNESCAPED_SLASHES),
        ];
    }

    private function renderCloud(RenderRequest $request, int $timeoutMs): RenderResult
    {
        $plan = $this->httpPlan($request);
        $response = $this->http('POST', $plan['url'], $plan['headers'], $plan['body'], $timeoutMs);
        if ($response['status'] < 200 || $response['status'] > 299) {
            throw $this->cloudError($response);
        }

        return $this->cloudResult($response, $request->formatName());
    }

    /** @param array{status: int, headers: array<string, string>, body: string} $response */
    private function cloudResult(array $response, string $format): RenderResult
    {
        $line = [
            'format' => $format,
            'page_count' => (int) ($response['headers']['x-page-count'] ?? 0),
            'duration_ms' => (int) ($response['headers']['x-render-duration-ms'] ?? 0),
            'outputBytes' => strlen($response['body']),
        ];
        if (isset($response['headers']['x-render-target'])) {
            $line['target'] = $response['headers']['x-render-target'];
        }
        if (isset($response['headers']['x-request-id'])) {
            $line['request_id'] = $response['headers']['x-request-id'];
        }

        return new RenderResult($line, $response['body'], 'cloud');
    }

    /** The container's job route: the id is polled with job(). */
    public function renderAsync(RenderRequest $request): string
    {
        if ($this->mode !== 'container') {
            throw new UnsupportedCapabilityException(
                'asyncJobs',
                'async jobs are served by the container transport',
                $this->mode
            );
        }
        $values = $request->toArray();
        if (isset($values['template_id'])) {
            throw new UnsupportedCapabilityException(
                'templatesById',
                'the container has no template store; send the template itself',
                'container'
            );
        }
        if (!isset($values['template'])) {
            throw new ClientConfigException('a template is required; templateId exists only on the Cloud transport');
        }
        $bytes = Protocol::encode($request, $this->containerHost($request), 'container');
        $response = $this->http(
            'POST',
            $this->baseUrl . '/v1/jobs',
            ['content-type' => 'application/octet-stream'],
            $bytes
        );
        if ($response['status'] < 200 || $response['status'] > 299) {
            throw $this->containerError($response);
        }
        $parsed = json_decode($response['body'], true);
        if (!is_array($parsed) || !isset($parsed['id']) || !is_string($parsed['id']) || $parsed['id'] === '') {
            throw new ReportException('EHTTP_JOB', 'the container accepted a job without an id', [
                'status' => $response['status'],
            ]);
        }

        return $parsed['id'];
    }

    /** A job's state: 'running', or its result (or its refusal) once it finished. */
    public function job(string $id): RenderResult|string
    {
        if ($this->mode !== 'container') {
            throw new UnsupportedCapabilityException(
                'asyncJobs',
                'async jobs are served by the container transport',
                $this->mode
            );
        }
        $response = $this->http('GET', $this->baseUrl . '/v1/jobs/' . rawurlencode($id), [], null);
        if ($response['status'] === 202) {
            return 'running';
        }
        if ($response['status'] < 200 || $response['status'] > 299) {
            throw $this->containerError($response);
        }

        return $this->containerResult($response);
    }

    /** The signing capability for a request that names a profile. */
    private function containerHost(RenderRequest $request): array
    {
        $values = $request->toArray();
        if (!isset($values['signingProfile'])) {
            return [];
        }
        return ['signingProfilesSupported' => (bool) ($this->capabilities()['signingProfiles'] ?? false)];
    }

    /**
     * @param array{status: int, headers: array<string, string>, body: string} $response
     */
    private function containerResult(array $response): RenderResult
    {
        $header = $response['headers']['x-erd-result'] ?? null;
        $line = is_string($header) ? json_decode($header, true) : null;
        if (!is_array($line)) {
            throw new ClientConfigException('the container\'s X-Erd-Result is missing or not JSON');
        }
        $document = $response['body'];
        if (isset($response['headers']['x-erd-target'])) {
            $line['target'] = $response['headers']['x-erd-target'];
        }
        if (isset($response['headers']['x-request-id'])) {
            $line['request_id'] = $response['headers']['x-request-id'];
        }

        return new RenderResult($line, $document, 'container');
    }

    /** @param array{status: int, headers: array<string, string>, body: string} $response */
    private function containerError(array $response): ReportException
    {
        // The byte route answers the flat diagnostic; the JSON route answers the Cloud
        // envelope. Both keep the same code, pointer and detail.
        $parsed = json_decode($response['body'], true);
        $envelope = is_array($parsed) && isset($parsed['error']) && is_array($parsed['error'])
            ? $parsed['error']
            : null;
        $diagnostic = $envelope ?? Protocol::parseDiagnostic($response['body']) ?? [];
        $details = is_array($diagnostic['details'] ?? null) ? $diagnostic['details'] : [];

        return new ReportException(
            (string) ($diagnostic['code'] ?? 'EHTTP_' . $response['status']),
            (string) ($diagnostic['message'] ?? $diagnostic['detail'] ?? 'the container answered ' . $response['status']),
            [
                'status' => $response['status'],
                'exitCode' => isset($response['headers']['x-erd-exit'])
                    ? (int) $response['headers']['x-erd-exit']
                    : null,
                'pointer' => $details['pointer'] ?? $diagnostic['pointer'] ?? null,
                'detail' => $details['detail'] ?? $diagnostic['detail'] ?? null,
                'requestId' => $diagnostic['request_id'] ?? $response['headers']['x-request-id'] ?? null,
                'retryable' => in_array($response['status'], [429, 503, 504], true),
            ]
        );
    }

    private function renderContainer(RenderRequest $request, int $timeoutMs): RenderResult
    {
        $plan = $this->httpPlan($request);
        $response = $this->http('POST', $plan['url'], $plan['headers'], $plan['body'], $timeoutMs);
        if ($response['status'] < 200 || $response['status'] > 299) {
            throw $this->cloudError($response);
        }

        return $this->containerResult($response);
    }

    /**
     * Runs the HTTP batch through one cURL multi handle: up to $limit transfers at once, results
     * in request order, and every request's own retry policy. The first failure stops new
     * renders and is thrown once the running transfers have finished.
     *
     * @param list<array{request: RenderRequest, format: string, timeoutMs: int, retries: int}> $prepared
     * @return list<RenderResult>
     */
    private function renderManyHttp(array $prepared, int $limit): array
    {
        $count = count($prepared);
        $results = array_fill(0, $count, null);
        $failure = null;
        $next = 0;
        /** @var array<int, array{handle: \CurlHandle, state: \stdClass}> $running */
        $running = [];
        /** @var array<int, float> $retries ready time by request index */
        $retries = [];
        /** @var array<int, int> $started how often each request has been sent */
        $started = [];
        $multi = curl_multi_init();

        while ($next < $count || $running !== [] || $retries !== []) {
            if ($failure === null) {
                $now = microtime(true);
                foreach ($retries as $index => $readyAt) {
                    if (count($running) >= $limit) {
                        // A retry is a render too: it starts only when a slot is free, so the pool
                        // never puts more requests in flight than the transport allows.
                        break;
                    }
                    if ($readyAt > $now) {
                        continue;
                    }
                    unset($retries[$index]);
                    try {
                        $running[$index] = $this->startHttpTransfer($multi, $prepared[$index]);
                    } catch (\Throwable $error) {
                        // A refusal found while starting is this batch's failure; the transfers
                        // already running finish instead of being abandoned with open handles.
                        $failure ??= $error;
                        break;
                    }
                    $started[$index] = ($started[$index] ?? 0) + 1;
                }
                while ($next < $count && count($running) < $limit) {
                    try {
                        $running[$next] = $this->startHttpTransfer($multi, $prepared[$next]);
                    } catch (\Throwable $error) {
                        $failure ??= $error;
                        break;
                    }
                    $started[$next] = 1;
                    $next++;
                }
            }
            if ($running === []) {
                if ($failure !== null || $retries === []) {
                    break;
                }
                $wait = min($retries) - microtime(true);
                if ($wait > 0) {
                    usleep((int) min($wait * 1_000_000, 25_000));
                }
                continue;
            }

            do {
                $code = curl_multi_exec($multi, $active);
            } while ($code === CURLM_CALL_MULTI_PERFORM);
            if (curl_multi_select($multi, 0.1) === -1) {
                usleep(1000);
            }
            while (($info = curl_multi_info_read($multi)) !== false) {
                if (($info['msg'] ?? 0) !== CURLMSG_DONE) {
                    continue;
                }
                $handle = $info['handle'];
                $index = null;
                foreach ($running as $candidate => $job) {
                    if ($job['handle'] === $handle) {
                        $index = $candidate;
                        break;
                    }
                }
                if ($index === null) {
                    continue;
                }
                $state = $running[$index]['state'];
                unset($running[$index]);
                $curlError = (int) ($info['result'] ?? 0);
                $status = (int) curl_getinfo($handle, CURLINFO_RESPONSE_CODE);
                $curlMessage = $curlError !== 0 ? curl_error($handle) : '';
                curl_multi_remove_handle($multi, $handle);
                unset($handle);

                $response = ['status' => $status, 'headers' => $state->headers, 'body' => $state->body];
                try {
                    if ($curlError !== 0) {
                        throw new ConnectionException(
                            'cannot reach ' . $this->httpPlan($prepared[$index]['request'])['url']
                            . ': ' . $curlMessage
                        );
                    }
                    if ($status < 200 || $status > 299) {
                        throw $this->cloudError($response);
                    }
                    $results[$index] = $this->mode === 'cloud'
                        ? $this->cloudResult($response, $prepared[$index]['format'])
                        : $this->containerResult($response);
                } catch (\Throwable $error) {
                    if ($error instanceof ReportException
                        && $started[$index] - 1 < $prepared[$index]['retries']
                        && $error->retryable()
                    ) {
                        $retries[$index] = microtime(true)
                            + ($this->retryDelayMs * $started[$index]) / 1000;
                        continue;
                    }
                    if ($failure === null) {
                        $failure = $error;
                        $retries = [];
                    }
                }
            }
        }
        curl_multi_close($multi);

        if ($failure !== null) {
            throw $failure;
        }

        /** @var list<RenderResult> $results */
        return $results;
    }

    /**
     * Adds one transfer to the multi handle. The body and headers go to the attempt's own state,
     * so a retry starts from a clean answer.
     *
     * @param array{request: RenderRequest, format: string, timeoutMs: int, retries: int} $prepared
     * @return array{handle: \CurlHandle, state: \stdClass}
     */
    private function startHttpTransfer(\CurlMultiHandle $multi, array $prepared): array
    {
        $plan = $this->httpPlan($prepared['request']);
        $handle = curl_init($plan['url']);
        if ($handle === false) {
            throw new ConnectionException('cannot initialise cURL');
        }
        $state = new \stdClass();
        $state->headers = [];
        $state->body = '';
        $lines = [];
        foreach ($plan['headers'] as $name => $value) {
            $lines[] = $name . ': ' . $value;
        }
        curl_setopt_array($handle, [
            CURLOPT_CUSTOMREQUEST => 'POST',
            CURLOPT_HTTPHEADER => $lines,
            CURLOPT_POSTFIELDS => $plan['body'],
            CURLOPT_TIMEOUT_MS => $prepared['timeoutMs'],
            CURLOPT_CONNECTTIMEOUT_MS => min($prepared['timeoutMs'], 10_000),
            CURLOPT_WRITEFUNCTION => static function ($handle, string $data) use ($state): int {
                $state->body .= $data;

                return strlen($data);
            },
            CURLOPT_HEADERFUNCTION => static function ($handle, string $line) use ($state): int {
                $colon = strpos($line, ':');
                if ($colon !== false) {
                    $state->headers[strtolower(trim(substr($line, 0, $colon)))] = trim(substr($line, $colon + 1));
                }

                return strlen($line);
            },
        ]);
        curl_multi_add_handle($multi, $handle);

        return ['handle' => $handle, 'state' => $state];
    }

    /**
     * Runs up to $limit renderer processes at once. Each process is independent, so the batch is
     * genuinely parallel on a multi-core machine; results stay in request order.
     *
     * @param list<array{request: RenderRequest, format: string, timeoutMs: int, retries: int}> $prepared
     * @return list<RenderResult>
     */
    private function renderManyBinary(array $prepared, int $limit): array
    {
        $count = count($prepared);
        $results = array_fill(0, $count, null);
        $failure = null;
        $next = 0;
        /** @var array<int, array{process: resource, stdout: resource, stderr: resource, output: string, errors: string, deadline: float, request: RenderRequest}> $running */
        $running = [];
        /** @var array<int, float> $retries ready time by request index */
        $retries = [];
        /** @var array<int, int> $started how often each request has been started */
        $started = [];

        while ($next < $count || $running !== [] || $retries !== []) {
            if ($failure === null) {
                $now = microtime(true);
                foreach ($retries as $index => $readyAt) {
                    if (count($running) >= $limit) {
                        // A retry is a render too: it starts only when a slot is free, so the batch
                        // never runs more renderer processes at once than its limit.
                        break;
                    }
                    if ($readyAt > $now) {
                        continue;
                    }
                    unset($retries[$index]);
                    try {
                        $running[$index] = $this->startBinaryProcess($prepared[$index]);
                    } catch (\Throwable $error) {
                        // A refusal found while starting is this batch's failure; the child
                        // processes already running are drained instead of being leaked.
                        $failure ??= $error;
                        break;
                    }
                    $started[$index] = ($started[$index] ?? 0) + 1;
                }
                while ($next < $count && count($running) < $limit) {
                    try {
                        $running[$next] = $this->startBinaryProcess($prepared[$next]);
                    } catch (\Throwable $error) {
                        $failure ??= $error;
                        break;
                    }
                    $started[$next] = 1;
                    $next++;
                }
            }
            if ($running === []) {
                if ($failure !== null || $retries === []) {
                    break;
                }
                $wait = min($retries) - microtime(true);
                if ($wait > 0) {
                    usleep((int) min($wait * 1_000_000, 25_000));
                }
                continue;
            }

            $read = [];
            foreach ($running as $job) {
                $read[] = $job['stdout'];
                $read[] = $job['stderr'];
            }
            $write = null;
            $except = null;
            @stream_select($read, $write, $except, 0, 20_000);

            $now = microtime(true);
            foreach (array_keys($running) as $index) {
                $job = $running[$index];
                $job['output'] .= (string) stream_get_contents($job['stdout']);
                $job['errors'] .= (string) stream_get_contents($job['stderr']);
                $status = proc_get_status($job['process']);
                $timedOut = $now >= $job['deadline'];
                if ($status['running'] && !$timedOut) {
                    $running[$index] = $job;
                    continue;
                }
                unset($running[$index]);
                try {
                    $results[$index] = $this->finishBinaryProcess(
                        $job,
                        $timedOut ? null : (int) $status['exitcode']
                    );
                } catch (\Throwable $error) {
                    if ($error instanceof ReportException
                        && $started[$index] - 1 < $prepared[$index]['retries']
                        && $error->retryable()
                    ) {
                        $retries[$index] = microtime(true)
                            + ($this->retryDelayMs * $started[$index]) / 1000;
                        continue;
                    }
                    if ($failure === null) {
                        $failure = $error;
                        $retries = [];
                    }
                }
            }
        }

        if ($failure !== null) {
            throw $failure;
        }

        /** @var list<RenderResult> $results */
        return $results;
    }

    private function renderBinary(RenderRequest $request, int $timeoutMs): RenderResult
    {
        $job = $this->startBinaryProcess(['request' => $request, 'timeoutMs' => $timeoutMs]);
        while (true) {
            $job['output'] .= (string) stream_get_contents($job['stdout']);
            $job['errors'] .= (string) stream_get_contents($job['stderr']);
            $status = proc_get_status($job['process']);
            if (!$status['running']) {
                return $this->finishBinaryProcess($job, (int) $status['exitcode']);
            }
            if (microtime(true) >= $job['deadline']) {
                return $this->finishBinaryProcess($job, null);
            }
            usleep(2000);
        }
    }

    /**
     * @param array{request: RenderRequest, timeoutMs: int} $prepared
     * @return array{process: resource, stdout: resource, stderr: resource, output: string, errors: string, deadline: float, request: RenderRequest}
     */
    private function startBinaryProcess(array $prepared): array
    {
        $request = $prepared['request'];
        $bytes = Protocol::encode($request, [
            'fontsPath' => $this->fontsPath,
            'resourcesPath' => $this->resourcesPath,
            'signingProfiles' => $this->signingProfiles,
        ], 'binary');
        $descriptors = [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']];
        $process = @proc_open([(string) $this->rendererPath], $descriptors, $pipes);
        if (!is_resource($process)) {
            throw new ConnectionException('cannot start ' . (string) $this->rendererPath);
        }
        fwrite($pipes[0], $bytes);
        fclose($pipes[0]);
        stream_set_blocking($pipes[1], false);
        stream_set_blocking($pipes[2], false);

        return [
            'process' => $process,
            'stdout' => $pipes[1],
            'stderr' => $pipes[2],
            'output' => '',
            'errors' => '',
            'deadline' => microtime(true) + ($prepared['timeoutMs'] / 1000),
            'request' => $request,
        ];
    }

    /**
     * Drains one finished process and answers its document, or throws the diagnostic it wrote.
     * A null exit code means the deadline passed and the process was stopped.
     *
     * @param array{process: resource, stdout: resource, stderr: resource, output: string, errors: string, deadline: float, request: RenderRequest} $job
     */
    private function finishBinaryProcess(array $job, ?int $exitCode): RenderResult
    {
        if ($exitCode === null) {
            proc_terminate($job['process'], 9);
        }
        $job['output'] .= (string) stream_get_contents($job['stdout']);
        $job['errors'] .= (string) stream_get_contents($job['stderr']);
        fclose($job['stdout']);
        fclose($job['stderr']);
        proc_close($job['process']);

        if ($exitCode === null) {
            throw new ConnectionException('the renderer did not finish in time and was stopped');
        }
        if ($exitCode !== 0) {
            $diagnostic = Protocol::parseDiagnostic($job['errors']) ?? [];
            throw new ReportException(
                (string) ($diagnostic['code'] ?? 'EPROTOCOL_EXIT_' . $exitCode),
                (string) ($diagnostic['detail'] ?? 'the renderer exited ' . $exitCode),
                [
                    'status' => Protocol::statusForExit($exitCode),
                    'exitCode' => $exitCode,
                    'pointer' => $diagnostic['pointer'] ?? null,
                    'detail' => $diagnostic['detail'] ?? null,
                ]
            );
        }
        $decoded = Protocol::decodeStdout($job['output']);

        return $this->binaryResult($decoded, $job['request']);
    }

    /** @param array{line: array<string, mixed>, document: string} $decoded */
    private function binaryResult(array $decoded, RenderRequest $request): RenderResult
    {
        if (($decoded['line']['format'] ?? null) !== $request->formatName()) {
            throw new ClientConfigException(
                'the renderer answered ' . (string) ($decoded['line']['format'] ?? '?')
                . ' for a ' . $request->formatName() . ' request'
            );
        }

        return new RenderResult($decoded['line'], $decoded['document'], 'binary');
    }

    /**
     * @param array{status: int, headers: array<string, string>, body: string} $response
     */
    private function cloudError(array $response): ReportException
    {
        $code = 'EHTTP_' . $response['status'];
        $message = 'the service answered ' . $response['status'];
        $pointer = null;
        $detail = null;
        $requestId = $response['headers']['x-request-id'] ?? null;
        $parsed = json_decode($response['body'], true);
        if (is_array($parsed) && isset($parsed['error']) && is_array($parsed['error'])) {
            $error = $parsed['error'];
            $code = (string) ($error['code'] ?? $code);
            $message = (string) ($error['message'] ?? $message);
            $pointer = $error['details']['pointer'] ?? null;
            $detail = $error['details']['detail'] ?? null;
            $requestId = $error['request_id'] ?? $requestId;
        } elseif ($response['body'] !== '') {
            $detail = substr($response['body'], 0, 500);
        }

        return new ReportException($code, $message, [
            'status' => $response['status'],
            'exitCode' => isset($response['headers']['x-erd-exit'])
                ? (int) $response['headers']['x-erd-exit']
                : null,
            'pointer' => $pointer,
            'detail' => $detail,
            'requestId' => $requestId,
            'retryable' => in_array($response['status'], [429, 503, 504], true),
        ]);
    }

    /**
     * @param array{status: int, headers: array<string, string>, body: string} $response
     */
    private function http(string $method, string $url, array $headers, ?string $body, ?int $timeoutMs = null): array
    {
        $curl = curl_init($url);
        if ($curl === false) {
            throw new ConnectionException('cannot initialise cURL');
        }
        $responseHeaders = [];
        $lines = [];
        foreach ($headers as $name => $value) {
            $lines[] = $name . ': ' . $value;
        }
        curl_setopt_array($curl, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_HTTPHEADER => $lines,
            CURLOPT_TIMEOUT_MS => $timeoutMs ?? $this->timeoutMs,
            CURLOPT_CONNECTTIMEOUT_MS => min($timeoutMs ?? $this->timeoutMs, 10_000),
            CURLOPT_HEADERFUNCTION => static function ($handle, string $line) use (&$responseHeaders): int {
                $colon = strpos($line, ':');
                if ($colon !== false) {
                    $responseHeaders[strtolower(trim(substr($line, 0, $colon)))] = trim(substr($line, $colon + 1));
                }

                return strlen($line);
            },
        ]);
        if ($body !== null) {
            curl_setopt($curl, CURLOPT_POSTFIELDS, $body);
        }
        $result = curl_exec($curl);
        if ($result === false) {
            $message = curl_error($curl);
            unset($curl);
            throw new ConnectionException('cannot reach ' . $url . ': ' . $message);
        }
        $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
        unset($curl);

        return ['status' => $status, 'headers' => $responseHeaders, 'body' => (string) $result];
    }

    /**
     * @param array<string, mixed> $parsed
     * @return array<string, mixed>
     */
    private function normaliseHealth(array $parsed): array
    {
        if ($this->mode === 'cloud') {
            return [
                'mode' => 'cloud',
                'status' => ($parsed['status'] ?? null) === 'ok' ? 'ok' : 'unavailable',
                'protocol' => 2,
                'formats' => self::FORMATS,
            ];
        }
        $health = [
            'mode' => 'container',
            'status' => ($parsed['status'] ?? null) === 'ok' ? 'ok' : 'unavailable',
            'protocol' => (int) ($parsed['protocol'] ?? 2),
            'formats' => is_array($parsed['formats'] ?? null) ? $parsed['formats'] : self::FORMATS,
        ];
        if (isset($parsed['version']) && is_string($parsed['version'])) {
            $health['version'] = $parsed['version'];
        }
        if (isset($parsed['licensed']) && is_bool($parsed['licensed'])) {
            $health['licensed'] = $parsed['licensed'];
        }
        $concurrency = $parsed['concurrency'] ?? null;
        if (is_int($concurrency) && $concurrency > 0) {
            $health['concurrency'] = ['max' => $concurrency];
        } elseif (is_array($concurrency) && isset($concurrency['max']) && (int) $concurrency['max'] > 0) {
            $health['concurrency'] = ['max' => (int) $concurrency['max']];
            if (isset($concurrency['inFlight'])) {
                $health['concurrency']['inFlight'] = (int) $concurrency['inFlight'];
            }
            if (isset($concurrency['queued'])) {
                $health['concurrency']['queued'] = (int) $concurrency['queued'];
            }
        }
        if (isset($parsed['signingProfiles']) && is_bool($parsed['signingProfiles'])) {
            $health['signingProfiles'] = $parsed['signingProfiles'];
        } elseif (is_array($parsed['features'] ?? null)) {
            $health['signingProfiles'] = in_array('signingProfiles', $parsed['features'], true);
        }
        if (isset($parsed['jsonRender']) && is_bool($parsed['jsonRender'])) {
            $health['jsonRender'] = $parsed['jsonRender'];
        }
        if (isset($parsed['idempotency']) && is_bool($parsed['idempotency'])) {
            $health['idempotency'] = $parsed['idempotency'];
        }

        return $health;
    }

    private function ensureLimit(): void
    {
        if ($this->limitResolved) {
            return;
        }
        if ($this->maxConcurrencyOption !== null) {
            $this->limit = $this->maxConcurrencyOption;
            $this->limitResolved = true;

            return;
        }
        if ($this->mode === 'binary') {
            $this->limit = 1;
            $this->limitResolved = true;

            return;
        }
        $capabilities = $this->capabilities();
        $this->limit = (int) ($capabilities['maxConcurrency'] ?? 1);
        $this->limitResolved = true;
    }

    /** @param array<string, mixed> $options */
    private function inferMode(array $options): string
    {
        $hasUrl = isset($options['baseUrl']) && $options['baseUrl'] !== '';
        $hasRenderer = isset($options['rendererPath']) && $options['rendererPath'] !== '';
        if ($hasUrl && $hasRenderer) {
            throw new ClientConfigException(
                'both baseUrl and rendererPath were given; pass mode: "cloud", "container" or "binary"'
            );
        }
        if ($hasUrl) {
            return isset($options['apiKey']) && $options['apiKey'] !== '' ? 'cloud' : 'container';
        }

        return 'binary';
    }
}
