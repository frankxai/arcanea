#!/usr/bin/env node
// bible.mjs — integrity checks and generators for the Arcanea Canon Bible (STAGING).
//
//   node bible.mjs check            validate every data file and cross-reference
//   node bible.mjs build            regenerate the five generated views from the data files
//   node bible.mjs build --check    fail if a generated file is stale
//   node bible.mjs names A B C      collision report for candidate names
//
// Data files are the source; the two generated markdown files are views of them.
// Nothing here reads or writes CANON_LOCKED.md. The locked inventory below is a
// transcription used only to detect contradictions; if it disagrees with the
// vault, the vault wins and this file is the bug.

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const BIBLE = join(HERE, '..');
const REPO = join(BIBLE, '..', '..', '..');
const DATA = join(BIBLE, 'data');

const LOCKED = {
  gods: ['Lyssandria', 'Leyla', 'Draconia', 'Maylinn', 'Alera', 'Lyria', 'Aiyami', 'Elara', 'Ino', 'Shinkami'],
  godbeasts: ['Kaelith', 'Veloura', 'Draconis', 'Laeylinn', 'Otome', 'Yumiko', 'Sol', 'Vaelith', 'Kyuro', 'Source'],
  freq: { foundation: 174, flow: 285, fire: 396, heart: 417, voice: 528, sight: 639, crown: 741, starweave: 852, unity: 963, source: 1111 },
  primordials: ['Lumina', 'Nero'],
  wisdoms: ['Sophron', 'Kardia', 'Valora', 'Eudaira', 'Orakis', 'Poiesis', 'Enduran'],
  houses: ['Lumina', 'Nero', 'Pyros', 'Aqualis', 'Terra', 'Ventus', 'Synthesis'],
  antagonist: ['Malachar', 'Lumenbright'],
};
const LOCKED_NAMES = [
  ...LOCKED.gods, ...LOCKED.godbeasts, ...LOCKED.primordials, ...LOCKED.wisdoms,
  ...LOCKED.antagonist, 'Pyros', 'Aqualis', 'Terra', 'Ventus', 'Synthesis',
];
const SUPERSEDED = ['Amaterasu', 'Thessara'];
const TIERS = new Set(['LOCKED', 'STAGING', 'PROPOSED', 'SPECULATION']);
const BUDGETS = new Set(['never-answer', 'oblique-only', 'resolvable']);

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const load = (name) => JSON.parse(readFileSync(join(DATA, name), 'utf8'));
const sourcePath = (s) => s.split('#')[0].replace(/:\d+(-\d+)?$/, '');

function checkSources(where, sources) {
  for (const s of sources || []) {
    const p = sourcePath(s);
    const abs = join(REPO, p);
    if (!existsSync(abs)) { fail(where, `source does not exist: ${p}`); continue; }
    const m = s.match(/:(\d+)(?:-(\d+))?$/);
    if (m) {
      const total = readFileSync(abs, 'utf8').split('\n').length;
      if (Number(m[2] || m[1]) > total) fail(where, `${s} points past the end of the file (${total} lines)`);
    }
  }
}

// ---------------------------------------------------------------- distances
const lev = (a, b) => {
  a = a.toLowerCase(); b = b.toLowerCase();
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};
const skeleton = (s) => s.toLowerCase().replace(/[^a-z]/g, '').replace(/[aeiouy]+/g, '').replace(/(.)\1+/g, '$1');

