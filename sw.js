// Keeps a copy of the site so it opens without internet. Online, the newest version is always used first
const C = 'arrow-v1';
const SAVE_API = /^\/api\/(feed|free|roblox|steam|robloxfree|epic|deals|jobs|tracker|movies|words)$/;
async function keep(cache, req, res) {
  if (!res.ok) return;
  // a redirected answer can't be shown again as a page, so store a plain copy
  if (res.redirected) res = new Response(await res.blob(), { status: res.status, headers: res.headers });
  await cache.put(req, res);
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(C);
  const page = await fetch('/', { cache: 'reload' });
  const html = await page.clone().text();
  await keep(cache, '/', page);
  const files = [...html.matchAll(/<script[^>]+src="(\/[^"]+)"/g)].map(m => m[1]);
  const game = html.match(/\/game\.html\?v=\d+/) || [];
  await Promise.all([...files, ...game, '/manifest.webmanifest', '/icon-192.png'].map(u => fetch(u).then(r => keep(cache, u, r)).catch(() => {})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || req.headers.has('authorization') || req.headers.has('range')) return;
  if (url.pathname.startsWith('/api/') && !SAVE_API.test(url.pathname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(C);
    try {
      const res = await fetch(req);
      e.waitUntil(keep(cache, req, res.clone()).catch(() => {}));
      return res;
    } catch (err) {
      const old = await cache.match(req) || (req.mode === 'navigate' && url.pathname === '/' && await cache.match('/'));
      if (old) return old;
      throw err;
    }
  })());
});
