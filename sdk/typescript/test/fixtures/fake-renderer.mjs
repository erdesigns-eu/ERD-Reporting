#!/usr/bin/env node
// Answers protocol 2: reads the request from stdin, writes a result line and a document.
const chunks = [];
process.stdin.on('data', (chunk) => chunks.push(chunk));
process.stdin.on('end', () => {
  const input = Buffer.concat(chunks);
  const newline = input.indexOf(0x0a);
  const manifest = JSON.parse(input.subarray(0, newline).toString('utf8'));
  const body = input.subarray(newline + 1);
  const signing = manifest.signing ? 'signed' : 'unsigned';
  const document = Buffer.from(`PDF:${manifest.format}:${body.length}:${signing}`);
  const line = JSON.stringify({
    protocol: 2,
    format: manifest.format,
    page_count: 1,
    duration_ms: 7,
    page_width_pt: 595.28,
    page_height_pt: 841.89,
    outputBytes: document.length,
  });
  process.stdout.write(`${line}\n`);
  process.stdout.write(document);
});
