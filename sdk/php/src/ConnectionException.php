<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/** The transport never reached the engine: cURL, spawn failure or a timeout. */
final class ConnectionException extends ReportException
{
    public function __construct(string $message)
    {
        parent::__construct('ECLIENT_CONNECTION', $message, ['retryable' => true]);
    }
}
