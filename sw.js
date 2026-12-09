/* بدّل: يحفظ التطبيق وأدوات التحويل على الجهاز حتى يعمل بدون إنترنت.
   الصفحة نفسها: من الشبكة أولًا (لتصل التحديثات)، ومن الجهاز إذا انقطع الاتصال.
   الأدوات والخط: من الجهاز أولًا، لأن روابطها ثابتة بالإصدار ولا تتغير. */
const APP = 'baddel-app-v1', LIB = 'baddel-libs-v1';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon.svg'];
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/', JS = 'https://cdn.jsdelivr.net/npm/';
const LIBS = [
  CDN + 'pdf.js/3.11.174/pdf.min.js', CDN + 'pdf.js/3.11.174/pdf.worker.min.js',
  CDN + 'pdf-lib/1.17.1/pdf-lib.min.js',
  CDN + 'xlsx/0.18.5/xlsx.full.min.js',
  JS + 'mammoth@1.6.0/mammoth.browser.min.js',
  CDN + 'jszip/3.10.1/jszip.min.js',
  CDN + 'html2pdf.js/0.10.1/html2pdf.bundle.min.js',
  CDN + 'marked/4.3.0/marked.min.js',
  JS + 'heic2any@0.0.4/dist/heic2any.min.js'
];
const CACHED_HOSTS = /^(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== APP && k !== LIB) await caches.delete(k);
    await self.clients.claim();
    /* تحميل كل الأدوات مرة واحدة في الخلفية، حتى ما لم يُستخدم بعد */
    const c = await caches.open(LIB);
    await Promise.all(LIBS.map(async u => {
      if (await c.match(u)) return;
      try { const r = await fetch(u, { mode: 'cors' }); if (r.ok) await c.put(u, r); } catch (_) {}
    }));
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'status') e.waitUntil((async () => {
    const c = await caches.open(LIB);
    let n = 0; for (const u of LIBS) if (await c.match(u)) n++;
    e.source.postMessage({ type: 'status', ready: n, total: LIBS.length });
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);

  if (r.mode === 'navigate' || u.origin === location.origin) {
    const key = r.mode === 'navigate' ? 'index.html' : r;
    e.respondWith((async () => {
      const c = await caches.open(APP);
      const net = fetch(r).then(res => { if (res.ok) c.put(key, res.clone()); return res; });
      e.waitUntil(net.catch(() => {}));
      const hit = await c.match(key, { ignoreSearch: true });
      if (!hit) return net.catch(async () => (await c.match('index.html')) || Response.error());
      /* الشبكة أولًا، لكن لا ننتظر أكثر من 3 ثوانٍ إذا كان الاتصال بطيئًا */
      return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(() => ok(hit), 3000))]);
    })());
    return;
  }

  if (CACHED_HOSTS.test(u.hostname)) {
    e.respondWith((async () => {
      const c = await caches.open(LIB), hit = await c.match(r.url);
      if (hit) return hit;
      const res = await fetch(r);
      if (res.ok || res.type === 'opaque') c.put(r.url, res.clone());
      return res;
    })());
  }
});
