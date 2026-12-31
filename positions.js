/* positions.js — hand-laid coordinates for the Nirukta · Tatva Jalam concept map.
 *
 * Coordinate system: x in [0, 1100], y in [0, 2120], r = node radius.
 * Spacious horizontal spacing (>= 165 units) prevents Kannada label overlap.
 */

const KG_POSITIONS = {
  // ── Tier 1: Shastra (y 80–195) ──────────────────────────────────────
  'nirukta':                 [550,  88, 24],
  'samamnaya':               [230, 140, 17],
  'nighantu_compilation':    [870, 140, 17],
  'recensions':              [550, 192, 14],

  // ── Tier 2: Padajata (y 290–445) ────────────────────────────────────
  'chaturvidha_pada':        [550, 292, 19],
  'nama':                    [155, 355, 15],
  'akhyata':                 [390, 355, 15],
  'upasarga':                [650, 355, 15],
  'nipata':                  [895, 355, 15],
  'upamartha_nipata':        [650, 440, 12],
  'karmopasangraha':         [830, 440, 12],
  'padapurana':              [1000, 440, 12],

  // ── Tier 3: Bhavavikara (y 510–585) ─────────────────────────────────
  'bhava_sattva':            [260, 520, 15],
  'shad_bhavavikara':        [470, 555, 16],
  'indriyanitya_vacana':     [130, 585, 14],

  // ── Tier 4: Vyutpatti & Nirvacana (y 665–745) ───────────────────────
  'dhatu':                   [115, 705, 14],
  'namakhyatajatva':         [290, 675, 17],
  'gargya_purvapaksha':      [470, 725, 15],
  'yaska_siddhanta':         [650, 675, 16],
  'nirvacana_niyama':        [835, 675, 17],
  'desha_bhasha':            [990, 740, 13],
  'ekapada_anupadesha':      [815, 755, 13],

  // ── Tier 5: Kautsa & Vedic Meaning (y 850–890) ──────────────────────
  'kautsa_anarthakya':       [190, 860, 16],
  'mantra_arthavattva':      [430, 860, 18],
  'padaprakriti_samhita':    [690, 860, 15],
  'devata_linga':            [915, 860, 14],

  // ── Tier 6: Prayojana & Knowledge (y 995–1025) ──────────────────────
  'vyakaranasya_kartsnya':   [185, 1005, 15],
  'sthanu_bharahara':        [425, 1005, 16],
  'vak_darshana':            [675, 1005, 17],
  'vidya_sukta':             [915, 1005, 15],

  // ── Tier 7: Naighantuka & Legends (y 1140–1215) ─────────────────────
  'gau_bahvartha':           [140, 1145, 16],
  'aditya_ushas_ratrya':     [355, 1145, 15],
  'vrtra_mimamsa':           [575, 1145, 17],
  'sarasvati_dvividha':      [805, 1145, 16],
  'devapi_shantanu':         [340, 1225, 14],
  'vishvamitra_nadya':       [690, 1225, 15],

  // ── Tier 8: Naigama — Similes & Homonyms (y 1340–1435) ──────────────
  'dayabhaga_putrika':       [135, 1345, 14],
  'upama_nirukta':           [345, 1345, 17],
  'anukarana_shabda':        [565, 1345, 14],
  'dyavaprthivi_namani':     [785, 1345, 15],
  'aikapadika_naigama':      [995, 1345, 17],
  'anavagata_samskara':      [145, 1435, 14],
  'jathara_vyutpatti':       [355, 1435, 14],
  'vishnu_trivikrama':       [565, 1435, 15],
  'indra_rshi_samvada':      [785, 1435, 15],
  'bekanata_kusida':         [995, 1435, 14],

  // ── Tier 9: Daivata Kanda (Ch 7–12, y 1555–1835) ────────────────────
  'daivata_kanda':               [135, 1560, 18],
  'mantra_trividha':             [345, 1560, 15],
  'eka_atma_bahudha':            [565, 1560, 18],
  'tristhana_devata':            [785, 1560, 17],
  'devata_akara_mimamsa':        [995, 1560, 14],
  'chandas_nirukta':             [145, 1650, 14],
  'agni_jatavedas_vaishvanara':  [355, 1650, 16],
  'apri_devatah':                [565, 1650, 15],
  'prthivisthana_stuti':         [785, 1650, 15],
  'nadi_stuti':                  [995, 1650, 16],
  'antarikshasthana_vayu':       [180, 1740, 16],
  'rudra_brhaspati_yama':        [425, 1740, 15],
  'soma_chandrama':              [675, 1740, 15],
  'marut_gana':                  [920, 1740, 14],
  'madhyama_sthana_devi':        [180, 1830, 15],
  'dyusthana_ashvinau':          [425, 1830, 16],
  'savitr_surya_vishnu':         [675, 1830, 16],
  'saptarshi_devapatni':         [920, 1830, 15],

  // ── Tier 10: Acharyas & Tradition (y 1955–2055) ─────────────────────
  'yaska':                   [550, 1955, 20],
  'shakatayana':             [115, 1985, 14],
  'gargya':                  [275, 2025, 14],
  'varsyayani_audumbarayana':[445, 2025, 14],
  'agrayana':                [655, 2025, 14],
  'shakapuni':               [825, 1985, 14],
  'aitihasika_nairukta':     [985, 2025, 14],
  'durga_sarup':             [550, 2055, 14],
};

if (typeof window !== 'undefined') {
  window.KG_POSITIONS = KG_POSITIONS;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { KG_POSITIONS };
}
