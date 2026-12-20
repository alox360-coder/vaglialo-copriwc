// Cache offline per la versione web/PWA (non usato dentro l'app Android).
const C = 'vagliatore-v8';
const FILES = ['./', 'index.html', 'app.js', 'i18n.js', 'esempio.js', 'db.json', 'manifest.webmanifest', 'icon.svg', 'fonts/urbanist-latin-400-normal.woff2', 'fonts/urbanist-latin-500-normal.woff2', 'fonts/urbanist-latin-600-normal.woff2', 'fonts/urbanist-latin-700-normal.woff2', 'fonts/urbanist-latin-800-normal.woff2'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(FILES))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C).map((x) => caches.delete(x))))));
self.addEventListener('fetch', (e) => e.respondWith(
  fetch(e.request).then((r) => { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request))
));
