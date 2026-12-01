#!/usr/bin/env node
/**
 * Bake snapshot-backed model catalogs into /models MDX placeholders so
 * Mintlify's assistant can index the lists, and render each page's explorer
 * into snippets/model-hub/<page>.mdx as its first screen. Browser JavaScript
 * replaces that screen with the interactive explorer.
 *
 * Usage: node scripts/generate-models-static.js
 */

const fs = require('fs');
const path = require('path');
const { createPrerenderer, writeSnippet } = require('./model-hub-prerender');
const {
  isDeprecatedModel,
  isListedModel,
  getVideoType,
  sortResolutions,
  getQualityGrid
} = require('./model-helpers');

const ROOT = path.join(__dirname, '..');
const SNAPSHOT_PATH = path.join(ROOT, 'data', 'static-models.json');

const MODELS_START = '{/* AUTO-GENERATED:MODELS:START */}';
const MODELS_END = '{/* AUTO-GENERATED:MODELS:END */}';
const VOICES_START = '{/* AUTO-GENERATED:VOICES:START */}';
const VOICES_END = '{/* AUTO-GENERATED:VOICES:END */}';
// Static catalog wrapped by <HubMount view="ModelExplorer"> on the model pages.
const CATALOG_ID = 'model-catalog-static';

const PRIVATE_TYPES = new Set(['upscale']);

// Model ID → its family page, opened on that variant, from the catalog
// build-model-catalog.js writes. Missing on a fresh checkout; names are then
// left unlinked.
const PAGE_BY_ID = (() => {
  try {
    const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'model-catalog.json'), 'utf-8'));
    const primaries = Object.fromEntries((catalog.families || []).map(family => [family.slug, family.primary]));
    return Object.fromEntries(Object.entries(catalog.models || {}).filter(([, model]) => model.family).map(([id, model]) => [
      id,
      `/models/${model.family}${primaries[model.family] && primaries[model.family] !== id ? `?v=${encodeURIComponent(id)}` : ''}`
    ]));
  } catch {
    return {};
  }
})();

function readModels() {
  if (!fs.existsSync(SNAPSHOT_PATH)) {
    throw new Error('Missing data/static-models.json');
  }
  const models = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf-8'));
  if (!Array.isArray(models)) throw new Error('Model snapshot must be an array');
  return models;
}

// Show the exact price (up to 8 decimals, at least 2) so sub-cent list prices like $0.125 aren't rounded up.
function formatPrice(price) {
  if (price === null || price === undefined) return '—';
  const [whole, fraction = ''] = price.toFixed(8).replace(/0+$/, '').split('.');
  return '$' + whole + '.' + fraction.padEnd(2, '0');
}

function formatDecisionTokenPrice(price) {
  if (price === null || price === undefined) return '—';
  if (price === 0) return '$0.00';
  return price < 1 ? '$' + price.toFixed(4) : '$' + price.toFixed(2);
}

function inlineCode(value) {
  return `\`${String(value).replace(/`/g, '\\`')}\``;
}

