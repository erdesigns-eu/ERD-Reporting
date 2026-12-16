<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output PdfContentElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable pdfContent element under construction. */
final readonly class PdfContentElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('pdfContent', 'ReportPdfContentElement', $members);
    }

    /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
    public function expression(string $value): static
    {
        return $this->with('expression', $value);
    }

    /** The asset this image shows, by the id declared under the template's assets. Flags: REF. */
    public function assetId(string $value): static
    {
        return $this->with('assetId', $value);
    }

    /** Where the image sits inside its frame when it does not fill it. Default: "center". */
    public function anchor(Vocabulary\ImageAnchor|string $value): static
    {
        return $this->with('anchor', $value);
    }

    /** How the element follows the height its band (or group) ends up with: none and top keep its position, bottom moves it by the change, both keeps its top and stretches it by the change. Default: "none". */
    public function anchorVertical(Vocabulary\VerticalAnchor|string $value): static
    {
        return $this->with('anchorVertical', $value);
    }

    /** How the element follows the width its container ends up with: a column of a multi-column detail band is narrower than the page the band was designed at. Default: "none". */
    public function anchorHorizontal(Vocabulary\HorizontalAnchor|string $value): static
    {
        return $this->with('anchorHorizontal', $value);
    }

    /** The pages of the PDF to print, as 1,3-5,8- ; absent: every page (DevExpress PageRange). Flags: PAGE_RANGE. */
    public function pageRange(string $value): static
    {
        return $this->with('pageRange', $value);
    }

    /** Embed the one selected page in the frame. Absent: print each selected page as a page of this report (DevExpress GenerateOwnPages, true by default, inverted so that absent is the default). */
    public function embed(bool $value): static
    {
        return $this->with('embed', $value);
    }
}
