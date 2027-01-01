import { describe, expect, it, vi } from 'vitest';
import {
  ASSET_CACHE_NAME,
  CACHED_MANIFEST_KEY,
  syncAssetCache,
  type AssetManifest,
} from '../assetCache.ts';

class FakeCache {
  readonly store = new Map<string, Response>();

  async match(request: RequestInfo | URL): Promise<Response | undefined> {
    const url = typeof request === 'string' ? request : request instanceof URL ? request.href : request.url;
    const hit = this.store.get(url);
    return hit ? hit.clone() : undefined;
  }

  async put(request: RequestInfo | URL, response: Response): Promise<void> {
    const url = typeof request === 'string' ? request : request instanceof URL ? request.href : request.url;
    this.store.set(url, response.clone());
  }

  async delete(request: RequestInfo | URL): Promise<boolean> {
    const url = typeof request === 'string' ? request : request instanceof URL ? request.href : request.url;
    return this.store.delete(url);
  }

  async keys(): Promise<readonly Request[]> {
    return Array.from(this.store.keys()).map((url) => new Request(url));
  }
}

class FakeCacheStorage {
  readonly caches = new Map<string, FakeCache>();

  async open(name: string): Promise<Cache> {
    let cache = this.caches.get(name);
    if (!cache) {
      cache = new FakeCache();
      this.caches.set(name, cache);
    }
    return cache as unknown as Cache;
  }

  getRaw(name: string): FakeCache | undefined {
    return this.caches.get(name);
  }
}

