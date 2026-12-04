#!/usr/bin/env node
/**
 * Write changelog.mdx, the Venice API changelog: one entry per change, newest
 * first, each a headline, a summary, its tags and the details a reader can
 * expand. Two sources:
 *   data/api-changelog/<YYYY-MM-DD>-<slug>.md  one API change per file,
 *                                              drafted with the
 *                                              venice-api-changelog skill
 *                                              and reviewed (README.md has
 *                                              the format)
 *   data/model-changes.json                    the model changes each sync
 *                                              records (scripts/model-changes.js)
 *
 * Reads data/model-catalog.json to name, describe and link models, and
 * data/removed-deprecations.json for where requests to a removed model go,
 * so it runs after scripts/build-model-catalog.js.
 *
 * Usage: node scripts/generate-changelog.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT, 'changelog.mdx');
const API_DIR = path.join(ROOT, 'data', 'api-changelog');
const CHANGES_PATH = path.join(ROOT, 'data', 'model-changes.json');
const CATALOG_PATH = path.join(ROOT, 'data', 'model-catalog.json');
const REMOVED_PATH = path.join(ROOT, 'data', 'removed-deprecations.json');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];
const COUNTS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const TOKEN_TYPES = new Set(['text', 'decision', 'embedding']);
const PRICE_ORDER = ['input', 'output', 'cache_input', 'cache_write'];

const TYPES = {
  new: 'New',
  improved: 'Improved',
  changed: 'Changed',
  fixed: 'Fixed',
  deprecated: 'Deprecated',
  removed: 'Removed',
  pricing: 'Pricing'
};
const AREAS = {
  chat: 'Chat',
  responses: 'Responses',
  images: 'Images',
  video: 'Video',
  audio: 'Audio',
  embeddings: 'Embeddings',
  decisions: 'Decisions',
  search: 'Search',
  models: 'Models',
  billing: 'Billing',
  'api-keys': 'API keys',
  x402: 'x402',
  'rate-limits': 'Rate limits',
  errors: 'Errors'
};
// Model entries tag the kind of model, with Text for text models, which API
// changes don't use. Each model type maps to its area and the noun for it.
const LABELS = { ...AREAS, text: 'Text' };
const MODEL_AREAS = {
  text: ['text', 'text'],
  decision: ['decisions', 'decision'],
  embedding: ['embeddings', 'embedding'],
  image: ['images', 'image'],
  inpaint: ['images', 'image'],
  upscale: ['images', 'image'],
  video: ['video', 'video'],
  tts: ['audio', 'audio'],
  asr: ['audio', 'audio'],
  music: ['audio', 'audio']
};
const VARIANTS = {
  t2v: 'text-to-video',
  i2v: 'image-to-video',
  r2v: 'reference-to-video',
  v2v: 'video-to-video',
  generate: 'image generation',
  edit: 'image editing',
  upscale: 'upscaling',
  enhance: 'video enhancement',
  fast: 'a fast version'
};
// Within a day, launches lead and price changes close.
const ORDER = { added: 0, api: 1, deprecated: 2, undeprecated: 3, removed: 4, price: 5 };

/* ------------------------------------------------------------ text */

// Exact list prices: up to 8 decimals and at least 2, so $0.00825 isn't rounded.
function formatPrice(usd) {
  const [whole, fraction = ''] = usd.toFixed(8).replace(/0+$/, '').split('.');
  return `$${whole}.${fraction.padEnd(2, '0')}`;
}

// Per-second video rates are medians of per-clip quotes, so four decimals is
// all the precision they carry.
function formatRate(usd) {
  return formatPrice(Number(usd.toFixed(4)));
}

