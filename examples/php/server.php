<?php

declare(strict_types=1);

/*
 * Demo server for the PHP SDK.
 *
 * It serves three pages, one per target (reports, labels, receipts). Each page
 * embeds the report designer from /designer, so a visitor edits a template in
 * the browser and renders it with the PHP SDK in sdk/php. The SDK talks to the
 * report-server container named by ERD_REPORT_URL.
 *
 * Run it with the PHP built-in server:
 *   php -S 127.0.0.1:3000 server.php
 *
 * Routes:
 *   GET  /, /reports, /labels, /receipts   the demo pages
 *   GET  /assets/*                          demo stylesheet and page script
 *   GET  /designer/*                        vendored designer v2.9.6 and fonts
 *   GET  /api/examples/:kind                example templates with sample data
 *   POST /api/render                        { template, data, format } -> bytes
 */

ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

const ROOT = __DIR__ . '/../..';
const PUBLIC_DIR = ROOT . '/examples/shared/public';
const DESIGNER_DIR = ROOT . '/designer';
const EXAMPLES_DIR = ROOT . '/shared/examples';
const MAX_BODY_BYTES = 32 * 1024 * 1024;
const DEFAULT_REPORT_URL = 'http://127.0.0.1:8080';
// Language name shown on the demo pages.
const LANGUAGE = 'PHP';
const VERSION_SLOT = '<span class="demo-badge" data-demo-versions></span>';
const LANGUAGE_SLOT = '<span data-demo-language></span>';

const PAGES = [
    '/' => 'index.html',
    '/index.html' => 'index.html',
    '/reports' => 'reports.html',
    '/reports.html' => 'reports.html',
    '/labels' => 'labels.html',
    '/labels.html' => 'labels.html',
    '/receipts' => 'receipts.html',
    '/receipts.html' => 'receipts.html',
];

const MIME = [
    'html' => 'text/html; charset=utf-8',
    'js' => 'text/javascript; charset=utf-8',
    'mjs' => 'text/javascript; charset=utf-8',
    'css' => 'text/css; charset=utf-8',
    'json' => 'application/json; charset=utf-8',
    'txt' => 'text/plain; charset=utf-8',
    'png' => 'image/png',
    'jpg' => 'image/jpeg',
    'jpeg' => 'image/jpeg',
    'gif' => 'image/gif',
    'svg' => 'image/svg+xml',
    'webp' => 'image/webp',
    'ico' => 'image/x-icon',
    'woff' => 'font/woff',
    'woff2' => 'font/woff2',
    'ttf' => 'font/ttf',
    'otf' => 'font/otf',
];

const EXAMPLE_KINDS = ['reports' => true, 'labels' => true, 'receipts' => true];

const FORMATS = [
    'pdf', 'docx', 'xlsx', 'html', 'peppol', 'facturx', 'iso20022', 'csv', 'tsv', 'json', 'png', 'jpeg',
    'webp', 'zpl', 'tspl', 'epl2', 'cpcl', 'dymo', 'escpos',
];

require ROOT . '/sdk/php/autoload.php';

use ERDesigns\ReportClient\Client;
use ERDesigns\ReportClient\ConnectionException;
use ERDesigns\ReportClient\RenderRequest;
use ERDesigns\ReportClient\ReportException;

/** A request that fails before the demo server calls the SDK. */
final class HttpError extends RuntimeException
{
    public function __construct(public readonly int $status, string $message)
    {
        parent::__construct($message);
    }
}

function decode_path(string $value): string
{
    if (preg_match('/%(?![0-9A-Fa-f]{2})/', $value) === 1) {
        throw new HttpError(400, 'invalid percent-encoding in the path');
    }

    return rawurldecode($value);
}

function relative_path(string $path): string
{
    $root = rtrim(str_replace('\\', '/', ROOT), '/') . '/';
    $shown = str_replace('\\', '/', $path);

    return str_starts_with($shown, $root) ? substr($shown, strlen($root)) : $shown;
}

