export const ASSET_CACHE_NAME = 'vanguard-assets-v1';
export const CACHED_MANIFEST_KEY = '__vanguard_cached_manifest__.json';
const BYPASS_CACHE_HEADER = 'x-vanguard-bypass-cache';

export interface AssetManifest {
  version: string;
  files: Record<string, string>;
}

export interface SyncProgress {
  phase: 'checking' | 'updating' | 'done' | 'offline';
  completed: number;
  total: number;
  updatedCount: number;
  repairedCount: number;
  removedCount: number;
}

export interface SyncAssetCacheResult {
  status: 'updated' | 'up-to-date' | 'offline' | 'unsupported';
  version: string | null;
  totalFiles: number;
  updatedCount: number;
  repairedCount: number;
  removedCount: number;
  failedCount: number;
  deferredCount?: number;
}

export interface SyncAssetCacheOptions {
  onProgress?: (progress: SyncProgress) => void;
  concurrency?: number;
  baseUrl?: string;
  cacheStorage?: CacheStorage;
  fetchImpl?: typeof fetch;
  /**
   * Optional predicate for large/non-critical assets (e.g. battle BGM, hologram cutouts)
   * that should be synced into Cache Storage in the background instead of blocking startup.
   */
  deferPredicate?: (relPath: string) => boolean;
}

function getDefaultBaseUrl(): string {
  if (typeof document !== 'undefined' && document.baseURI) {
    return document.baseURI;
  }
  if (typeof window !== 'undefined' && window.location?.href) {
    return window.location.href;
  }
  return 'http://localhost/';
}

function resolveAssetUrl(relOrAbsUrl: string, baseUrl: string): string {
  return new URL(relOrAbsUrl, baseUrl).href;
}

function isValidManifest(value: unknown): value is AssetManifest {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  if (typeof record.version !== 'string') return false;
  if (!record.files || typeof record.files !== 'object' || Array.isArray(record.files)) {
    return false;
  }
  return true;
}

async function readSavedManifest(
  cache: Cache,
  manifestKeyUrl: string
): Promise<AssetManifest> {
  try {
    const cached = await cache.match(manifestKeyUrl);
    if (!cached || !cached.ok) {
      return { version: '', files: {} };
    }
    const parsed: unknown = await cached.json();
    if (!isValidManifest(parsed)) {
      return { version: '', files: {} };
    }
    return parsed;
  } catch {
    return { version: '', files: {} };
  }
}

async function writeSavedManifest(
  cache: Cache,
  manifestKeyUrl: string,
  manifest: AssetManifest
): Promise<void> {
  try {
    const response = new Response(JSON.stringify(manifest), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
    await cache.put(manifestKeyUrl, response);
  } catch {
    // Ignore storage quota errors so gameplay is never blocked
  }
}

/**
 * Registers the Service Worker so browser requests (images, textures, fonts, HTML)
 * are served from Cache Storage once cached, and requests persistent storage.
 */
export async function registerAssetServiceWorker(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return false;
  }

  try {
    if (navigator.storage && typeof navigator.storage.persist === 'function') {
      void navigator.storage.persist().catch(() => {});
    }
  } catch {
    // Ignore persistence request errors
  }

  try {
    const baseUrl = getDefaultBaseUrl();
    const swUrl = resolveAssetUrl('sw.js', baseUrl);
    const scopeUrl = resolveAssetUrl('./', baseUrl);
    const reg = await navigator.serviceWorker.register(swUrl, { scope: scopeUrl });
    void reg.update().catch(() => {});

    if (navigator.serviceWorker.controller) {
      return true;
    }

    // Give clients.claim() a brief moment on first load without stalling startup
    await new Promise<void>((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        navigator.serviceWorker.removeEventListener('controllerchange', done);
        resolve();
      };
      const timer = window.setTimeout(done, 250);
      navigator.serviceWorker.addEventListener('controllerchange', done, { once: true });
      void navigator.serviceWorker.ready.then(() => {
        if (navigator.serviceWorker.controller) done();
      });
    });

    return Boolean(navigator.serviceWorker.controller);
  } catch {
    return false;
  }
}

/**
 * Checks asset-manifest.json for updates, downloads only new/changed/missing files
 * into browser Cache Storage, repairs any missing cached entries, and removes obsolete files.
 */
