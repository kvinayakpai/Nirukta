# Nirukta · Tatva Jalam (ನಿರುಕ್ತ · ತತ್ತ್ವ-ಜಾಲ)

A digital study page and concept graph for Yāska's **Nirukta** (ನಿರುಕ್ತ), modeled on [`kvinayakpai/Bhagavadgita`](https://github.com/kvinayakpai/Bhagavadgita). Starts in **Kannada (`ಕನ್ನಡ`)** with **Preface (`ಪ್ರಸ್ತಾವನೆ`)** and **Chapter 1 (`ಪ್ರಥಮೋಽಧ್ಯಾಯಃ`, sections 1.1–1.20)**, with a one-click **`ಕನ್ನಡ / देवनागरी`** script toggle for the Sanskrit mūla.

## Live Viewer
- **GitHub Pages:** https://kvinayakpai.github.io/Nirukta/
- **Offline:** open `viewer.html` directly from `file://` (fully self-contained bundle). `index.html` redirects to `viewer.html`.

## Views
- **ಅಧ್ಯಾಯಗಳು (Chapters):** Preface (`ಪ್ರಸ್ತಾವನೆ` — Sarup's 1920 Oxford & 1926 Lahore prefaces, including the old Kannada palm-leaf MS `Kn`) and Chapter 1 (`1.1`–`1.20`) with Sanskrit mūla, collapsible Kannada translation & notes, section jump dropdown, and clickable concept chips.
- **ಸೂಚಿ (Browse):** 32 concepts grouped under 7 colored tiers with live search highlighting.
- **ವಿವರಣೆ (Focus):** Concept detail card with doctrinal note, key-point highlight box, Sanskrit anchor passage, section jump links, and clickable incoming/outgoing typed relations.
- **ನಕ್ಷೆ (Map):** Interactive HTML5 Canvas concept graph with pan, zoom, touch pinch, minimap, tier filter, tooltips, and selection drawer.

## Source of Truth
- `nighantuniruktao00yaskuoft_copy.pdf` — Lakshman Sarup, *The Nighaṇṭu and the Nirukta* (Motilal Banarsidass reprint of Lahore/Oxford critical edition).
- Chapter 1 Sanskrit Devanāgarī mūla (`nirukta_mula.js`) was transcribed directly from rendered page scans of Vol. I, pp. 27–43. Square brackets `[...]` preserve Sarup's markers for longer-recension additions.
- Kannada translations and notes (`nirukta_kn.js`) are grounded in Sarup's Vol. II English translation (pp. 5–20), Exegetical Notes (pp. 200–222), and both Prefaces (Vol. II pp. 1–3; Vol. I pp. 1–34).

## Build & Verify
```bash
python3 build-bundle.py   # regenerates self-contained viewer.html
python3 verify.py         # file and bundle integrity checks
node verify.js            # schema, graph, and JS syntax checks
```