function read_json_file(string $path): mixed
{
    $text = @file_get_contents($path);
    if ($text === false) {
        throw new HttpError(500, 'example file is missing: ' . relative_path($path));
    }
    try {
        return json_decode($text, false, 512, JSON_THROW_ON_ERROR);
    } catch (JsonException) {
        throw new HttpError(500, 'example file is not valid JSON: ' . relative_path($path));
    }
}

/** Reads one example folder and returns its entries with template and data inlined. */
function load_examples(string $kind): array
{
    $directory = EXAMPLES_DIR . '/' . $kind;
    $index = read_json_file($directory . '/index.json');
    if (!is_array($index) || !array_is_list($index)) {
        throw new HttpError(500, "example index for {$kind} is not an array");
    }
    $examples = [];
    foreach ($index as $entry) {
        $slug = $entry instanceof stdClass && property_exists($entry, 'slug') ? $entry->slug : null;
        if (!is_string($slug) || preg_match('/^[a-z0-9-]+$/', $slug) !== 1) {
            throw new HttpError(500, "example index for {$kind} has an entry without a valid slug");
        }
        $merged = new stdClass();
        foreach (get_object_vars($entry) as $name => $value) {
            $merged->{$name} = $value;
        }
        $merged->template = read_json_file($directory . '/' . $slug . '.json');
        $merged->data = read_json_file($directory . '/' . $slug . '.data.json');
        $examples[] = $merged;
    }

    return $examples;
}

/** Reads the designer version from designer/PROVENANCE (`release=designer-v2.9.6`). */
function read_designer_version(): string
{
    $text = @file_get_contents(DESIGNER_DIR . '/PROVENANCE');
    if ($text === false) {
        throw new HttpError(500, 'designer/PROVENANCE is missing');
    }
    $version = preg_match('/^release=designer-v(.+)$/m', $text, $match) === 1 ? trim($match[1]) : '';
    if ($version === '') {
        throw new HttpError(500, 'designer/PROVENANCE has no designer release line');
    }

    return $version;
}

/** Reads the SDK version from sdk/php/VERSION. */
function read_sdk_version(): string
{
    $text = @file_get_contents(ROOT . '/sdk/php/VERSION');
    if ($text === false) {
        throw new HttpError(500, 'sdk/php/VERSION is missing');
    }
    $version = trim($text);
    if ($version === '') {
        throw new HttpError(500, 'sdk/php/VERSION has no version');
    }

    return $version;
}

/** Reads the report server version from its health answer. A down server shows "?" in the badge. */
function read_server_version(Client $client): ?string
{
    try {
        $health = $client->health();
    } catch (Throwable) {
        return null;
    }
    $version = $health['version'] ?? null;

    return is_string($version) && $version !== '' ? $version : null;
}

/** Builds the badge text, e.g. `Designer v2.9.6 · SDK 1.3.0 · ERD-Report Server 1.3.0`. */
function format_version_badge(string $designer, string $sdk, ?string $server): string
{
    $serverPart = $server !== null && $server !== '' ? 'ERD-Report Server ' . $server : 'ERD-Report Server ?';

    return "Designer v{$designer} · SDK {$sdk} · {$serverPart}";
}

