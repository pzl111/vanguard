import { CARD_REGISTRY } from '../cards/starterDecks.ts';
import { GRADE_HEX_ICON_URLS, TRIGGER_ICON_URLS } from '../renderer3d/cardTexture.ts';
import { CLAN_ICON_URLS } from './deckBuilder.ts';

const STATIC_IMAGE_URLS = [
  'icons/vg_logo.png',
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
  'icons/vg/intercept.png',
  'icons/vg/twindrive.png',
  'icons/vg/shield.png',
  'icons/vg/spshield.png',
  'icons/vg/DEflag.jpg',
  'icons/vg/USflag.jpg',
  'icons/symbols/act.png',
  'icons/symbols/auto.png',
  'icons/symbols/cont.png',
  'icons/symbols/vanguard.png',
  'icons/symbols/rearguard.png',
  'icons/symbols/guardcircle.png',
  'icons/symbols/counterblast.png',
  'icons/symbols/soulblast.png',
  'icons/symbols/twindrive.png',
  'icons/symbols/boost.png',
  'icons/symbols/intercept.png',
  'icons/symbols/crittigger.png',
  'icons/symbols/drawtrigger.png',
  'icons/symbols/healtrigger.png',
  'icons/symbols/standtrigger.png',
] as const;

const SOUND_ASSET_URLS = [
  'sounds/call_fast.mp3',
  'sounds/summon_fast.mp3',
  'sounds/cardmove1.mp3',
  'sounds/cardmove2.mp3',
  'sounds/cardmove3.mp3',
  'sounds/rotatecard.mp3',
  'sounds/trigger.mp3',
  'sounds/boost.wav',
  'sounds/stats_gain.wav',
  'sounds/menu_click.wav',
  'sounds/standupvanguard.mp3',
  'sounds/attack/attack1.wav',
  'sounds/attack/attack2.wav',
  'sounds/attack/attack3.wav',
  'sounds/attack/attack4.wav',
] as const;

// Retain decoded Image objects in memory so textures & DOM <img> render instantly
const decodedImages = new Map<string, HTMLImageElement>();

function collectImageUrls(): string[] {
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
  for (const def of Object.values(CARD_REGISTRY)) {
    if (def.imageUrl) urls.add(def.imageUrl);
    if (def.cutoutUrl) urls.add(def.cutoutUrl);
  }

  return Array.from(urls);
}

function loadSingleImage(url: string): Promise<void> {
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
      finish();
    };
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
    };
    img.onerror = finish;
    img.src = url;
  });
}

async function prefetchSound(url: string): Promise<void> {
  if (typeof fetch === 'undefined') return;
  try {
    const res = await fetch(url);
    if (res.ok) {
      await res.arrayBuffer();
    }
  } catch {
    // Ignore sound prefetch errors so startup is never blocked
  }
}

export async function preloadAllGameAssets(
  onProgress?: (loaded: number, total: number) => void
): Promise<void> {
  const isTestEnv =
    Boolean((globalThis as { __vitest_worker__?: unknown }).__vitest_worker__) ||
    (typeof navigator !== 'undefined' && /jsdom|happy-?dom/i.test(navigator.userAgent));

  if (typeof window === 'undefined' || typeof Image === 'undefined' || isTestEnv) {
    return;
  }

  const imageUrls = collectImageUrls();
  const tasks: Array<() => Promise<void>> = [
    ...imageUrls.map((url) => () => loadSingleImage(url)),
    ...SOUND_ASSET_URLS.map((url) => () => prefetchSound(url)),
  ];

  const hasFonts = typeof document !== 'undefined' && Boolean(document.fonts);
  const total = tasks.length + (hasFonts ? 1 : 0);
  let loaded = 0;
  onProgress?.(0, total);

  const tick = () => {
    loaded++;
    onProgress?.(loaded, total);
  };

  const fontPromise = hasFonts
    ? document.fonts.ready.then(tick, tick)
    : Promise.resolve();

  const concurrency = 12;
  let nextIdx = 0;
  const workers = Array.from({ length: Math.min(concurrency, tasks.length) }, async () => {
    while (nextIdx < tasks.length) {
      const idx = nextIdx++;
      await tasks[idx]();
      tick();
    }
  });

  await Promise.all([fontPromise, ...workers]);
}