function dayLabel(day) {
  const date = new Date(`${day}T00:00:00Z`);
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

// "December 3", with the year only when it differs from the entry's.
function shortDay(iso, entryDay) {
  const label = dayLabel(iso.slice(0, 10));
  return iso.slice(0, 4) === entryDay.slice(0, 4) ? label.replace(/, \d{4}$/, '') : label;
}

// MDX reads braces and angle brackets as code, so escape them outside
// backticks.
function escapeMdx(text) {
  return text.split(/(`[^`]*`)/).map((part, i) => (i % 2 ? part : part
    .replace(/[{}]/g, '\\$&')
    .replace(/</g, '&lt;'))).join('');
}

// RSS readers get plain text: no code marks or link syntax.
function plainText(markdown) {
  return markdown.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`/g, '').replace(/\s+/g, ' ').trim();
}

function count(n) {
  return n < COUNTS.length ? COUNTS[n] : String(n);
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function list(items) {
  return items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

// Up to three items, then how many more; a fourth is shorter named than counted.
function shortList(items, limit = 3) {
  return items.length <= limit + 1 ? list(items) : `${items.slice(0, limit).join(', ')} and ${items.length - limit} more`;
}

// A headline that names every model, or counts them when the names run long.
function headline(names, named, counted) {
  const title = named(list(names));
  return names.length <= 3 && title.length <= 72 ? title : counted(capitalize(count(names.length)));
}

function contextLabel(tokens) {
  return tokens >= 1e6 ? `${Number((tokens / 1e6).toFixed(1))}M` : `${Math.round(tokens / 1000)}K`;
}

function code(ids) {
  return ids.map(id => `\`${id}\``);
}

// The leading words every name shares, such as "GPT-6.2", if they are shorter
// than every name.
function sharedPrefix(names) {
  const words = names.map(name => name.split(' '));
  const prefix = [];
  for (let i = 0; words.every(w => i < w.length - 1 && w[i] === words[0][i]); i++) prefix.push(words[0][i]);
  return prefix.join(' ');
}

/* ------------------------------------------------------------ data */

function readJson(filePath, label) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing ${label}`);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function readCatalog() {
  const catalog = readJson(CATALOG_PATH, 'data/model-catalog.json; run node scripts/build-model-catalog.js first');
  return {
    models: catalog.models || {},
    providers: catalog.providers || {},
    families: Object.fromEntries((catalog.families || []).map(family => [family.slug, family]))
  };
}

// What happens to requests for each removed model ID, when it's recorded.
function readRemovals() {
  if (!fs.existsSync(REMOVED_PATH)) return {};
  return Object.fromEntries(readJson(REMOVED_PATH, 'data/removed-deprecations.json')
    .map(model => [model.id, model.model_spec?.deprecation || {}]));
}

function parseValue(raw) {
  const value = raw.trim();
  if (value === 'true' || value === 'false') return value === 'true';
  if (/^\[.*\]$/.test(value)) return value.slice(1, -1).split(',').map(item => item.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
  return value.replace(/^["']|["']$/g, '');
}

// One API change: front matter, a summary paragraph and optional details.
function parseApiEntry(file) {
  const text = fs.readFileSync(path.join(API_DIR, file), 'utf-8').replace(/\r\n/g, '\n');
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`data/api-changelog/${file}: no front matter`);
  const meta = {};
  for (const line of match[1].split('\n').filter(l => l.trim())) {
    const field = line.match(/^([a-z]+):(.*)$/);
    if (!field) throw new Error(`data/api-changelog/${file}: can't read "${line}"`);
    meta[field[1]] = parseValue(field[2]);
  }
  const problems = [];
  if (typeof meta.title !== 'string' || !meta.title) problems.push('title is missing');
  else if (/`|\.$/.test(meta.title)) problems.push('title has code formatting or a final period');
  if (meta.date !== file.slice(0, 10)) problems.push('date must match the file name');
  if (!TYPES[meta.type]) problems.push(`type must be one of ${Object.keys(TYPES).join(', ')}`);
  if (!Array.isArray(meta.areas) || !meta.areas.length || meta.areas.some(area => !AREAS[area])) {
    problems.push(`areas must list one or more of ${Object.keys(AREAS).join(', ')}`);
  }
  if (meta.breaking !== undefined && typeof meta.breaking !== 'boolean') problems.push('breaking must be true or false');
  const [summary, ...details] = match[2].trim().split(/\n\s*\n/);
  if (!summary) problems.push('the summary paragraph is missing');
  if (problems.length) throw new Error(`data/api-changelog/${file}: ${problems.join('; ')}`);
  return {
    day: meta.date,
    order: ORDER.api,
    title: meta.title,
    summary: summary.replace(/\s*\n\s*/g, ' '),
    details: details.join('\n\n').split('\n').map(escapeMdx).join('\n'),
    type: meta.type,
    areas: meta.areas,
    shown: meta.areas,
    breaking: meta.breaking === true
  };
}

function readApiEntries() {
  if (!fs.existsSync(API_DIR)) return [];
  return fs.readdirSync(API_DIR)
    .filter(file => /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/.test(file))
    .map(parseApiEntry);
}

/* ------------------------------------------------------------ prices */

function priceLabel(key, type) {
  if (key.startsWith('extended.')) return `long-context ${priceLabel(key.slice(9), type)}`;
  const [head, ...rest] = key.split('.');
  switch (head) {
    case 'input': return type === 'tts' ? 'per 1M characters' : 'input';
    case 'output': return 'output';
    case 'cache_input': return 'cache read';
    case 'cache_write': return 'cache write';
    case 'generation': return type === 'music' ? 'per track' : type === 'upscale' ? 'per upscale' : 'per image';
    case 'inpaint': return 'per edit';
    case 'inputImages': return 'extra input image';
    case 'resolutions': return rest[0];
    case 'quality': return `${rest[0]} ${rest[1]}`;
    case 'upscale': return `${rest[0]} upscale`;
    case 'durations': return `${rest[0]}s track`;
    case 'per_second': return 'per second';
    case 'per_audio_second': return 'per audio second';
    case 'per_thousand_characters': return 'per 1,000 characters';
    default: return key.replace(/[._]/g, ' ');
  }
}

function priceRank(key) {
  const base = key.replace(/^extended\./, '');
  const index = PRICE_ORDER.indexOf(base);
  return (key.startsWith('extended.') ? PRICE_ORDER.length : 0) + (index === -1 ? PRICE_ORDER.length * 2 : index);
}

function describePriceChange(event) {
  const keys = [...new Set([...Object.keys(event.from), ...Object.keys(event.to)])]
    .sort((a, b) => priceRank(a) - priceRank(b) || a.localeCompare(b, 'en', { numeric: true }));
  const parts = keys.map(key => {
    const label = priceLabel(key, event.type);
    if (event.from[key] === undefined) return `${label} now ${formatPrice(event.to[key])}`;
    if (event.to[key] === undefined) return `${label} no longer listed`;
    return `${label} ${formatPrice(event.from[key])} to ${formatPrice(event.to[key])}`;
  });
  return parts.join(', ') + (TOKEN_TYPES.has(event.type) ? ' per 1M tokens' : '');
}

// lower, higher, new (only prices that weren't listed before) or mixed.
function priceDirection(event) {
  let down = 0;
  let up = 0;
  let dropped = 0;
  for (const key of Object.keys(event.from)) {
    if (event.to[key] === undefined) dropped++;
    else if (event.to[key] < event.from[key]) down++;
    else if (event.to[key] > event.from[key]) up++;
  }
  if (down && !up) return 'lower';
  if (up && !down) return 'higher';
  return up || down || dropped ? 'mixed' : 'new';
}

function lowestPrice(prices, pattern) {
  const values = Object.entries(prices).filter(([key]) => pattern.test(key)).map(([, usd]) => usd);
  if (values.length === 0) return null;
  const min = Math.min(...values);
  return { from: values.length > 1 && values.some(usd => usd !== min), usd: min };
}

// A new model's starting price, from the pricing it launched with, and the
// number to compare it by.
function launchPrice(event, catalog) {
  const prices = event.pricing || {};
  const at = (usd, unit, from = false) => ({ text: `${formatPrice(usd)} ${unit}`, from, usd });
  switch (event.type) {
    case 'text':
    case 'decision':
      return prices.input != null && prices.output != null
        ? { text: `${formatPrice(prices.input)} input and ${formatPrice(prices.output)} output per 1M tokens`, from: false, usd: prices.input }
        : null;
    case 'embedding':
      return prices.input != null ? at(prices.input, 'per 1M input tokens') : null;
    case 'tts':
      return prices.input != null ? at(prices.input, 'per 1M characters') : null;
    case 'asr':
      return prices.per_audio_second != null ? at(prices.per_audio_second, 'per audio second') : null;
    case 'video': {
      const pricing = catalog.models[event.id]?.pricing;
      return pricing?.status === 'quoted' && pricing.fromPerSecond != null
        ? { text: `${formatRate(pricing.fromPerSecond)} per second`, from: true, usd: pricing.fromPerSecond }
        : null;
    }
    case 'image':
    case 'inpaint': {
      const price = lowestPrice(prices, /^(generation|inpaint|resolutions\.)/);
      return price ? at(price.usd, `per ${event.type === 'inpaint' ? 'edit' : 'image'}`, price.from) : null;
    }
    case 'music': {
      if (prices.generation != null) return at(prices.generation, 'per track');
      if (prices.per_second != null) return at(prices.per_second, 'per second');
      if (prices.per_thousand_characters != null) return at(prices.per_thousand_characters, 'per 1,000 characters');
      const price = lowestPrice(prices, /^durations\./);
      return price ? at(price.usd, 'per track', price.from) : null;
    }
    default:
      return null;
  }
}

function priceText(price) {
  return price ? `${price.from ? 'from ' : ''}${price.text}` : null;
}

/* ------------------------------------------------------------ models */

// The family a listed model belongs to, so its variants share one bullet and
// link to its page. Models no longer listed fall back to their own name.
function familyOf(event, catalog) {
  const family = catalog.families[catalog.models[event.id]?.family];
  if (!family) return { key: event.name, name: event.name, href: null, page: null, provider: null, family: null };
  const href = `/models/${family.slug}${family.primary === event.id ? '' : `?v=${encodeURIComponent(event.id)}`}`;
  return { key: family.slug, name: family.name, href, page: `/models/${family.slug}`, provider: catalog.providers[family.provider]?.name || null, family };
}

// Each family once, in name order, with its events.
function families(events, catalog) {
  const byKey = new Map();
  for (const event of events) {
    const info = familyOf(event, catalog);
    if (!byKey.has(info.key)) byKey.set(info.key, { ...info, events: [] });
    byKey.get(info.key).events.push(event);
  }
  return [...byKey.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function modelAreas(events) {
  return [...new Set(events.map(event => (MODEL_AREAS[event.type] || MODEL_AREAS.text)[0]))];
}

// "text models", or "models" when the kinds differ.
function modelNoun(events) {
  const nouns = [...new Set(events.map(event => (MODEL_AREAS[event.type] || MODEL_AREAS.text)[1]))];
  return nouns.length === 1 ? `${nouns[0]} models` : 'models';
}

// Variants of one family with the same change share a bullet.
function bullets(change, events, catalog) {
  const groups = new Map();
  for (const event of events) {
    const family = familyOf(event, catalog);
    const detail = change === 'added' ? priceText(launchPrice(event, catalog))
      : change === 'deprecated' ? (event.replacement ? `use \`${event.replacement}\` instead` : null)
        : change === 'price' ? describePriceChange(event)
          : null;
    const key = `${family.key}\n${detail}`;
    if (!groups.has(key)) groups.set(key, { family, detail, ids: [] });
    groups.get(key).ids.push(event.id);
  }
  const sorted = [...groups.values()].sort((a, b) => a.family.name.localeCompare(b.family.name) || a.ids[0].localeCompare(b.ids[0]));
  return sorted.map(({ family, detail, ids }) => {
    const name = escapeMdx(family.name);
    const label = family.href ? `[${name}](${family.href})` : name;
    return `- ${label}: ${code(ids).join(', ')}${detail ? `, ${escapeMdx(detail)}` : ''}`;
  }).join('\n');
}

