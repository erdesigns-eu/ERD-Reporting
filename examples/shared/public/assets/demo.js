// Shared page code for the three demo pages. Each page sets <body data-demo>
// to "report", "label" or "receipt"; this file mounts the designer with the
// matching composition, posts the edited template to /api/render and shows
// the result in the browser.

const KIND = document.body.dataset.demo;

// Only these formats can be previewed in the browser. Every other format
// is download-only: the preview stays as it was.
const PREVIEW_FORMATS = ['png', 'jpeg', 'webp', 'pdf', 'facturx'];

const CONFIGS = {
  report: {
    examples: 'reports',
    composition: { mode: 'report' },
    templateButton: false,
    unit: ['page', 'pages'],
    outputs: ({ exportOptions = {} }) => [
      { format: 'png', label: 'PNG (preview)' },
      { format: 'pdf', label: 'PDF' },
      { format: 'docx', label: 'DOCX' },
      { format: 'xlsx', label: 'XLSX' },
      { format: 'html', label: 'HTML' },
      { format: 'jpeg', label: 'JPEG' },
      { format: 'webp', label: 'WebP' },
      ...(exportOptions.peppol ? [{ format: 'peppol', label: 'Peppol UBL' }] : []),
      ...(exportOptions.facturX ? [{ format: 'facturx', label: 'Factur-X' }] : []),
      ...(exportOptions.iso20022 ? [{ format: 'iso20022', label: 'ISO 20022' }] : []),
      ...(exportOptions.tabular ? ['csv', 'tsv', 'json'].map(format => ({ format, label: format.toUpperCase() })) : []),
    ],
  },
  label: {
    examples: 'labels',
    composition: { mode: 'label' },
    templateButton: false,
    unit: ['label', 'labels'],
    outputs: (template) => {
      const list = [
        { format: 'pdf', label: 'PDF (preview)' },
        { format: 'png', label: 'PNG (preview)' },
      ];
      const language = template?.target?.language;
      if (typeof language === 'string' && ['zpl', 'tspl', 'epl2', 'dymo', 'cpcl'].includes(language)) {
        list.push({ format: language, label: `${language.toUpperCase()} (printer language)` });
      }
      return list;
    },
  },
  receipt: {
    examples: 'receipts',
    composition: { targets: { paper: false, label: false, receipt: true } },
    templateButton: false,
    unit: ['receipt', 'receipts'],
    outputs: [
      { format: 'pdf', label: 'PDF (preview)' },
      { format: 'png', label: 'PNG (preview)' },
      { format: 'escpos', label: 'ESC/POS (printer job)' },
    ],
  },
};

const CONFIG = CONFIGS[KIND];

const dom = {
  example: document.getElementById('example'),
  description: document.getElementById('example-description'),
  data: document.getElementById('data'),
  resetData: document.getElementById('reset-data'),
  output: document.getElementById('output'),
  render: document.getElementById('render'),
  download: document.getElementById('download'),
  status: document.getElementById('status'),
  stale: document.getElementById('stale'),
  preview: document.getElementById('preview'),
  designer: document.getElementById('designer'),
};

const state = {
  examples: [],
  current: null,
  handle: null,
  fonts: undefined,
  // Object URL that the preview area shows (PNG or PDF only).
  previewUrl: null,
  // Last rendered file in the selected format, used by Download.
  download: null,
  requestSeq: 0,
  // Design JSON and data text at the start of the last render.
  renderedDesign: null,
  renderedData: null,
  stale: false,
};

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function pluralUnit(count) {
  return count === 1 ? CONFIG.unit[0] : CONFIG.unit[1];
}

function describe(meta) {
  const parts = [meta.format.toUpperCase()];
  if (meta.pages) parts.push(`${meta.pages} ${pluralUnit(Number(meta.pages))}`);
  parts.push(formatBytes(meta.bytes));
  if (meta.durationMs) parts.push(`${meta.durationMs} ms`);
  if (meta.mode) parts.push(`${meta.mode} mode`);
  return parts.join(' · ');
}

function setStatus(text) {
  dom.status.textContent = text;
}

function setBusy(busy) {
  dom.render.disabled = busy || !state.handle;
  dom.example.disabled = busy;
  dom.output.disabled = busy;
}

function updateStale() {
  dom.stale.hidden = !state.stale;
}

