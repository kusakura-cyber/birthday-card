// オフラインでも開けるようにするための仕組み。写真やフレームはここを通りません。
const V = 'bdcard-v3';
const CORE = ['./', './index.html', './prompt.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // いつもサーバーに新しい版があるか確かめる（古い版がしばらく残らないように）
    // ページごとに別々にしまう（プロンプトのページを開いても、アプリ本体がおきかわらないように）
    const u = new URL(r.url); u.search = ''; u.hash = '';
    const key = u.pathname.endsWith('/') ? new URL('./index.html', location).href : u.href;
    e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' })
      .then(res => { if (res.redirected || !res.ok) return fetch(r); const cp = res.clone(); caches.open(V).then(c => c.put(key, cp)); return res; })
      .catch(() => fetch(r)).catch(() => caches.match(key).then(m => m || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
    return res;
  })));
});
