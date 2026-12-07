const APP_VERSION = '2.10.2';
const CACHE = 'bloom-v' + APP_VERSION;
const VOICE_CACHE = 'bloom-voice-assets-v1';
const ASSETS = [
  './',
  './index.html',
  './index5.html',
  './onboarding.js',
  './voice-ui.mjs',
  './voice-services.mjs',
  './manifest.webmanifest',
  './icon.svg',
  './icon-maskable.svg'
];
const VOICE_ASSETS = [
  'cipetpet/cipetpet.min.js',
  'cipetpet/worker.js',
  'cipetpet/antalia-mini-int8.cpet',
  'cipetpet/duyu-small-int8.cpet',
  'cipetpet/ort/ort-wasm-simd-threaded.mjs',
  'cipetpet/ort/ort-wasm-simd-threaded.wasm'
];

async function cacheVoiceAssets(source, requestId) {
  const cache = await caches.open(VOICE_CACHE);
  const total = VOICE_ASSETS.length;
  let completed = 0;
  const report = (type, details = {}) => source?.postMessage({ type, requestId, completed, total, ...details });

  for (const asset of VOICE_ASSETS) {
    const url = new URL(asset, self.registration.scope).href;
    try {
      if (await cache.match(url)) {
        completed++;
        report('BLOOM_VOICE_CACHE_PROGRESS', { asset, loadedBytes: 1, totalBytes: 1, cached: true });
        continue;
      }
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const reader = response.body?.getReader();
      const totalBytes = Number(response.headers.get('Content-Length')) || 0;
      let loadedBytes = 0;
      let lastReport = 0;
      report('BLOOM_VOICE_CACHE_PROGRESS', { asset, loadedBytes, totalBytes });
      const body = reader ? new ReadableStream({
        async pull(controller) {
          try {
            const chunk = await reader.read();
            if (chunk.done) {
              controller.close();
              report('BLOOM_VOICE_CACHE_PROGRESS', { asset, loadedBytes, totalBytes });
              return;
            }
            loadedBytes += chunk.value.byteLength;
            if (loadedBytes - lastReport >= 1024 * 1024) {
              lastReport = loadedBytes;
              report('BLOOM_VOICE_CACHE_PROGRESS', { asset, loadedBytes, totalBytes });
            }
            controller.enqueue(chunk.value);
          } catch (error) {
            controller.error(error);
          }
        },
        cancel(reason) {
          return reader.cancel(reason);
        }
      }) : null;
      await cache.put(url, body
        ? new Response(body, { status: response.status, statusText: response.statusText, headers: response.headers })
        : response);
      completed++;
      report('BLOOM_VOICE_CACHE_PROGRESS', { asset, loadedBytes, totalBytes, completedAsset: true });
    } catch (error) {
      report('BLOOM_VOICE_CACHE_ERROR', { asset, error: error.message || 'İndirme başarısız.' });
      return;
    }
  }
  report('BLOOM_VOICE_CACHE_COMPLETE');
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c =>
      Promise.all(
        ASSETS.map(url =>
          fetch(url, { cache: 'no-store' })
            .then(res => (res && res.ok ? c.put(url, res) : null))
            .catch(() => {})
        )
      )
    )
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== VOICE_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
      .then(clients => {
        clients.forEach(client => {
          client.postMessage({ type: 'BLOOM_SW_UPDATED', version: APP_VERSION });
        });
      })
  );
});

self.addEventListener('message', e => {
  const data = e.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'CLEAR_CACHE') {
    e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))));
  } else if (data.type === 'CACHE_VOICE_MODELS' && typeof data.requestId === 'string') {
    e.waitUntil(cacheVoiceAssets(e.source, data.requestId));
  }
});

// Ağ öncelikli (no-store ile tarayıcı HTTP disk önbelleğini atlar); çevrimdışıyken önbellekten sunar.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    const isHtml =
      req.mode === 'navigate' ||
      (req.headers.get('accept') || '').includes('text/html') ||
      url.pathname.endsWith('/') ||
      url.pathname.endsWith('.html');

    e.respondWith(
      fetch(req.url, { cache: 'no-store' })
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            const cacheName = url.pathname.includes('/cipetpet/') ? VOICE_CACHE : CACHE;
            caches.open(cacheName).then(c => {
              c.put(req, copy.clone()).catch(() => {});
              if (isHtml) {
                c.put('./index5.html', copy.clone()).catch(() => {});
                c.put('./index.html', copy.clone()).catch(() => {});
                c.put('./', copy).catch(() => {});
              }
            });
          }
          return res;
        })
        .catch(() =>
          caches.match(req)
            .then(r => r || (isHtml ? caches.match('./index5.html') : null))
            .then(r => r || (isHtml ? caches.match('./index.html') : null))
            .then(r => r || (isHtml ? caches.match('./') : Response.error()))
        )
    );
    return;
  }

  e.respondWith(
    fetch(req)
      .then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(req).then(r => r || Response.error()))
  );
});