// Compare the designer and the data with the last render. The flag is set
// only when something really differs from what was rendered.
function currentDesign() {
  if (!state.handle) return null;
  try {
    return state.handle.documentJson();
  } catch {
    return null;
  }
}

function checkStale() {
  if (state.renderedDesign === null) {
    state.stale = false;
  } else {
    state.stale =
      currentDesign() !== state.renderedDesign || dom.data.value !== state.renderedData;
  }
  updateStale();
}

function updateDownload() {
  dom.download.disabled = !state.download;
}

// Free an object URL only when nothing still uses it.
function revokeUnused(url) {
  if (!url) return;
  if (url === state.previewUrl) return;
  if (state.download && url === state.download.url) return;
  URL.revokeObjectURL(url);
}

function setPreviewUrl(url) {
  const old = state.previewUrl;
  state.previewUrl = url;
  revokeUnused(old);
}

function setDownload(download) {
  const old = state.download ? state.download.url : null;
  state.download = download;
  revokeUnused(old);
  updateDownload();
}

function clearPreview() {
  dom.preview.replaceChildren();
}

function previewMessage(text, className = 'demo-placeholder') {
  clearPreview();
  const p = document.createElement('p');
  p.className = className;
  p.textContent = text;
  dom.preview.append(p);
}

// A failed render removes the previous result, so Download never serves a file
// that does not match the error shown in the preview.
function failRender(message) {
  setDownload(null);
  setPreviewUrl(null);
  previewMessage(message, 'demo-error');
  setStatus('Render failed.');
}

function fillExamples() {
  dom.example.replaceChildren();
  for (const example of state.examples) {
    const option = document.createElement('option');
    option.value = example.slug;
    option.textContent = example.name;
    dom.example.append(option);
  }
}

function fillOutputs(template) {
  dom.output.replaceChildren();
  const outputs = typeof CONFIG.outputs === 'function' ? CONFIG.outputs(template) : CONFIG.outputs;
  for (const entry of outputs) {
    const option = document.createElement('option');
    option.value = entry.format;
    option.textContent = entry.label;
    dom.output.append(option);
  }
}

async function loadFonts() {
  try {
    const response = await fetch('/designer/fonts/index.json');
    if (!response.ok) return undefined;
    const json = await response.json();
    if (!json || typeof json !== 'object' || !json.families || typeof json.families !== 'object') {
      return undefined;
    }
    return Object.keys(json.families);
  } catch {
    return undefined;
  }
}

async function fetchExamples() {
  const response = await fetch(`/api/examples/${CONFIG.examples}`);
  if (!response.ok) {
    throw new Error(`could not load examples (HTTP ${response.status})`);
  }
  return response.json();
}

function mountDesigner(template) {
  if (state.handle) {
    state.handle.dispose();
    state.handle = null;
  }
  dom.designer.replaceChildren();
  if (!window.ErdReportDesigner) {
    previewMessage('The designer script did not load. Check /designer/report-designer.js.', 'demo-error');
    return false;
  }
  const options = {
    root: dom.designer,
    template,
    composition: CONFIG.composition,
  };
  if (CONFIG.templateButton !== undefined) {
    options.templateButton = CONFIG.templateButton;
  }
  if (state.fonts !== undefined) {
    options.fonts = state.fonts;
  }
  try {
    state.handle = window.ErdReportDesigner.mountReportDesigner(options);
  } catch (error) {
    state.handle = null;
    previewMessage(`The designer refused this template: ${error.message}`, 'demo-error');
    setStatus('Designer could not open the template.');
    return false;
  }
  state.handle.on('change', checkStale);
  state.handle.on('normalisation', checkStale);
  return true;
}

async function openExample(slug) {
  const example = state.examples.find((entry) => entry.slug === slug);
  if (!example) return;
  state.current = example;
  state.requestSeq += 1;
  state.renderedDesign = null;
  state.renderedData = null;
  setDownload(null);
  setPreviewUrl(null);
  state.stale = false;
  updateStale();
  dom.description.textContent = example.description ?? '';
  dom.data.value = JSON.stringify(example.data, null, 2);
  fillOutputs(example.template);
  const mounted = mountDesigner(structuredClone(example.template));
  if (!mounted) {
    setBusy(false);
    return;
  }
  setBusy(false);
  await render('png');
}

