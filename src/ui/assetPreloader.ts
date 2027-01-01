import { CARD_REGISTRY } from '../cards/starterDecks.ts';
import {
  GRADE_HEX_ICON_URLS,
  seedCardImageCache,
  TRIGGER_ICON_URLS,
} from '../renderer3d/cardTexture.ts';
import { registerAssetServiceWorker, syncAssetCache } from './assetCache.ts';
import { CLAN_ICON_URLS } from './deckBuilder.ts';
import {
  ALL_SFX_URLS,
  LOBBY_BGM_URL,
  preloadBattleMusic,
  preloadBgmAsset,
  preloadSfxAsset,
} from './sound.ts';

const STATIC_IMAGE_URLS = [
  'icons/vg_logo.png',
  'icons/trigger_critical.png',
  'icons/trigger_draw.png',
  'icons/trigger_heal.png',
  'icons/trigger_stand.png',
  'cards/card_back.webp',
  'mat/vc_circle_rune.png',
  'mat/rg_circle_rune.png',
  'mat/vc_circle.jpg',
  'mat/rg_circle.jpg',
  'mat/damage_zone.jpg',
  'mat/deck_zone.jpg',
  'mat/drop_zone.jpg',
  'mat/trigger_zone.png',
  'icons/vg/boost.png',
  'icons/vg/ctrigger.png',
  'icons/vg/dtrigger.png',
  'icons/vg/htrigger.png',
  'icons/vg/strigger.png',
  'icons/vg/intercept.png',
  'icons/vg/twindrive.png',
  'icons/vg/tridrive.png',
  'icons/vg/shield.png',
  'icons/vg/spshield.png',
  'icons/vg/DEflag.jpg',
  'icons/vg/USflag.jpg',
  'icons/symbols/act.png',
  'icons/symbols/auto.png',
  'icons/symbols/cont.png',
  'icons/symbols/vanguard.png',
  'icons/symbols/rearguard.png',
  'icons/symbols/guardian.png',
  'icons/symbols/counterblast.png',
  'icons/symbols/countercharge.png',
  'icons/symbols/soulblast.png',
  'icons/symbols/soulcharge.png',
  'icons/symbols/twindrive.png',
  'icons/symbols/boost.png',
  'icons/symbols/intercept.png',
  'icons/symbols/crittrigger.png',
  'icons/symbols/drawtrigger.png',
  'icons/symbols/healtrigger.png',
  'icons/symbols/standtrigger.png',
  'icons/symbols/critical.png',
  'icons/symbols/draw.png',
  'icons/symbols/heal.png',
  'icons/symbols/stand.png',
  'icons/symbols/rest.png',
  'icons/symbols/power.png',
  'icons/symbols/shield.png',
  'icons/symbols/lb4.png',
  'icons/symbols/lb5.png',
  'icons/symbols/_onceperturn.png',
] as const;

const FONT_PRELOAD_SPECS = [
  '400 16px VeraHumana',
  '700 16px VeraHumana',
  'italic 400 16px VeraHumana',
  'italic 700 16px VeraHumana',
  '900 48px VGImpact',
] as const;

// Retain loaded Image objects in memory so textures & DOM <img> render instantly
const decodedImages = new Map<string, HTMLImageElement>();
let backgroundWarmupStarted = false;

function isDeferredCacheAsset(relPath: string): boolean {
  return relPath.startsWith('sounds/bgm/') || relPath.startsWith('cards/cutouts/');
}

function collectCriticalImageUrls(): string[] {
  const urls = new Set<string>(STATIC_IMAGE_URLS);

  for (const url of Object.values(GRADE_HEX_ICON_URLS)) {
    if (url) urls.add(url);
  }
  for (const url of Object.values(TRIGGER_ICON_URLS)) {
    if (url) urls.add(url);
  }
  for (const url of Object.values(CLAN_ICON_URLS)) {
    if (url) urls.add(url);
  }

  return Array.from(urls);
}

function collectCardArtUrls(): string[] {
  const urls = new Set<string>();
  for (const def of Object.values(CARD_REGISTRY)) {
    if (def.imageUrl) urls.add(def.imageUrl);
  }
  return Array.from(urls);
}

