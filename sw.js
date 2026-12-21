/* MoniSafe: menyimpan tampilan aplikasi di perangkat supaya bisa dibuka tanpa jaringan.
   Data inspeksi tidak lewat sini; aplikasi mengirimnya langsung ke Google. */
var VERSI = 'monisafe-28614a2987';
var ISI = ['./', 'link.js', 'manifest.webmanifest', 'logo-32.png', 'logo-192.png', 'logo-512.png', 'logo-penuh-512.png', 'logo-apple-180.png', 'favicon.ico', 'pdf.min.js', 'pdf.worker.min.js'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(ISI.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('monisafe-') === 0 && n !== VERSI; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url), dasar = new URL('./', self.location).href;
  if (r.method !== 'GET' || u.origin !== self.location.origin || u.href.indexOf(dasar) !== 0) return;
  if (r.mode === 'navigate') { if (u.pathname !== new URL(dasar).pathname && !/\/index\.html$/.test(u.pathname)) return; return e.respondWith(caches.match(dasar).then(function (h) { return h || fetch(r); })); }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (h) { return h || fetch(r); }));
});
