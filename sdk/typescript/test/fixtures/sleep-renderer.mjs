#!/usr/bin/env node
// Answers protocol 2 after data.sleepMs, so a batch's parallelism is visible.
import { appendFileSync } from 'node:fs';

// When ERD_TEST_PEAK_FILE is set, the sleep is bracketed in a log so a test can compute how many
// renderers really overlapped instead of comparing wall-clock times.
const peakFile = process.env.ERD_TEST_PEAK_FILE;
const mark = (phase) => {
  if (peakFile) {
    appendFileSync(peakFile, `${Date.now()} ${phase}\n`);
  }
};

const chunks = [];
process.stdin.on('data', (chunk) => chunks.push(chunk));
process.stdin.on('end', async () => {
  const input = Buffer.concat(chunks);
  const newline = input.indexOf(0x0a);
  const manifest = JSON.parse(input.subarray(0, newline).toString('utf8'));
  const body = input.subarray(newline + 1);
  const dataStart = Number(manifest.sections.template);
  const dataSize = Number(manifest.sections.data);
  let data = {};
  try {
    data = JSON.parse(body.subarray(dataStart, dataStart + dataSize).toString('utf8') || '{}');
  } catch {
    data = {};
  }
  const sleepMs = Number(data?.sleepMs ?? 0);
  if (sleepMs > 0) {
    mark('start');
    await new Promise((resolve) => setTimeout(resolve, sleepMs));
    mark('end');
  }
  const document = Buffer.from(`PDF:${manifest.format}:${body.length}`);
  const line = JSON.stringify({
    protocol: 2,
    format: manifest.format,
    page_count: 1,
    duration_ms: sleepMs,
    page_width_pt: 595.28,
    page_height_pt: 841.89,
    outputBytes: document.length,
  });
  process.stdout.write(`${line}\n`);
  process.stdout.write(document);
});
