<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder;

use ERDesigns\ReportClient\WireJson;

/** A built template: the wire document. Immutable; {@see BuiltReport::with()} returns a new one. */
final readonly class BuiltReport implements \JsonSerializable
{
    /**
     * @param array<string, mixed> $template The finished document; what a render request's `template` carries.
     */
    public function __construct(public array $template)
    {
    }

    /** The target kind: `paper`, `label` or `receipt`. */
    public function kind(): string
    {
        $target = $this->template['target'];

        return is_array($target) ? (string) $target['kind'] : 'paper';
    }

    /**
     * The wire document: the structure `json_encode($report)` writes. `json_encode` spells a very
     * small or very large float its own way (`1.0e-5`); {@see self::toJson()} and the client's
     * request encoder spell it as every other SDK does.
     *
     * @return array<string, mixed>
     */
    public function jsonSerialize(): array
    {
        return $this->template;
    }

    /**
     * The template as JSON text.
     *
     * @return string The JSON document.
     */
    public function toJson(): string
    {
        return WireJson::encode($this->template, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    }

    /**
     * A new report with top-level members replaced; a `null` removes one.
     *
     * @param array<string, mixed> $patch Members to replace; pages must be plain arrays.
     * @return self The new report; this one is unchanged.
     *
     * @throws \InvalidArgumentException A patch that names `format` or `templateVersion`.
     */
    public function with(array $patch): self
    {
        foreach (['format', 'templateVersion'] as $fixed) {
            if (array_key_exists($fixed, $patch)) {
                throw new \InvalidArgumentException("\"{$fixed}\" is fixed by the model and cannot be patched");
            }
        }
        $merged = Wire::object('Template', [...$this->template, ...$patch], null, 'template');

        return new self(is_array($merged) ? $merged : []);
    }
}