function modelEntry(day, change, type, events, fields) {
  const areas = modelAreas(events);
  return { day, order: ORDER[change], type, areas: ['models', ...areas], shown: areas, breaking: false, ...fields };
}

// A model added and removed on the same day never really shipped, and a price
// change on its launch day is its launch price.
function settle(events) {
  const added = new Map(events.filter(e => e.change === 'added').map(e => [e.id, e]));
  const removed = new Set(events.filter(e => e.change === 'removed').map(e => e.id));
  const launchPricing = new Map();
  for (const event of events) {
    if (event.change !== 'price' || !added.has(event.id)) continue;
    const pricing = { ...(launchPricing.get(event.id) || added.get(event.id).pricing) };
    for (const key of Object.keys(event.from)) if (event.to[key] === undefined) delete pricing[key];
    launchPricing.set(event.id, Object.assign(pricing, event.to));
  }
  return events
    .filter(event => !(added.has(event.id) && removed.has(event.id)))
    .filter(event => !(event.change === 'price' && added.has(event.id)))
    .map(event => (event.change === 'added' && launchPricing.has(event.id) ? { ...event, pricing: launchPricing.get(event.id) } : event));
}

// Whether another variant of a family was listed before this day: listed
// before the log began, or added on an earlier day.
function joinsListedFamily(info, day, firstAdded) {
  if (!info.family) return false;
  return info.family.variants.some(id => !info.events.some(event => event.id === id)
    && (!firstAdded.has(id) || firstAdded.get(id) < day));
}