// ------------------------------------------------------------------- check
function check() {
  const graph = load('cosmology-graph.json');
  const registry = load('character-registry.json');
  const timeline = load('timeline.json');
  const pron = load('pronunciation-dictionary.json');
  const mystery = load('mystery-ledger.json');

  // graph
  const nodeIds = new Set();
  for (const n of graph.nodes) {
    if (nodeIds.has(n.id)) fail('graph', `duplicate node ${n.id}`);
    nodeIds.add(n.id);
    if (!TIERS.has(n.tier)) fail(`graph:${n.id}`, `bad tier ${n.tier}`);
    if (!n.label || !n.type) fail(`graph:${n.id}`, 'label and type are required');
    checkSources(`graph:${n.id}`, n.sources);
    if (n.tier !== 'PROPOSED' && !(n.sources || []).length) fail(`graph:${n.id}`, 'non-proposed node needs a source');
  }
  const rels = new Set(graph.relations);
  for (const e of graph.edges) {
    for (const end of [e.from, e.to]) if (!nodeIds.has(end)) fail('graph', `edge ${e.from}->${e.to} names unknown node ${end}`);
    if (!rels.has(e.rel)) fail('graph', `edge ${e.from}->${e.to} uses undeclared relation ${e.rel}`);
    if (!TIERS.has(e.tier)) fail('graph', `edge ${e.from}->${e.to} bad tier ${e.tier}`);
  }
  // locked pairings must match the vault
  const label = Object.fromEntries(graph.nodes.map((n) => [n.id, n.label]));
  const pairs = graph.edges.filter((e) => e.rel === 'bonded-to');
  for (let i = 0; i < LOCKED.gods.length; i++) {
    const hit = pairs.find((e) => label[e.from] === LOCKED.gods[i]);
    if (!hit || label[hit.to] !== LOCKED.godbeasts[i]) fail('graph', `${LOCKED.gods[i]} must be bonded to ${LOCKED.godbeasts[i]}`);
  }
  for (const [gate, hz] of Object.entries(LOCKED.freq)) {
    const n = graph.nodes.find((x) => x.id === `gate-${gate}`);
    if (!n) fail('graph', `missing gate node gate-${gate}`);
    else if (n.hz !== hz) fail('graph', `gate-${gate} is ${hz} Hz in the vault, not ${n.hz}`);
  }
  for (const n of graph.nodes) if (SUPERSEDED.includes(n.label) && n.tier !== 'SPECULATION' && n.type !== 'superseded')
    fail(`graph:${n.id}`, `${n.label} is superseded; type must be "superseded"`);

  // registry
  const regIds = new Set();
  const pronKeys = new Set(pron.entries.map((p) => p.key));
  for (const c of registry.characters) {
    if (regIds.has(c.id)) fail('registry', `duplicate ${c.id}`);
    regIds.add(c.id);
    if (!TIERS.has(c.tier)) fail(`registry:${c.id}`, `bad tier ${c.tier}`);
    checkSources(`registry:${c.id}`, c.sources);
    if (c.tier !== 'PROPOSED' && !(c.sources || []).length) fail(`registry:${c.id}`, 'needs a source');
    if (c.coined && !c.etymology) fail(`registry:${c.id}`, 'coined name without etymology note');
    if (c.pronunciation && !pronKeys.has(c.pronunciation)) fail(`registry:${c.id}`, `pronunciation key ${c.pronunciation} not in dictionary`);
  }
  for (const c of registry.characters)
    for (const r of c.relations || []) if (!regIds.has(r.to) && !nodeIds.has(r.to)) fail(`registry:${c.id}`, `relation targets unknown id ${r.to}`);

  // timeline: ids, sources, and acyclic partial order
  const evIds = new Set();
  for (const e of timeline.events) {
    if (evIds.has(e.id)) fail('timeline', `duplicate ${e.id}`);
    evIds.add(e.id);
    if (!TIERS.has(e.tier)) fail(`timeline:${e.id}`, `bad tier ${e.tier}`);
    checkSources(`timeline:${e.id}`, e.sources);
    if (e.tier !== 'PROPOSED' && !(e.sources || []).length) fail(`timeline:${e.id}`, 'needs a source');
  }
  const out = new Map(timeline.events.map((e) => [e.id, e.before || []]));
  for (const [id, afters] of out) for (const a of afters) if (!evIds.has(a)) fail(`timeline:${id}`, `before-edge targets unknown event ${a}`);
  const state = new Map();
  const visit = (id, trail) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) { fail('timeline', `cycle: ${[...trail, id].join(' -> ')}`); return; }
    state.set(id, 1);
    for (const a of out.get(id) || []) if (evIds.has(a)) visit(a, [...trail, id]);
    state.set(id, 2);
  };
  for (const id of evIds) visit(id, []);

  // pronunciation
  const seen = new Set();
  for (const p of pron.entries) {
    if (seen.has(p.key)) fail('pronunciation', `duplicate key ${p.key}`);
    seen.add(p.key);
    for (const f of ['term', 'ipa', 'respell', 'syllables', 'stress', 'status'])
      if (p[f] === undefined || p[f] === '') fail(`pronunciation:${p.key}`, `missing ${f}`);
    const sylls = String(p.respell).split(/[-\s]/).filter(Boolean).length;
    if (p.syllables && !String(p.term).includes(' ') && !String(p.term).includes('-') && sylls !== p.syllables)
      fail(`pronunciation:${p.key}`, `respelling has ${sylls} parts but syllables=${p.syllables}`);
    if (!TIERS.has(p.tier)) fail(`pronunciation:${p.key}`, `bad tier ${p.tier}`);
  }

  // mystery ledger
  const mIds = new Set();
  for (const m of mystery.entries) {
    if (mIds.has(m.id)) fail('mystery', `duplicate ${m.id}`);
    mIds.add(m.id);
    if (!BUDGETS.has(m.budget)) fail(`mystery:${m.id}`, `bad budget ${m.budget}`);
    if (!m.generates) fail(`mystery:${m.id}`, 'withholding must name the story it generates');
    checkSources(`mystery:${m.id}`, m.sources);
  }

  // name evaluation: scores are 1-5 on eight dimensions; totals and verdicts are derived, never stored
  const ne = load('name-evaluation.json');
  const dims = Object.keys(ne.meta.dimensions);
  const doc07 = join(BIBLE, '07_NAME_EVALUATION.md');
  const text07 = existsSync(doc07) ? readFileSync(doc07, 'utf8') : '';
  if (!text07) fail('name-evaluation', '07_NAME_EVALUATION.md is missing');
  const seenNames = new Set();
  for (const c of ne.candidates) {
    const w = `name-evaluation:${c.name}`;
    if (seenNames.has(c.name)) fail(w, 'duplicate candidate');
    seenNames.add(c.name);
    for (const d of dims) {
      const v = c.scores[d];
      if (!Number.isInteger(v) || v < 1 || v > 5) fail(w, `score ${d} must be an integer 1-5, got ${v}`);
    }
    if (Object.keys(c.scores).length !== dims.length) fail(w, 'scores must cover exactly the declared dimensions');
    if (!c.etymology) fail(w, 'every candidate needs an etymology note');
    if (!c.ipScreen) fail(w, 'every candidate needs an IP screen note, even if it says not screened');
    const t = totalOf(c);
    const v = verdictOf(c);
    const row = text07.split('\n').find((l) => l.startsWith('|') && l.includes(`**${c.name}**`));
    if (!row) fail(w, `07_NAME_EVALUATION.md has no table row for ${c.name}`);
    else if (!row.includes(`${t}/40`) || !row.toLowerCase().includes(v)) fail(w, `07 row disagrees with data: expected ${t}/40 and verdict "${v}"`);
  }
  for (const r of ne.recommendation.rejected) if (!seenNames.has(r)) fail('name-evaluation', `rejected name ${r} is not a candidate`);

  return { graph, registry, timeline, pron, mystery };
}

