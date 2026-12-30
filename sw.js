/* Luis Fader Arte — service worker (generado por tools/sw.py). Permite usar la app sin internet. */
const CACHE = 'lfa-607f2c10b0';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'favicon.svg',
  'css/styles.css',
  'js/app.js',
  'js/bogatir-data.js',
  'js/bogatir.js',
  'js/en.js',
  'js/esquema.js',
  'js/eugenia-data.js',
  'js/eugenia.js',
  'js/fernando.js',
  'js/geometry.js',
  'js/hombre-sintetizador.js',
  'js/hombre-solitario-mar.js',
  'js/instalar.js',
  'js/jana.js',
  'js/lessons.js',
  'js/luciana-data.js',
  'js/luciana.js',
  'js/matrioshka.js',
  'js/montana-lago.js',
  'js/mujer-dragon-data.js',
  'js/mujer-dragon.js',
  'js/natalia-data.js',
  'js/natalia.js',
  'js/natasha.js',
  'js/paisajes.js',
  'js/perfil-acuarela.js',
  'js/pinguino.js',
  'js/principito-data.js',
  'js/principito.js',
  'js/rasgos.js',
  'js/retrato-cervantes-data.js',
  'js/retrato-cervantes.js',
  'js/retrato-sonrisa-data.js',
  'js/retrato-sonrisa.js',
  'js/retrato-trenza.js',
  'js/retrato.js',
  'js/retratos-mascara-capucha.js',
  'js/rialto.js',
  'js/sofia.js',
  'js/tatiana-data.js',
  'js/tatiana.js',
  'js/zorro.js',
  'img/bogatir-original.webp',
  'img/bogatir-referencia.html',
  'img/bogatir.webp',
  'img/eugenia.webp',
  'img/fernando.webp',
  'img/hombre-mascara.webp',
  'img/hombre-solitario-mar.webp',
  'img/icons/apple-touch-icon.png',
  'img/icons/icon-192.png',
  'img/icons/icon-512.png',
  'img/icons/maskable-512.png',
  'img/jana.webp',
  'img/lecciones/boca-femenina.webp',
  'img/lecciones/bodegon.webp',
  'img/lecciones/bogatir.webp',
  'img/lecciones/cervantes.webp',
  'img/lecciones/cilindro.webp',
  'img/lecciones/composicion.webp',
  'img/lecciones/cubo.webp',
  'img/lecciones/desierto.webp',
  'img/lecciones/esfera.webp',
  'img/lecciones/eugenia.webp',
  'img/lecciones/fernando.webp',
  'img/lecciones/figura-fondo.webp',
  'img/lecciones/hombre-mascara.webp',
  'img/lecciones/hombre-sintetizador.webp',
  'img/lecciones/hombre-solitario-mar.webp',
  'img/lecciones/jana.webp',
  'img/lecciones/lago-montanas.webp',
  'img/lecciones/linea.webp',
  'img/lecciones/luciana.webp',
  'img/lecciones/luz-sombra.webp',
  'img/lecciones/manzana.webp',
  'img/lecciones/mar-isla.webp',
  'img/lecciones/matrioshka.webp',
  'img/lecciones/montana-y-lago.webp',
  'img/lecciones/mujer-dragon.webp',
  'img/lecciones/nariz.webp',
  'img/lecciones/natalia.webp',
  'img/lecciones/natasha.webp',
  'img/lecciones/nina-capucha.webp',
  'img/lecciones/ojo.webp',
  'img/lecciones/perfil-acuarela.webp',
  'img/lecciones/perspectiva.webp',
  'img/lecciones/pinguino.webp',
  'img/lecciones/principito.webp',
  'img/lecciones/retrato-sonrisa.webp',
  'img/lecciones/retrato-trenza.webp',
  'img/lecciones/rialto.webp',
  'img/lecciones/rubin.webp',
  'img/lecciones/siberia.webp',
  'img/lecciones/sofia-acuarela.webp',
  'img/lecciones/sofia.webp',
  'img/lecciones/tatiana.webp',
  'img/lecciones/zorro.webp',
  'img/luciana.webp',
  'img/matrioshka.webp',
  'img/mujer-dragon.webp',
  'img/natalia.webp',
  'img/natasha.webp',
  'img/nina-capucha.webp',
  'img/perfil-acuarela.webp',
  'img/principito.webp',
  'img/retrato-cervantes.webp',
  'img/retrato-sonrisa.webp',
  'img/retrato-trenza.webp',
  'img/rialto.webp',
  'img/sofia-acuarela.webp',
  'img/sofia.webp',
  'img/tatiana.webp',
  'img/zorro.webp'
];
self.addEventListener('install', e => {
  // La versión nueva debe descargar archivos frescos aunque la caché HTTP siga vigente.
  const requests = FILES.map(url => new Request(url, { cache: 'reload' }));
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(requests)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) {
    // fuentes de Google: se guardan la primera vez que se usan
    if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname))
      e.respondWith(caches.open(CACHE).then(c => c.match(req).then(r => r || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match(req).then(saved => saved || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if (res.ok) caches.open(CACHE).then(c => c.put(req, res.clone()));
    return res;
  })));
});
