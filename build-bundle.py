"""build-bundle.py — bundle viewer-src.html + data JS files into a single
self-contained viewer.html that works cleanly on GitHub Pages and offline file://.

Run:  python3 build-bundle.py
Out:  viewer.html
"""
import os

ROOT = os.path.dirname(os.path.abspath(__file__))

def read(name):
    with open(os.path.join(ROOT, name), 'r', encoding='utf-8') as f:
        return f.read()

def strip_cjs_export(s):
    marker = "if (typeof module !== 'undefined'"
    i = s.rfind(marker)
    return s[:i].rstrip() + '\n' if i != -1 else s

def replace_tag(html, tag, filename):
    if tag not in html:
        raise SystemExit(f"Could not find script tag in viewer-src.html: {tag}")
    inline = strip_cjs_export(read(filename))
    if '</script>' in inline.lower():
        raise SystemExit(f"Unsafe </script> sequence detected inside {filename}")
    block = f'<script>\n/* === inlined from {filename} === */\n{inline}</script>'
    return html.replace(tag, block, 1)

def main():
    bundle = read('viewer-src.html')
    for filename in ('data.js', 'positions.js', 'nirukta_mula.js', 'nirukta_kn.js'):
        bundle = replace_tag(bundle, f'<script src="{filename}"></script>', filename)

    assert '<meta charset="utf-8"' in bundle, "missing utf-8 charset meta"
    assert bundle.rstrip().endswith('</html>'), "bundled html does not end with </html>"

    out = os.path.join(ROOT, 'viewer.html')
    with open(out, 'w', encoding='utf-8') as f:
        f.write(bundle)

    size = os.path.getsize(out)
    print(f"wrote {out} ({size} bytes, {size / 1024:.1f} KiB)")

if __name__ == '__main__':
    main()
