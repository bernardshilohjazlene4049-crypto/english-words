// WordSteps & Grammar V4.0 Offline Service Worker (sw.js)
// 严格区分 HTML / JSON / JS / CSS 回退策略：严禁将 HTML 页面作为 JSON 或 JS 请求的离线回退响应！
const CACHE_VERSION = "wordsteps-static-v4.0.0";

const CORE_SHELL_ASSETS = [
  "./grammar.html",
  "./grammar.css?v=4.0.0",
  "./grammar-anime.min.js?v=4.0.0",
  "./grammar-meta.js?v=4.0.0",
  "./grammar-app.js?v=4.0.0",
  "./grammar-mod-0.js?v=4.0.0",
  "./grammar-mod-1.js?v=4.0.0",
  "./grammar-mod-2.js?v=4.0.0",
  "./grammar-mod-3.js?v=4.0.0",
  "./grammar-mod-4.js?v=4.0.0",
  "./grammar-mod-5.js?v=4.0.0",
  "./grammar-labs.js?v=4.0.0",
  "./grammar-drills.js?v=4.0.0"
];

const FULL_OFFLINE_PACK = [
  ...CORE_SHELL_ASSETS,
  "./index.html",
  "./daily-words.json",
  "./grammar-bank-1.js?v=4.0.0",
  "./grammar-bank-2.js?v=4.0.0",
  "./grammar-bank-3.js?v=4.0.0",
  "./grammar-bank-4.js?v=4.0.0",
  "./grammar-bank-5.js?v=4.0.0",
  "./vocab-dict.js?v=4.0.0"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(cache => cache.addAll(CORE_SHELL_ASSETS)).catch(() => {})
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith("wordsteps-static-") && k !== CACHE_VERSION).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", event => {
  const data = event.data || {};
  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }
  if (data.type === "DOWNLOAD_OFFLINE_PACK") {
    const urls = Array.isArray(data.urls) && data.urls.length ? data.urls : FULL_OFFLINE_PACK;
    const port = event.ports && event.ports[0];
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE_VERSION);
      let done = 0;
      const failed = [];
      for (const u of urls) {
        try {
          const req = new Request(u, { cache: "reload" });
          const res = await fetch(req);
          if (!res.ok) throw new Error("HTTP " + res.status);
          await cache.put(u, res.clone());
          done++;
          if (port) port.postMessage({ type: "PROGRESS", done, total: urls.length, url: u });
        } catch (err) {
          failed.push({ url: u, error: String(err && err.message || err) });
        }
      }
      if (port) port.postMessage({ type: "COMPLETE", done, total: urls.length, failed, cacheVersion: CACHE_VERSION });
    })());
  }
});

function classifyRequestKind(req, url) {
  const path = url.pathname.toLowerCase();
  const accept = (req.headers.get("accept") || "").toLowerCase();
  if (path.endsWith(".json") || accept.includes("application/json")) return "json";
  if (path.endsWith(".js") || path.endsWith(".mjs")) return "script";
  if (path.endsWith(".css")) return "style";
  if (req.mode === "navigate" || path.endsWith(".html") || path.endsWith("/")) return "html";
  return "asset";
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const kind = classifyRequestKind(req, url);

  // 1. JSON data requests: Network-first -> exact JSON cache -> strict 503 JSON error (NEVER return HTML!)
  if (kind === "json") {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok && (res.headers.get("content-type") || "").includes("json")) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then(cached => {
            if (cached) return cached;
            return new Response(
              JSON.stringify({ ok: false, offline: true, error: "OFFLINE_JSON_UNAVAILABLE", path: url.pathname }),
              { status: 503, statusText: "Service Unavailable (Offline JSON)", headers: { "Content-Type": "application/json; charset=utf-8" } }
            );
          })
        )
    );
    return;
  }

  // 2. HTML navigation requests: Network-first -> exact HTML cache -> matching app shell fallback
  if (kind === "html") {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then(cached => {
            if (cached) return cached;
            const fallbackDoc = url.pathname.endsWith("grammar.html") ? "./grammar.html" : "./index.html";
            return caches.match(fallbackDoc).then(fb => fb || new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }));
          })
        )
    );
    return;
  }

  // 3. Versioned JS / CSS / static assets: Cache-first -> network populate -> strict typed 503 on miss (NEVER return HTML!)
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => {
          const mime = kind === "script" ? "application/javascript; charset=utf-8" : kind === "style" ? "text/css; charset=utf-8" : "text/plain; charset=utf-8";
          return new Response("", { status: 503, statusText: "Offline Asset Unavailable", headers: { "Content-Type": mime } });
        });
    })
  );
});
