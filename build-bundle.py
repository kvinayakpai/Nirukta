"""build-bundle.py — bundle viewer-src.html + all local JS modules (including
chapters/ch*.js) into a single self-contained viewer.html that works cleanly on
GitHub Pages and offline file://.

Run:  python3 build-bundle.py
Out:  viewer.html
"""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))

def read(relpath):
    with open(os.path.join(ROOT, relpath), 'r', encoding='utf-8') as f:
        return f.read()

def strip_cjs_export(s):
    marker = "if (typeof module !== 'undefined'"
    i = s.rfind(marker)
    # Only strip top-level CJS export tails; keep IIFEs intact (they wrap inside (function(){...})();)
    if i != -1 and s.find("})();", i) == -1:
        return s[:i].rstrip() + '\n'
    return s

def main():
    html = read('viewer-src.html')
    script_re = re.compile(r'<script\s+src="((?:data|positions|nirukta_mula|nirukta_kn|chapters/[^"]+)\.js)"></script>')
    found = []

    def repl(match):
        relpath = match.group(1)
        inline = strip_cjs_export(read(relpath))
        if '</script>' in inline.lower():
            raise SystemExit(f"Unsafe </script> sequence detected inside {relpath}")
        found.append(relpath)
        return f'<script>\n/* === inlined from {relpath} === */\n{inline}</script>'

    bundle = script_re.sub(repl, html)
    if not found:
        raise SystemExit("No local data script tags found in viewer-src.html")

    assert '<meta charset="utf-8"' in bundle, "missing utf-8 charset meta"
    assert bundle.rstrip().endswith('</html>'), "bundled html does not end with </html>"

    out = os.path.join(ROOT, 'viewer.html')
    with open(out, 'w', encoding='utf-8') as f:
        f.write(bundle)

    size = os.path.getsize(out)
    print(f"inlined {len(found)} modules: {', '.join(found)}")
    print(f"wrote {out} ({size} bytes, {size / 1024:.1f} KiB)")

if __name__ == '__main__':
    main()
