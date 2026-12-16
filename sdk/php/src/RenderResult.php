<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/** What a successful render answers, whichever transport produced it. */
final class RenderResult
{
    private const CONTENT_TYPES = [
        'pdf' => 'application/pdf',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'html' => 'text/html; charset=utf-8',
        'peppol' => 'application/xml',
        'facturx' => 'application/pdf',
        'iso20022' => 'application/xml',
        'csv' => 'text/csv; charset=utf-8',
        'tsv' => 'text/tab-separated-values; charset=utf-8',
        'json' => 'application/json',
        'png' => 'image/png',
        'jpeg' => 'image/jpeg',
        'webp' => 'image/webp',
        'zpl' => 'application/vnd.erdesigns.zpl',
        'tspl' => 'application/vnd.erdesigns.tspl',
        'epl2' => 'application/vnd.erdesigns.epl2',
        'cpcl' => 'application/vnd.erdesigns.cpcl',
        'dymo' => 'application/vnd.erdesigns.dymo',
        'escpos' => 'application/vnd.erdesigns.escpos',
    ];

    private string $bytes;
    private string $format;
    private string $mode;
    private ?int $pages;
    private ?int $durationMs;
    private ?float $pageWidthPt;
    private ?float $pageHeightPt;
    private ?int $dpi;
    private ?int $pixelWidth;
    private ?int $pixelHeight;
    private ?string $styleSha256;
    private ?float $contentWidth;
    private ?float $contentHeight;
    private ?string $target;
    private ?string $requestId;

    /**
     * @param array<string, mixed> $line The protocol result line, or what a transport rebuilt from headers.
     */
    public function __construct(array $line, string $document, string $mode)
    {
        $this->bytes = $document;
        $this->format = (string) $line['format'];
        $this->mode = $mode;
        $this->pages = isset($line['page_count']) ? (int) $line['page_count'] : null;
        $this->durationMs = isset($line['duration_ms']) ? (int) $line['duration_ms'] : null;
        $this->pageWidthPt = isset($line['page_width_pt']) ? (float) $line['page_width_pt'] : null;
        $this->pageHeightPt = isset($line['page_height_pt']) ? (float) $line['page_height_pt'] : null;
        $this->dpi = isset($line['dpi']) ? (int) $line['dpi'] : null;
        $this->pixelWidth = isset($line['pixel_width']) ? (int) $line['pixel_width'] : null;
        $this->pixelHeight = isset($line['pixel_height']) ? (int) $line['pixel_height'] : null;
        $this->styleSha256 = isset($line['style_sha256']) ? (string) $line['style_sha256'] : null;
        $this->contentWidth = isset($line['content_width']) ? (float) $line['content_width'] : null;
        $this->contentHeight = isset($line['content_height']) ? (float) $line['content_height'] : null;
        $this->target = isset($line['target']) ? (string) $line['target'] : null;
        $this->requestId = isset($line['request_id']) ? (string) $line['request_id'] : null;
    }

    public function bytes(): string
    {
        return $this->bytes;
    }

    public function format(): string
    {
        return $this->format;
    }

    public function contentType(): string
    {
        return self::contentTypeFor($this->format);
    }

    /** The Content-Type a document of `$format` has; the engine and the Cloud use the same ones. */
    public static function contentTypeFor(string $format): string
    {
        return self::CONTENT_TYPES[$format] ?? 'application/octet-stream';
    }

    /** Which transport produced this result. */
    public function mode(): string
    {
        return $this->mode;
    }

    public function outputBytes(): int
    {
        return strlen($this->bytes);
    }

    public function pages(): ?int
    {
        return $this->pages;
    }

    public function durationMs(): ?int
    {
        return $this->durationMs;
    }

    public function pageWidthPt(): ?float
    {
        return $this->pageWidthPt;
    }

    public function pageHeightPt(): ?float
    {
        return $this->pageHeightPt;
    }

    public function dpi(): ?int
    {
        return $this->dpi;
    }

    public function pixelWidth(): ?int
    {
        return $this->pixelWidth;
    }

    public function pixelHeight(): ?int
    {
        return $this->pixelHeight;
    }

    public function styleSha256(): ?string
    {
        return $this->styleSha256;
    }

    public function contentWidth(): ?float
    {
        return $this->contentWidth;
    }

    public function contentHeight(): ?float
    {
        return $this->contentHeight;
    }

    public function target(): ?string
    {
        return $this->target;
    }

    public function requestId(): ?string
    {
        return $this->requestId;
    }

    public function save(string $path): void
    {
        if (file_put_contents($path, $this->bytes) === false) {
            throw new \RuntimeException('cannot write ' . $path);
        }
    }
}
