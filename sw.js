/* © 2026 عبدالعزيز مفرح محمد عسيري — مشروع تواصل. جميع الحقوق محفوظة. */
/* تواصل: يخلي التطبيق يشتغل بدون إنترنت بعد أول فتح */
const VERSION = "tawasul-v5";
const CORE = ["./", "./index.html", "./privacy.html", "./assistant.js", "./manifest.json", "./icon-192.png", "./icon-512.png",
  "./icon-maskable-512.png", "./apple-touch-icon.png", "./tawasul_cover.jpg", "./samples.json", "./results.json"];
const CDN = ["cdn.jsdelivr.net", "storage.googleapis.com", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(CORE.map(u =>
    fetch(u, { cache: "no-store" }).then(r => r.ok && c.put(u, r)).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.endsWith(".mp4")) return;                     // الفيديو يجي من الشبكة مباشرة
  if (url.origin === location.origin) {                           // ملفات الموقع: الأحدث أولًا، والمحفوظ عند انقطاع النت
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("./index.html"))));
    return;
  }
  if (CDN.includes(url.hostname)) {                               // ملفات التعرف على اليد والخط: تنحفظ أول مرة
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