export async function syncAssetCache(
  options: SyncAssetCacheOptions = {}
): Promise<SyncAssetCacheResult> {
  const cacheStorage =
    options.cacheStorage ?? (typeof caches !== 'undefined' ? caches : undefined);
  const fetchImpl =
    options.fetchImpl ?? (typeof fetch !== 'undefined' ? fetch.bind(globalThis) : undefined);

  if (!cacheStorage || !fetchImpl) {
    return {
      status: 'unsupported',
      version: null,
      totalFiles: 0,
      updatedCount: 0,
      repairedCount: 0,
      removedCount: 0,
      failedCount: 0,
    };
  }

  const baseUrl = options.baseUrl ?? getDefaultBaseUrl();
  const manifestUrl = resolveAssetUrl('asset-manifest.json', baseUrl);
  const manifestKeyUrl = resolveAssetUrl(CACHED_MANIFEST_KEY, baseUrl);
  const onProgress = options.onProgress;

  onProgress?.({
    phase: 'checking',
    completed: 0,
    total: 0,
    updatedCount: 0,
    repairedCount: 0,
    removedCount: 0,
  });

  let serverManifest: AssetManifest;
  try {
    const res = await fetchImpl(manifestUrl, {
      cache: 'no-store',
      headers: { [BYPASS_CACHE_HEADER]: '1' },
    });
    if (!res.ok) {
      throw new Error(`Manifest HTTP ${res.status}`);
    }
    const parsed: unknown = await res.json();
    if (!isValidManifest(parsed)) {
      throw new Error('Invalid manifest format');
    }
    serverManifest = parsed;
  } catch {
    onProgress?.({
      phase: 'offline',
      completed: 0,
      total: 0,
      updatedCount: 0,
      repairedCount: 0,
      removedCount: 0,
    });
    return {
      status: 'offline',
      version: null,
      totalFiles: 0,
      updatedCount: 0,
      repairedCount: 0,
      removedCount: 0,
      failedCount: 0,
    };
  }

  const cache = await cacheStorage.open(ASSET_CACHE_NAME);
  const [savedManifest, existingRequests] = await Promise.all([
    readSavedManifest(cache, manifestKeyUrl),
    cache.keys().catch(() => [] as readonly Request[]),
  ]);

  const existingUrls = new Set<string>(existingRequests.map((req) => req.url));
  const serverEntries = Object.entries(serverManifest.files);
  const validUrls = new Set<string>([manifestKeyUrl]);
  const nextSavedFiles: Record<string, string> = {};

  interface FetchTask {
    relPath: string;
    fileUrl: string;
    hash: string;
    isRepair: boolean;
  }
  const toFetch: FetchTask[] = [];
  const deferredToFetch: FetchTask[] = [];
  const deferPredicate = options.deferPredicate;

  for (const [relPath, serverHash] of serverEntries) {
    const fileUrl = resolveAssetUrl(relPath, baseUrl);
    validUrls.add(fileUrl);

    const savedHash = savedManifest.files[relPath];
    const hasValidCache = existingUrls.has(fileUrl);

    if (savedHash === serverHash && hasValidCache) {
      nextSavedFiles[relPath] = serverHash;
    } else {
      const task: FetchTask = {
        relPath,
        fileUrl,
        hash: serverHash,
        isRepair: savedHash === serverHash && !hasValidCache,
      };
      if (deferPredicate?.(relPath)) {
        deferredToFetch.push(task);
      } else {
        toFetch.push(task);
      }
    }
  }

  // Delete obsolete files that are no longer in the server manifest
  let removedCount = 0;
  const obsoleteRequests = existingRequests.filter((req) => !validUrls.has(req.url));
  if (obsoleteRequests.length > 0) {
    try {
      const results = await Promise.all(obsoleteRequests.map((req) => cache.delete(req)));
      removedCount = results.filter(Boolean).length;
    } catch {
      // Ignore cache enumeration errors
    }
  }

  // Fast path: everything is already cached and manifest version matches — zero disk writes
  if (
    toFetch.length === 0 &&
    deferredToFetch.length === 0 &&
    removedCount === 0 &&
    savedManifest.version === serverManifest.version
  ) {
    onProgress?.({
      phase: 'done',
      completed: 0,
      total: 0,
      updatedCount: 0,
      repairedCount: 0,
      removedCount: 0,
    });
    return {
      status: 'up-to-date',
      version: serverManifest.version,
      totalFiles: serverEntries.length,
      updatedCount: 0,
      repairedCount: 0,
      removedCount: 0,
      failedCount: 0,
      deferredCount: 0,
    };
  }

  let updatedCount = 0;
  let repairedCount = 0;
  let failedCount = 0;
  let completed = 0;

  if (toFetch.length > 0) {
    onProgress?.({
      phase: 'updating',
      completed: 0,
      total: toFetch.length,
      updatedCount: 0,
      repairedCount: 0,
      removedCount,
    });

    const concurrency = Math.max(1, options.concurrency ?? 8);
    let nextIdx = 0;

    const workers = Array.from(
      { length: Math.min(concurrency, toFetch.length) },
      async () => {
        while (nextIdx < toFetch.length) {
          const task = toFetch[nextIdx++];
          try {
            const res = await fetchImpl(task.fileUrl, {
              cache: 'reload',
              headers: { [BYPASS_CACHE_HEADER]: '1' },
            });
            if (!res.ok) {
              failedCount++;
            } else {
              await cache.put(task.fileUrl, res.clone());
              nextSavedFiles[task.relPath] = task.hash;
              if (task.isRepair) {
                repairedCount++;
              } else {
                updatedCount++;
              }
            }
          } catch {
            failedCount++;
          } finally {
            completed++;
            onProgress?.({
              phase: 'updating',
              completed,
              total: toFetch.length,
              updatedCount,
              repairedCount,
              removedCount,
            });
          }
        }
      }
    );

    await Promise.all(workers);
  }

  const nextManifest: AssetManifest = {
    version:
      failedCount === 0 && deferredToFetch.length === 0 ? serverManifest.version : '',
    files: nextSavedFiles,
  };
  await writeSavedManifest(cache, manifestKeyUrl, nextManifest);

  // Sync deferred heavy assets (e.g. battle BGM WAVs, hologram cutouts) in the background
  // so they never stall startup while still getting persisted to Cache Storage.
  if (deferredToFetch.length > 0) {
    void (async () => {
      let bgFailed = 0;
      let bgIdx = 0;
      const bgConcurrency = 2;
      const bgWorkers = Array.from(
        { length: Math.min(bgConcurrency, deferredToFetch.length) },
        async () => {
          while (bgIdx < deferredToFetch.length) {
            const task = deferredToFetch[bgIdx++];
            try {
              const res = await fetchImpl(task.fileUrl, {
                cache: 'reload',
                headers: { [BYPASS_CACHE_HEADER]: '1' },
              });
              if (!res.ok) {
                bgFailed++;
              } else {
                await cache.put(task.fileUrl, res.clone());
                nextSavedFiles[task.relPath] = task.hash;
              }
            } catch {
              bgFailed++;
            }
          }
        }
      );
      await Promise.all(bgWorkers);
      await writeSavedManifest(cache, manifestKeyUrl, {
        version: failedCount === 0 && bgFailed === 0 ? serverManifest.version : '',
        files: nextSavedFiles,
      });
    })();
  }

  const hadChanges = updatedCount > 0 || repairedCount > 0 || removedCount > 0;
  onProgress?.({
    phase: 'done',
    completed: toFetch.length,
    total: toFetch.length,
    updatedCount,
    repairedCount,
    removedCount,
  });

  return {
    status: hadChanges ? 'updated' : 'up-to-date',
    version: serverManifest.version,
    totalFiles: serverEntries.length,
    updatedCount,
    repairedCount,
    removedCount,
    failedCount,
    deferredCount: deferredToFetch.length,
  };
}

/**
 * Fetches an asset from Cache Storage first, falling back to network (and populating cache).
 * Guarantees zero duplicate network fetches for audio/binary assets even before SW takes control.
 */
export async function fetchCachedAsset(url: string): Promise<Response> {
  const baseUrl = getDefaultBaseUrl();
  const fullUrl = resolveAssetUrl(url, baseUrl);

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(ASSET_CACHE_NAME);
      const cached = await cache.match(fullUrl, { ignoreVary: true });
      if (cached && cached.ok) {
        return cached;
      }
      const networkRes = await fetch(fullUrl);
      if (networkRes.ok && networkRes.status === 200) {
        void cache.put(fullUrl, networkRes.clone()).catch(() => {});
      }
      return networkRes;
    } catch {
      // Fall through to plain fetch
    }
  }

  return fetch(fullUrl);
}
