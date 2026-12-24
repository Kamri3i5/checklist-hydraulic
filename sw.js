const CACHE = "checklist-v2-6";
const FILES = ["./", "./index.html", "./app.js", "./data.js", "./style.css", "./manifest.json", "./icon-192.png", "./icon-512.png", "./config.js", "./vendor/pdfmake.min.js", "./vendor/vfs_fonts.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// network first, cache as offline fallback — so updates show up right away
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
