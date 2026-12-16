<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/**
 * A document as it arrives: metadata from the response head, the body as chunks, and one call
 * that consumes the remaining chunks into the same RenderResult render() answers.
 *
 * The stream is backed by one cURL transfer, pumped by this object, so a large document never
 * has to fit in memory unless result() is called.
 */
final class RenderStream
{
    private \CurlMultiHandle $multi;
    /** @var \Closure(array<string, string>, int): array<string, mixed> */
    private \Closure $metadataBuilder;
    /** @var \Closure(array<string, string>, int, string): RenderResult */
    private \Closure $resultBuilder;
    /** @var \Closure(int, array<string, string>, string): ReportException */
    private \Closure $errorBuilder;

    /** @var array<string, string> */
    private array $headers = [];
    private int $status = 0;
    private string $buffer = '';
    private bool $done = false;
    private bool $headersComplete = false;
    private bool $started = false;
    private ?int $curlError = null;
    private string $curlMessage = '';
    private bool $consumed = false;
    private bool $closed = false;
    /** @var array<string, mixed>|null */
    private ?array $metadata = null;

    /**
     * @param \Closure(array<string, string>, int): array<string, mixed> $metadataBuilder
     * @param \Closure(array<string, string>, int, string): RenderResult $resultBuilder
     * @param \Closure(int, array<string, string>, string): ReportException $errorBuilder
     */
    public function __construct(
        private readonly \CurlHandle $curl,
        \Closure $metadataBuilder,
        \Closure $resultBuilder,
        \Closure $errorBuilder
    ) {
        $this->metadataBuilder = $metadataBuilder;
        $this->resultBuilder = $resultBuilder;
        $this->errorBuilder = $errorBuilder;
        $this->multi = curl_multi_init();
        curl_setopt($this->curl, CURLOPT_WRITEFUNCTION, function ($handle, string $data): int {
            $this->buffer .= $data;

            return strlen($data);
        });
        curl_setopt($this->curl, CURLOPT_HEADERFUNCTION, function ($handle, string $line): int {
            if (str_starts_with($line, 'HTTP/')) {
                $this->headers = [];
                $this->headersComplete = false;
            } elseif (trim($line) === '') {
                $this->headersComplete = true;
            } else {
                $colon = strpos($line, ':');
                if ($colon !== false) {
                    $this->headers[strtolower(trim(substr($line, 0, $colon)))] = trim(substr($line, $colon + 1));
                }
            }

            return strlen($line);
        });
        curl_multi_add_handle($this->multi, $this->curl);
    }

    /**
     * Waits for the response head. A refusal throws here, before the caller sees a document.
     */
    public function start(): void
    {
        if ($this->started) {
            return;
        }
        $this->started = true;
        while (!$this->headersComplete && !$this->done && $this->curlError === null) {
            $this->pump();
        }
        $this->status = (int) curl_getinfo($this->curl, CURLINFO_RESPONSE_CODE);
        if ($this->status >= 400) {
            while (!$this->done && $this->curlError === null) {
                $this->pump();
            }
            $error = ($this->errorBuilder)($this->status, $this->headers, $this->buffer);
            $this->close();

            throw $error;
        }
    }

    /** @return array<string, mixed> */
    public function metadata(): array
    {
        $this->start();
        if ($this->metadata === null) {
            $this->metadata = ($this->metadataBuilder)($this->headers, $this->status);
        }

        return $this->metadata;
    }

    /** One chunk, or '' once the document is complete. */
    public function read(int $length = 65536): string
    {
        $this->start();
        $this->consumed = true;
        while ($this->buffer === '' && !$this->done && $this->curlError === null) {
            $this->pump();
        }
        if ($this->curlError !== null) {
            $message = $this->curlMessage;
            $this->close();

            throw new ConnectionException('the stream failed: ' . $message);
        }
        if ($this->buffer === '') {
            $this->close();

            return '';
        }
        $chunk = substr($this->buffer, 0, $length);
        $this->buffer = substr($this->buffer, $length);

        return $chunk;
    }

    /** @return \Generator<int, string> */
    public function chunks(int $length = 65536): \Generator
    {
        while (($chunk = $this->read($length)) !== '') {
            yield $chunk;
        }
    }

    /** Buffers the remaining document into the same result shape render() answers. */
    public function result(): RenderResult
    {
        if ($this->consumed) {
            throw new ClientConfigException(
                'a stream is consumed once; call result() before iterating its chunks'
            );
        }
        $document = '';
        while (($chunk = $this->read()) !== '') {
            $document .= $chunk;
        }

        return ($this->resultBuilder)($this->headers, $this->status, $document);
    }

    private function pump(): void
    {
        $running = 0;
        do {
            $code = curl_multi_exec($this->multi, $running);
        } while ($code === CURLM_CALL_MULTI_PERFORM);
        while ($info = curl_multi_info_read($this->multi)) {
            if (($info['msg'] ?? 0) === CURLMSG_DONE) {
                $this->done = true;
                $result = (int) ($info['result'] ?? 0);
                if ($result !== 0) {
                    $this->curlError = $result;
                    $this->curlMessage = curl_error($this->curl);
                }
            }
        }
        if (!$this->done) {
            curl_multi_select($this->multi, 0.05);
        }
    }

    private function close(): void
    {
        if ($this->closed) {
            return;
        }
        $this->closed = true;
        $this->done = true;
        curl_multi_remove_handle($this->multi, $this->curl);
        curl_multi_close($this->multi);
    }

    public function __destruct()
    {
        if (!$this->closed) {
            if (!$this->done) {
                curl_multi_remove_handle($this->multi, $this->curl);
                curl_multi_close($this->multi);
                $this->closed = true;
            } else {
                $this->close();
            }
        }
    }
}
