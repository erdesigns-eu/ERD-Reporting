<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output BarcodeElementDraft.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated;

/** An immutable barcode element under construction. */
final readonly class BarcodeElementDraft extends ElementDraftBase
{
    /** @param array<string, mixed> $members The members written so far. */
    public function __construct(array $members = [])
    {
        parent::__construct('barcode', 'ReportBarcodeElement', $members);
    }

    /** Radius in points the frame's corners round to: its background, its border (including any per-side override), a rectangle shape, an overflow: clip clip, and an image's crop. Clamped to half the shorter side rather than refused. Default: 0. Range 0 to inf. */
    public function cornerRadius(int|float $value): static
    {
        return $this->with('cornerRadius', $value);
    }

    /** What the element prints, written as itself -- no quotes, and no expression unless you set one. On a note it is a remark for whoever edits this design, shown here and never printed. Flags: EMPTY_OK. */
    public function text(string $value): static
    {
        return $this->with('text', $value);
    }

    /** Expression over the report data whose result the element prints instead of its text. Leave it empty to print the text. Flags: EXPRESSION. */
    public function expression(string $value): static
    {
        return $this->with('expression', $value);
    }

    /** A font family the service resolves and, on a label, downloads -- or one of the printer's own fonts, as 'printer:A' through 'printer:H' -- or the id of a font resource declared under the template's fonts, whose own comma-separated families is the per-cluster fallback list (owner decision, 2026-09-27). Flags: FONT_REF. */
    public function font(string $value): static
    {
        return $this->with('font', $value);
    }

    /** Font size in points. Default: 10. Greater than zero when kind=text|pageNumber|pageCount|checkbox|characterComb|barcode. Flags: UNSET_SENTINEL. */
    public function size(int|float $value): static
    {
        return $this->with('size', $value);
    }

    /** Bold weight. */
    public function bold(bool $value): static
    {
        return $this->with('bold', $value);
    }

    /** Italic style. */
    public function italic(bool $value): static
    {
        return $this->with('italic', $value);
    }

    /** Where the image sits inside its frame when it does not fill it. Default: "center". */
    public function anchor(Vocabulary\ImageAnchor|string $value): static
    {
        return $this->with('anchor', $value);
    }

    /** The symbology the value is encoded in. */
    public function barcodeKind(Vocabulary\BarcodeKind|string $value): static
    {
        return $this->with('barcodeKind', $value);
    }

    /** Colour the frame is filled with, behind the content and the border. Absent means no fill. */
    public function background(string $value): static
    {
        return $this->with('background', $value);
    }

    /** How opaque the whole element is, from 0 (invisible) to 1 (solid). Applied per draw: it multiplies down through a group's own children rather than compositing the group as one layer. Default: 1. Range 0 to 1. */
    public function opacity(int|float $value): static
    {
        return $this->with('opacity', $value);
    }

    /** Vertical alignment of the content inside the frame: top, middle or bottom. Unlike the horizontal align, this never mirrors under a resolved right-to-left direction. Default: "top". Flags: PRESENCE. */
    public function verticalAlign(Vocabulary\VerticalAlign|string $value): static
    {
        return $this->with('verticalAlign', $value);
    }

    /** Space inside the frame the content is inset by on each side, in points (Q11/Q12/Q13, phase1-recs.md). Wrap, alignment, fit, and an image or barcode's placement work inside the resulting content box; the overflow verdict and an overflow: clip clip stay measured against the frame itself. Open the row to edit each side. */
    public function padding(array $value): static
    {
        return $this->with('padding', $value);
    }

    /** Horizontal alignment of the text inside the content box: start, center, end (the leading and trailing edge of the resolved text direction) or justify, which stretches every line but the last of a paragraph to both edges. Default: "start". Flags: PRESENCE. */
    public function align(Vocabulary\TextAlign|string $value): static
    {
        return $this->with('align', $value);
    }

    /** How consecutive identical values are printed (DevExpress ProcessDuplicatesMode). Default: "leave". */
    public function processDuplicates(Vocabulary\ProcessDuplicatesMode|string $value): static
    {
        return $this->with('processDuplicates', $value);
    }

    /** What is compared to find duplicates (DevExpress ProcessDuplicatesTarget). Default: "value". */
    public function processDuplicatesTarget(Vocabulary\ProcessDuplicatesTarget|string $value): static
    {
        return $this->with('processDuplicatesTarget', $value);
    }

    /** Expression compared for duplicates when processDuplicatesTarget is tag; combine the group key with the value to merge within a group only. Flags: EXPRESSION. */
    public function tag(string $value): static
    {
        return $this->with('tag', $value);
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

    /** Print the value under the symbol, in the barcode's font (DevExpress ShowText). Default: true. */
    public function showText(bool $value): static
    {
        return $this->with('showText', $value);
    }

    /** Width in points of the narrowest bar or space (DevExpress Module). Absent: the symbol is sized to fill the frame. Greater than zero when kind=barcode. */
    public function moduleWidth(int|float $value): static
    {
        return $this->with('moduleWidth', $value);
    }

    /** Error-correction level of a QR symbol. Default: "auto". */
    public function qrErrorCorrection(Vocabulary\QrErrorCorrection|string $value): static
    {
        return $this->with('qrErrorCorrection', $value);
    }

    /** Check-digit scheme appended to the payload of a symbology that defines one. Default: "none". */
    public function checkDigit(Vocabulary\CheckDigit|string $value): static
    {
        return $this->with('checkDigit', $value);
    }

    /** Encode the text as Code 39 Extended or Code 93 Extended: every ASCII character becomes one or two symbols through the base symbology's published shift table, and the caption stays the text as written. Meaningful only on a Code 39 or Code 93 symbol. */
    public function fullAscii(bool $value): static
    {
        return $this->with('fullAscii', $value);
    }

    /** Makes this QR symbol a payment code: its payload is built from these fields (EPC069-12, error-correction level M) instead of from text or expression. */
    public function payment(array $value): static
    {
        return $this->with('payment', $value);
    }

    /** Makes this GS1 Composite symbol carry a 2D component: the component type and the GS1 element string it encodes. The element's own text or expression is the GS1-128 linear component. */
    public function composite(array $value): static
    {
        return $this->with('composite', $value);
    }

    /** Makes this Code 39 symbol a Pharmazentralnummer: its payload is built from the number and the chosen PZN form instead of from text or expression, with the leading minus sign and the modulo-11 check digit added. */
    public function pzn(array $value): static
    {
        return $this->with('pzn', $value);
    }

    /** Makes this Code 39 symbol a Vehicle Identification Number: the number is validated against ISO 3779 instead of being taken as free text, and its position-9 check character can be verified. */
    public function vin(array $value): static
    {
        return $this->with('vin', $value);
    }

    /** Makes this EAN-13 symbol a publication number: its payload is built from the number and its form instead of from text or expression, and its caption is printed with the hyphens the official ranges place. */
    public function publication(array $value): static
    {
        return $this->with('publication', $value);
    }

    /** Makes this Interleaved 2 of 5 symbol a Deutsche Post Identcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added. */
    public function identcode(array $value): static
    {
        return $this->with('identcode', $value);
    }

    /** Makes this Interleaved 2 of 5 symbol a Deutsche Post Leitcode: its payload is built from the number instead of from text or expression, with the modulo-10 check digit added. */
    public function leitcode(array $value): static
    {
        return $this->with('leitcode', $value);
    }

    /** Makes this GS1-128 symbol a Serial Shipping Container Code: its payload is built from the number instead of from text or expression, as AI (00) and the eighteen digits with the GS1 modulo-10 check digit added. */
    public function sscc(array $value): static
    {
        return $this->with('sscc', $value);
    }

    /** Makes this POSTNET symbol a CEPNet: its payload is the eight-digit CEP instead of text or expression, and Correios' modulo-10 check digit is added by the POSTNET encoder. */
    public function cepnet(array $value): static
    {
        return $this->with('cepnet', $value);
    }

    /** Makes this symbol an HIBC Primary Data Structure: its payload is built from the LIC, PCN and U/M instead of from text or expression, with the modulo-43 check character added. */
    public function hibc(array $value): static
    {
        return $this->with('hibc', $value);
    }

    /** Makes this QR Code or Data Matrix a GS1 Digital Link: its payload is the URI built from the base URL and the GS1 element string, not from text or expression. */
    public function gs1DigitalLink(array $value): static
    {
        return $this->with('gs1DigitalLink', $value);
    }

    /** Makes this Code 128 symbol a Swiss Post PostPac item barcode: its payload is 99, the franking licence and the item number instead of text or expression, drawn in character set C with the encoder's modulo-103 check digit. */
    public function postpac(array $value): static
    {
        return $this->with('postpac', $value);
    }

    /** Makes this Swiss QR Code a Swiss QR-bill: its payload is the 31-element Swiss Payments Code built from these fields instead of text or expression. */
    public function swissQrBill(array $value): static
    {
        return $this->with('swissQrBill', $value);
    }
}