function variantLabel(id, catalog) {
  return VARIANTS[catalog.models[id]?.variant] || null;
}

// What kind of model a family is, from the types of its variants.
function kindOf(events, plural = false) {
  const types = new Set(events.map(event => event.type));
  const kind = types.has('image') && types.has('inpaint') ? 'image generation and editing model'
    : types.has('inpaint') ? 'image editing model'
      : types.has('image') ? 'image generation model'
        : types.has('upscale') ? 'image upscaling model'
          : types.has('video') ? 'video model'
            : types.has('tts') ? 'text-to-speech model'
              : types.has('asr') ? 'speech-to-text model'
                : types.has('music') ? 'audio generation model'
                  : types.has('embedding') ? 'embedding model'
                    : types.has('decision') ? 'decision model'
                      : 'text model';
  if (plural) return `${kind}s`;
  return `${/^[aeiou]/.test(kind) ? 'an' : 'a'} ${kind}`;
}

function pricePhrase(price) {
  return price ? `${price.from ? 'from' : 'for'} ${price.text}` : null;
}

// Model IDs a developer can call: up to three, then how many more.
function orList(items, limit = 3) {
  if (items.length > limit + 1) return `${items.slice(0, limit).join(', ')} or ${items.length - limit} more`;
  return items.length < 3 ? items.join(' or ') : `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`;
}