function escape_html(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/**
 * @return array{template: array<string, mixed>, data: array<string, mixed>|null, format: string}
 */
function parse_render_input(string $body): array
{
    try {
        $raw = json_decode($body, false, 512, JSON_THROW_ON_ERROR);
    } catch (JsonException) {
        throw new HttpError(400, 'request body is not valid JSON');
    }
    if (!$raw instanceof stdClass) {
        throw new HttpError(400, 'request body must be a JSON object');
    }
    if (!property_exists($raw, 'template') || !$raw->template instanceof stdClass) {
        throw new HttpError(400, '`template` must be the parsed template object');
    }
    $data = null;
    if (property_exists($raw, 'data')) {
        if (!$raw->data instanceof stdClass) {
            throw new HttpError(400, '`data` must be a JSON object');
        }
        $data = (array) $raw->data;
    }
    $formats = implode(', ', FORMATS);
    if (!property_exists($raw, 'format') || !is_string($raw->format) || !in_array($raw->format, FORMATS, true)) {
        throw new HttpError(400, "`format` must be one of: {$formats}");
    }

    return [
        // Keep nested JSON objects (stdClass) so an empty object stays {} and not [].
        'template' => (array) $raw->template,
        'data' => $data,
        'format' => $raw->format,
    ];
}

function read_body(): string
{
    $declared = $_SERVER['CONTENT_LENGTH'] ?? null;
    if ($declared !== null && $declared !== '') {
        if (preg_match('/^[0-9]+$/', (string) $declared) !== 1) {
            throw new HttpError(400, 'invalid Content-Length header');
        }
        if ((int) $declared > MAX_BODY_BYTES) {
            throw new HttpError(413, 'request body is larger than ' . MAX_BODY_BYTES . ' bytes');
        }
    }
    $input = fopen('php://input', 'rb');
    if ($input === false) {
        throw new HttpError(400, 'cannot read the request body');
    }
    $body = '';
    try {
        while (!feof($input)) {
            $chunk = fread($input, 65536);
            if ($chunk === false) {
                throw new HttpError(400, 'cannot read the request body');
            }
            $body .= $chunk;
            if (strlen($body) > MAX_BODY_BYTES) {
                throw new HttpError(413, 'request body is larger than ' . MAX_BODY_BYTES . ' bytes');
            }
        }
    } finally {
        fclose($input);
    }

    return $body;
}

/** @param array<string, string> $headers */
function send(int $status, array $headers, string $body): void
{
    http_response_code($status);
    foreach ($headers as $name => $value) {
        header($name . ': ' . $value);
    }
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'HEAD') {
        echo $body;
    }
}

/** @param array<string, string> $headers */
function send_json(int $status, mixed $payload, array $headers = []): void
{
    $body = json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    send($status, [
        'Content-Type' => 'application/json; charset=utf-8',
        'Content-Length' => (string) strlen($body),
        'Cache-Control' => 'no-store',
    ] + $headers, $body);
}

function serve_page(Client $client, string $page): void
{
    $document = @file_get_contents(PUBLIC_DIR . '/' . $page);
    if ($document === false) {
        throw new HttpError(404, 'not found');
    }
    if (!str_contains($document, VERSION_SLOT)) {
        throw new HttpError(500, "{$page} has no version badge slot");
    }
    if (!str_contains($document, LANGUAGE_SLOT)) {
        throw new HttpError(500, "{$page} has no language slot");
    }
    $badge = format_version_badge(
        read_designer_version(),
        read_sdk_version(),
        read_server_version($client),
    );
    $body = str_replace(
        VERSION_SLOT,
        '<span class="demo-badge">' . escape_html($badge) . '</span>',
        $document,
    );
    $body = str_replace(LANGUAGE_SLOT, escape_html(LANGUAGE), $body);
    send(200, [
        'Content-Type' => 'text/html; charset=utf-8',
        'Content-Length' => (string) strlen($body),
        'Cache-Control' => 'no-store',
    ], $body);
}

