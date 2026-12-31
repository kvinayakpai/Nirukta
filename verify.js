/* verify.js — schema, content, numeral, and bundle syntax audit for Nirukta · Tatva Jalam. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const { TIERS, TIER_COLOR, CHAPTER_META, NODES, ANCHORS, EDGES } = require('./data.js');
const { KG_POSITIONS } = require('./positions.js');
const { NIRUKTA_MULA } = require('./nirukta_mula.js');
const { NIRUKTA_PREFACE_KN, NIRUKTA_KN } = require('./nirukta_kn.js');

// Load any modular chapters/ch*_mula.js and chapters/ch*_kn.js present on disk
const chaptersDir = path.join(ROOT, 'chapters');
const loadedChapterModules = [];
if (fs.existsSync(chaptersDir)) {
  const files = fs.readdirSync(chaptersDir).sort();
  files.forEach(fn => {
    if (/^ch\d{2}_mula\.js$/.test(fn)) {
      const mod = require(path.join(chaptersDir, fn));
      if (mod && mod.CH_MULA) Object.assign(NIRUKTA_MULA, mod.CH_MULA);
      loadedChapterModules.push(fn);
    } else if (/^ch\d{2}_kn\.js$/.test(fn)) {
      const mod = require(path.join(chaptersDir, fn));
      if (mod && mod.CH_KN) Object.assign(NIRUKTA_KN, mod.CH_KN);
      loadedChapterModules.push(fn);
    }
  });
}

const EXPECTED_COUNTS = {
  1: 20, 2: 28, 3: 22, 4: 27, 5: 28, 6: 36,
  7: 31, 8: 22, 9: 43, 10: 47, 11: 50, 12: 46,
};

const errors = [];
const err = msg => errors.push(msg);
const devDigitRe = /[\u0966-\u096F]/;
const garbledRe = /[†‡§¶¤£¢]|f\^T|3T\?/;

// 1. Validate every chapter marked status === 'ready' (ch >= 1)
let totalSectionsChecked = 0;
CHAPTER_META.filter(m => m.ch >= 1 && m.status === 'ready').forEach(meta => {
  const ch = meta.ch;
  const expected = EXPECTED_COUNTS[ch];
  if (!expected) return err(`No EXPECTED_COUNTS entry for chapter ${ch}`);
  for (let s = 1; s <= expected; s++) {
    const sec = `${ch}.${s}`;
    totalSectionsChecked++;
    const m = NIRUKTA_MULA[sec];
    if (!m) { err(`NIRUKTA_MULA missing ${sec}`); continue; }
    if (!m.dev || m.dev.trim().length < 20) err(`NIRUKTA_MULA[${sec}].dev missing or too short`);
    if (!/[\u0900-\u097F]/.test(m.dev)) err(`NIRUKTA_MULA[${sec}].dev lacks Devanagari characters`);
    if (garbledRe.test(m.dev)) err(`NIRUKTA_MULA[${sec}].dev contains suspicious OCR garbage`);
    if (!m.title || !m.title.kn || !m.title.kn.trim()) err(`NIRUKTA_MULA[${sec}].title.kn missing`);
    if (m.title && m.title.kn && devDigitRe.test(m.title.kn)) {
      err(`NIRUKTA_MULA[${sec}].title.kn contains stray Devanagari digits`);
    }

    const kn = NIRUKTA_KN[sec];
    if (!kn || kn.trim().length < 40) err(`NIRUKTA_KN[${sec}] missing or too short`);
    if (!/[\u0C80-\u0CFF]/.test(kn || '')) err(`NIRUKTA_KN[${sec}] lacks Kannada characters`);
    if (devDigitRe.test(kn || '')) err(`NIRUKTA_KN[${sec}] contains stray Devanagari digits`);
  }
});

// 2. Preface entries + numeral sanity
if (!Array.isArray(NIRUKTA_PREFACE_KN) || NIRUKTA_PREFACE_KN.length < 3) {
  err(`NIRUKTA_PREFACE_KN should have >= 3 entries (got ${NIRUKTA_PREFACE_KN && NIRUKTA_PREFACE_KN.length})`);
} else {
  NIRUKTA_PREFACE_KN.forEach(p => {
    if (!p.id || !p.title || !p.body || !/[\u0C80-\u0CFF]/.test(p.body)) {
      err(`Invalid Preface entry: ${p && p.id}`);
    }
    ['title', 'body', 'badge', 'sourceRef', 'meta'].forEach(f => {
      if (p[f] && devDigitRe.test(p[f])) {
        err(`Preface[${p.id}].${f} contains stray Devanagari digits`);
      }
    });
  });
}

// 3. Tiers, Nodes, Anchors, Positions
const tierIds = new Set(TIERS.map(t => t.id));
TIERS.forEach(t => {
  if (!TIER_COLOR[t.id]) err(`TIER_COLOR missing ${t.id}`);
  if (t.kn && devDigitRe.test(t.kn)) err(`TIER[${t.id}].kn has stray Devanagari digits`);
  if (t.gloss && t.gloss.kn && devDigitRe.test(t.gloss.kn)) err(`TIER[${t.id}].gloss.kn has stray Devanagari digits`);
});
const nodeIds = new Set();
NODES.forEach(n => {
  if (!n.id) return err('NODE missing id');
  if (nodeIds.has(n.id)) err(`Duplicate node id: ${n.id}`);
  nodeIds.add(n.id);
  if (!tierIds.has(n.tier)) err(`${n.id}: unknown tier ${n.tier}`);
  if (!n.kn || !n.title || !n.title.kn || !n.note || !n.note.kn || !n.refs) {
    err(`${n.id}: missing required Kannada/metadata fields`);
  }
  [n.kn, n.title && n.title.kn, n.note && n.note.kn, n.highlight && n.highlight.kn, n.refs].forEach(val => {
    if (val && devDigitRe.test(val)) err(`NODE[${n.id}] Kannada field contains stray Devanagari digits: ${val.slice(0, 60)}`);
  });
  (n.sections || []).forEach(s => {
    if (!NIRUKTA_MULA[s]) err(`${n.id}: invalid section ref ${s}`);
  });
  const a = ANCHORS[n.id];
  if (!a || !a.dev || !a.ref) err(`${n.id}: missing or incomplete ANCHORS entry`);
  if (a) {
    if (a.ref && devDigitRe.test(a.ref)) err(`ANCHORS[${n.id}].ref contains stray Devanagari digits: ${a.ref}`);
    if (a.source && devDigitRe.test(a.source)) err(`ANCHORS[${n.id}].source contains stray Devanagari digits: ${a.source}`);
  }
  if (!KG_POSITIONS[n.id]) err(`${n.id}: missing KG_POSITIONS entry`);
});
Object.keys(KG_POSITIONS).forEach(k => {
  if (!nodeIds.has(k)) err(`KG_POSITIONS has orphan key: ${k}`);
});

// 4. Edges
const validEdges = new Set([
  'is-a', 'includes', 'leads-to', 'opposite-of', 'antidote-to',
  'arises-from', 'predicates-on', 'grounded-in',
]);
EDGES.forEach((e, i) => {
  if (!nodeIds.has(e.source)) err(`EDGE[${i}] unknown source: ${e.source}`);
  if (!nodeIds.has(e.target)) err(`EDGE[${i}] unknown target: ${e.target}`);
  if (!validEdges.has(e.type)) err(`EDGE[${i}] unknown type: ${e.type}`);
  if (!e.label || !e.label.kn || !e.label.kn.trim()) err(`EDGE[${i}] missing Kannada label`);
  if (e.label && e.label.kn && devDigitRe.test(e.label.kn)) {
    err(`EDGE[${i}] label.kn contains stray Devanagari digits: ${e.label.kn}`);
  }
});

// 5. Chapter meta
if (!Array.isArray(CHAPTER_META) || CHAPTER_META.length !== 13) {
  err(`CHAPTER_META expected 13 entries (Preface + Ch 1..12), got ${CHAPTER_META && CHAPTER_META.length}`);
}

// 6. Syntax-check every inline <script> inside viewer.html
const html = fs.readFileSync(path.join(ROOT, 'viewer.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
if (scripts.length < 5) err(`Expected >= 5 script blocks in viewer.html, found ${scripts.length}`);
scripts.forEach((m, idx) => {
  try {
    new vm.Script(m[1], { filename: `viewer.html#script-${idx}` });
  } catch (e) {
    err(`JS syntax error in viewer.html script #${idx}: ${e.message}`);
  }
});

if (errors.length) {
  console.error(`FAILED verify.js (${errors.length} error(s)):`);
  errors.slice(0, 60).forEach(e => console.error('  -', e));
  if (errors.length > 60) console.error(`  ... and ${errors.length - 60} more`);
  process.exit(1);
}

console.log(
  `OK verify.js: ${totalSectionsChecked} sections (${loadedChapterModules.length} chapter modules), ` +
  `${NIRUKTA_PREFACE_KN.length} preface cards, ${NODES.length} concepts, ${EDGES.length} edges, ` +
  `${TIERS.length} tiers, zero stray Devanagari digits, ${scripts.length} script blocks parsed cleanly.`
);
