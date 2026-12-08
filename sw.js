// ════════════════════════════════════════════════════
//  PowerApp — Service Worker v3.2 NEON EDITION
//  ✅ Version cache incrémentée → force la mise à jour
//  ✅ JS/CSS en Network First → modifications visibles
//  ✅ Précache robuste (allSettled)
// ════════════════════════════════════════════════════

const APP_VERSION   = 'powerapp-v3-neon-2';
const CACHE_STATIC  = `${APP_VERSION}-static`;
const CACHE_DYNAMIC = `${APP_VERSION}-dynamic`;
const CACHE_IMAGES  = `${APP_VERSION}-images`;

const ALLOWED_CDN = [
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdn.jsdelivr.net',
  'unpkg.com',
  'code.jquery.com',
];

const PRECACHE_URLS = [
  '/powerapp/',
  '/powerapp/index.html',
  '/powerapp/css/style.css',
  '/powerapp/manifest.json',
  '/powerapp/js/muscle-picker.js',
  '/powerapp/muscle-map.html',

  // Icônes
  '/powerapp/assets/icons/icon-powerapp.png',
  '/powerapp/assets/icons/icon-96.png',
  '/powerapp/assets/icons/icon-120.png',
  '/powerapp/assets/icons/icon-144.png',
  '/powerapp/assets/icons/icon-180.png',
  '/powerapp/assets/icons/icon-192.png',
  '/powerapp/assets/icons/icon-192-maskable.png',
  '/powerapp/assets/icons/icon-512.png',
  '/powerapp/assets/icons/icon-512-maskable.png',
  '/powerapp/assets/icons/icon-1024.png',

  // JS
  '/powerapp/js/utils.js',
  '/powerapp/js/i18n.js',
  '/powerapp/js/tracker.js',
  '/powerapp/js/notifications.js',
  '/powerapp/js/programme.js',
  '/powerapp/js/chrono.js',
  '/powerapp/js/gamification.js',
  './js/nutrition-data.js',
  './js/nutrition-recettes.js',
  '/powerapp/js/nutrition.js',
  '/powerapp/js/coach.js',
  '/powerapp/js/predict.js',
  '/powerapp/js/stats.js',
  '/powerapp/js/history.js',
  '/powerapp/js/photos.js',
  '/powerapp/js/defis.js',
  '/powerapp/js/social.js',
  '/powerapp/js/superset.js',
  '/powerapp/js/circuit.js',
  '/powerapp/js/hiit.js',
  '/powerapp/js/calculateur.js',
  '/powerapp/js/export.js',
  '/powerapp/js/share.js',
  '/powerapp/js/offline.js',
  '/powerapp/js/video.js',
  '/powerapp/js/voice.js',
  '/powerapp/js/charts.js',
  '/powerapp/js/recovery.js',
  '/powerapp/js/profil.js',
  '/powerapp/js/custom-exercises.js',
  '/powerapp/js/report.js',
  '/powerapp/js/duo.js',
  '/powerapp/js/music.js',
  '/powerapp/js/widget.js',
  '/powerapp/js/ui-premium.js',
  '/powerapp/js/lava.js',
  '/powerapp/js/themes.js',
  '/powerapp/js/app.js',
];

// ════════════════════════════════════════════════════
//  INSTALL
// ════════════════════════════════════════════════════
self.addEventListener('install', event => {
  console.log(`[SW] 🚀 Install — ${APP_VERSION}`);

  event.waitUntil(
    caches.open(CACHE_STATIC)
      .then(async cache => {
        const results = await Promise.allSettled(
          PRECACHE_URLS.map(url =>
            cache.add(new Request(url, { cache: 'reload' }))
          )
        );

        const failed = results.filter(r => r.status === 'rejected');
        if (failed.length) {
          console.warn(`[SW] ⚠️ ${failed.length} fichier(s) non mis en cache`);
        } else {
          console.log('[SW] ✅ Précache complet');
        }

        return self.skipWaiting();
      })
      .catch(err => console.error('[SW] ❌ Erreur install:', err))
  );
});

