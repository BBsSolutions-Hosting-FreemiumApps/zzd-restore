import os, re, sys
from html.parser import HTMLParser
from urllib.parse import unquote

ROOT = os.getcwd()  # draaien vanuit 02-site/

broken = []
ok_count = 0
external = set()

class P(HTMLParser):
    def __init__(self, src):
        super().__init__(convert_charrefs=True)
        self.src = src
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        refs = []
        for k in ('href', 'src', 'action', 'data-src'):
            if k in d:
                refs.append(d[k])
        if 'srcset' in d:
            for c in d['srcset'].split(','):
                b = c.strip().split()
                if b:
                    refs.append(b[0])
        if 'style' in d:
            for m in re.finditer(r'url\(\s*["\']?([^"\')]+)', d['style']):
                refs.append(m.group(1))
        for r in refs:
            check(r, self.src)

def check(ref, src):
    global ok_count
    r = ref.strip()
    if not r or r.startswith(('#', 'mailto:', 'tel:', 'data:', 'javascript:')):
        return
    if re.match(r'https?://', r, re.I):
        external.add(r)
        return
    base = os.path.normpath(os.path.join(os.path.dirname(src), r.split('#')[0].split('?')[0]))
    if base.startswith('..'):
        external.add(r)
        return
    if os.path.exists(os.path.join(ROOT, unquote(base))):
        ok_count += 1
    else:
        broken.append((src, r))

html_files, css_files = [], []
for dirpath, dirnames, filenames in os.walk(ROOT):
    for fn in filenames:
        rel = os.path.relpath(os.path.join(dirpath, fn), ROOT)
        if fn.lower().endswith('.html'):
            html_files.append(rel)
        elif fn.lower().endswith('.css'):
            css_files.append(rel)

for hf in sorted(html_files):
    p = P(hf)
    p.feed(open(os.path.join(ROOT, hf), encoding='utf-8', errors='replace').read())

for cf in sorted(css_files):
    text = open(os.path.join(ROOT, cf), encoding='utf-8', errors='replace').read()
    for m in re.finditer(r'url\(\s*["\']?([^"\')]+)["\']?\s*\)', text):
        check(m.group(1), cf)

uniq = sorted(set(broken))
print(f"HTML-bestanden: {len(html_files)} | CSS-bestanden: {len(css_files)}")
print(f"Refs OK: {ok_count} | Broken refs: {len(broken)} (uniek: {len(uniq)}) | Externe absolute refs: {len(external)}")
print("\nBroken links (bron -> ref):")
for s, r in uniq:
    print(f"  {s} -> {r}")