function addedEntries(day, events, catalog, firstAdded) {
  const groups = new Map();
  for (const info of families(events, catalog)) {
    const joins = joinsListedFamily(info, day, firstAdded);
    const area = modelAreas(info.events)[0];
    const key = joins ? `variant\n${info.key}` : `${info.provider || info.key}\n${area}`;
    if (!groups.has(key)) groups.set(key, { joins, members: [] });
    groups.get(key).members.push(info);
  }
  return [...groups.values()].map(({ joins, members }) => {
    const groupEvents = members.flatMap(member => member.events);
    const ids = code(groupEvents.map(event => event.id));
    const details = bullets('added', groupEvents, catalog);

    if (joins) {
      const [member] = members;
      const n = member.events.length;
      const labels = [...new Set(member.events.map(event => variantLabel(event.id, catalog)))];
      const named = n <= 3 && !labels.includes(null);
      const what = named ? list(labels) : `${count(n)} ${n === 1 ? 'model' : 'models'}`;
      const price = pricePhrase(launchPrice(member.events[0], catalog));
      const family = `[${member.name}](${member.page})`;
      const summary = named
        ? `Call ${orList(ids)} for ${what} with ${family}${price ? `, ${price}` : ''}.`
        : `Call ${orList(ids)}, ${count(n)} new ${family} models${price ? `, ${price}` : ''}.`;
      return modelEntry(day, 'added', 'new', groupEvents, { title: `${member.name} adds ${what}`, summary, details });
    }

    const names = members.map(member => member.name);
    const series = sharedPrefix(names);
    const title = headline(names,
      named => `${named} ${names.length === 1 ? 'is' : 'are'} now available`,
      counted => `${counted} ${series ? `${series} models` : modelNoun(groupEvents)} are now available`);

    let summary;
    if (members.length === 1) {
      const [member] = members;
      const primary = member.events.find(event => event.id === member.family?.primary) || member.events[0];
      const context = primary.type === 'text' ? catalog.models[primary.id]?.text?.context : null;
      const price = pricePhrase(launchPrice(primary, catalog));
      summary = `Call ${orList(ids)}, ${kindOf(member.events)}`
        + `${context ? ` with a ${contextLabel(context)}-token context` : ''}${price ? `, ${price}` : ''}.`;
    } else {
      const cheapest = members
        .map(member => launchPrice(member.events.find(event => event.id === member.family?.primary) || member.events[0], catalog))
        .filter(Boolean)
        .sort((a, b) => a.usd - b.usd)[0];
      summary = `Call ${orList(ids)}, new ${kindOf(groupEvents, true)}${cheapest ? `, from ${cheapest.text}` : ''}.`;
    }
    return modelEntry(day, 'added', 'new', groupEvents, { title, summary, details });
  });
}

