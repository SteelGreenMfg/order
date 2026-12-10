/* Steel Green Order Builder: keeps the app working with weak or no signal.
   When you post new prices, change VERSION so phones pick up the update. */
var VERSION = "sg-order-2026.12.10b";
var FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/favicon-32.png"];
self.addEventListener("install", function (e) { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
/* Always try the internet first so price updates show up right away; fall back to the saved copy offline. */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var copy = r.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copy); }); return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match("./index.html"); }); }));
});
