<?php

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder;

use ERDesigns\ReportClient\Builder\Generated\PageSize;
use ERDesigns\ReportClient\Builder\Generated\Schema;
use ERDesigns\ReportClient\ClientConfigException;

/**
 * `Report::define`: a template as typed values, ending in the exact JSON document a render request
 * carries.
 *
 * The thin layer writes the fixed members, defaults the target to paper, proposes identifiers the
 * author left out, drops `null` members and checks the document against the generated model. It
 * does not rename a member or invent one.
 */
final class Report
{
    /**
     * Defines a report template.
     *
     * @param array<string, mixed> $init The template members; `pages` holds drafts from `Page::of()`
     *        or plain page arrays, and `target` defaults to paper.
     * @return BuiltReport The built report.
     *
     * @throws \InvalidArgumentException A member or value the model does not allow.
     * @throws ClientConfigException A page written with `LabelPage::of` or `ReceiptPage::of` that does not fit the target.
     */
    public static function define(array $init): BuiltReport
    {
        $pages = $init['pages'] ?? null;
        if (!is_array($pages) || !array_is_list($pages)) {
            throw new \InvalidArgumentException('template.pages: expected a list of pages');
        }
        $target = $init['target'] ?? ['kind' => 'paper'];
        unset($init['pages'], $init['target']);

        $pageIds = [];
        foreach ($pages as $page) {
            $id = $page instanceof Draft ? ($page->members['id'] ?? null) : (is_array($page) ? ($page['id'] ?? null) : null);
            if (is_string($id)) {
                $pageIds[] = $id;
            }
        }
        $pageScope = new IdentifierScope($pageIds);
        $built = [];
        foreach ($pages as $index => $page) {
            if (!($page instanceof Draft || is_array($page))) {
                throw new \InvalidArgumentException("template.pages[{$index}]: expected a page draft or array");
            }
            $used = [];
            Wire::collectIds($page, 'Page', $used);
            $scope = new IdentifierScope(array_map('strval', array_keys($used)));
            $hasId = is_string($page instanceof Draft ? ($page->members['id'] ?? null) : ($page['id'] ?? null));
            $wire = Wire::object('Page', $page, $scope, "template.pages[{$index}]");
            if (is_array($wire)) {
                $wire = self::sizeFromTarget($page, $wire, $target);
            }
            if (!$hasId && is_array($wire)) {
                $wire['id'] = $pageScope->next('page');
            }
            $built[] = $wire;
        }
        $template = Wire::object(
            Schema::ROOT,
            [...Schema::TEMPLATE_CONSTANTS, ...$init, 'target' => $target, 'pages' => $built],
            null,
            'template',
        );

        return new BuiltReport(is_array($template) ? $template : []);
    }

    /**
     * Fills the size of a page written with `LabelPage::of` or `ReceiptPage::of` from the report's
     * target. A size the author stated is refused, not overridden: two sources for one number can only
     * disagree. A DYMO label page is sized from the engine's roll catalogue by the media's sku.
     *
     * @param Draft|array<string, mixed> $draft The page as the author wrote it.
     * @param array<string, mixed> $page The page's wire array.
     * @param mixed $target The report's target as the author wrote it.
     * @return array<string, mixed> The page with its derived size; a page of any other kind unchanged.
     *
     * @throws ClientConfigException The page does not fit the target.
     */
    private static function sizeFromTarget(Draft|array $draft, array $page, mixed $target): array
    {
        $isLabel = $draft instanceof LabelPageDraft;
        if (!$isLabel && !($draft instanceof ReceiptPageDraft)) {
            return $page;
        }
        $name = $isLabel ? 'labelPage' : 'receiptPage';
        $want = $isLabel ? 'label' : 'receipt';
        $plain = self::plainTarget($target);
        $kind = $plain['kind'] ?? null;
        if ($kind !== $want) {
            throw new ClientConfigException(
                "{$name} needs a {$want} target, and this report's target is " . (is_string($kind) ? $kind : 'not a target'),
            );
        }
        if ($isLabel) {
            $language = is_string($plain['language'] ?? null) ? $plain['language'] : '';
            if (isset($page['width']) || isset($page['height'])) {
                throw new ClientConfigException("a {$language} label page takes its size from the target's media: omit width and height");
            }
            self::refuseOtherSizing($page, $name);
            $size = PageSize::labelPageSize($plain);
            if ($size === null) {
                $media = $plain['media'] ?? null;
                $sku = is_array($media) ? ($media['sku'] ?? null) : null;
                throw new ClientConfigException(
                    in_array($language, PageSize::CATALOGUE_LANGUAGES, true)
                        ? 'the roll catalogue has no media.sku ' . json_encode($sku) . ", so a {$language} label page cannot be sized"
                        : "a {$language} label needs a positive target.media.width and target.media.height to derive its page size",
                );
            }
            $page['width'] = $size['width'];
            $page['height'] = $size['height'];

            return $page;
        }
        if (isset($page['width'])) {
            throw new ClientConfigException('a receipt page takes its width from the roll: omit width and state the design height');
        }
        self::refuseOtherSizing($page, $name);
        if (!is_int($page['height'] ?? null) && !is_float($page['height'] ?? null)) {
            throw new ClientConfigException('a receipt page states its design height');
        }
        $width = PageSize::receiptPageWidth($plain);
        if ($width === null) {
            throw new ClientConfigException('a receipt needs target.paperWidth (58mm or 80mm) and a positive target.density to derive its page width');
        }
        $page['width'] = $width;

        return $page;
    }

    /**
     * @param array<string, mixed> $page The page's wire array.
     * @param string $name The entry point, for the message.
     *
     * @throws ClientConfigException The page states a named paper size or a landscape turn.
     */
    private static function refuseOtherSizing(array $page, string $name): void
    {
        foreach (['paperKind', 'landscape'] as $member) {
            if (array_key_exists($member, $page)) {
                throw new ClientConfigException("{$name} takes no {$member}: it is for paper pages");
            }
        }
    }

    /**
     * The target as nested arrays, which is what the page-size derivation reads.
     *
     * @param mixed $target An array or `\stdClass` target.
     * @return array<string, mixed> The target; empty when it is neither.
     */
    private static function plainTarget(mixed $target): array
    {
        if (!is_array($target) && !($target instanceof \stdClass)) {
            return [];
        }
        $out = [];
        foreach ((array) $target as $key => $value) {
            $out[$key] = ($value instanceof \stdClass || is_array($value)) ? self::plainTarget($value) : $value;
        }

        return $out;
    }

    /**
     * Pairs a literal with its expression, the two members of an element that prints data. The
     * engine prints the expression's value; the text is only the design-time preview.
     *
     * @param string $expression The expression the engine evaluates.
     * @param string $preview The design-time text; defaults to the empty string.
     * @return array{text: string, expression: string} The two members, to spread into an element.
     */
    public static function bind(string $expression, string $preview = ''): array
    {
        return ['text' => $preview, 'expression' => $expression];
    }
}
