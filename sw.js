// مسودة service worker محلية — أُنشئت في تحضير الدفعة السادسة 2026-11-30 بنفس قالب المسودات المعتمدة (لم تُختبر بالتشغيل)
// المشروع: game-maker-ar | الكاش: game-maker-ar-main-v3 | CORE من لقطة المصدر الحقيقي (sources/game-maker-ar/) فقط
const CACHE = 'game-maker-ar-main-v7';
const PREFIX = 'game-maker-ar-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ['./', './index.html', './README.md'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
