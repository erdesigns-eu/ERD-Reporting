<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder;

use ERDesigns\ReportClient\Builder\Generated\Schema;

/**
 * Turns drafts and plain arrays into the wire document, checking them against the generated
 * {@see Schema}: unknown members and kinds are refused, every value must match its member's type,
 * required members must be present, identifiers are proposed for blocks that have none, and
 * `null` members are dropped.
 */
final class Wire
{
    /**
     * Refuses a member the object does not have.
     *
     * @param string $schema The schema name.
     * @param array<string, mixed> $members The members.
     *
     * @throws \InvalidArgumentException On the first unknown member.
     */
    public static function assertKnownMembers(string $schema, array $members): void
    {
        $specs = self::entry($schema)['members'];
        foreach (array_keys($members) as $key) {
            if (!isset($specs[$key])) {
                throw new \InvalidArgumentException("{$schema} has no member \"{$key}\"");
            }
        }
    }

    /**
     * Collects the identifiers the author wrote in a block tree.
     *
     * @param Draft|array<string, mixed> $value A draft or plain block.
     * @param string $owner The block: `Page`, `Band` or `Element`.
     * @param array<string, true> $into The identifiers found, keyed by identifier.
     */
    public static function collectIds(Draft|array $value, string $owner, array &$into): void
    {
        $members = self::parts($value)[0];
        if (is_string($members['id'] ?? null)) {
            $into[$members['id']] = true;
        }
        foreach (Schema::BLOCKS[$owner]['children'] as $child) {
            $list = $members[$child['member']] ?? null;
            if (is_array($list)) {
                foreach ($list as $item) {
                    if ($item instanceof Draft || is_array($item)) {
                        self::collectIds($item, $child['child'], $into);
                    }
                }
            }
        }
    }

    /**
     * Turns a draft or plain object into its wire array.
     *
     * @param string $ref The object name in the schema.
     * @param Draft|array<string, mixed>|\stdClass $value The draft or plain object.
     * @param IdentifierScope|null $scope Where identifiers of blocks without one come from.
     * @param string $path Where the value sits, for errors.
     * @return array<string, mixed>|\stdClass The wire object; an empty one is a `stdClass` so it encodes as `{}`.
     *
     * @throws \InvalidArgumentException A value the model does not allow.
     */
    public static function object(string $ref, Draft|array|\stdClass $value, ?IdentifierScope $scope, string $path): array|\stdClass
    {
        if ($value instanceof \stdClass) {
            $value = get_object_vars($value);
        }
        [$members, $kind] = self::parts($value);
        if ($value instanceof Draft && $value->block !== $ref) {
            throw new \InvalidArgumentException("{$path}: expected a {$ref}, got a {$value->block} draft");
        }
        $entry = self::entry($ref);
        $discriminated = isset($entry['variants']);
        if ($discriminated) {
            if ($kind === null) {
                throw new \InvalidArgumentException("{$path}: a {$ref} needs a kind, one of " . implode(', ', array_keys($entry['variants'])));
            }
            $name = $entry['variants'][$kind] ?? null;
            if ($name === null) {
                throw new \InvalidArgumentException("{$path}: \"{$kind}\" is not a {$ref} kind; expected one of " . implode(', ', array_keys($entry['variants'])));
            }
            $entry = self::entry($name);
        }
        $specs = $entry['members'];
        $block = Schema::BLOCKS[$ref] ?? null;
        $out = [];
        if ($block !== null) {
            $id = $members['id'] ?? null;
            if ($id !== null && !is_string($id)) {
                throw new \InvalidArgumentException("{$path}.id: expected a string");
            }
            if ($id === null) {
                $prefix = $block['idPrefix'] === 'kind' ? $kind : $block['idPrefix'];
                if ($scope === null || $prefix === null) {
                    throw new \InvalidArgumentException("{$path}: a {$ref} without an id needs an identifier scope and a kind");
                }
                $id = $scope->next($prefix);
            }
            $out['id'] = $id;
        }
        if ($discriminated) {
            $out['kind'] = $kind;
        }
        $childMembers = [];
        foreach ($block['children'] ?? [] as $child) {
            $childMembers[$child['member']] = true;
        }
        foreach ($members as $key => $member) {
            if (($block !== null && $key === 'id') || ($discriminated && $key === 'kind') || $member === null) {
                continue;
            }
            $spec = $specs[$key] ?? null;
            if ($spec === null) {
                throw new \InvalidArgumentException("{$path}: {$ref} has no member \"{$key}\"");
            }
            if (isset($childMembers[$key])) {
                $out[$key] = null; // placeholder: children are numbered in the block table's order
                continue;
            }
            $out[$key] = self::value($spec, $member, $scope, "{$path}.{$key}");
        }
        foreach ($block['children'] ?? [] as $child) {
            $key = $child['member'];
            if (array_key_exists($key, $out)) {
                $out[$key] = self::value($specs[$key], $members[$key], $scope, "{$path}.{$key}");
            }
        }
        foreach ($specs as $key => $spec) {
            if ($spec['required'] && !($block !== null && $key === 'id') && !array_key_exists($key, $out)) {
                throw new \InvalidArgumentException("{$path}: the {$ref} is missing the required member \"{$key}\"");
            }
        }

        return $out === [] ? new \stdClass() : $out;
    }

