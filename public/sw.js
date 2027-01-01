const CACHE_NAME = 'vanguard-assets-v1';
const CACHE_PREFIX = 'vanguard-assets-';
const BYPASS_HEADER = 'x-vanguard-bypass-cache';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isDevModuleRequest(url) {
  return (
    url.pathname.startsWith('/@') ||
    url.pathname.includes('/node_modules/') ||
    url.pathname.startsWith('/src/') ||
    url.searchParams.has('t') ||
    url.searchParams.has('v')
  );
}

function shouldBypassCache(request, url) {
  if (url.pathname.endsWith('/asset-manifest.json') || url.pathname === '/asset-manifest.json') {
    return true;
  }
  if (url.pathname.endsWith('/sw.js') || url.pathname === '/sw.js') {
    return true;
  }
  if (request.headers.get(BYPASS_HEADER) === '1') {
    return true;
  }
  if (request.cache === 'no-store' || request.cache === 'reload') {
    return true;
  }
  return false;
}

async function buildRangeResponse(cachedResponse, rangeHeader) {
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  if (!match) return cachedResponse;
  const buf = await cachedResponse.arrayBuffer();
  const total = buf.byteLength;
  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
  if (Number.isNaN(start) || start >= total || end < start) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` },
    });
  }
  const sliced = buf.slice(start, end + 1);
  const headers = new Headers(cachedResponse.headers);
  headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
  headers.set('Content-Length', String(sliced.byteLength));
  headers.set('Accept-Ranges', 'bytes');
  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers,
  });
}

async function handleNavigate(request) {
  const cache = await caches.open(CACHE_NAME);
  const indexUrl = new URL('index.html', self.registration.scope).href;
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      cache.put(indexUrl, networkResponse.clone()).catch(() => {});
    }
    return networkResponse;
  } catch {
    const cached = (await cache.match(request)) || (await cache.match(indexUrl));
    if (cached) return cached;
    throw new Error('Offline and no cached index.html available');
  }
}

async function handleAssetRequest(request) {
  const cache = await caches.open(CACHE_NAME);
  const rangeHeader = request.headers.get('range');
  const cached = await cache.match(request.url, { ignoreVary: true });

  if (cached && cached.ok) {
    if (rangeHeader) {
      return buildRangeResponse(cached, rangeHeader);
    }
    return cached;
  }

  const networkResponse = await fetch(request);
  if (
    networkResponse &&
    networkResponse.ok &&
    networkResponse.status === 200 &&
    networkResponse.type === 'basic'
  ) {
    cache.put(request.url, networkResponse.clone()).catch(() => {});
  }
  return networkResponse;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isDevModuleRequest(url)) return;
  if (shouldBypassCache(request, url)) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigate(request));
    return;
  }

  event.respondWith(handleAssetRequest(request));
});
