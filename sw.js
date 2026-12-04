// Quản lý ATA – lưu khung trang (không lưu dữ liệu app) để mở lại hiện ngay
var BAN = 'ata-khung-v1';
var TEP = ['/', '/congviec/', '/khaosat/', '/manifest.webmanifest'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(BAN).then(function (c) { return c.addAll(TEP); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== BAN; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Chỉ xử lý tệp của chính trang này; app Google (script.google.com) luôn đi thẳng mạng
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  // Dùng bản đã lưu ngay, đồng thời tải bản mới về cho lần sau
  e.respondWith(caches.open(BAN).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (cu) {
      var moi = fetch(e.request).then(function (r) { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(function () { return cu; });
      return cu || moi;
    });
  }));
});
