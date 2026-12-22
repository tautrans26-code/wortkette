// Wortkette – Offline-Betrieb als Web-App (Handy). VERSION bei jeder Veröffentlichung neu setzen.
const VERSION = '21ceb8feeea0';
const CACHE = 'wortkette-' + VERSION;
const DATEIEN = ['./', 'index.html', 'spiel.js', 'daten/tiere.js', 'daten/pflanzen.js', 'daten/laender.js', 'daten/staedte.js', 'daten/fluesse.js', 'daten/geografie.js', 'daten/animals.js', 'daten/plants.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(DATEIEN.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys()
    .then(namen => Promise.all(namen.filter(n => n.startsWith('wortkette-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (VERSION === 'dev') {   // beim Entwickeln: immer frisch vom Server, Cache nur als Notnagel
    ev.respondWith(fetch(req).catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }
  ev.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
