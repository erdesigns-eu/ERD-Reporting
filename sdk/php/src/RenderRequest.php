<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient;

/**
 * One render request, built fluently and immutable; the members mirror the protocol-2 manifest.
 */
final class RenderRequest
{
    /** @var array<string, mixed> */
    private array $values;

    /** @param array<string, mixed> $values */
    private function __construct(array $values)
    {
        $this->values = $values;
    }

    /**
     * @param array<string, mixed> $template The designer template.
     */
    public static function pdf(array $template): self
    {
        return new self(['format' => 'pdf', 'template' => $template]);
    }

    /**
     * @param array<string, mixed> $template
     */
    public static function format(string $format, array $template): self
    {
        return new self(['format' => $format, 'template' => $template]);
    }

    /** A stored template by id (Cloud only). */
    public static function templateById(string $templateId): self
    {
        return new self(['format' => 'pdf', 'templateId' => $templateId]);
    }

    /** @param array<string, mixed> $data */
    public function withData(array $data): self
    {
        return $this->with('data', $data);
    }

    public function withLocale(string $locale): self
    {
        return $this->with('locale', $locale);
    }

    public function withTimeZone(string $timeZone): self
    {
        return $this->with('timeZone', $timeZone);
    }

    /** @param list<array<string, mixed>> $styles */
    public function withStyleSheet(array $styles): self
    {
        return $this->with('styleSheet', $styles);
    }

    /** @param array<string, mixed> $options */
    public function withExportOptions(array $options): self
    {
        return $this->with('exportOptions', $options);
    }

    /**
     * Sets `exportOptions.facturX`, keeping any other export block already set.
     *
     * @param array{ciiProfile?: 'facturx'|'cend16b', projectName?: string} $options
     */
    public function withFacturX(array $options): self
    {
        return $this->withExportBlock('facturX', $options, ['ciiProfile', 'projectName']);
    }

    /**
     * Sets `exportOptions.tabular`, keeping any other export block already set.
     *
     * @param array{table?: string, header?: bool, totals?: bool, nullText?: string, lineEnding?: 'crlf'|'lf', quote?: 'minimal'|'all', bom?: bool, formulaGuard?: bool, typedValues?: bool, pretty?: bool} $options
     */
    public function withTabular(array $options): self
    {
        return $this->withExportBlock('tabular', $options, [
            'table', 'header', 'totals', 'nullText', 'lineEnding', 'quote', 'bom', 'formulaGuard', 'typedValues', 'pretty',
        ]);
    }

    /**
     * @param array<string, mixed> $block
     * @param list<string> $members
     */
    private function withExportBlock(string $name, array $block, array $members): self
    {
        $unknown = array_diff(array_keys($block), $members);
        if ($unknown !== []) {
            throw new ClientConfigException('exportOptions.' . $name . ' has no member ' . implode(', ', $unknown));
        }
        $export = $this->values['exportOptions'] ?? [];
        $export[$name] = $block;

        return $this->with('exportOptions', $export);
    }

    /** @param array<string, mixed> $parameters */
    public function withParameters(array $parameters): self
    {
        return $this->with('parameters', $parameters);
    }

    public function withNow(string|int $now): self
    {
        return $this->with('now', $now);
    }

    /** @param array<string, array<string, mixed>|array{templateId: string}> $reports */
    public function withReports(array $reports): self
    {
        return $this->with('reports', $reports);
    }

    /** A profile the host configured; never PEM paths. */
    public function withSigningProfile(string $profile): self
    {
        return $this->with('signingProfile', $profile);
    }

    public function withPassword(string $password, string $encryptionType = 'strong'): self
    {
        $request = $this->with('password', $password);

        return $request->with('encryptionType', $encryptionType);
    }

    public function withPage(int $page): self
    {
        return $this->with('page', $page);
    }

    public function withDpi(int $dpi): self
    {
        return $this->withOptions(['dpi' => $dpi]);
    }

    /** @param array{dpi?: int, quality?: int} $options */
    public function withOptions(array $options): self
    {
        return $this->with('options', $options);
    }

    public function withIdempotencyKey(string $key): self
    {
        return $this->with('idempotencyKey', $key);
    }

    public function withTimeoutMs(int $timeoutMs): self
    {
        return $this->with('timeoutMs', $timeoutMs);
    }

    /** Per-call override of the client's automatic retry count. */
    public function withMaxRetries(int $maxRetries): self
    {
        return $this->with('maxRetries', $maxRetries);
    }

    public function formatName(): string
    {
        return (string) ($this->values['format'] ?? 'pdf');
    }

    /** @return array<string, mixed> */
    public function toArray(): array
    {
        return $this->values;
    }

    private function with(string $member, mixed $value): self
    {
        $copy = clone $this;
        $copy->values[$member] = $value;

        return $copy;
    }
}