function totalOf(c) {
  return Object.values(c.scores).reduce((a, b) => a + b, 0);
}
function verdictOf(c) {
  if (c.kind === 'baseline') return 'baseline';
  if (c.scores.C === 1 || c.scores.I === 1) return 'reject';
  const t = totalOf(c);
  return t >= 32 ? 'adopt' : t >= 26 ? 'conditional' : 'reject';
}

// ------------------------------------------------------------------- build
const tierMark = { LOCKED: 'LOCKED', STAGING: 'STAGING', PROPOSED: 'PROPOSED', SPECULATION: 'SPECULATION' };

function renderPronunciation(pron) {
  const rows = [...pron.entries].sort((a, b) => a.term.localeCompare(b.term));
  const lines = [
    '# Arcanea Pronunciation Dictionary',
    '',
    '> **Status**: STAGING ⏳ — generated from `data/pronunciation-dictionary.json`. Do not edit by hand.',
    `> **Version**: ${pron.meta.version} · **Purpose**: one agreed sound per name, for voice, song, and dialogue work.`,
    '> **Touches LOCKED canon**: No. Pronunciation is not recorded in the vault; every reading here is a proposed default until the Creator confirms it.',
    '',
    '## Conventions',
    '',
    ...pron.conventions.map((c) => `- ${c}`),
    '',
    '## Entries',
    '',
    '| Term | Respelling | IPA | Syllables | Stress | Tier | Voice-tool spelling | Note |',
    '|---|---|---|---|---|---|---|---|',
    ...rows.map((p) => `| ${p.term} | ${p.respell} | ${p.ipa} | ${p.syllables} | ${p.stress} | ${tierMark[p.tier]} | ${p.tts || p.respell} | ${p.notes || ''} |`),
    '',
    '## STAGING LOG',
    '',
    '| Date | Entry | Status |',
    '|------|-------|--------|',
    `| ${pron.meta.date} | Generated from the data file by \`tools/bible.mjs build\` | ⏳ STAGING |`,
    '',
  ];
  return lines.join('\n');
}

