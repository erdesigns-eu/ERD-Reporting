<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/LabelLanguage.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of LabelLanguage. */
enum LabelLanguage: string
{
    /** Zebra Programming Language II: field commands, native barcodes, downloaded TrueType. */
    case Zpl = 'zpl';

    /** TSC Printer Language (TSPL/TSPL2): the same shape of drawing intent as ZPL, TSC's commands. */
    case Tspl = 'tspl';

    /** DYMO LabelWriter 550-series protocol: one host-rendered 1-bit bitmap per label inside an ESC D header. */
    case Dymo = 'dymo';

    /** Eltron Programming Language II page mode: boxes, native barcodes and raster blocks; text is drawn into the raster, so no font is written to the printer. */
    case Epl2 = 'epl2';

    /** Comtec Printer Control Language: the label language of Zebra's mobile and desktop label printers; boxes, native barcodes and hex raster blocks, with text drawn into the raster (CPCL_OUTPUT.md). */
    case Cpcl = 'cpcl';
}
