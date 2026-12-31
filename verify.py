"""verify.py — file integrity and dynamic bundle checks for Nirukta · Tatva Jalam."""
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.abspath(__file__))

def main():
    errors = []
    required_files = [
        'viewer-src.html', 'viewer.html', 'index.html',
        'data.js', 'positions.js', 'nirukta_mula.js', 'nirukta_kn.js',
        'build-bundle.py', 'verify.py', 'verify.js', '.nojekyll',
    ]
    for fn in required_files:
        p = os.path.join(ROOT, fn)
        if not os.path.exists(p):
            errors.append(f"Missing required file: {fn}")
        elif fn != '.nojekyll' and os.path.getsize(p) == 0:
            errors.append(f"Empty file: {fn}")

    src_path = os.path.join(ROOT, 'viewer-src.html')
    viewer_path = os.path.join(ROOT, 'viewer.html')
    script_refs = []
    if os.path.exists(src_path):
        with open(src_path, 'r', encoding='utf-8') as f:
            src_html = f.read()
        script_refs = re.findall(r'<script\s+src="([^"]+\.js)"></script>', src_html)
        for rel in script_refs:
            p = os.path.join(ROOT, rel)
            if not os.path.exists(p):
                errors.append(f"viewer-src.html references missing JS file: {rel}")
            elif os.path.getsize(p) == 0:
                errors.append(f"viewer-src.html references empty JS file: {rel}")

    if os.path.exists(viewer_path):
        with open(viewer_path, 'r', encoding='utf-8') as f:
            html = f.read()
        if not html.rstrip().endswith('</html>'):
            errors.append("viewer.html does not end with </html>")
        if '<meta charset="utf-8"' not in html:
            errors.append("viewer.html missing UTF-8 charset meta")
        opens = len(re.findall(r'<script\b', html, re.I))
        closes = len(re.findall(r'</script>', html, re.I))
        if opens != closes:
            errors.append(f"Mismatched <script> ({opens}) vs </script> ({closes}) in viewer.html")
        for rel in script_refs:
            marker = f"/* === inlined from {rel} === */"
            if marker not in html:
                errors.append(f"Missing inlined marker for {rel} in viewer.html")
        leftover = re.findall(r'<script\s+src="[^"]+\.js"></script>', html)
        if leftover:
            errors.append(f"Unreplaced external script tags in viewer.html: {leftover}")

    idx_path = os.path.join(ROOT, 'index.html')
    if os.path.exists(idx_path):
        with open(idx_path, 'r', encoding='utf-8') as f:
            idx = f.read()
        if 'viewer.html' not in idx:
            errors.append("index.html does not redirect to viewer.html")

    if errors:
        print("FAILED verify.py:")
        for e in errors:
            print("  -", e)
        sys.exit(1)

    print(f"OK verify.py: all required files and {len(script_refs)} inlined JS modules verified cleanly.")

if __name__ == '__main__':
    main()
