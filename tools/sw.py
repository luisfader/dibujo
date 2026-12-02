"""Genera sw.js con la lista de archivos del sitio para que la app funcione sin internet.
Vuelve a ejecutarlo cada vez que añadas o cambies archivos:  python3 tools/sw.py"""
import hashlib, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
files = ['./', 'index.html', 'manifest.webmanifest', 'favicon.svg']
for d in ('css', 'js', 'img'):
    files += sorted(str(p.relative_to(ROOT)).replace('\\', '/') for p in (ROOT / d).rglob('*') if p.is_file())
h = hashlib.sha1()
h.update(pathlib.Path(__file__).read_bytes())
for f in files[1:]:
    h.update((ROOT / f).read_bytes())
version = h.hexdigest()[:10]
lst = ',\n  '.join(f"'{f}'" for f in files)
(ROOT / 'sw.js').write_text(f"""/* Luis Fader Arte — service worker (generado por tools/sw.py). Permite usar la app sin internet. */
const CACHE = 'lfa-{version}';
const FILES = [
  {lst}
];
self.addEventListener('install', e => {{
  // La versión nueva debe descargar archivos frescos aunque la caché HTTP siga vigente.
  const requests = FILES.map(url => new Request(url, {{ cache: 'reload' }}));
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(requests)).then(() => self.skipWaiting()));
}});
self.addEventListener('activate', e => {{
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
}});
self.addEventListener('fetch', e => {{
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) {{
    // fuentes de Google: se guardan la primera vez que se usan
    if (/fonts\\.(googleapis|gstatic)\\.com$/.test(url.hostname))
      e.respondWith(caches.open(CACHE).then(c => c.match(req).then(r => r || fetch(req).then(res => {{ c.put(req, res.clone()); return res; }}))));
    return;
  }}
  if (req.mode === 'navigate') {{
    e.respondWith(fetch(req).catch(() => caches.match(req).then(saved => saved || caches.match('index.html'))));
    return;
  }}
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {{
    if (res.ok) caches.open(CACHE).then(c => c.put(req, res.clone()));
    return res;
  }})));
}});
""", encoding='utf-8')
print(len(files), 'archivos, versión', version)
