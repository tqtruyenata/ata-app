// App cũ đã chuyển sang https://quanly.tuvanthueata.vn (15/12/2026).
// Bản này xóa khung trang đã lưu trên máy, tự gỡ bỏ và tải lại trang để điện thoại đã cài app cũ chuyển ngay sang app mới.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys()
    .then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll({ type: 'window' }); })
    .then(function (cs) { cs.forEach(function (c) { c.navigate(c.url); }); }));
});
