// Offline support: static assets cache-first, pages network-first (with a timeout so
// slow connections fall back to the cached copy), branded offline page as last resort.
const VERSION = "v1";
const STATIC = `static-${VERSION}`;
const PAGES = `pages-${VERSION}`;
const OFFLINE = "/offline.html";
const PAGE_TIMEOUT = 4000;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(STATIC)
      .then((c) => c.addAll([OFFLINE, "/manifest.webmanifest"]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => ![STATIC, PAGES].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const timeout = (p, ms) =>
  new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error("timeout")), ms);
    p.then((v) => (clearTimeout(t), res(v)), (err) => (clearTimeout(t), rej(err)));
  });

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // page navigations: network first, cached copy if slow/offline, then offline page
  if (req.mode === "navigate") {
    e.respondWith(
      timeout(fetch(req), PAGE_TIMEOUT)
        .then((res) => {
          const copy = res.clone();
          caches.open(PAGES).then((c) => c.put(req, copy));
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match("/")) || (await caches.match(OFFLINE)))
    );
    return;
  }

  // hashed build files, fonts, images, icons: cache first
  if (/^\/(_next\/static|icon|opengraph-image|.*\.(?:woff2?|png|jpg|svg|ico|pdf|webmanifest))/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(STATIC).then((c) => c.put(req, copy));
            }
            return res;
          })
      )
    );
  }
});
