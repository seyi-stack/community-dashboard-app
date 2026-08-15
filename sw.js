/*
 * Caches only the app shell — the launcher, icons and manifest — so the app
 * opens instantly and shows a sensible screen with no signal.
 *
 * The dashboard itself is deliberately NOT cached: it is live data on another
 * origin, and a stale copy of member and event information would be worse than
 * no copy at all.
 */
var CACHE = 'community-shell-v1';
var SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); })
    .then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      return k === CACHE ? null : caches.delete(k);
    }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  // never intercept the dashboard or anything else off this origin
  if (url.origin !== self.location.origin) { return; }
  if (e.request.method !== 'GET') { return; }

  // network first, so a redeployed shell is picked up without a hard refresh
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (hit) {
        return hit || caches.match('./index.html');
      });
    })
  );
});
