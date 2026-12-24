self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open("karma-tarot-v1").then((cache) =>
      cache.addAll([
        "/Karma-Tarot/",
        "/Karma-Tarot/index.html",
        "/Karma-Tarot/manifest.json"
      ])
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