    /**
     * Checks one value against its member spec and returns its wire form.
     *
     * @param array<string, mixed> $spec The member's schema record.
     * @param mixed $value The value.
     * @param IdentifierScope|null $scope The identifier scope.
     * @param string $path Where the value sits, for errors.
     * @return mixed The wire value.
     *
     * @throws \InvalidArgumentException A value of the wrong type or outside the vocabulary.
     */
    private static function value(array $spec, mixed $value, ?IdentifierScope $scope, string $path): mixed
    {
        switch ($spec['type']) {
            case 'text':
            case 'string':
            case 'identifier':
            case 'color':
                return is_string($value) ? $value : throw self::wrong($path, 'a string', $value);
            case 'number':
                return (is_int($value) || (is_float($value) && is_finite($value))) ? $value : throw self::wrong($path, 'a finite number', $value);
            case 'integer':
                if (!is_int($value)) {
                    throw self::wrong($path, 'an integer', $value);
                }
                if (($spec['min'] ?? null) !== null && $value < $spec['min']) {
                    throw new \InvalidArgumentException("{$path}: {$value} is below {$spec['min']}");
                }
                if (($spec['max'] ?? null) !== null && $value > $spec['max']) {
                    throw new \InvalidArgumentException("{$path}: {$value} is above {$spec['max']}");
                }

                return $value;
            case 'boolean':
                return is_bool($value) ? $value : throw self::wrong($path, 'a boolean', $value);
            case 'opaque':
                if ($value === [] || $value instanceof \stdClass && get_object_vars($value) === []) {
                    return new \stdClass();
                }

                return is_array($value) || $value instanceof \stdClass ? $value : throw self::wrong($path, 'an object', $value);
            case 'const':
                return $value === $spec['value'] ? $value : throw new \InvalidArgumentException("{$path}: must be " . json_encode($spec['value']));
            case 'vocabulary':
                $class = Schema::VOCABULARY_NAMESPACE . $spec['vocabulary'];
                if ($value instanceof $class) {
                    return $value->value;
                }
                if (is_string($value) && $class::tryFrom($value) !== null) {
                    return $value;
                }

                throw new \InvalidArgumentException("{$path}: " . (is_string($value) ? "\"{$value}\"" : get_debug_type($value)) . " is not a {$spec['vocabulary']} value");
            case 'object':
                if (!($value instanceof Draft || is_array($value) || $value instanceof \stdClass)) {
                    throw self::wrong($path, 'an object', $value);
                }

                return self::object($spec['ref'], $value, $scope, $path);
            case 'array':
                if (!is_array($value) || !array_is_list($value)) {
                    throw self::wrong($path, 'a list', $value);
                }
                $items = [];
                foreach ($value as $index => $item) {
                    if (!($item instanceof Draft || is_array($item) || $item instanceof \stdClass)) {
                        throw self::wrong("{$path}[{$index}]", 'an object', $item);
                    }
                    $items[] = self::object($spec['ref'], $item, $scope, "{$path}[{$index}]");
                }

                return $items;
            default:
                throw new \LogicException("{$path}: no handling for the type tag {$spec['type']}");
        }
    }

    /**
     * @param Draft|array<string, mixed> $value A draft or plain object.
     * @return array{0: array<string, mixed>, 1: string|null} Its members and discriminant.
     */
    private static function parts(Draft|array $value): array
    {
        if ($value instanceof Draft) {
            return [$value->members, $value->kind];
        }

        return [$value, is_string($value['kind'] ?? null) ? $value['kind'] : null];
    }

    /**
     * @param string $name A schema name.
     * @return array<string, mixed> Its schema record.
     */
    private static function entry(string $name): array
    {
        return Schema::OBJECTS[$name] ?? throw new \InvalidArgumentException("the model has no object \"{$name}\"");
    }

    /**
     * @param string $path Where the value sits.
     * @param string $expected What was expected.
     * @param mixed $value What was given.
     * @return \InvalidArgumentException The error to throw.
     */
    private static function wrong(string $path, string $expected, mixed $value): \InvalidArgumentException
    {
        return new \InvalidArgumentException("{$path}: expected {$expected}, got " . get_debug_type($value));
    }
}
