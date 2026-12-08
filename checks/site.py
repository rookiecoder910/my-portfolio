from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import re

ROOT = Path(__file__).resolve().parents[1]
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.assets, self.scripts = [], [], [], []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.append(a['id'])
        if tag == 'a': self.links.append(a.get('href', ''))
        if tag in ('script', 'img') and 'src' in a: self.assets.append(a['src'])
        if tag == 'link' and a.get('rel') == 'stylesheet': self.assets.append(a['href'])
        if tag == 'script' and 'src' in a: self.scripts.append(a)
page = Page()
page.feed((ROOT / 'index.html').read_text(encoding='utf-8-sig'))
assert len(page.ids) == len(set(page.ids)), 'Duplicate IDs'
for url in page.links + page.assets:
    if url.startswith('#'):
        assert url[1:] in page.ids, f'Missing anchor: {url}'
    elif not urlsplit(url).scheme:
        assert (ROOT / unquote(urlsplit(url).path)).is_file(), f'Missing asset: {url}'
for script in page.scripts:
    if not urlsplit(script['src']).scheme:
        source = (ROOT / urlsplit(script['src']).path).read_text(encoding='utf-8-sig')
        if re.search(r'^\s*import\s+(?!\()', source, re.M):
            assert script.get('type') == 'module', f'Static imports require a module script: {script["src"]}'
for file in list(ROOT.glob('*.mjs')) + list(ROOT.glob('*.js')) + list((ROOT / 'vendor/three').glob('*.js')):
    for imported in re.findall(r'(?:from\s*|import\s*\()[\x22\x27]([^\x22\x27]+)', file.read_text(encoding='utf-8-sig')):
        if imported.startswith('.'):
            assert (file.parent / urlsplit(imported).path).is_file(), f'Missing module: {file.name} -> {imported}'
assert (ROOT / 'vendor/three/LICENSE').is_file()
print(f'PASS: {len(page.ids)} unique anchors, {len(page.links)} links, local assets, module imports, and vendor license.')
