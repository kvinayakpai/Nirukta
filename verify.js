/* verify.js — schema, content, and bundle syntax audit for Nirukta · Tatva Jalam. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const { TIERS, TIER_COLOR, CHAPTER_META, NODES, ANCHORS, EDGES } = require('./data.js');
const { KG_POSITIONS } = require('./positions.js');
const { NIRUKTA_MULA } = require('./nirukta_mula.js');
const { NIRUKTA_PREFACE_KN, NIRUKTA_KN } = require('./nirukta_kn.js');

const errors = [];
const err = msg => errors.push(msg);

// 1. Sections 1.1–1.20 completeness & script sanity
const expectedSections = Array.from({ length: 20 }, (_, i) => `1.${i + 1}`);
const garbledRe = /[†‡§¶¤£¢]|f\^T|3T\?/;
expectedSections.forEach(sec => {
  const m = NIRUKTA_MULA[sec];
  if (!m) return err(`NIRUKTA_MULA missing ${sec}`);
  if (!m.dev || m.dev.trim().length < 20) err(`NIRUKTA_MULA[${sec}].dev missing or too short`);
  if (!/[\u0900-\u097F]/.test(m.dev)) err(`NIRUKTA_MULA[${sec}].dev lacks Devanagari characters`);
  if (garbledRe.test(m.dev)) err(`NIRUKTA_MULA[${sec}].dev contains suspicious OCR garbage`);
  if (!m.title || !m.title.kn || !m.title.kn.trim()) err(`NIRUKTA_MULA[${sec}].title.kn missing`);

  const kn = NIRUKTA_KN[sec];
  if (!kn || kn.trim().length < 60) err(`NIRUKTA_KN[${sec}] missing or too short`);
  if (!/[\u0C80-\u0CFF]/.test(kn || '')) err(`NIRUKTA_KN[${sec}] lacks Kannada characters`);
});

// 2. Preface entries
if (!Array.isArray(NIRUKTA_PREFACE_KN) || NIRUKTA_PREFACE_KN.length < 3) {
  err(`NIRUKTA_PREFACE_KN should have >= 3 entries (got ${NIRUKTA_PREFACE_KN && NIRUKTA_PREFACE_KN.length})`);
} else {
  NIRUKTA_PREFACE_KN.forEach(p => {
    if (!p.id || !p.title || !p.body || !/[\u0C80-\u0CFF]/.test(p.body)) {
      err(`Invalid Preface entry: ${p && p.id}`);
    }
  });
}

// 3. Tiers, Nodes, Anchors, Positions
const tierIds = new Set(TIERS.map(t => t.id));
TIERS.forEach(t => {
  if (!TIER_COLOR[t.id]) err(`TIER_COLOR missing ${t.id}`);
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
  (n.sections || []).forEach(s => {
    if (!NIRUKTA_MULA[s]) err(`${n.id}: invalid section ref ${s}`);
  });
  const a = ANCHORS[n.id];
  if (!a || !a.dev || !a.ref) err(`${n.id}: missing or incomplete ANCHORS entry`);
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
  console.error('FAILED verify.js:');
  errors.forEach(e => console.error('  -', e));
  process.exit(1);
}

console.log(
  `OK verify.js: ${expectedSections.length} sections, ${NIRUKTA_PREFACE_KN.length} preface cards, ` +
  `${NODES.length} concepts, ${EDGES.length} edges, ${TIERS.length} tiers, ${scripts.length} script blocks parsed cleanly.`
);
