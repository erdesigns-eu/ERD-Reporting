<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/** The request asks for something this transport cannot do. Nothing was sent. */
final class UnsupportedCapabilityException extends ReportException
{
    private string $capability;

    public function __construct(string $capability, string $message, string $mode)
    {
        parent::__construct('ECLIENT_UNSUPPORTED', $message . ' (transport: ' . $mode . ')');
        $this->capability = $capability;
    }

    public function capability(): string
    {
        return $this->capability;
    }
}