function tableCell(value) {
  return String(value ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|');
}

function isBetaModel(model) {
  return model.model_spec?.betaModel === true;
}

function isE2EEModel(model) {
  const caps = model.model_spec?.capabilities || {};
  const modelId = (model.id || '').toLowerCase();
  return caps.supportsE2EE === true || modelId.startsWith('e2ee-');
}

function isTEEModel(model) {
  const caps = model.model_spec?.capabilities || {};
  const modelId = (model.id || '').toLowerCase();
  return caps.supportsTeeAttestation === true || modelId.startsWith('tee-') || isE2EEModel(model);
}

function isAnonymizedModel(model) {
  if (PRIVATE_TYPES.has(model.type)) return false;
  return model.model_spec?.privacy === 'anonymized';
}

function getPrivacyLabel(model) {
  if (isE2EEModel(model)) return 'E2EE · Private';
  if (isTEEModel(model)) return 'TEE · Private';
  if (isAnonymizedModel(model)) return 'Anonymized';
  return 'Private';
}

function getModelName(model) {
  const name = model.model_spec?.name || model.id;
  const tags = [];
  if (isBetaModel(model)) tags.push('(Beta)');
  if (isDeprecatedModel(model)) tags.push('(Retiring)');
  return [name, ...tags].join(' ');
}

function formatTokenCount(tokens) {
  if (!tokens) return '—';
  return tokens >= 1000 ? `${Math.round(tokens / 1000)}K` : String(tokens);
}

function formatContext(model) {
  return formatTokenCount(model.model_spec?.availableContextTokens);
}

function formatAddedDate(model) {
  if (!model.created) return '—';
  const date = new Date(model.created * 1000);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

function getCapabilityLabels(model) {
  const caps = model.model_spec?.capabilities || {};
  const labels = [];
  if (caps.supportsFunctionCalling) labels.push('Function calling');
  if (caps.supportsReasoning) labels.push('Reasoning');
  if (caps.supportsVision) labels.push('Vision');
  if (caps.optimizedForCode) labels.push('Code');
  if (model.model_spec?.uncensored) labels.push('Uncensored');
  return labels.join(', ') || '—';
}

function sortByName(models) {
  return [...models].sort((a, b) => {
    const nameA = a.model_spec?.name || a.id;
    const nameB = b.model_spec?.name || b.id;
    return nameA.localeCompare(nameB);
  });
}

function liveModels(models, predicate) {
  return sortByName(models.filter(predicate).filter(m => isListedModel(m)));
}

function markdownTable(headers, rows) {
  const header = `| ${headers.join(' | ')} |`;
  const divider = `|${headers.map(() => '---').join('|')}|`;
  if (rows.length === 0) {
    const empty = headers.map((_, i) => (i === 0 ? 'No models available.' : '—'));
    return [header, divider, `| ${empty.join(' | ')} |`].join('\n');
  }
  return [header, divider, ...rows.map(cols => `| ${cols.join(' | ')} |`)].join('\n');
}

function row(model, extraCols = []) {
  const name = tableCell(getModelName(model));
  const href = PAGE_BY_ID[model.id];
  return [
    href ? `[${name.replace(/[[\]]/g, '\\$&')}](${href})` : name,
    inlineCode(model.id),
    ...extraCols
  ];
}

function formatImagePrice(model) {
  const pricing = model.model_spec?.pricing || {};
  if (model.type === 'upscale') {
    const upscale = pricing.upscale || {};
    const parts = [];
    if (upscale['2x']?.usd != null) parts.push(`2x ${formatPrice(upscale['2x'].usd)}`);
    if (upscale['4x']?.usd != null) parts.push(`4x ${formatPrice(upscale['4x'].usd)}`);
    return parts.join(', ') || formatPrice(pricing.generation?.usd);
  }
  const tiers = formatResolutionPrices(pricing.resolutions);
  if (model.type === 'inpaint' || pricing.inpaint) {
    const extra = pricing.inputImages?.additional?.usd;
    const base = tiers || formatPrice(pricing.inpaint?.usd);
    return extra != null ? `${base} / extra image ${formatPrice(extra)}` : base;
  }
  if (tiers) return tiers;
  if (pricing.generation?.usd != null) return formatPrice(pricing.generation.usd);
  return '—';
}

function formatResolutionPrices(resolutions) {
  if (!resolutions || Object.keys(resolutions).length === 0) return null;
  return sortResolutions(Object.keys(resolutions))
    .map(res => `${res}: ${formatPrice(resolutions[res]?.usd)}`)
    .join(', ');
}

function renderQualityTable(group) {
  const priced = group
    .map(model => ({ model, grid: getQualityGrid(model.model_spec?.pricing) }))
    .filter(({ grid }) => grid);
  if (priced.length === 0) return null;

  const resolutions = sortResolutions([...new Set(priced.flatMap(({ grid }) => grid.resolutions))]);
  const rows = priced.flatMap(({ model, grid }) => grid.qualities.map(quality => row(model, [
    quality,
    ...resolutions.map(res => formatPrice(grid.price(quality, res)))
  ])));
  return markdownTable(['Model', 'ID', 'Quality', ...resolutions], rows);
}

function formatMusicPrice(model) {
  const pricing = model.model_spec?.pricing || {};
  if (pricing.durations && model.model_spec?.voice_changer) return 'Duration-tiered — use Voice Changer Quote API';
  if (pricing.durations) return 'Duration-tiered — use Audio Quote API';
  if (pricing.generation?.usd != null) return `${formatPrice(pricing.generation.usd)} / generation`;
  if (pricing.per_second?.usd != null) return `${formatPrice(pricing.per_second.usd)} / second`;
  if (pricing.per_thousand_characters?.usd != null) {
    return `${formatPrice(pricing.per_thousand_characters.usd)} / 1,000 characters`;
  }
  return 'See Audio Quote API';
}

function renderCatalogIntro(count) {
  const noun = count === 1 ? 'model' : 'models';
  return `Use the \`id\` value as the \`model\` parameter in API requests. ${count} ${noun} currently available.`;
}

function renderTextTable(models) {
  const rows = liveModels(models, m => m.type === 'text').map(model => {
    const pricing = model.model_spec?.pricing || {};
    return row(model, [
      formatPrice(pricing.input?.usd),
      formatPrice(pricing.output?.usd),
      formatContext(model),
      formatTokenCount(model.model_spec?.maxCompletionTokens),
      formatAddedDate(model),
      getPrivacyLabel(model),
      tableCell(getCapabilityLabels(model))
    ]);
  });
  return markdownTable(
    ['Model', 'ID', 'Input', 'Output', 'Context', 'Max output', 'Added', 'Privacy', 'Capabilities'],
    rows
  );
}

function renderImageTables(models) {
  const sections = [
    ['Generation', liveModels(models, m => m.type === 'image')],
    ['Upscaling', liveModels(models, m => m.type === 'upscale')],
    ['Editing', liveModels(models, m => m.type === 'inpaint')]
  ];

  return sections.map(([heading, group]) => {
    const table = markdownTable(
      ['Model', 'ID', 'Price', 'Added', 'Privacy'],
      group.map(model => row(model, [tableCell(formatImagePrice(model)), formatAddedDate(model), getPrivacyLabel(model)]))
    );
    const qualityTable = renderQualityTable(group);
    const qualitySection = qualityTable
      ? `\n\n${heading} price by quality and resolution:\n\n${qualityTable}`
      : '';
    return `#### ${heading}\n\n${table}${qualitySection}`;
  }).join('\n\n');
}

function renderVideoTable(models) {
  const rows = liveModels(models, m => m.type === 'video').map(model => row(model, [
    getVideoType(model) || '—',
    'Variable — use Video Quote API',
    formatAddedDate(model),
    getPrivacyLabel(model)
  ]));
  return markdownTable(['Model', 'ID', 'Type', 'Pricing', 'Added', 'Privacy'], rows);
}

function renderTtsTable(models) {
  const rows = liveModels(models, m => m.type === 'tts').map(model => {
    const voices = model.model_spec?.voices || [];
    return row(model, [
      formatPrice(model.model_spec?.pricing?.input?.usd),
      String(voices.length),
      formatAddedDate(model),
      getPrivacyLabel(model)
    ]);
  });
  return markdownTable(['Model', 'ID', 'Per 1M characters', 'Voices', 'Added', 'Privacy'], rows);
}

function renderVoiceTables(models) {
  const ttsModels = liveModels(models, m => m.type === 'tts');
  if (ttsModels.length === 0) return 'No voices available.';

  return ttsModels.map(model => {
    const voices = model.model_spec?.voices || [];
    const table = markdownTable(
      ['Voice ID'],
      voices.map(voice => [inlineCode(voice)])
    );
    return `#### ${tableCell(getModelName(model))} (${inlineCode(model.id)})\n\n${table}`;
  }).join('\n\n');
}

function renderAsrTable(models) {
  const rows = liveModels(models, m => m.type === 'asr').map(model => {
    const pricing = model.model_spec?.pricing || {};
    const price = pricing.per_audio_second?.usd ?? pricing.input?.usd;
    return row(model, [formatPrice(price), formatAddedDate(model), getPrivacyLabel(model)]);
  });
  return markdownTable(['Model', 'ID', 'Per audio second', 'Added', 'Privacy'], rows);
}

function renderMusicTable(models) {
  const rows = liveModels(models, m => m.type === 'music').map(model => row(model, [
    tableCell(formatMusicPrice(model)),
    formatAddedDate(model),
    getPrivacyLabel(model)
  ]));
  return markdownTable(['Model', 'ID', 'Pricing', 'Added', 'Privacy'], rows);
}

function renderEmbeddingTable(models) {
  const rows = liveModels(models, m => m.type === 'embedding').map(model => row(model, [
    formatPrice(model.model_spec?.pricing?.input?.usd),
    formatAddedDate(model),
    getPrivacyLabel(model)
  ]));
  return markdownTable(['Model', 'ID', 'Input (per 1M tokens)', 'Added', 'Privacy'], rows);
}

function renderDecisionTable(models) {
  const rows = liveModels(models, m => m.type === 'decision').map(model => {
    const spec = model.model_spec || {};
    return row(model, [
      formatDecisionTokenPrice(spec.pricing?.input?.usd),
      formatDecisionTokenPrice(spec.pricing?.output?.usd),
      formatTokenCount(spec.maxStateTokens),
      formatTokenCount(spec.maxTotalTokens),
      formatAddedDate(model),
      getPrivacyLabel(model)
    ]);
  });
  return markdownTable(
    ['Model', 'ID', 'Input', 'Output', 'State + longest question', 'Total request', 'Added', 'Privacy'],
    rows
  );
}

function renderOverviewTables(models) {
  const groups = [
    ['Text', m => m.type === 'text', renderTextTable],
    ['Decisions', m => m.type === 'decision', renderDecisionTable],
    ['Image', m => m.type === 'image' || m.type === 'upscale' || m.type === 'inpaint', renderImageTables],
    ['Video', m => m.type === 'video', renderVideoTable],
    ['Text-to-Speech', m => m.type === 'tts', renderTtsTable],
    ['Speech-to-Text', m => m.type === 'asr', renderAsrTable],
    ['Music', m => m.type === 'music', renderMusicTable],
    ['Embeddings', m => m.type === 'embedding', renderEmbeddingTable]
  ];

  const live = models.filter(m => isListedModel(m));
  const sections = groups.map(([heading, predicate, render]) => {
    const count = live.filter(predicate).length;
    return `### ${heading} (${count})\n\n${render(models)}`;
  });

  return `${renderCatalogIntro(live.length)}\n\n${sections.join('\n\n')}`;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Mintlify's .md export keeps markdown tables inside a plain placeholder
// <div>. Visibility-for-agents dropped the model catalogs on the published
// export.
function upsertCatalogBlock(page, { id, startMarker, endMarker, content }) {
  const attrMatch = page.match(new RegExp(`<div id="${escapeRegExp(id)}"([^>]*)>`));
  const attrs = attrMatch ? attrMatch[1] : '';

  const block = [
    `<div id="${id}"${attrs}>`,
    startMarker,
    '',
    content,
    '',
    endMarker,
    `</div>`
  ].join('\n');

  const divPattern = new RegExp(`<div id="${escapeRegExp(id)}"[^>]*>[\\s\\S]*?<\\/div>`);
  if (divPattern.test(page)) {
    return page.replace(divPattern, () => block);
  }

  throw new Error(`Missing ${id} placeholder`);
}

function writeIfChanged(filePath, content) {
  const current = fs.readFileSync(filePath, 'utf-8');
  if (current === content) {
    console.log(`${path.relative(ROOT, filePath)} already up to date`);
    return;
  }
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Updated ${path.relative(ROOT, filePath)}`);
}

function updatePage(relativePath, id, startMarker, endMarker, content) {
  const filePath = path.join(ROOT, relativePath);
  const page = fs.readFileSync(filePath, 'utf-8');
  writeIfChanged(
    filePath,
    upsertCatalogBlock(page, { id, startMarker, endMarker, content })
  );
}

function withIntro(count, table) {
  return `${renderCatalogIntro(count)}\n\n${table}`;
}

function main() {
  const models = readModels();
  const live = models.filter(m => isListedModel(m));

  updatePage(
    'models/overview.mdx',
    CATALOG_ID,
    MODELS_START,
    MODELS_END,
    renderOverviewTables(models)
  );
  updatePage(
    'models/text.mdx',
    CATALOG_ID,
    MODELS_START,
    MODELS_END,
    withIntro(live.filter(m => m.type === 'text').length, renderTextTable(models))
  );
  updatePage(
    'models/image.mdx',
    CATALOG_ID,
    MODELS_START,
    MODELS_END,
    withIntro(
      live.filter(m => m.type === 'image' || m.type === 'upscale' || m.type === 'inpaint').length,
      renderImageTables(models)
    )
  );
  updatePage(
    'models/video.mdx',
    CATALOG_ID,
    MODELS_START,
    MODELS_END,
    withIntro(live.filter(m => m.type === 'video').length, renderVideoTable(models))
  );
  updatePage(
    'models/text-to-speech.mdx',
    CATALOG_ID,
    MODELS_START,
    MODELS_END,
    withIntro(live.filter(m => m.type === 'tts').length, renderTtsTable(models))
  );
  updatePage(
    'models/text-to-speech.mdx',
    'tts-voice-picker-placeholder',
    VOICES_START,
    VOICES_END,
    renderVoiceTables(models)
  );
  updatePage(
    'models/speech-to-text.mdx',
    CATALOG_ID,
    MODELS_START,
    MODELS_END,
    withIntro(live.filter(m => m.type === 'asr').length, renderAsrTable(models))
  );
  updatePage(
    'models/music.mdx',
    CATALOG_ID,
    MODELS_START,
    MODELS_END,
    withIntro(live.filter(m => m.type === 'music').length, renderMusicTable(models))
  );
  updatePage(
    'models/embeddings.mdx',
    CATALOG_ID,
    MODELS_START,
    MODELS_END,
    withIntro(live.filter(m => m.type === 'embedding').length, renderEmbeddingTable(models))
  );
  writeExplorerSnippets();
}

const EXPLORER_PAGES = ['overview', 'text', 'image', 'video', 'text-to-speech', 'speech-to-text', 'music', 'embeddings'];

// Each page's <HubMount> line names the explorer it shows.
function writeExplorerSnippets() {
  const prerender = createPrerenderer();
  for (const page of EXPLORER_PAGES) {
    const source = fs.readFileSync(path.join(ROOT, 'models', `${page}.mdx`), 'utf-8');
    const mount = source.match(/^<HubMount view="ModelExplorer" modality="([^"]+)"(?: task="([^"]+)")?>$/m);
    if (!mount) throw new Error(`models/${page}.mdx has no <HubMount view="ModelExplorer"> line`);
    writeSnippet(page, prerender.explorer({ modality: mount[1], task: mount[2] }));
  }
}

try {
  main();
} catch (error) {
  console.error('Error generating static model catalogs:', error.message);
  process.exit(1);
}
