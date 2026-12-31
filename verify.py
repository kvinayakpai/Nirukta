"""verify.py — file integrity and bundle checks for the Nirukta · Tatva Jalam repo."""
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

    viewer_path = os.path.join(ROOT, 'viewer.html')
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
        for fn in ('data.js', 'positions.js', 'nirukta_mula.js', 'nirukta_kn.js'):
            marker = f"/* === inlined from {fn} === */"
            if marker not in html:
                errors.append(f"Missing inlined marker for {fn} in viewer.html")
            if f'<script src="{fn}"></script>' in html:
                errors.append(f"Unreplaced external script tag for {fn} in viewer.html")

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

    print("OK verify.py: all required files exist, viewer.html bundle verified cleanly.")

if __name__ == '__main__':
    main()