async function render(format) {
  if (!state.handle) return;
  const design = currentDesign();
  if (design === null) {
    failRender('The designer did not return a JSON template.');
    return;
  }
  let template;
  try {
    template = JSON.parse(design);
  } catch (error) {
    failRender(`The designer did not return a JSON template: ${error.message}`);
    return;
  }
  let data;
  try {
    data = JSON.parse(dom.data.value);
  } catch (error) {
    failRender(`Sample data is not valid JSON: ${error.message}`);
    return;
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    failRender('Sample data must be a JSON object ({ ... }).');
    return;
  }

  // Snapshot what this render uses. Changes made while it runs leave the page stale.
  state.renderedDesign = design;
  state.renderedData = dom.data.value;
  checkStale();

  const seq = ++state.requestSeq;
  setBusy(true);
  setStatus(`Rendering ${format.toUpperCase()}…`);
  if (PREVIEW_FORMATS.includes(format)) {
    previewMessage(`Rendering ${format.toUpperCase()}…`);
  }

  try {
    const response = await fetch('/api/render', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ template, data, format }),
    });
    if (seq !== state.requestSeq) return;
    if (!response.ok) {
      let message = `Render failed (HTTP ${response.status})`;
      try {
        const body = await response.json();
        if (body && typeof body.error === 'string') message = body.error;
      } catch {
        // Not JSON; keep the HTTP message.
      }
      throw new Error(message);
    }
    const blob = await response.blob();
    if (seq !== state.requestSeq) return;
    const meta = {
      format: response.headers.get('X-Erd-Format') ?? format,
      pages: response.headers.get('X-Erd-Pages'),
      durationMs: response.headers.get('X-Erd-Duration-Ms'),
      mode: response.headers.get('X-Erd-Mode'),
      bytes: blob.size,
    };
    const url = URL.createObjectURL(blob);
    setDownload({ format: meta.format, url });
    if (PREVIEW_FORMATS.includes(meta.format)) {
      setPreviewUrl(url);
      showPreview(meta.format, url);
      setStatus(describe(meta));
    } else {
      // Keep the current preview. Only the download uses this file.
      setStatus(`${describe(meta)} · no preview for ${meta.format.toUpperCase()}, use Download`);
    }
    checkStale();
  } catch (error) {
    if (seq !== state.requestSeq) return;
    failRender(error.message);
    checkStale();
  } finally {
    if (seq === state.requestSeq) {
      setBusy(false);
    }
  }
}

function showPreview(format, url) {
  clearPreview();
  if (format === 'pdf' || format === 'facturx') {
    const frame = document.createElement('iframe');
    frame.src = url;
    frame.title = 'PDF preview';
    dom.preview.append(frame);
    return;
  }
  const img = new Image();
  img.src = url;
  img.alt = `Rendered ${format.toUpperCase()} preview`;
  dom.preview.append(img);
}

function download() {
  if (!state.download || !state.current) return;
  const link = document.createElement('a');
  link.href = state.download.url;
  const extensions = { facturx: 'pdf', peppol: 'xml', iso20022: 'xml' };
  link.download = `${state.current.slug}.${extensions[state.download.format] ?? state.download.format}`;
  document.body.append(link);
  link.click();
  link.remove();
}

function bindEvents() {
  dom.example.addEventListener('change', () => {
    openExample(dom.example.value).catch((error) => {
      previewMessage(error.message, 'demo-error');
      setStatus('Could not open the example.');
    });
  });
  dom.output.addEventListener('change', () => {
    if (state.handle) render(dom.output.value);
  });
  dom.render.addEventListener('click', () => {
    render(dom.output.value);
  });
  dom.download.addEventListener('click', download);
  dom.data.addEventListener('input', checkStale);
  dom.resetData.addEventListener('click', () => {
    if (!state.current) return;
    dom.data.value = JSON.stringify(state.current.data, null, 2);
    checkStale();
    render('png');
  });
}

async function init() {
  if (!CONFIG) {
    document.body.textContent = 'Unknown demo kind. Use reports, labels or receipts.';
    return;
  }
  bindEvents();
  dom.download.disabled = true;
  setBusy(true);
  try {
    const [fonts, examples] = await Promise.all([loadFonts(), fetchExamples()]);
    state.fonts = fonts;
    if (!Array.isArray(examples) || examples.length === 0) {
      throw new Error('the example list is empty');
    }
    state.examples = examples;
    fillExamples();
    await openExample(examples[0].slug);
  } catch (error) {
    previewMessage(error.message, 'demo-error');
    setStatus('The demo could not start.');
    setBusy(false);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    init();
  });
} else {
  init();
}