function loadSingleImage(url: string, forceDecode = true): Promise<void> {
  if (decodedImages.has(url)) return Promise.resolve();
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };
    const timer = window.setTimeout(finish, 10000);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const done = () => {
      decodedImages.set(url, img);
      seedCardImageCache(url, img);
      finish();
    };
    img.onload = () => {
      if (forceDecode && typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
    };
    img.onerror = finish;
    img.src = url;
  });
}

function warmUpBackgroundAssets(): void {
  if (backgroundWarmupStarted) return;
  backgroundWarmupStarted = true;

  // Warm up one battle track in the background without blocking startup
  preloadBattleMusic();

  // Gently warm up card art into the shared cardTexture imageCache in the background
  const cardArtUrls = collectCardArtUrls();
  const concurrency = 4;
  let nextIdx = 0;
  for (let i = 0; i < Math.min(concurrency, cardArtUrls.length); i++) {
    void (async () => {
      while (nextIdx < cardArtUrls.length) {
        const url = cardArtUrls[nextIdx++];
        await loadSingleImage(url, false);
      }
    })();
  }
}

async function preloadFonts(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    await Promise.all([
      ...FONT_PRELOAD_SPECS.map((spec) => document.fonts.load(spec).catch(() => [])),
      document.fonts.ready,
    ]);
  } catch {
    // Ignore font loading errors so startup is never blocked
  }
}

export async function preloadAllGameAssets(
  onProgress?: (loaded: number, total: number, statusText?: string) => void
): Promise<void> {
  const isTestEnv =
    Boolean((globalThis as { __vitest_worker__?: unknown }).__vitest_worker__) ||
    (typeof navigator !== 'undefined' && /jsdom|happy-?dom/i.test(navigator.userAgent));

  if (typeof window === 'undefined' || typeof Image === 'undefined' || isTestEnv) {
    return;
  }

  // Register Service Worker and check/sync browser Cache Storage against asset-manifest.json.
  // Heavy battle BGM WAVs and hologram cutout PNGs sync in the background so startup stays fast.
  const [, syncResult] = await Promise.all([
    registerAssetServiceWorker(),
    syncAssetCache({
      deferPredicate: isDeferredCacheAsset,
      onProgress: (p) => {
        if (p.phase === 'checking') {
          onProgress?.(0, 0, 'Checking for updates...');
        } else if (p.phase === 'updating') {
          onProgress?.(
            p.completed,
            p.total,
            `Saving updates to cache (${p.completed} / ${p.total})`
          );
        } else if (p.phase === 'offline') {
          onProgress?.(0, 0, 'Offline — loading cached assets');
        }
      },
    }),
  ]);

  // Prime lobby BGM in the background so it never stalls the startup screen
  void preloadBgmAsset(LOBBY_BGM_URL);

  // Only block startup on lightweight critical assets (UI/mat/symbol icons, small SFX, fonts).
  // Card art & battle BGM warm up asynchronously right after startup completes.
  const imageUrls = collectCriticalImageUrls();
  const tasks: Array<() => Promise<void>> = [
    ...ALL_SFX_URLS.map((url) => () => preloadSfxAsset(url)),
    ...imageUrls.map((url) => () => loadSingleImage(url, true)),
  ];

  const hasFonts = typeof document !== 'undefined' && Boolean(document.fonts);
  const total = tasks.length + (hasFonts ? 1 : 0);
  let loaded = 0;
  const loadLabel =
    syncResult.status === 'up-to-date' || syncResult.status === 'offline'
      ? 'Loading from cache'
      : 'Preparing assets';
  onProgress?.(0, total, `${loadLabel} (0 / ${total})`);

  const tick = () => {
    loaded++;
    onProgress?.(loaded, total, `${loadLabel} (${loaded} / ${total})`);
  };

  const fontPromise = hasFonts ? preloadFonts().then(tick, tick) : Promise.resolve();

  const concurrency = 16;
  let nextIdx = 0;
  const workers = Array.from({ length: Math.min(concurrency, tasks.length) }, async () => {
    while (nextIdx < tasks.length) {
      const idx = nextIdx++;
      await tasks[idx]();
      tick();
    }
  });

  await Promise.all([fontPromise, ...workers]);

  // Kick off non-blocking background warmup for card art and battle music
  warmUpBackgroundAssets();
}
