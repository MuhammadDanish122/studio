/* Studio service worker. Cache-free on purpose: it stores nothing (no Cache API, no IndexedDB),
   so every page loads fresh from the network and all agent state stays in page memory only.
   It exists so browsers can offer "Add to home screen". */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* pass through to the network; nothing is cached */ });