// ════════════════════════════════════════════════════
//  ACTIVATE
// ════════════════════════════════════════════════════
self.addEventListener('activate', event => {
  console.log(`[SW] ⚡ Activate — ${APP_VERSION}`);

  event.waitUntil(
    caches.keys()
      .then(keys => {
        const validCaches = [CACHE_STATIC, CACHE_DYNAMIC, CACHE_IMAGES];
        return Promise.all(
          keys
            .filter(key => !validCaches.includes(key))
            .map(key => {
              console.log(`[SW] 🗑️ Suppression ancien cache: ${key}`);
              return caches.delete(key);
            })
        );
      })
      .then(() => self.clients.claim())
  );
});

// ════════════════════════════════════════════════════
//  FETCH
// ════════════════════════════════════════════════════
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET') return;
  if (url.protocol === 'chrome-extension:') return;

  const isLocal = url.hostname === location.hostname &&
                  url.pathname.startsWith('/powerapp/');
  const isCDN   = ALLOWED_CDN.some(cdn => url.hostname.includes(cdn));
  if (!isLocal && !isCDN) return;

  // Images → Cache First
  if (request.destination === 'image') {
    event.respondWith(cacheFirst(request, CACHE_IMAGES));
    return;
  }

  // Fonts CDN → Cache First
  if (url.hostname.includes('fonts.googleapis.com') ||
      url.hostname.includes('fonts.gstatic.com')) {
    event.respondWith(cacheFirst(request, CACHE_STATIC));
    return;
  }

  // ✅ JS/CSS locaux → Network First (modifs visibles immédiatement)
  if (isLocal && (request.destination === 'script' ||
                  request.destination === 'style')) {
    event.respondWith(networkFirst(request, CACHE_STATIC));
    return;
  }

  // JS/CSS CDN → Stale While Revalidate
  if (request.destination === 'script' ||
      request.destination === 'style') {
    event.respondWith(staleWhileRevalidate(request, CACHE_STATIC));
    return;
  }

  // HTML → Network First
  if (request.destination === 'document') {
    event.respondWith(networkFirst(request, CACHE_DYNAMIC));
    return;
  }

  // Default
  event.respondWith(staleWhileRevalidate(request, CACHE_DYNAMIC));
});

// ════════════════════════════════════════════════════
//  STRATÉGIES DE CACHE
// ════════════════════════════════════════════════════
async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    console.warn('[SW] ⚠️ cacheFirst fetch failed:', request.url);
    return request.destination === 'document'
      ? offlineFallback()
      : new Response('', { status: 408, statusText: 'Network timeout' });
  }
}

async function networkFirst(request, cacheName) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || (request.destination === 'document'
      ? offlineFallback()
      : new Response('', { status: 408, statusText: 'Offline' }));
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache  = await caches.open(cacheName);
  const cached = await cache.match(request);

  const fetchPromise = fetch(request)
    .then(response => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => null);

  return cached || fetchPromise;
}

// ════════════════════════════════════════════════════
//  OFFLINE FALLBACK
// ════════════════════════════════════════════════════
function offlineFallback() {
  return new Response(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8"/>
      <meta name="viewport" content="width=device-width,initial-scale=1"/>
      <title>PowerApp — Hors-ligne</title>
      <style>
        * { margin:0; padding:0; box-sizing:border-box; }
        body {
          background: #09092d;
          color: white;
          font-family: -apple-system, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          text-align: center;
          gap: 16px;
          flex-direction: column;
          padding: 24px;
        }
        .icon { font-size: 4rem; }
        h1 {
          font-size: 1.2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #bf61ff, #8bf0bb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        p {
          font-size: .8rem;
          color: rgba(255,255,255,0.4);
          max-width: 260px;
          line-height: 1.6;
        }
        button {
          margin-top: 8px;
          padding: 12px 28px;
          border-radius: 99px;
          border: none;
          background: linear-gradient(135deg, #4b4bf9, #8b3fff);
          color: white;
          font-size: .85rem;
          font-weight: 700;
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <div class="icon">⚡</div>
      <h1>PowerApp — Hors-ligne</h1>
      <p>Vérifie ta connexion internet et réessaie.</p>
      <button onclick="window.location.reload()">🔄 Réessayer</button>
    </body>
    </html>
  `, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}

// ════════════════════════════════════════════════════
//  MESSAGES
// ════════════════════════════════════════════════════
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  if (event.data === 'CLEAR_CACHE') {
    caches.keys().then(keys =>
      Promise.all(keys.map(k => caches.delete(k)))
    ).then(() => {
      event.ports[0]?.postMessage({ status: 'cleared' });
    });
  }
});