function serve_static(string $rootDir, string $relative, string $cacheControl): void
{
    if (str_contains($relative, "\0")) {
        throw new HttpError(400, 'invalid path');
    }
    $root = realpath($rootDir);
    if ($root === false) {
        throw new HttpError(404, 'not found');
    }
    $normalized = str_replace('\\', '/', $relative);
    foreach (explode('/', $normalized) as $segment) {
        if ($segment === '..') {
            throw new HttpError(403, 'path is outside the served folder');
        }
    }
    $target = $root . '/' . $normalized;
    if (!is_file($target)) {
        throw new HttpError(404, 'not found');
    }
    $real = realpath($target);
    if ($real === false) {
        throw new HttpError(404, 'not found');
    }
    $rootPrefix = rtrim($root, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR;
    if ($real !== $root && !str_starts_with($real, $rootPrefix)) {
        throw new HttpError(403, 'path is outside the served folder');
    }
    $data = @file_get_contents($real);
    if ($data === false) {
        throw new HttpError(404, 'not found');
    }
    $extension = strtolower(pathinfo($real, PATHINFO_EXTENSION));
    $contentType = MIME[$extension] ?? 'application/octet-stream';
    send(200, [
        'Content-Type' => $contentType,
        'Content-Length' => (string) strlen($data),
        'Cache-Control' => $cacheControl,
    ], $data);
}

function serve_render(Client $client): void
{
    $input = parse_render_input(read_body());
    $request = RenderRequest::format($input['format'], $input['template']);
    if ($input['data'] !== null && $input['data'] !== []) {
        $request = $request->withData($input['data']);
    }
    $result = $client->render($request);
    $bytes = $result->bytes();
    $headers = [
        'Content-Type' => $result->contentType(),
        'Content-Length' => (string) strlen($bytes),
        'Content-Disposition' => 'inline; filename="render.' . $result->format() . '"',
        'Cache-Control' => 'no-store',
        'X-Erd-Format' => $result->format(),
        'X-Erd-Mode' => $client->mode(),
        'X-Erd-Output-Bytes' => (string) strlen($bytes),
    ];
    if ($result->pages() !== null) {
        $headers['X-Erd-Pages'] = (string) $result->pages();
    }
    if ($result->durationMs() !== null) {
        $headers['X-Erd-Duration-Ms'] = (string) $result->durationMs();
    }
    send(200, $headers, $bytes);
}

function route(Client $client, string $method, string $path): void
{
    if ($method === 'GET' || $method === 'HEAD') {
        if (isset(PAGES[$path])) {
            serve_page($client, PAGES[$path]);
            return;
        }
        if (str_starts_with($path, '/assets/')) {
            $relative = 'assets/' . decode_path(substr($path, strlen('/assets/')));
            serve_static(PUBLIC_DIR, $relative, 'no-cache');
            return;
        }
        if (str_starts_with($path, '/designer/')) {
            $relative = decode_path(substr($path, strlen('/designer/')));
            $cache = str_contains($relative, '/') ? 'public, max-age=86400' : 'public, max-age=3600';
            serve_static(DESIGNER_DIR, $relative, $cache);
            return;
        }
        if (str_starts_with($path, '/api/examples/')) {
            $kind = substr($path, strlen('/api/examples/'));
            if (!isset(EXAMPLE_KINDS[$kind])) {
                throw new HttpError(404, 'unknown example kind');
            }
            send_json(200, load_examples($kind));
            return;
        }
    }
    if ($path === '/api/render') {
        if ($method !== 'POST') {
            throw new HttpError(405, 'use POST for /api/render');
        }
        serve_render($client);
        return;
    }
    if (str_starts_with($path, '/api/examples/') && $method !== 'GET' && $method !== 'HEAD') {
        throw new HttpError(405, 'use GET for /api/examples');
    }
    throw new HttpError(404, 'not found');
}

$reportUrl = getenv('ERD_REPORT_URL') ?: DEFAULT_REPORT_URL;
$env = getenv();
$env['ERD_REPORT_URL'] = $reportUrl;
$client = Client::fromEnv($env);

$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
$uri = (string) ($_SERVER['REQUEST_URI'] ?? '/');
$path = parse_url($uri, PHP_URL_PATH);
if (!is_string($path) || $path === '') {
    $path = '/';
}

try {
    route($client, $method, $path);
} catch (HttpError $error) {
    send_json($error->status, ['error' => $error->getMessage()]);
} catch (ConnectionException $error) {
    send_json(502, ['error' => 'The report server could not be reached: ' . $error->getMessage()]);
} catch (ReportException $error) {
    send_json(422, ['error' => $error->getMessage()]);
} catch (Throwable $error) {
    fwrite(STDERR, $error . PHP_EOL);
    send_json(500, ['error' => 'Internal error']);
}
