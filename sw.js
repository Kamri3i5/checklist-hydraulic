// Bump CACHE when files change (optional: the app also checks for new files by itself, see app.js "AUTO UPDATE").
const CACHE = "checklist-v2-7";
const FILES = ["./", "./index.html", "./app.js", "./data.js", "./style.css", "./manifest.json", "./icon-192.png", "./icon-512.png", "./config.js", "./vendor/pdfmake.min.js", "./vendor/vfs_fonts.js"];
self.addEventListener("install", e => {
  // cache: "reload" — take fresh copies from the server, not from the browser's HTTP cache
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (always asking the server whether the file changed), cache only as the offline fallback.
// Requests to other sites (the office server) are not touched.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req, { cache: "no-cache" }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true })));
});
