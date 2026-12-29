// Fonctionnement hors ligne : tout le site est gardé à l'installation.
// Les drapeaux viennent du cache ; le reste du réseau d'abord, pour recevoir les mises à jour.
importScripts("data/pays.js");
const CACHE = "drapeaux-2";  // à augmenter si un fichier de drapeaux/ change
const PAGE = ["./", "style.css", "app.js", "reponse.js", "data/pays.js", "data/fiches.js", "manifest.webmanifest", "icones/icone-192.png"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([...PAGE, ...TOUS.map((x) => `drapeaux/${x}.svg`)].map((u) => new Request(u, { cache: "reload" })))));
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("drapeaux-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), garde = await cache.match(e.request, { ignoreSearch: true });
    if (garde && url.pathname.includes("/drapeaux/")) return garde;
    try {
      const r = await fetch(e.request, { cache: "no-cache" });
      if (r.ok) cache.put(e.request, r.clone());
      return r;
    } catch (x) { if (garde) return garde; throw x; }
  })());
});
