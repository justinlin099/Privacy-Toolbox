const CACHE = "privacy-toolbox-v2";
const IS_LOCAL_DEVELOPMENT = new Set(["localhost", "127.0.0.1", "[::1]"]).has(self.location.hostname);

self.addEventListener("install", (event) => {
  if (IS_LOCAL_DEVELOPMENT) {
    event.waitUntil(self.skipWaiting());
    return;
  }
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(["/", "/en/", "/icon.svg"])));
});

self.addEventListener("activate", (event) => {
  if (IS_LOCAL_DEVELOPMENT) {
    event.waitUntil(
      Promise.all([
        self.registration.unregister(),
        caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("privacy-toolbox-")).map((key) => caches.delete(key)))),
      ]),
    );
    return;
  }
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (IS_LOCAL_DEVELOPMENT || event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(event.request, copy)));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((match) => match || caches.match("/"))),
  );
});
