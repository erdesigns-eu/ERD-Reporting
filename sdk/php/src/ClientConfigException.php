<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/** The client cannot use this configuration at all (bad mode, missing template, ...). */
final class ClientConfigException extends ReportException
{
    public function __construct(string $message)
    {
        parent::__construct('ECLIENT_CONFIG', $message);
    }
}
