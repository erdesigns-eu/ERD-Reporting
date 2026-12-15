#!/usr/bin/env node
// Refuses like the real renderer: the diagnostic on stderr, then the exit code.
process.stdin.on('data', () => {});
process.stdin.on('end', () => {
  process.stderr.write(
    `${JSON.stringify({
      code: 'ETEMPLATE_SCHEMA',
      pointer: '/pages/0',
      detail: 'required member is missing',
    })}\n`
  );
  process.exit(3);
});
