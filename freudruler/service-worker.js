const CACHE_NAME = "freud-ruler-v1";

const ASSETS = [
  "./",
  "index.html",
  "manifest.json",
  "icon-192.png"
];

// ----------------------
// CÀI ĐẶT SERVICE WORKER
// ----------------------
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// ----------------------
// KÍCH HOẠT SERVICE WORKER
// ----------------------
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// ----------------------
// CƠ CHẾ CACHE-ƯU-TIÊN
// ----------------------
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      // Nếu tìm thấy trong cache → dùng offline
      if (cached) return cached;

      // Nếu không → tải online (khi có mạng)
      return fetch(event.request)
        .then(response => {
          return response;
        })
        .catch(() => {
          // fallback khi offline và resource không tồn tại
          return caches.match("index.html");
        });
    })
  );
});