function makeServer(manifest: AssetManifest, bodies: Record<string, string>) {
  const fetchedUrls: string[] = [];
  const fetchImpl = vi.fn(async (input: RequestInfo | URL): Promise<Response> => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    fetchedUrls.push(url);
    if (url.endsWith('/asset-manifest.json')) {
      return new Response(JSON.stringify(manifest), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const rel = url.replace('https://game.example/vanguard/', '');
    if (rel in bodies) {
      return new Response(bodies[rel], { status: 200 });
    }
    return new Response('Not Found', { status: 404 });
  }) as unknown as typeof fetch;
  return { fetchImpl, fetchedUrls };
}

const BASE_URL = 'https://game.example/vanguard/';

describe('Asset Cache Sync & Repair', () => {
  it('downloads and caches all files on first load, then serves from cache with zero asset fetches on reload', async () => {
    const cacheStorage = new FakeCacheStorage();
    const manifest: AssetManifest = {
      version: 'v1',
      files: {
        'cards/card_back.webp': 'hash-back-1',
        'sounds/trigger.mp3': 'hash-trig-1',
      },
    };
    const server1 = makeServer(manifest, {
      'cards/card_back.webp': 'back-bytes-v1',
      'sounds/trigger.mp3': 'trig-bytes-v1',
    });

    const first = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: server1.fetchImpl,
    });

    expect(first.status).toBe('updated');
    expect(first.updatedCount).toBe(2);
    expect(first.repairedCount).toBe(0);
    expect(first.removedCount).toBe(0);
    expect(first.failedCount).toBe(0);

    // Reload with identical manifest -> only asset-manifest.json should be fetched
    const server2 = makeServer(manifest, {
      'cards/card_back.webp': 'back-bytes-v1',
      'sounds/trigger.mp3': 'trig-bytes-v1',
    });
    const second = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: server2.fetchImpl,
    });

    expect(second.status).toBe('up-to-date');
    expect(second.updatedCount).toBe(0);
    expect(second.repairedCount).toBe(0);
    expect(server2.fetchedUrls).toEqual([`${BASE_URL}asset-manifest.json`]);
  });

  it('updates only changed files, adds new files, and deletes removed files', async () => {
    const cacheStorage = new FakeCacheStorage();
    const v1: AssetManifest = {
      version: 'v1',
      files: {
        'cards/a.png': 'a1',
        'cards/b.png': 'b1',
        'cards/old.png': 'old1',
      },
    };
    const s1 = makeServer(v1, {
      'cards/a.png': 'A-v1',
      'cards/b.png': 'B-v1',
      'cards/old.png': 'OLD-v1',
    });
    await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: s1.fetchImpl,
    });

    const v2: AssetManifest = {
      version: 'v2',
      files: {
        'cards/a.png': 'a1', // unchanged
        'cards/b.png': 'b2', // updated
        'cards/new.png': 'new1', // added
      },
    };
    const s2 = makeServer(v2, {
      'cards/a.png': 'A-v1',
      'cards/b.png': 'B-v2',
      'cards/new.png': 'NEW-v1',
    });
    const res = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: s2.fetchImpl,
    });

    expect(res.status).toBe('updated');
    expect(res.updatedCount).toBe(2);
    expect(res.removedCount).toBe(1);
    expect(s2.fetchedUrls).toContain(`${BASE_URL}cards/b.png`);
    expect(s2.fetchedUrls).toContain(`${BASE_URL}cards/new.png`);
    expect(s2.fetchedUrls).not.toContain(`${BASE_URL}cards/a.png`);

    const raw = cacheStorage.getRaw(ASSET_CACHE_NAME)!;
    expect(raw.store.has(`${BASE_URL}cards/old.png`)).toBe(false);
    expect(await raw.store.get(`${BASE_URL}cards/b.png`)!.text()).toBe('B-v2');
    expect(await raw.store.get(`${BASE_URL}cards/new.png`)!.text()).toBe('NEW-v1');
  });

  it('detects and repairs missing or evicted cache entries even when hashes match', async () => {
    const cacheStorage = new FakeCacheStorage();
    const manifest: AssetManifest = {
      version: 'v1',
      files: {
        'cards/a.png': 'a1',
        'cards/b.png': 'b1',
      },
    };
    const s1 = makeServer(manifest, { 'cards/a.png': 'A', 'cards/b.png': 'B' });
    await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: s1.fetchImpl,
    });

    // Simulate browser evicting cards/b.png while manifest stays intact
    const raw = cacheStorage.getRaw(ASSET_CACHE_NAME)!;
    raw.store.delete(`${BASE_URL}cards/b.png`);

    const s2 = makeServer(manifest, { 'cards/a.png': 'A', 'cards/b.png': 'B-repaired' });
    const res = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: s2.fetchImpl,
    });

    expect(res.status).toBe('updated');
    expect(res.repairedCount).toBe(1);
    expect(res.updatedCount).toBe(0);
    expect(s2.fetchedUrls).toEqual([
      `${BASE_URL}asset-manifest.json`,
      `${BASE_URL}cards/b.png`,
    ]);
    expect(await raw.store.get(`${BASE_URL}cards/b.png`)!.text()).toBe('B-repaired');
  });

  it('retries previously failed files on the next load instead of marking them cached', async () => {
    const cacheStorage = new FakeCacheStorage();
    const manifest: AssetManifest = {
      version: 'v1',
      files: {
        'cards/ok.png': 'ok1',
        'cards/flaky.png': 'flaky1',
      },
    };
    // First load: flaky.png returns 404
    const s1 = makeServer(manifest, { 'cards/ok.png': 'OK' });
    const first = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: s1.fetchImpl,
    });
    expect(first.updatedCount).toBe(1);
    expect(first.failedCount).toBe(1);

    // Second load: flaky.png succeeds; ok.png is NOT re-fetched
    const s2 = makeServer(manifest, { 'cards/ok.png': 'OK', 'cards/flaky.png': 'FLAKY' });
    const second = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: s2.fetchImpl,
    });
    expect(second.updatedCount).toBe(1);
    expect(second.failedCount).toBe(0);
    expect(s2.fetchedUrls).toEqual([
      `${BASE_URL}asset-manifest.json`,
      `${BASE_URL}cards/flaky.png`,
    ]);
  });

  it('recovers cleanly if saved manifest is corrupted or when offline', async () => {
    const cacheStorage = new FakeCacheStorage();
    const raw = (await cacheStorage.open(ASSET_CACHE_NAME)) as unknown as FakeCache;
    await raw.put(
      `${BASE_URL}${CACHED_MANIFEST_KEY}`,
      new Response('not-valid-json{{{', { status: 200 })
    );

    const manifest: AssetManifest = {
      version: 'v1',
      files: { 'cards/a.png': 'a1' },
    };
    const s1 = makeServer(manifest, { 'cards/a.png': 'A' });
    const recovered = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: s1.fetchImpl,
    });
    expect(recovered.status).toBe('updated');
    expect(recovered.updatedCount).toBe(1);

    // Offline load falls back gracefully
    const offlineFetch = vi.fn(async () => {
      throw new Error('Network unreachable');
    }) as unknown as typeof fetch;
    const offlineRes = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: offlineFetch,
    });
    expect(offlineRes.status).toBe('offline');
  });

  it('defers heavy assets matched by deferPredicate to background sync without blocking return', async () => {
    const cacheStorage = new FakeCacheStorage();
    const manifest: AssetManifest = {
      version: 'v1',
      files: {
        'icons/vg_logo.png': 'logo1',
        'sounds/bgm/normal/normal_1.wav': 'bgm1',
        'cards/cutouts/kg_g0_heal.png': 'cutout1',
      },
    };
    const server = makeServer(manifest, {
      'icons/vg_logo.png': 'LOGO',
      'sounds/bgm/normal/normal_1.wav': 'BGM',
      'cards/cutouts/kg_g0_heal.png': 'CUTOUT',
    });

    const res = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: server.fetchImpl,
      deferPredicate: (p) => p.startsWith('sounds/bgm/') || p.startsWith('cards/cutouts/'),
    });

    expect(res.status).toBe('updated');
    expect(res.updatedCount).toBe(1);
    expect(res.deferredCount).toBe(2);

    // Wait a tick for the background sync promise to settle
    await new Promise((r) => setTimeout(r, 20));
    const raw = cacheStorage.getRaw(ASSET_CACHE_NAME)!;
    expect(raw.store.has(`${BASE_URL}icons/vg_logo.png`)).toBe(true);
    expect(raw.store.has(`${BASE_URL}sounds/bgm/normal/normal_1.wav`)).toBe(true);
    expect(raw.store.has(`${BASE_URL}cards/cutouts/kg_g0_heal.png`)).toBe(true);

    // Subsequent reload should be completely up-to-date with zero fetches
    const server2 = makeServer(manifest, {});
    const res2 = await syncAssetCache({
      baseUrl: BASE_URL,
      cacheStorage: cacheStorage as unknown as CacheStorage,
      fetchImpl: server2.fetchImpl,
      deferPredicate: (p) => p.startsWith('sounds/bgm/') || p.startsWith('cards/cutouts/'),
    });
    expect(res2.status).toBe('up-to-date');
    expect(res2.deferredCount).toBe(0);
    expect(server2.fetchedUrls).toEqual([`${BASE_URL}asset-manifest.json`]);
  });
});
