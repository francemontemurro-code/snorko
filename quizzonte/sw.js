const V = "quizzonte-1", FILE = ["./", "index.html", "three.min.js", "domande.js", "scena.js", "gioco.js", "lilita.woff2", "nunito700.woff2", "nunito900.woff2", "app.webmanifest", "icona-180.png", "icona-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("quizzonte-") && k != V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method == "GET") e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch:true })).then(r => r || fetch(e.request))) });