function deprecatedEntries(day, events, catalog) {
  const byDate = new Map();
  for (const event of events) {
    if (!byDate.has(event.removesAt)) byDate.set(event.removesAt, []);
    byDate.get(event.removesAt).push(event);
  }
  return [...byDate.entries()].map(([removesAt, group]) => {
    const names = families(group, catalog).map(member => member.name);
    const when = shortDay(removesAt, day);
    const title = headline(names,
      named => `${named} ${names.length === 1 ? 'retires' : 'retire'} on ${when}`,
      counted => `${counted} ${modelNoun(group)} retire on ${when}`);
    const ids = code(group.map(event => event.id));
    const by = dayLabel(removesAt.slice(0, 10));
    let summary;
    if (group.length === 1) {
      summary = group[0].replacement ? `Move from ${ids[0]} to \`${group[0].replacement}\` by ${by}.` : `Move off ${ids[0]} by ${by}.`;
    } else {
      summary = `Move off ${shortList(ids)} by ${by}${group.every(event => event.replacement) ? '; each one\'s replacement is listed below' : ''}.`;
    }
    const details = `${bullets('deprecated', group, catalog)}\n\nThe [deprecations page](/overview/deprecations) explains what happens to requests after that date.`;
    return modelEntry(day, 'deprecated', 'deprecated', group, { title, summary, details });
  });
}

function undeprecatedEntry(day, events, catalog) {
  const names = families(events, catalog).map(member => member.name);
  const ids = code(events.map(event => event.id));
  return modelEntry(day, 'undeprecated', 'changed', events, {
    title: `${list(names)} ${names.length === 1 ? 'is' : 'are'} no longer scheduled for removal`,
    summary: `${shortList(ids)} ${ids.length === 1 ? 'stays' : 'stay'} available.`,
    details: ''
  });
}

// A removed model's replacement: the one data/removed-deprecations.json
// records, or else the one its deprecation named. Where its requests go is
// left to the deprecations page: a model can keep serving after it leaves
// GET /models.
function replacementOf(id, removals, replacements) {
  return removals[id]?.replacementModelId || replacements.get(id) || null;
}

