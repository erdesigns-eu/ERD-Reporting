<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/**
 * One error type for all three transports: `errorCode()` is the stable part (the engine's
 * diagnostic code, the service's `error.code`, or a client code).
 */
class ReportException extends \RuntimeException
{
    private string $errorCode;
    private ?int $status;
    private ?int $exitCode;
    private ?string $pointer;
    private ?string $detail;
    private ?string $requestId;
    private bool $retryable;

    /**
     * @param array{status?: int|null, exitCode?: int|null, pointer?: string|null, detail?: string|null,
     *              requestId?: string|null, retryable?: bool} $extra
     */
    public function __construct(string $errorCode, string $message, array $extra = [])
    {
        parent::__construct($message);
        $this->errorCode = $errorCode;
        $this->status = $extra['status'] ?? null;
        $this->exitCode = $extra['exitCode'] ?? null;
        $this->pointer = $extra['pointer'] ?? null;
        $this->detail = $extra['detail'] ?? null;
        $this->requestId = $extra['requestId'] ?? null;
        $this->retryable = $extra['retryable'] ?? false;
    }

    public function errorCode(): string
    {
        return $this->errorCode;
    }

    public function status(): ?int
    {
        return $this->status;
    }

    public function exitCode(): ?int
    {
        return $this->exitCode;
    }

    public function pointer(): ?string
    {
        return $this->pointer;
    }

    public function detail(): ?string
    {
        return $this->detail;
    }

    public function requestId(): ?string
    {
        return $this->requestId;
    }

    public function retryable(): bool
    {
        return $this->retryable;
    }
}
