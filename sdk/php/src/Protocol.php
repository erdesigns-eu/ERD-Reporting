<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/**
 * Protocol version 2: the manifest line and its sections, implemented once so no caller counts
 * bytes by hand.
 */
final class Protocol
{
    public const VERSION = 2;

    /** Manifest members this version defines; anything else is refused by the engine. */
    private const MEMBERS = [
        'protocol', 'sections', 'format', 'page', 'options', 'resources', 'fonts', 'locale',
        'timeZone', 'styleSheet', 'exportOptions', 'parameters', 'now', 'signing', 'signingProfile',
        'encryptionType',
    ];

    private const IMAGE_FORMATS = ['png' => true, 'jpeg' => true, 'webp' => true];

    /**
     * Builds the whole request: the manifest line and its sections.
     *
     * @param array{fontsPath?: string, resourcesPath?: string,
     *              signingProfiles?: array<string, array<string, mixed>>,
     *              signingProfilesSupported?: bool} $host
     */
    public static function encode(RenderRequest $request, array $host = [], string $mode = 'binary'): string
    {
        $values = $request->toArray();
        $format = $request->formatName();
        $template = $values['template'] ?? null;

        if (!is_array($template)) {
            throw new ClientConfigException('a template is required; templateId exists only on the Cloud transport');
        }
        if (isset($values['page']) && !isset(self::IMAGE_FORMATS[$format])) {
            throw new ClientConfigException(
                'page belongs to png, jpeg and webp; a ' . $format . ' render carries every page'
            );
        }
        if (isset($values['options']) && !isset(self::IMAGE_FORMATS[$format])) {
            throw new ClientConfigException(
                'options belongs to png, jpeg and webp; a ' . $format . ' render takes none'
            );
        }
        if (isset($values['password'])) {
            if ($format !== 'xlsx') {
                throw new ClientConfigException(
                    'a password belongs to xlsx; a ' . $format . ' render takes none'
                );
            }
            if ($values['password'] === '') {
                throw new ClientConfigException('a password must not be empty');
            }
        }
        if (isset($values['encryptionType']) && !isset($values['password'])) {
            throw new ClientConfigException('encryptionType needs a password');
        }

        $signing = null;
        if (isset($values['signingProfile'])) {
            if ($format !== 'pdf') {
                throw new ClientConfigException(
                    'a signing profile belongs to pdf; a ' . $format . ' render cannot be signed'
                );
            }
            if ($mode === 'binary') {
                $profile = $host['signingProfiles'][$values['signingProfile']] ?? null;
                if (!is_array($profile)) {
                    throw new ClientConfigException(
                        'no signing profile "' . $values['signingProfile'] . '" is configured for the binary'
                    );
                }
                $signing = $profile;
            } elseif (!($host['signingProfilesSupported'] ?? false)) {
                throw new UnsupportedCapabilityException(
                    'signingProfile',
                    'the installed server does not advertise signing profiles',
                    $mode
                );
            }
        }

        $templateBytes = self::json($template, 'the template');
        $dataBytes = self::json($values['data'] ?? [], 'data');

        $reports = $values['reports'] ?? [];
        $reportBytes = [];
        $reportSizes = [];
        foreach ($reports as $name => $report) {
            if (is_array($report) && array_keys($report) === ['templateId']) {
                throw new UnsupportedCapabilityException(
                    'reports.templateId',
                    'a subreport by template id is a Cloud feature; send the template itself',
                    $mode
                );
            }
            $bytes = self::json($report, 'the subreport "' . $name . '"');
            $reportBytes[] = $bytes;
            $reportSizes[(string) $name] = strlen($bytes);
        }

        $passwordBytes = isset($values['password']) ? $values['password'] : null;

        $sections = ['template' => strlen($templateBytes), 'data' => strlen($dataBytes)];
        if ($reportBytes !== []) {
            $sections['reports'] = $reportSizes;
        }
        if ($passwordBytes !== null) {
            $sections['password'] = strlen($passwordBytes);
        }

        $manifest = ['protocol' => self::VERSION, 'sections' => $sections, 'format' => $format];
        if (isset($values['page'])) {
            $manifest['page'] = $values['page'];
        }
        $options = $values['options'] ?? [];
        if ($options !== []) {
            $manifest['options'] = $options;
        }
        if (isset($host['resourcesPath'])) {
            $manifest['resources'] = $host['resourcesPath'];
        }
        if (isset($host['fontsPath'])) {
            $manifest['fonts'] = $host['fontsPath'];
        }
        foreach (['locale', 'timeZone', 'styleSheet', 'exportOptions', 'parameters', 'now'] as $member) {
            if (array_key_exists($member, $values) && $values[$member] !== null) {
                $manifest[$member] = $values[$member];
            }
        }
        if ($signing !== null) {
            $manifest['signing'] = $signing;
        } elseif (isset($values['signingProfile'])) {
            $manifest['signingProfile'] = $values['signingProfile'];
        }
        if (isset($values['encryptionType'])) {
            $manifest['encryptionType'] = $values['encryptionType'];
        }
        foreach (array_keys($manifest) as $member) {
            if (!in_array($member, self::MEMBERS, true)) {
                throw new ClientConfigException('unknown manifest member "' . $member . '"');
            }
        }

        return self::json($manifest, 'the manifest') . "\n"
            . $templateBytes
            . $dataBytes
            . implode('', $reportBytes)
            . ($passwordBytes ?? '');
    }

    /**
     * Splits the binary's standard output into its result line and the document.
     *
     * @return array{line: array<string, mixed>, document: string}
     */
    public static function decodeStdout(string $stdout): array
    {
        $newline = strpos($stdout, "\n");
        if ($newline === false) {
            throw new ClientConfigException('the renderer wrote no result line');
        }
        $line = json_decode(substr($stdout, 0, $newline), true);
        if (!is_array($line)) {
            throw new ClientConfigException('the renderer\'s result line is not JSON');
        }
        $outputBytes = (int) ($line['outputBytes'] ?? 0);
        $document = substr($stdout, $newline + 1);
        if (strlen($document) < $outputBytes) {
            throw new ClientConfigException(
                'the renderer promised ' . $outputBytes . ' bytes but wrote ' . strlen($document)
            );
        }

        return ['line' => $line, 'document' => substr($document, 0, $outputBytes)];
    }

    /**
     * A refusal line, from the binary's standard error or a container's body.
     *
     * @return array<string, mixed>|null
     */
    public static function parseDiagnostic(string $text): ?array
    {
        $trimmed = trim($text);
        if ($trimmed === '') {
            return null;
        }
        $firstLine = explode("\n", $trimmed)[0];
        $candidate = str_starts_with(trim($firstLine), '{') ? $firstLine : $trimmed;
        $parsed = json_decode($candidate, true);
        if (is_array($parsed)) {
            return $parsed;
        }

        return ['detail' => substr($trimmed, 0, 500)];
    }

    /** The HTTP status a protocol exit code answers. */
    public static function statusForExit(int $exitCode): int
    {
        return match ($exitCode) {
            0 => 200,
            2 => 400,
            3, 4, 5 => 422,
            default => 500,
        };
    }

    private static function json(mixed $value, string $what): string
    {
        if ($value === []) {
            $value = new \stdClass();
        }
        try {
            return WireJson::encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        } catch (\JsonException $exception) {
            throw new ClientConfigException($what . ' is not serialisable as JSON: ' . $exception->getMessage());
        }
    }
}
