# Nirukta · Tatva Jalam (ನಿರುಕ್ತ · ತತ್ತ್ವ-ಜಾಲ)

A digital study page and concept graph for Yāska's **Nirukta** (ನಿರುಕ್ತ), modeled on [`kvinayakpai/Bhagavadgita`](https://github.com/kvinayakpai/Bhagavadgita). Default language is **Kannada (`ಕನ್ನಡ`)**, with a one-click **`ಕನ್ನಡ / देवनागरी`** script toggle for the Sanskrit mūla. Includes the **Preface (`ಪ್ರಸ್ತಾವನೆ`)** and the complete **Chapters 1–12 (`1.1`–`12.46`, 400 sections — Pūrva-ṣaṭka & Uttara-ṣaṭka)** organized in modular chapter files (`chapters/ch02_mula.js`–`chapters/ch12_kn.js`).

## Live Viewer
- **GitHub Pages:** https://kvinayakpai.github.io/Nirukta/
- **Offline:** open `viewer.html` directly from `file://` (fully self-contained bundle). `index.html` redirects to `viewer.html`.

## Views
- **ಅಧ್ಯಾಯಗಳು (Chapters):** Preface (`ಪ್ರಸ್ತಾವನೆ` — Sarup's 1920 Oxford & 1926 Lahore prefaces, including the old Kannada palm-leaf MS `Kn`) and all 12 chapters (400 sections) with Sanskrit mūla, collapsible Kannada translation & notes, section jump dropdown, prev/next navigation, and clickable concept chips.
- **ಸೂಚಿ (Browse):** 72 concepts grouped under 10 colored tiers with live search highlighting.
- **ವಿವರಣೆ (Focus):** Concept detail card with doctrinal note, key-point highlight box, Sanskrit anchor passage, section jump links, and clickable incoming/outgoing typed relations (110 edges).
- **ನಕ್ಷೆ (Map):** Interactive HTML5 Canvas concept graph with dynamic tier bands, tier & chapter filters (`೧`–`೧೨`), pan, zoom, touch pinch, minimap, tooltips, and selection drawer.

## Source of Truth
- `nighantuniruktao00yaskuoft_copy.pdf` — Lakshman Sarup, *The Nighaṇṭu and the Nirukta* (Motilal Banarsidass reprint of Lahore/Oxford critical edition).
- Chapter 1 (`1.1`–`1.20`) and Chapter 2 (`2.1`–`2.21`) Sanskrit mūla were transcribed from rendered Vol. I page scans (pp. 27–54). Chapter `2.22`–`2.28` and Chapters 3–12 (`chapters/ch02_mula.js`–`ch12_mula.js`) use proofread Devanāgarī from Sanskrit Wikisource (`निरुक्तशास्त्रम्`) cross-checked against GRETIL and Sarup's edition.
- Kannada translations and exegetical notes (`nirukta_kn.js`, `chapters/ch02_kn.js`–`ch12_kn.js`) are grounded strictly in Sarup's Vol. II English translation and notes.

## Build & Verify
```bash
python3 build-bundle.py   # regenerates self-contained viewer.html
python3 verify.py         # file and bundle integrity checks
node verify.js            # schema, numeral, graph, and JS syntax checks
```
