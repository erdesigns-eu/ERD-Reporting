<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Page.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** Starts a Page draft from its members. */
final class Page
{
    /**
     * @param array<string, mixed> $init The members of the Page.
     * @return PageDraft
     */
    public static function of(array $init = []): PageDraft
    {
        return new PageDraft($init);
    }
}
