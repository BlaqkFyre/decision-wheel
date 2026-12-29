// Decision Wheel offline support.
// The app page and its data files (data/*.js) are fetched fresh whenever you're online (so you always get the latest version),
// and the last copies are kept so the app still opens with no internet.
const CACHE = "decision-wheel-v6";
const DATA = ["./data/topics.js", "./data/people.js", "./data/research.js", "./data/reading.js", "./data/churches.js", "./data/scholars.js", "./data/newpeople.js", "./data/lookup.js"];
const FILES = ["./", "./index.html", "./manifest.webmanifest?v=2", "./icon.svg?v=2", "./icon-192.png?v=2", "./icon-512.png?v=2", "./apple-touch-icon.png?v=2", ...DATA];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// network first (skipping the browser's short-term cache), falling back to the saved copy when offline.
// Saved under the address without "?v=", so an offline copy is found whatever version number the page asks for.
function fresh(req, key) {
  return fetch(req, { cache: "no-cache" }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return res;
  }).catch(() => caches.match(key));
}
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return; // only this site's own files
  const page = /\/(survey|newperson)\.html$/.exec(url.pathname); // other pages keep their own offline copy, so they never replace the app's
  if (page) { e.respondWith(fresh(req, "./" + page[1] + ".html")); return; }
  if (req.mode === "navigate" || url.pathname.endsWith("/index.html")) { e.respondWith(fresh(req, "./index.html")); return; }
  if (/\/data\/[a-z]+\.js$/.test(url.pathname)) { e.respondWith(fresh(req, "./data/" + url.pathname.split("/").pop())); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
