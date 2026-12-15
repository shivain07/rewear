/* ReWear install-only service worker — network pass-through, no offline cache. */
const SW_VERSION = "rewear-install-v1";

self.addEventListener("install", (event) => {
    self.skipWaiting();
    event.waitUntil(Promise.resolve());
});

self.addEventListener("activate", (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") {
        return;
    }
    event.respondWith(fetch(event.request));
});