function renderGraph(graph) {
  const byType = {};
  for (const n of graph.nodes) (byType[n.type] ||= []).push(n);
  const mid = (id) => id.replace(/[^a-zA-Z0-9]/g, '_');
  const edge = (e) => {
    const arrow = e.tier === 'LOCKED' ? '-->' : e.tier === 'STAGING' ? '-.->' : '==>';
    return `  ${mid(e.from)} ${arrow}|${e.rel}| ${mid(e.to)}`;
  };
  const sections = graph.views.map((v) => {
    const ids = new Set(v.nodes);
    const es = graph.edges.filter((e) => ids.has(e.from) && ids.has(e.to));
    const decl = graph.nodes.filter((n) => ids.has(n.id)).map((n) => `  ${mid(n.id)}["${n.label}"]`);
    return [`### ${v.title}`, '', v.caption, '', '```mermaid', 'flowchart TD', ...decl, ...es.map(edge), '```', ''].join('\n');
  });
  const lines = [
    '# Arcanea Cosmology Graph',
    '',
    '> **Status**: STAGING ⏳ — generated from `data/cosmology-graph.json`. Do not edit by hand.',
    `> **Version**: ${graph.meta.version} · ${graph.nodes.length} nodes · ${graph.edges.length} edges`,
    '> **Touches LOCKED canon**: No. Edge style shows tier: solid = LOCKED, dotted = existing STAGING, thick = PROPOSED by this bible.',
    '',
    '## Node counts by tier',
    '',
    '| Tier | Nodes |',
    '|---|---|',
    ...['LOCKED', 'STAGING', 'PROPOSED', 'SPECULATION'].map((t) => `| ${t} | ${graph.nodes.filter((n) => n.tier === t).length} |`),
    '',
    '## Views',
    '',
    ...sections,
    '## STAGING LOG',
    '',
    '| Date | Entry | Status |',
    '|------|-------|--------|',
    `| ${graph.meta.date} | Generated from the data file by \`tools/bible.mjs build\` | ⏳ STAGING |`,
    '',
  ];
  return lines.join('\n');
}


