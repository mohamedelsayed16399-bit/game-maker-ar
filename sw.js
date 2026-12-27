// مسودة service worker محلية — أُنشئت في تحضير الدفعة السادسة 2026-11-30 بنفس قالب المسودات المعتمدة (لم تُختبر بالتشغيل)
// المشروع: game-maker-ar | الكاش: game-maker-ar-main-v3 | CORE من لقطة المصدر الحقيقي (sources/game-maker-ar/) فقط
const CACHE = 'game-maker-ar-main-v9-b107e1b0';
const PREFIX = 'game-maker-ar-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ['./', './index.html', './README.md'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : new Response('offline', { status: 504, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))))
  );
});
// network-first: الشبكة الأول، والكاش fallback لما النت يقع (2026-12-11)
