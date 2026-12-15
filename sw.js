self.addEventListener("install", function(e) {
  self.skipWaiting();
});

self.addEventListener("fetch", function(e) {
  // تمرير الطلبات مباشرة لضمان تحديث البيانات اللحظي من جوجل شيت
});
