// Render every PDF/A and PDF/UA variant with the local binary. PDF/A-4f needs
// an attachment supplied by the host, so this example uses a resources directory.
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ReportClient } from '../../sdk/typescript/src/index.ts';
import { PdfACompatibility, PdfUACompatibility } from '../../sdk/typescript/src/builder/generated/vocabularies.ts';

const reports = new URL('../../shared/examples/reports/', import.meta.url);
const output = await mkdtemp(join(tmpdir(), 'erd-pdf-'));
console.log('Writing PDFs to', output);
const client = new ReportClient({
  mode: 'binary',
  fontsPath: fileURLToPath(new URL('../../designer/fonts/', import.meta.url)),
  resourcesPath: fileURLToPath(new URL('./resources/', import.meta.url)),
});

for (const profile of [...Object.values(PdfACompatibility), ...Object.values(PdfUACompatibility)]) {
  if (profile === 'none') continue;
  const accessible = profile.startsWith('pdfUA');
  const slug = accessible ? 'notice-' + profile.toLowerCase() : 'notice-pdfa2u';
  const template = JSON.parse(await readFile(new URL(slug + '.json', reports), 'utf8'));
  const data = JSON.parse(await readFile(new URL(slug + '.data.json', reports), 'utf8'));
  const pdf = template.exportOptions.pdf;
  if (!accessible) pdf.pdfACompatibility = profile;
  if (profile === 'pdfA4f') {
    pdf.pdfAttachments = [{
      resourceKey: 'notes.txt', filename: 'notes.txt', mediaType: 'text/plain', relationship: 'supplement',
    }];
  }
  template.metadata.name = 'Service notice · ' + profile;
  const result = await client.render({ template, data, format: 'pdf' });
  await writeFile(join(output, profile + '.pdf'), result.bytes);
  console.log(profile, result.bytes.length, 'bytes');
}
