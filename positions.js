/* positions.js — hand-laid coordinates for the Nirukta · Tatva Jalam concept map.
 *
 * Coordinate system: x in [0, 1000], y in [0, 1260], r = node radius.
 * Spacious horizontal spacing (>= 180 units) prevents Kannada label overlap.
 */

const KG_POSITIONS = {
  // ── Tier 1: Shastra (y 80–185) ──────────────────────────────────────
  'nirukta':                [500,  90, 24],
  'samamnaya':              [220, 140, 17],
  'nighantu_compilation':   [780, 140, 17],
  'recensions':             [500, 195, 14],

  // ── Tier 2: Padajata (y 280–400) ────────────────────────────────────
  'chaturvidha_pada':       [500, 290, 19],
  'nama':                   [150, 355, 15],
  'akhyata':                [375, 355, 15],
  'upasarga':               [625, 355, 15],
  'nipata':                 [850, 355, 15],
  'upamartha_nipata':       [630, 440, 12],
  'karmopasangraha':        [795, 465, 12],
  'padapurana':             [920, 435, 12],

  // ── Tier 3: Bhavavikara (y 480–560) ─────────────────────────────────
  'bhava_sattva':           [245, 485, 15],
  'shad_bhavavikara':       [425, 515, 16],
  'indriyanitya_vacana':    [155, 575, 14],

  // ── Tier 4: Vyutpatti (y 630–710) ───────────────────────────────────
  'namakhyatajatva':        [345, 650, 17],
  'dhatu':                  [140, 695, 14],
  'gargya_purvapaksha':     [590, 660, 15],
  'yaska_siddhanta':        [815, 660, 16],

  // ── Tier 5: Kautsa & Vedic Meaning (y 790–875) ──────────────────────
  'kautsa_anarthakya':      [205, 815, 16],
  'mantra_arthavattva':     [455, 815, 18],
  'padaprakriti_samhita':   [700, 815, 15],
  'devata_linga':           [875, 815, 14],

  // ── Tier 6: Prayojana & Knowledge (y 940–1010) ──────────────────────
  'vyakaranasya_kartsnya':  [245, 965, 15],
  'sthanu_bharahara':       [505, 965, 16],
  'vak_darshana':           [765, 965, 17],

  // ── Tier 7: Acharyas & Tradition (y 1110–1185) ──────────────────────
  'yaska':                  [500, 1105, 20],
  'shakatayana':            [155, 1140, 14],
  'gargya':                 [325, 1175, 14],
  'varsyayani_audumbarayana':[675, 1175, 14],
  'agrayana':               [845, 1140, 13],
  'durga_sarup':            [500, 1205, 14],
};

if (typeof window !== 'undefined') {
  window.KG_POSITIONS = KG_POSITIONS;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { KG_POSITIONS };
}
