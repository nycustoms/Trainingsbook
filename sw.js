// Offline-Speicher: App-Dateien werden beim ersten Öffnen gespeichert.
// Bei jeder Änderung an der App die Versionsnummer erhöhen, damit Handys die neue Version laden.
const CACHE = "trainingsbook-v4";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // fremde Links (z. B. Testheft-PDF) normal laden
  // Netzwerk zuerst (immer aktuell), offline aus dem Speicher
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
