/*
 * LORE's service worker: what lets the site open like an app and play saved
 * stories with no connection.
 *
 *  - Pages: network first, so the site is always current; the last copy of
 *    each page is kept and shown when there is no connection.
 *  - Scripts, styles, fonts, images: kept after first use.
 *  - Saved stories (the page, its soundtrack and its pictures) live in their
 *    own cache, written by the page (src/lib/offline.ts), and are only removed
 *    when the listener removes them. Soundtracks are served from it with
 *    byte ranges, which phones need to play and seek audio.
 *
 * Bump VERSION when the offline page or the precached files change.
 */
const VERSION = "v3";
const SHELL = `lore-shell-${VERSION}`;
const PAGES = "lore-pages";
// Versioned, so pictures that change in place (a re-made thumbnail) are fetched again after an update.
const ASSETS = `lore-assets-${VERSION}`;
const SAVED = "lore-saved";
const KEEP = [SHELL, PAGES, ASSETS, SAVED];

const PRECACHE = ["/offline", "/saved", "/app/icon-192.png", "/app/icon-512.png"];
const MAX_PAGES = 80;
const MAX_ASSETS = 400;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((c) => c.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith("lore-") && !KEEP.includes(name)) await caches.delete(name);
      }
      if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
      await self.clients.claim();
    })(),
  );
});

/* The page tells the worker which files it already loaded before the worker was in charge. */
self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "warm" && Array.isArray(data.urls)) {
    event.waitUntil(warm(data.urls));
  }
});

async function warm(urls) {
  const cache = await caches.open(ASSETS);
  await Promise.all(
    urls.map(async (u) => {
      try {
        const url = new URL(u, self.location.origin);
        if (url.origin !== self.location.origin || !isAsset(url)) return;
        if (await cache.match(url.href)) return;
        const res = await fetch(url.href, { credentials: "same-origin" });
        if (res.ok) await cache.put(url.href, res);
      } catch {}
    }),
  );
  await trim(ASSETS, MAX_ASSETS);
}

function isAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    /\.(?:png|jpe?g|webp|avif|gif|svg|ico|woff2?)$/i.test(url.pathname)
  );
}

function isAudio(url) {
  return /\.(?:m4a|mp3|aac|ogg|opus|wav)$/i.test(url.pathname) || url.pathname.endsWith(".audio.mp4");
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // A saved soundtrack, wherever it is hosted.
  if (isAudio(url)) {
    event.respondWith(savedAudio(req));
    return;
  }

  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(page(event));
    return;
  }

  // Next.js page data for in-app navigation: leave it to the network. If it
  // fails, Next.js falls back to a full page load, which the worker answers.
  if (req.headers.get("RSC") || url.searchParams.has("_rsc")) return;

  if (isAsset(url)) {
    event.respondWith(asset(event, url));
  }
});

async function page(event) {
  const req = event.request;
  const url = new URL(req.url);
  const key = url.origin + url.pathname;
  try {
    const res = (await event.preloadResponse) || (await fetch(req));
    if (res.ok && res.type === "basic") {
      const copy = res.clone();
      event.waitUntil(
        (async () => {
          const pages = await caches.open(PAGES);
          await pages.put(key, copy.clone());
          await trim(PAGES, MAX_PAGES);
          // Keep a saved story's page as fresh as the last visit.
          const saved = await caches.open(SAVED);
          if (await saved.match(key)) await saved.put(key, copy);
        })(),
      );
    }
    return res;
  } catch (err) {
    const hit =
      (await caches.match(key, { cacheName: SAVED })) ||
      (await caches.match(key, { cacheName: PAGES })) ||
      (await caches.match(key, { ignoreSearch: true })) ||
      (await caches.match("/offline", { cacheName: SHELL }));
    if (hit) return hit;
    throw err;
  }
}

async function asset(event, url) {
  const cache = await caches.open(ASSETS);
  const hit = (await cache.match(url.href)) || (await caches.match(url.href, { cacheName: SAVED })) || (await caches.match(url.href, { cacheName: SHELL }));
  // Build files never change under the same name; pictures might, so refresh those quietly.
  const immutable = url.pathname.startsWith("/_next/static/");
  const refresh = fetch(event.request)
    .then(async (res) => {
      if (res.ok && res.type === "basic") {
        await cache.put(url.href, res.clone());
        await trim(ASSETS, MAX_ASSETS);
      }
      return res;
    })
    .catch(() => undefined);
  if (hit) {
    if (!immutable) event.waitUntil(refresh);
    return hit;
  }
  const res = await refresh;
  return res || Response.error();
}

/* Plays a saved soundtrack from the device, honouring byte ranges; anything else goes to the network. */
async function savedAudio(req) {
  const url = new URL(req.url);
  const hit = await caches.match(url.origin + url.pathname, { cacheName: SAVED });
  if (!hit) return fetch(req);

  const blob = await hit.blob();
  const type = hit.headers.get("Content-Type") || "audio/mp4";
  const size = blob.size;
  const range = req.headers.get("Range");
  const m = range && /bytes=(\d*)-(\d*)/.exec(range);
  if (!m) {
    return new Response(blob, {
      status: 200,
      headers: { "Content-Type": type, "Content-Length": String(size), "Accept-Ranges": "bytes" },
    });
  }
  let start = m[1] === "" ? NaN : Number(m[1]);
  let end = m[2] === "" ? size - 1 : Number(m[2]);
  if (Number.isNaN(start)) {
    // "bytes=-500": the last 500 bytes.
    start = Math.max(0, size - end);
    end = size - 1;
  }
  end = Math.min(end, size - 1);
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": type,
      "Content-Length": String(end - start + 1),
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Accept-Ranges": "bytes",
    },
  });
}

async function trim(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}