function renderTimeline(tl) {
  const byId = new Map(tl.events.map((e) => [e.id, e]));
  const indeg = new Map(tl.events.map((e) => [e.id, 0]));
  for (const e of tl.events) for (const a of e.before || []) indeg.set(a, indeg.get(a) + 1);
  // A valid order that, among ready events, prefers the earlier age. Age is a tiebreak
  // for readability only; precedence edges alone decide what must come first.
  const AGE = ['Before Time', 'Undated', 'First Age', 'First to Fifth Age', 'Third Age', 'Fifth Age', 'Sixth Age', 'Seventh Age', 'Eighth Age'];
  const rank = (e) => { const r = AGE.indexOf(e.age); return r === -1 ? AGE.length : r; };
  const index = new Map(tl.events.map((e, i) => [e.id, i]));
  const ready = tl.events.filter((e) => indeg.get(e.id) === 0).map((e) => e.id);
  const order = [];
  while (ready.length) {
    ready.sort((a, b) => rank(byId.get(a)) - rank(byId.get(b)) || index.get(a) - index.get(b));
    const id = ready.shift();
    order.push(id);
    for (const a of byId.get(id).before || []) {
      indeg.set(a, indeg.get(a) - 1);
      if (indeg.get(a) === 0) ready.push(a);
    }
  }
  const short = (s) => (s.length > 56 ? `${s.slice(0, 53)}...` : s);
  const rows = order.map((id) => {
    const e = byId.get(id);
    const after = (e.before || []).map((b) => short(byId.get(b).label)).join('; ') || 'nothing further recorded';
    return `| ${e.label} | ${e.age} (${e.local}) | ${tierMark[e.tier]} | ${after} | ${(e.contested || []).join(', ') || ''} |`;
  });
  return [
    '# Arcanea Narrative Timeline',
    '',
    '> **Status**: STAGING ⏳ — generated from `data/timeline.json`. Do not edit by hand.',
    `> **Version**: ${tl.meta.version} · ${tl.events.length} events · ${tl.meta.principle}`,
    '> **Touches LOCKED canon**: No. Rows are in a valid order; where two events have no precedence edge, no source orders them and neither may be assumed to come first.',
    '',
    '| Event | Age (clock) | Tier | Comes before | Ledger |',
    '|---|---|---|---|---|',
    ...rows,
    '',
    '## STAGING LOG',
    '',
    '| Date | Entry | Status |',
    '|------|-------|--------|',
    `| ${tl.meta.date} | Generated from the data file by \`tools/bible.mjs build\` | ⏳ STAGING |`,
    '',
  ].join('\n');
}

function renderRegistry(reg) {
  const groups = new Map();
  for (const c of reg.characters) (groups.get(c.register) || groups.set(c.register, []).get(c.register)).push(c);
  const sections = [...groups].map(([g, cs]) => [
    `### ${g}`,
    '',
    '| Name | Class | Tier | Role | Answer to the exception question | Media |',
    '|---|---|---|---|---|---|',
    ...cs.map((c) => `| ${c.name} | ${c.class} | ${tierMark[c.tier]} | ${c.role} | ${c.answers} | ${c.media.join(', ')} |`),
    '',
  ].join('\n'));
  return [
    '# Arcanea Character Registry',
    '',
    '> **Status**: STAGING ⏳ — generated from `data/character-registry.json`. Do not edit by hand.',
    `> **Version**: ${reg.meta.version} · ${reg.characters.length} entries. ${reg.meta.note}`,
    '> **Touches LOCKED canon**: No. A LOCKED tier on a row repeats what the vault already says; it grants nothing.',
    '',
    ...sections,
    '## STAGING LOG',
    '',
    '| Date | Entry | Status |',
    '|------|-------|--------|',
    `| ${reg.meta.date} | Generated from the data file by \`tools/bible.mjs build\` | ⏳ STAGING |`,
    '',
  ].join('\n');
}

function renderMystery(m) {
  return [
    '# Arcanea Mystery Ledger',
    '',
    '> **Status**: STAGING ⏳ — generated from `data/mystery-ledger.json`. Do not edit by hand.',
    `> **Version**: ${m.meta.version} · ${m.entries.length} entries. ${m.meta.note}`,
    '> **Touches LOCKED canon**: No. A withheld answer is only a ledger entry when it names the story its withholding generates.',
    '',
    '| Id | Question | Budget | What the withholding generates |',
    '|---|---|---|---|',
    ...m.entries.map((e) => `| ${e.id} | ${e.question} | ${e.budget} | ${e.generates} |`),
    '',
    '## STAGING LOG',
    '',
    '| Date | Entry | Status |',
    '|------|-------|--------|',
    `| ${m.meta.date} | Generated from the data file by \`tools/bible.mjs build\` | ⏳ STAGING |`,
    '',
  ].join('\n');
}

