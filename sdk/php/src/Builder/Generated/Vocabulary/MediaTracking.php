<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/MediaTracking.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of MediaTracking. */
enum MediaTracking: string
{
    /** Leave media tracking to the printer's own configuration and calibration: the job says nothing about it. The default, because the command that would say it on ZPL rewrites a setting that outlives the job. */
    case Printer = 'printer';

    /** Let the job state the sensing mode the template declares, accepting that on ZPL this writes the printer's saved media-type setting for every later job too. */
    case Job = 'job';
}