function removedEntry(day, events, catalog, removals, replacements) {
  const members = families(events, catalog);
  const names = members.map(member => member.name);
  const title = headline(names,
    named => `${named} ${names.length === 1 ? 'is' : 'are'} now retired`,
    counted => `${counted} ${modelNoun(events)} are now retired`);
  const ids = code(events.map(event => event.id));
  const next = events.map(event => replacementOf(event.id, removals, replacements));
  const unlisted = `${shortList(ids)} ${ids.length === 1 ? 'is' : 'are'} no longer listed in \`GET /models\``;
  let summary = `${unlisted}.`;
  if (events.length === 1 && next[0]) summary = `Switch to \`${next[0]}\`: ${unlisted}.`;
  else if (events.length > 1 && next.every(Boolean)) summary = `Move off ${shortList(ids)}, which are no longer listed in \`GET /models\`; each one's replacement is listed below.`;
  // One model's summary already says all there is.
  const details = events.length === 1 ? '' : `${members.map(member => {
    const lines = member.events.map(event => {
      const replacement = replacementOf(event.id, removals, replacements);
      return `\`${event.id}\`${replacement ? `, replaced by \`${replacement}\`` : ''}`;
    });
    return `- ${escapeMdx(member.name)}: ${lines.join('; ')}`;
  }).join('\n')}\n\nThe [deprecations page](/overview/deprecations) explains what happens to requests that still send these IDs.`;
  return modelEntry(day, 'removed', 'removed', events, { title, summary, details });
}

// A model's price changes on one day, as one change from its first prices
// that day to its last.
function mergePrices(events) {
  const byId = new Map();
  for (const event of events) {
    if (!byId.has(event.id)) byId.set(event.id, { event: { ...event, from: {}, to: {} }, seen: new Set() });
    const { event: merged, seen } = byId.get(event.id);
    for (const key of new Set([...Object.keys(event.from), ...Object.keys(event.to)])) {
      if (!seen.has(key) && event.from[key] !== undefined) merged.from[key] = event.from[key];
      seen.add(key);
      if (event.to[key] === undefined) delete merged.to[key];
      else merged.to[key] = event.to[key];
    }
  }
  return [...byId.values()].map(({ event }) => {
    for (const key of Object.keys(event.from)) {
      if (event.from[key] === event.to[key]) {
        delete event.from[key];
        delete event.to[key];
      }
    }
    return event;
  }).filter(event => Object.keys(event.from).length || Object.keys(event.to).length);
}

function priceEntry(day, events, catalog, direction) {
  const members = families(events, catalog);
  const names = members.map(member => member.name);
  const change = { lower: 'Lower prices', higher: 'Higher prices', new: 'Newly listed prices', mixed: 'Price changes' }[direction];
  const title = names.length <= 2 && `${change} for ${list(names)}`.length <= 72
    ? `${change} for ${list(names)}`
    : `${change} for ${count(names.length)} ${modelNoun(events)}`;
  const changes = [...new Set(events.map(describePriceChange))];
  let summary;
  if (changes.length === 1) {
    summary = `${list(names)}: ${changes[0]}.`;
  } else if (events.length === 2 && names.length === 2) {
    summary = members.map(member => `${member.name}: ${describePriceChange(member.events[0])}.`).join(' ');
  } else {
    const one = names.length === 1;
    const verb = {
      lower: one ? 'now costs less' : 'now cost less',
      higher: one ? 'now costs more' : 'now cost more',
      new: one ? 'now lists new prices' : 'now list new prices'
    }[direction] || (one ? 'has new prices' : 'have new prices');
    summary = `${shortList(names)} ${verb}.`;
  }
  return modelEntry(day, 'price', 'pricing', events, { title, summary, details: bullets('price', events, catalog) });
}

