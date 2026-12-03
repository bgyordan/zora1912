# One-off: downloads zora-1912.com (WordPress) content + files into export/
import json, os, re, sys, time, urllib.request, urllib.parse
from html.parser import HTMLParser
BASE = 'https://zora-1912.com'
OUT = 'export'
UA = {'User-Agent': 'Mozilla/5.0 (zora-export)'}
os.makedirs(OUT, exist_ok=True)
def get(url, binary=False):
    url = urllib.parse.quote(url, safe=':/?&=%#+,;@~')
    for i in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                b = r.read(); return b if binary else b.decode('utf-8', 'replace')
        except Exception as e:
            print('retry', url, e); time.sleep(3)
    return None
def allpages(ep):
    items, p = [], 1
    while True:
        t = get(f'{BASE}/wp-json/wp/v2/{ep}{"&" if "?" in ep else "?"}per_page=100&page={p}')
        if not t: break
        try: d = json.loads(t)
        except Exception: break
        if not isinstance(d, list) or not d: break
        items += d; p += 1
        if len(d) < 100: break
    return items
data = {}
for ep in ['pages', 'posts', 'media', 'categories', 'tags']:
    data[ep] = allpages(ep + '?context=view')
    json.dump(data[ep], open(f'{OUT}/{ep}.json', 'w'), ensure_ascii=False, indent=1)
    print(ep, len(data[ep]))
for ep in ['', 'wp/v2/types', 'wp/v2/menus', 'wp/v2/menu-items', 'wp/v2/navigation', 'wp/v2/blocks', 'wp/v2/templates']:
    t = get(f'{BASE}/wp-json/{ep}')
    if t: open(f'{OUT}/api_{ep.replace("/", "_") or "root"}.json', 'w').write(t)
# rendered HTML of the home page and every page/post
os.makedirs(f'{OUT}/html', exist_ok=True)
links = {BASE + '/'} | {x['link'] for x in data['pages'] + data['posts']}
for extra in ['/novini/', '/feed/', '/sitemap.xml', '/wp-sitemap.xml']: links.add(BASE + extra)
urls = set()
for l in sorted(links):
    h = get(l)
    if not h: continue
    name = urllib.parse.unquote(urllib.parse.urlparse(l).path).strip('/').replace('/', '__') or 'index'
    open(f'{OUT}/html/{name}.html', 'w').write(h)
    urls |= set(re.findall(r'https?://(?:www\.)?zora-1912\.com/wp-content/[^\s"\'<>)\\]+', h))
    for css in re.findall(r'href=["\']([^"\']+\.css[^"\']*)', h):
        if 'zora-1912.com' in css: urls.add(css.replace('&#038;', '&'))
for m in data['media']:
    urls.add(m.get('source_url', ''))
    for s in (m.get('media_details', {}) or {}).get('sizes', {}).values(): pass  # originals only
# CSS may reference fonts/images
os.makedirs(f'{OUT}/files', exist_ok=True)
done = set(); queue = [u for u in urls if u]
while queue:
    u = queue.pop().split('#')[0]
    u = u.replace('&#038;', '&').rstrip('.,;')
    if u in done: continue
    done.add(u)
    path = urllib.parse.unquote(urllib.parse.urlparse(u).path).lstrip('/')
    if not path.startswith('wp-content/'): continue
    # skip resized copies when the original is also listed
    dst = f'{OUT}/files/{path}'
    if os.path.exists(dst): continue
    b = get(u, binary=True)
    if b is None: print('FAIL', u); continue
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    open(dst, 'wb').write(b)
    if path.endswith('.css'):
        for ref in re.findall(r'url\(["\']?([^"\')]+)', b.decode('utf-8', 'replace')):
            if ref.startswith('data:'): continue
            queue.append(urllib.parse.urljoin(u, ref))
print('files', len(done))