function build(verifyOnly) {
  const { graph, pron, timeline, registry, mystery } = check();
  if (errors.length) return;
  const targets = [
    [join(BIBLE, 'PRONUNCIATION.md'), renderPronunciation(pron)],
    [join(BIBLE, 'COSMOLOGY_GRAPH.md'), renderGraph(graph)],
    [join(BIBLE, 'TIMELINE.md'), renderTimeline(timeline)],
    [join(BIBLE, 'CHARACTER_REGISTRY.md'), renderRegistry(registry)],
    [join(BIBLE, 'MYSTERY_LEDGER.md'), renderMystery(mystery)],
  ];
  for (const [path, text] of targets) {
    if (verifyOnly) {
      if (!existsSync(path) || readFileSync(path, 'utf8') !== text) fail(relative(REPO, path), 'generated file is stale; run `node bible.mjs build`');
    } else {
      writeFileSync(path, text);
      console.log(`wrote ${relative(REPO, path)}`);
    }
  }
}

// ------------------------------------------------------------------- names
function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (f === 'node_modules' || f === '.git' || f === 'bible') continue;
    const p = join(dir, f);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else if (/\.(md|json)$/.test(f) && s.size < 3_000_000) out.push(p);
  }
  return out;
}

function corpusNames() {
  const roots = ['.arcanea/lore', 'book', 'magic-intelligence-system/data', 'spirit-intelligence-system/data'];
  const upper = new Map();
  const lowerSeen = new Set();
  for (const r of roots) {
    const dir = join(REPO, r);
    if (!existsSync(dir)) continue;
    for (const f of walk(dir)) {
      const text = readFileSync(f, 'utf8');
      for (const m of text.matchAll(/\b[A-Za-z][a-z'’]{3,}\b/g)) {
        const w = m[0];
        if (/^[A-Z]/.test(w)) upper.set(w, (upper.get(w) || 0) + 1);
        else lowerSeen.add(w);
      }
    }
  }
  // proper nouns: capitalised somewhere and never seen in lower case
  return [...upper].filter(([w]) => !lowerSeen.has(w.toLowerCase()) && !lowerSeen.has(w)).map(([w, n]) => ({ w, n }));
}

function names(candidates) {
  const corpus = corpusNames();
  const report = candidates.map((c) => {
    const vsLocked = LOCKED_NAMES.map((l) => ({ l, d: lev(c, l), s: lev(skeleton(c), skeleton(l)) }));
    const minD = vsLocked.reduce((a, b) => (b.d < a.d ? b : a));
    const minS = vsLocked.filter((x) => skeleton(x.l).length > 1).reduce((a, b) => (b.s < a.s ? b : a));
    const near = corpus.filter(({ w }) => w.toLowerCase() !== c.toLowerCase() && lev(c, w) <= 2).map(({ w, n }) => `${w}(${n})`);
    const exact = corpus.find(({ w }) => w.toLowerCase() === c.toLowerCase());
    const p4 = c.slice(0, 4).toLowerCase();
    const family = corpus.filter(({ w }) => w.toLowerCase().startsWith(p4) && w.toLowerCase() !== c.toLowerCase());
    const tail = c.slice(-3).toLowerCase();
    const sameTail = LOCKED_NAMES.filter((l) => l.toLowerCase().endsWith(tail));
    return {
      name: c,
      skeleton: skeleton(c),
      nearestLocked: `${minD.l} (edit ${minD.d})`,
      nearestLockedBySkeleton: `${minS.l} (skeleton edit ${minS.s}: ${skeleton(c)} vs ${skeleton(minS.l)})`,
      ruleEditDistanceGt2: minD.d > 2,
      existsInCorpus: exact ? `yes, ${exact.n} occurrences` : 'no',
      corpusNeighboursWithin2: near.slice(0, 12),
      prefixFamily: { prefix: p4, size: family.length, sample: family.slice(0, 8).map((x) => x.w) },
      lockedWithSameLastThree: sameTail,
    };
  });
  console.log(JSON.stringify(report, null, 2));
}

// -------------------------------------------------------------------- main
const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'names') {
  names(rest);
} else if (cmd === 'check') {
  check();
} else if (cmd === 'build') {
  build(rest.includes('--check'));
} else {
  console.error('usage: bible.mjs check | build [--check] | names <Name...>');
  process.exit(2);
}
if (cmd !== 'names') {
  if (errors.length) {
    console.error(errors.map((e) => `ERROR ${e}`).join('\n'));
    console.error(`\n${errors.length} problem(s).`);
    process.exit(1);
  }
  console.log(`bible ${cmd}: ok`);
}