function modelEntries({ events }, catalog, removals) {
  const firstAdded = new Map();
  const replacements = new Map();
  for (const event of events) {
    if (event.change === 'added' && !firstAdded.has(event.id)) firstAdded.set(event.id, event.at.slice(0, 10));
    if (event.change === 'deprecated' && event.replacement) replacements.set(event.id, event.replacement);
  }
  const days = new Map();
  for (const event of events) {
    const day = event.at.slice(0, 10);
    if (!days.has(day)) days.set(day, []);
    days.get(day).push(event);
  }
  const entries = [];
  for (const [day, dayEvents] of days) {
    const settled = settle(dayEvents);
    const of = change => settled.filter(event => event.change === change);
    entries.push(...addedEntries(day, of('added'), catalog, firstAdded));
    entries.push(...deprecatedEntries(day, of('deprecated'), catalog));
    if (of('undeprecated').length) entries.push(undeprecatedEntry(day, of('undeprecated'), catalog));
    if (of('removed').length) entries.push(removedEntry(day, of('removed'), catalog, removals, replacements));
    const prices = mergePrices(of('price'));
    for (const direction of ['lower', 'higher', 'new', 'mixed']) {
      const group = prices.filter(event => priceDirection(event) === direction);
      if (group.length) entries.push(priceEntry(day, group, catalog, direction));
    }
  }
  return entries;
}

/* ------------------------------------------------------------ page */

function tag(label, kind) {
  return `<span className="vcl-tag${kind ? ` is-${kind}` : ''}">${label}</span>`;
}

function renderEntry(entry) {
  const tags = [TYPES[entry.type], ...(entry.breaking ? ['Breaking'] : []), ...entry.areas.map(area => LABELS[area])];
  // Mintlify reads the rss prop's keys as bare identifiers, so they stay unquoted.
  const rss = `{ title: ${JSON.stringify(entry.title)}, description: ${JSON.stringify(plainText(entry.summary))}, date: ${JSON.stringify(entry.day)} }`;
  const chips = [tag(TYPES[entry.type], entry.type), ...(entry.breaking ? [tag('Breaking', 'breaking')] : []),
    ...entry.shown.map(area => tag(LABELS[area]))];
  const parts = [
    `<Update label="${dayLabel(entry.day)}" tags={${JSON.stringify([...new Set(tags)])}} rss={${rss}}>`,
    `## ${escapeMdx(entry.title)}`,
    escapeMdx(entry.summary),
    // Spaced, so the page's Markdown copy reads "New Text", not "NewText".
    `<div className="vcl-tags">${chips.join(' ')}</div>`
  ];
  if (entry.details) parts.push(`<Expandable title="details" className="vcl-details">\n\n${entry.details}\n\n</Expandable>`);
  parts.push('</Update>');
  return parts.join('\n\n');
}

function renderChangelog({ since }, entries) {
  const sorted = [...entries].sort((a, b) => b.day.localeCompare(a.day) || a.order - b.order || a.title.localeCompare(b.title));
  return [
    '---',
    '# GENERATED by scripts/generate-changelog.js. Edit data/api-changelog/ or the generator, not this file.',
    'title: "Changelog"',
    'description: "New models, features and fixes in the Venice API."',
    'rss: true',
    '---',
    '',
    '<div className="vcl-intro">',
    '',
    `Changes to the Venice API, newest first. API changes are added every week. Model launches, deprecations, removals and price changes are recorded from \`GET /models\` as they happen, starting ${dayLabel(since)}. Upcoming removals are also on the [deprecations page](/overview/deprecations), and changes to the Venice apps are in the [Venice changelog](https://venice.ai/changelog).`,
    '',
    'Follow it with the [RSS feed](https://docs.venice.ai/changelog/rss.xml), or read it as Markdown at [changelog.md](https://docs.venice.ai/changelog.md).',
    '',
    '</div>',
    '',
    sorted.map(renderEntry).join('\n\n'),
    ''
  ].join('\n');
}

function writeIfChanged(filePath, content) {
  const current = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : null;
  if (current === content) {
    console.log(`${path.relative(ROOT, filePath)} already up to date`);
    return;
  }
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Updated ${path.relative(ROOT, filePath)}`);
}

try {
  const changes = readJson(CHANGES_PATH, 'data/model-changes.json');
  const entries = [...readApiEntries(), ...modelEntries(changes, readCatalog(), readRemovals())];
  writeIfChanged(OUTPUT_PATH, renderChangelog(changes, entries));
} catch (error) {
  console.error('Error generating changelog.mdx:', error.message);
  process.exit(1);
}
