import * as THREE from 'three';
import { CardDefinition } from '../engine/types.ts';

const textureCache = new Map<string, THREE.CanvasTexture>();
const handCardCanvasCache = new Map<string, HTMLCanvasElement>();
const powerBadgeCache = new Map<string, THREE.CanvasTexture>();
const powerGainCache = new Map<number, THREE.CanvasTexture>();
const gradeBadgeCache = new Map<number, THREE.CanvasTexture>();
const holoTextureCache = new Map<string, THREE.Texture>();
const imageCache = new Map<string, HTMLImageElement>();
const imageLoading = new Map<string, (() => void)[]>();
let cachedCardBack: THREE.CanvasTexture | null = null;
let textureRevision = 0;

/**
 * Incremented whenever any async image/font finishes loading and repaints a 3D texture,
 * so the 3D scene knows to re-render dirty layers.
 */
export function bumpTextureRevision(): void {
  textureRevision++;
}

export function getTextureRevision(): number {
  return textureRevision;
}

const MAX_HAND_CANVAS_CACHE = 48;
const MAX_CARD_IMAGE_CACHE = 80;

function isCardArtUrl(url: string): boolean {
  return url.startsWith('cards/non-cutouts/') || url.startsWith('cards/cutouts/');
}

function releaseCanvas(canvas: HTMLCanvasElement | undefined | null): void {
  if (!canvas) return;
  canvas.width = 0;
  canvas.height = 0;
}

function evictExcessCardImages(): void {
  let cardCount = 0;
  for (const key of imageCache.keys()) {
    if (isCardArtUrl(key)) cardCount++;
  }
  if (cardCount <= MAX_CARD_IMAGE_CACHE) return;
  for (const key of imageCache.keys()) {
    if (cardCount <= MAX_CARD_IMAGE_CACHE) break;
    if (isCardArtUrl(key)) {
      imageCache.delete(key);
      cardCount--;
    }
  }
}

/**
 * Releases all cached Deck Builder / Preset card canvases so their backing bitmaps
 * are immediately reclaimed when entering gameplay.
 */
export function clearDeckBuilderCanvasCache(): void {
  for (const canvas of handCardCanvasCache.values()) {
    releaseCanvas(canvas);
  }
  handCardCanvasCache.clear();
}

/**
 * Disposes all cached 3D WebGL card/badge/holo textures and zeroes their backing canvases.
 * Call when leaving gameplay to the Main Menu or tearing down the 3D scene.
 */
export function clearGameplayTextureCaches(): void {
  for (const tex of textureCache.values()) {
    releaseCanvas(tex.image as HTMLCanvasElement | undefined);
    tex.dispose();
  }
  textureCache.clear();

  for (const tex of powerBadgeCache.values()) {
    releaseCanvas(tex.image as HTMLCanvasElement | undefined);
    tex.dispose();
  }
  powerBadgeCache.clear();

  for (const tex of powerGainCache.values()) {
    releaseCanvas(tex.image as HTMLCanvasElement | undefined);
    tex.dispose();
  }
  powerGainCache.clear();

  for (const tex of gradeBadgeCache.values()) {
    releaseCanvas(tex.image as HTMLCanvasElement | undefined);
    tex.dispose();
  }
  gradeBadgeCache.clear();

  for (const tex of holoTextureCache.values()) {
    tex.dispose();
  }
  holoTextureCache.clear();

  if (cachedCardBack) {
    releaseCanvas(cachedCardBack.image as HTMLCanvasElement | undefined);
    cachedCardBack.dispose();
    cachedCardBack = null;
  }
}

/**
 * Evicts decoded card-art images not in `keepUrls` (always retains static UI icons & mat textures).
 */
export function pruneUnusedCardImages(keepUrls?: Set<string>): void {
  for (const key of [...imageCache.keys()]) {
    if (!isCardArtUrl(key)) continue;
    if (keepUrls && keepUrls.has(key)) continue;
    imageCache.delete(key);
  }
}

export function getCachedCardImage(url: string): HTMLImageElement | undefined {
  return imageCache.get(url);
}

/**
 * Registers an already-loaded HTMLImageElement into the 3D card texture image cache
 * so preloaded images are reused immediately without creating duplicate Image loads.
 */
export function seedCardImageCache(url: string, img: HTMLImageElement): void {
  if (!imageCache.has(url)) {
    imageCache.set(url, img);
    if (isCardArtUrl(url)) {
      evictExcessCardImages();
    }
  }
  const callbacks = imageLoading.get(url);
  if (callbacks) {
    imageLoading.delete(url);
    for (const cb of callbacks) cb();
  }
}

export function getHologramCutoutTexture(
  url: string,
  maxAnisotropy = 16
): THREE.Texture {
  const existing = holoTextureCache.get(url);
  if (existing) return existing;

  const loader = new THREE.TextureLoader();
  const tex = loader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  holoTextureCache.set(url, tex);
  return tex;
}

function getClanColor(clan: string): { primary: string; accent: string } {
  if (clan === 'Royal Paladin') return { primary: '#1e3a8a', accent: '#60a5fa' };
  if (clan === 'Oracle Think Tank') return { primary: '#854d0e', accent: '#facc15' };
  if (clan === 'Angel Feather') return { primary: '#9d174d', accent: '#fbcfe8' };
  if (clan === 'Gold Paladin') return { primary: '#a16207', accent: '#fde047' };
  if (clan === 'Kagero') return { primary: '#7f1d1d', accent: '#f97316' };
  if (clan === 'Tachikaze') return { primary: '#7c2d12', accent: '#fb923c' };
  if (clan === 'Nubatama') return { primary: '#312e81', accent: '#818cf8' };
  if (clan === 'Murakumo') return { primary: '#581c87', accent: '#e879f9' };
  if (clan === 'Narukami') return { primary: '#991b1b', accent: '#facc15' };
  if (clan === 'Shadow Paladin') return { primary: '#3b0764', accent: '#a855f7' };
  if (clan === 'Dark Irregulars') return { primary: '#4c1d95', accent: '#c084fc' };
  if (clan === 'Spike Brothers') return { primary: '#701a75', accent: '#f472b6' };
  if (clan === 'Pale Moon') return { primary: '#831843', accent: '#fb7185' };
  if (clan === 'Nova Grappler') return { primary: '#0f766e', accent: '#2dd4bf' };
  if (clan === 'Dimension Police') return { primary: '#0c4a6e', accent: '#38bdf8' };
  if (clan === 'Granblue') return { primary: '#1e293b', accent: '#22d3ee' };
  if (clan === 'Bermuda Triangle') return { primary: '#0369a1', accent: '#f9a8d4' };
  if (clan === 'Aqua Force') return { primary: '#0c4a6e', accent: '#06b6d4' };
  if (clan === 'Megacolony') return { primary: '#3f6212', accent: '#a3e635' };
  if (clan === 'Great Nature') return { primary: '#166534', accent: '#4ade80' };
  if (clan === 'Neo Nectar') return { primary: '#15803d', accent: '#86efac' };
  return { primary: '#1f2937', accent: '#94a3b8' };
}

function loadArtImage(url: string, onLoaded: () => void): HTMLImageElement | null {
  const cached = imageCache.get(url);
  if (cached) return cached;

  const waiters = imageLoading.get(url);
  if (waiters) {
    waiters.push(onLoaded);
    return null;
  }

  imageLoading.set(url, [onLoaded]);
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    imageCache.set(url, img);
    const callbacks = imageLoading.get(url) ?? [];
    imageLoading.delete(url);
    for (const cb of callbacks) cb();
  };
  img.onerror = () => {
    imageLoading.delete(url);
  };
  img.src = url;
  return null;
}

const TEX_W = 512;
const TEX_H = 746;

function paintCardBack(canvas: HTMLCanvasElement, img: HTMLImageElement | null): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  if (img) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Rotate 180 deg so BoxGeometry's -Y face is right-side up & un-mirrored when flipped (rot.z = PI)
    ctx.save();
    ctx.translate(canvas.width, canvas.height);
    ctx.rotate(Math.PI);
    // Slight 4.5% crop to trim the thin outer black scan border on Sleeve133.png
    const padX = img.width * 0.045;
    const padY = img.height * 0.045;
    ctx.drawImage(
      img,
      padX,
      padY,
      img.width - padX * 2,
      img.height - padY * 2,
      0,
      0,
      canvas.width,
      canvas.height
    );
    ctx.restore();
    return;
  }

  // Fallback dark navy while card_back.webp loads
  ctx.fillStyle = '#090d1a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);
}

export function getCardBackTexture(maxAnisotropy = 16): THREE.CanvasTexture {
  if (cachedCardBack) return cachedCardBack;

  const canvas = document.createElement('canvas');
  canvas.width = TEX_W;
  canvas.height = TEX_H;

  cachedCardBack = new THREE.CanvasTexture(canvas);
  cachedCardBack.colorSpace = THREE.SRGBColorSpace;
  cachedCardBack.anisotropy = maxAnisotropy;
  cachedCardBack.minFilter = THREE.LinearMipmapLinearFilter;
  cachedCardBack.magFilter = THREE.LinearFilter;
  cachedCardBack.generateMipmaps = true;

  const backUrl = 'cards/card_back.webp';
  const loaded = loadArtImage(backUrl, () => {
    paintCardBack(canvas, imageCache.get(backUrl) ?? null);
    if (cachedCardBack) {
      cachedCardBack.needsUpdate = true;
      bumpTextureRevision();
    }
  });
  paintCardBack(canvas, loaded);
  cachedCardBack.needsUpdate = true;
  return cachedCardBack;
}

export const TRIGGER_ICON_URLS: Record<string, string> = {
  CRITICAL: 'icons/trigger_critical.png',
  DRAW: 'icons/trigger_draw.png',
  STAND: 'icons/trigger_stand.png',
  HEAL: 'icons/trigger_heal.png',
};

export const GRADE_ICON_URLS: Record<number, string> = {
  0: 'icons/vg/grade0.svg',
  1: 'icons/vg/grade1.svg',
  2: 'icons/vg/grade2.svg',
  3: 'icons/vg/grade3.svg',
  4: 'icons/vg/grade4.svg',
};

export const GRADE_HEX_ICON_URLS: Record<number, string> = {
  0: 'icons/vg/grade0_hex.svg',
  1: 'icons/vg/grade1_hex.svg',
  2: 'icons/vg/grade2_hex.svg',
  3: 'icons/vg/grade3_hex.svg',
  4: 'icons/vg/grade4_hex.svg',
};

export const SKILL_ICON_URLS: Record<string, string> = {
  BOOST: 'icons/vg/boost.png',
  INTERCEPT: 'icons/vg/intercept.png',
  TWIN_DRIVE: 'icons/vg/twindrive.png',
};

const CRIT_SYMBOL_URL = 'icons/symbols/critical.png';
const SHIELD_SYMBOL_URL = 'icons/symbols/shield.png';
const POWER_SYMBOL_URL = 'icons/symbols/power.png';

function getTriggerStyle(trigger: string): { bg: string; fg: string; short: string } {
  // Official Cardfight!! Vanguard Trigger colors
  switch (trigger) {
    case 'CRITICAL': return { bg: '#eab308', fg: '#0b1120', short: 'CRIT' };
    case 'DRAW':     return { bg: '#dc2626', fg: '#ffffff', short: 'DRAW' };
    case 'STAND':    return { bg: '#0284c7', fg: '#ffffff', short: 'STAND' };
    case 'HEAL':     return { bg: '#16a34a', fg: '#ffffff', short: 'HEAL' };
    default:         return { bg: '#64748b', fg: '#ffffff', short: trigger };
  }
}

function drawFlatHexagon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
): void {
  // Flat-top hexagon matching the exact reference Grade gem
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawConcaveArtPath(ctx: CanvasRenderingContext2D): void {
  // Smooth concave pinched-waist card frame matching the Vanguard ZERO reference
  ctx.beginPath();
  ctx.moveTo(56, 48);
  ctx.lineTo(452, 48);
  ctx.lineTo(478, 74);
  // Smooth right-side concave curve bowing inward near the middle, flaring out at the base
  ctx.quadraticCurveTo(430, 346, 478, 636);
  ctx.lineTo(448, 672);
  ctx.lineTo(64, 672);
  ctx.lineTo(34, 636);
  // Smooth left-side concave curve bowing inward symmetrically
  ctx.quadraticCurveTo(82, 346, 34, 74);
  ctx.closePath();
}

function drawPowerHexBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  // Stretched hexagonal power plate (< 11000 >) matching the reference
  const tip = 30;
  ctx.beginPath();
  ctx.moveTo(x + tip, y);
  ctx.lineTo(x + w - tip, y);
  ctx.lineTo(x + w, y + h / 2);
  ctx.lineTo(x + w - tip, y + h);
  ctx.lineTo(x + tip, y + h);
  ctx.lineTo(x, y + h / 2);
  ctx.closePath();
}

function drawGoldBevelGradeHex(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  grade: number
): void {
  ctx.save();
  // Outer 3D gold-bronze bevel rim
  const rimGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  rimGrad.addColorStop(0, '#fef9c3');
  rimGrad.addColorStop(0.35, '#d4af37');
  rimGrad.addColorStop(0.7, '#78350f');
  rimGrad.addColorStop(1, '#f5d08a');
  drawFlatHexagon(ctx, cx, cy, r);
  ctx.fillStyle = rimGrad;
  ctx.fill();
  ctx.strokeStyle = '#090d1a';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Inner dark metallic navy hexagon
  const innerGrad = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  innerGrad.addColorStop(0, '#2a344d');
  innerGrad.addColorStop(1, '#090e1c');
  drawFlatHexagon(ctx, cx, cy, r * 0.78);
  ctx.fillStyle = innerGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Crisp Grade numeral (VanguardImpact fallback while PNG loads)
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 90px "VeraHumana", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 4;
  ctx.fillText(`${grade}`, cx, cy + 4);
  ctx.restore();
}

interface CardIconImages {
  trigger: HTMLImageElement | null;
  gradeHex: HTMLImageElement | null;
  crit: HTMLImageElement | null;
  shield?: HTMLImageElement | null;
}

export type CardRenderMode =
  | 'HAND'
  | 'HAND_GUARD'
  | 'FIELD'
  | 'FIELD_ART_ONLY'
  | 'FIELD_REST_CW'
  | 'FIELD_REST_CCW'
  | 'FIELD_POPOUT_BASE';

function paintCardFront(
  canvas: HTMLCanvasElement,
  def: CardDefinition,
  effectivePower: number,
  effectiveCritical: number,
  artImg: HTMLImageElement | null,
  mode: CardRenderMode = 'FIELD',
  icons: CardIconImages = { trigger: null, gradeHex: null, crit: null }
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const { primary, accent } = getClanColor(def.clan);

  // Keep outside of card shell & protruding top-left Grade hex 100% transparent
  ctx.clearRect(0, 0, w, h);

  // Helper: iridescent metallic gradient matching the Vanguard ZERO reference
  const makeIridescent = (x0: number, y0: number, x1: number, y1: number) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    if (def.grade === 3) {
      g.addColorStop(0.0, '#f0abfc');
      g.addColorStop(0.18, '#ffffff');
      g.addColorStop(0.36, '#22d3ee');
      g.addColorStop(0.55, '#3b82f6');
      g.addColorStop(0.74, '#e879f9');
      g.addColorStop(0.9, '#ffffff');
      g.addColorStop(1.0, '#22d3ee');
    } else if (def.grade === 2) {
      g.addColorStop(0.0, '#38bdf8');
      g.addColorStop(0.25, '#e0f2fe');
      g.addColorStop(0.5, '#a855f7');
      g.addColorStop(0.75, '#38bdf8');
      g.addColorStop(1.0, '#e0f2fe');
    } else if (def.grade === 1) {
      g.addColorStop(0.0, '#e2e8f0');
      g.addColorStop(0.35, '#93c5fd');
      g.addColorStop(0.7, '#f8fafc');
      g.addColorStop(1.0, '#60a5fa');
    } else {
      g.addColorStop(0.0, '#e2e8f0');
      g.addColorStop(0.5, '#94a3b8');
      g.addColorStop(1.0, '#f1f5f9');
    }
    return g;
  };

  // 1. Clipped Concave Pinched-Waist Artwork Window (no outer rectangular border!)
  const artX = 34;
  const artY = 48;
  const artW = 444;
  const artH = 624;

  ctx.save();
  drawConcaveArtPath(ctx);
  ctx.clip();

  const bg = ctx.createRadialGradient(
    w * 0.5,
    artY + artH * 0.4,
    24,
    w * 0.5,
    artY + artH * 0.48,
    artH * 0.72
  );
  bg.addColorStop(0, accent);
  bg.addColorStop(0.45, primary);
  bg.addColorStop(1, '#060a14');
  ctx.fillStyle = bg;
  ctx.fillRect(artX, artY, artW, artH);

  const isFullArt = def.imageUrl?.includes('/cutouts/') || def.imageUrl?.endsWith('.png');
  if (artImg && mode !== 'FIELD_POPOUT_BASE') {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.filter = 'contrast(1.1) saturate(1.16)';
    if (isFullArt) {
      const availW = artW - 8;
      const availH = artH - 12;
      const scale = Math.min(availW / artImg.width, availH / artImg.height) * 1.06;
      const dw = artImg.width * scale;
      const dh = artImg.height * scale;
      ctx.drawImage(artImg, (w - dw) / 2, artY + artH - dh + 10, dw, dh);
    } else {
      const sx = artImg.width * 0.04;
      const sy = artImg.height * 0.04;
      const sw = artImg.width * 0.92;
      const sh = artImg.height * 0.62;
      const srcRatio = sw / sh;
      const dstRatio = artW / artH;
      let cx = sx;
      let cy = sy;
      let cw = sw;
      let ch = sh;
      if (srcRatio > dstRatio) {
        cw = sh * dstRatio;
        cx = sx + (sw - cw) / 2;
      } else {
        ch = sw / dstRatio;
        cy = sy + (sh - ch) / 2;
      }
      ctx.drawImage(artImg, cx, cy, cw, ch, artX, artY, artW, artH);
    }
    ctx.filter = 'none';
  }
  ctx.restore();

  // 2. Thick Metallic Iridescent Concave Frame Bevel
  ctx.save();
  drawConcaveArtPath(ctx);
  // Outer dark bevel outline
  ctx.strokeStyle = 'rgba(2, 6, 23, 0.92)';
  ctx.lineWidth = 18;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Main iridescent metallic bevel rim
  ctx.strokeStyle = makeIridescent(34, 48, 478, 672);
  ctx.lineWidth = 13;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Crisp bright inner specular highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // 3. Official Trigger Icon PNG (top-right, only for Triggers)
  if (def.triggerType) {
    if (icons.trigger) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const iconW = 134;
      const iconH = Math.round(iconW * (icons.trigger.height / icons.trigger.width));
      ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
      ctx.shadowBlur = 10;
      ctx.drawImage(icons.trigger, w - iconW - 18, 20, iconW, iconH);
      ctx.restore();
    } else {
      const ts = getTriggerStyle(def.triggerType);
      ctx.fillStyle = ts.bg;
      ctx.beginPath();
      ctx.roundRect(w - 172, 28, 140, 48, 10);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = ts.fg;
      ctx.font = '700 28px "VeraHumana", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ts.short, w - 102, 53);
    }
  }

  // 4 & 5. Power Plate + Grade Hexagon
  // For FIELD_ART_ONLY (field VC/RC units), upright billboard sprites render Grade & Power facing the camera!
  if (mode === 'FIELD_ART_ONLY') {
    return;
  }

  const isRested = mode === 'FIELD_REST_CW' || mode === 'FIELD_REST_CCW';
  const isBuffedPower = effectivePower > def.basePower;

  if (isRested) {
    // Rotate into screen-upright local coordinates anchored along the bottom edge of the rotated card
    ctx.save();
    if (mode === 'FIELD_REST_CW') {
      ctx.translate(446, h / 2);
      ctx.rotate(-Math.PI / 2);
    } else {
      ctx.translate(66, h / 2);
      ctx.rotate(Math.PI / 2);
    }

    // Horizontal Power Plate along the bottom of the rotated card
    const barW = 430;
    const barH = 104;
    const barX = -165;
    const barY = -52;

    ctx.save();
    drawPowerHexBar(ctx, barX, barY, barW, barH);
    const barFill = ctx.createLinearGradient(barX, barY, barX, barY + barH);
    barFill.addColorStop(0, '#071d4d');
    barFill.addColorStop(0.5, '#041233');
    barFill.addColorStop(1, '#020a1f');
    ctx.fillStyle = barFill;
    ctx.fill();

    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 11;
    ctx.stroke();

    const barRim = ctx.createLinearGradient(barX, barY, barX + barW, barY + barH);
    barRim.addColorStop(0.0, '#22d3ee');
    barRim.addColorStop(0.32, '#38bdf8');
    barRim.addColorStop(0.68, '#a855f7');
    barRim.addColorStop(1.0, '#e879f9');
    ctx.strokeStyle = barRim;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();

    // Upright slanted Power numerals inside the rotated bottom power plate
    ctx.save();
    const pwrCenterX = effectiveCritical > 1 ? barX + barW / 2 - 22 : barX + barW / 2 + 10;
    const pwrCenterY = barY + barH / 2 + 3;
    ctx.translate(pwrCenterX, pwrCenterY);
    ctx.transform(1, 0, -0.17, 1, 0, 0);
    ctx.font = '700 84px "VeraHumana", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#020617';
    const pwrText = `${effectivePower}`;
    ctx.strokeText(pwrText, 0, 0);
    ctx.fillStyle = isBuffedPower ? '#38bdf8' : '#facc15';
    ctx.fillText(pwrText, 0, 0);
    ctx.restore();

    if (effectiveCritical > 1) {
      ctx.save();
      const critRightX = barX + barW - 26;
      ctx.font = '700 44px "VeraHumana", sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#020617';
      ctx.strokeText(`${effectiveCritical}`, critRightX, barY + barH / 2 + 3);
      ctx.fillStyle = '#fde047';
      ctx.fillText(`${effectiveCritical}`, critRightX, barY + barH / 2 + 3);
      if (icons.crit) {
        ctx.filter = 'brightness(0.85) sepia(1) saturate(5) hue-rotate(10deg) brightness(1.15)';
        const cSize = 38;
        ctx.drawImage(icons.crit, critRightX - 66, barY + (barH - cSize) / 2, cSize, cSize);
        ctx.filter = 'none';
      }
      ctx.restore();
    }

    // Upright Grade Hexagon at the bottom-left corner overlapping the left tip of the Power bar
    if (icons.gradeHex) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const gW = 148;
      const gH = Math.round(gW * (icons.gradeHex.height / icons.gradeHex.width));
      ctx.shadowColor = 'rgba(0, 0, 0, 0.88)';
      ctx.shadowBlur = 12;
      ctx.drawImage(icons.gradeHex, -284, -84, gW, gH);
      ctx.restore();
    } else {
      drawGoldBevelGradeHex(ctx, -210, -14, 72, def.grade);
    }

    ctx.restore();
  } else {
    // Standard upright Standing / Hand card layout
    const barW = 360;
    const barH = 96;
    const barX = (w - barW) / 2;
    const barY = 624;

    ctx.save();
    drawPowerHexBar(ctx, barX, barY, barW, barH);
    const barFill = ctx.createLinearGradient(barX, barY, barX, barY + barH);
    barFill.addColorStop(0, '#071d4d');
    barFill.addColorStop(0.5, '#041233');
    barFill.addColorStop(1, '#020a1f');
    ctx.fillStyle = barFill;
    ctx.fill();

    // Dark outer bevel + bright iridescent cyan/magenta rim
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 11;
    ctx.stroke();

    const barRim = ctx.createLinearGradient(barX, barY, barX + barW, barY + barH);
    barRim.addColorStop(0.0, '#22d3ee');
    barRim.addColorStop(0.32, '#38bdf8');
    barRim.addColorStop(0.68, '#a855f7');
    barRim.addColorStop(1.0, '#e879f9');
    ctx.strokeStyle = barRim;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();

    // Crisp slanted solid-color Power numerals (or Shield values during Guard Step)
    if (mode === 'HAND_GUARD') {
      const isSentinel = !!def.tags?.includes('SENTINEL');
      const shieldVal = def.baseShield ?? 0;
      const shText = isSentinel ? 'PG' : `${shieldVal}`;
      const shCenterX = w / 2 + (icons.shield ? 26 : 0);
      const shCenterY = barY + barH / 2 + 3;

      if (icons.shield) {
        ctx.save();
        const sSize = 54;
        ctx.filter = isSentinel
          ? 'brightness(0.85) sepia(1) saturate(5) hue-rotate(105deg) brightness(1.2)'
          : shieldVal > 0
            ? 'brightness(0.85) sepia(1) saturate(4) hue-rotate(165deg) brightness(1.25)'
            : 'grayscale(1) brightness(0.65)';
        ctx.drawImage(icons.shield, barX + 34, barY + (barH - sSize) / 2, sSize, sSize);
        ctx.filter = 'none';
        ctx.restore();
      }

      ctx.save();
      ctx.translate(shCenterX, shCenterY);
      ctx.transform(1, 0, -0.17, 1, 0, 0);
      ctx.font = '700 78px "VeraHumana", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#020617';
      ctx.strokeText(shText, 0, 0);
      ctx.fillStyle = isSentinel ? '#6ee7b7' : shieldVal > 0 ? '#38bdf8' : '#64748b';
      ctx.fillText(shText, 0, 0);
      ctx.restore();
    } else {
      ctx.save();
      const pwrCenterX = effectiveCritical > 1 ? w / 2 - 26 : w / 2;
      const pwrCenterY = barY + barH / 2 + 3;
      ctx.translate(pwrCenterX, pwrCenterY);
      ctx.transform(1, 0, -0.17, 1, 0, 0); // sleek Vanguard ZERO italic slant
      ctx.font = '700 84px "VeraHumana", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#020617';
      const pwrText = `${effectivePower}`;
      ctx.strokeText(pwrText, 0, 0);
      ctx.fillStyle = isBuffedPower ? '#38bdf8' : '#facc15';
      ctx.fillText(pwrText, 0, 0);
      ctx.restore();

      // Official Critical icon + multiplier if > 1
      if (effectiveCritical > 1) {
        ctx.save();
        const critRightX = barX + barW - 26;
        ctx.font = '700 44px "VeraHumana", sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#020617';
        ctx.strokeText(`${effectiveCritical}`, critRightX, barY + barH / 2 + 3);
        ctx.fillStyle = '#fde047';
        ctx.fillText(`${effectiveCritical}`, critRightX, barY + barH / 2 + 3);
        if (icons.crit) {
          ctx.filter = 'brightness(0.85) sepia(1) saturate(5) hue-rotate(10deg) brightness(1.15)';
          const cSize = 38;
          ctx.drawImage(icons.crit, critRightX - 66, barY + (barH - cSize) / 2, cSize, cSize);
          ctx.filter = 'none';
        }
        ctx.restore();
      }
    }

    // Protruding Top-Left Flat-Top Grade Hexagon (using our HD generated grade*_hex.svg!)
    if (icons.gradeHex) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const gW = 148;
      const gH = Math.round(gW * (icons.gradeHex.height / icons.gradeHex.width));
      ctx.shadowColor = 'rgba(0, 0, 0, 0.88)';
      ctx.shadowBlur = 12;
      ctx.drawImage(icons.gradeHex, 8, 12, gW, gH);
      ctx.restore();
    } else {
      drawGoldBevelGradeHex(ctx, 82, 82, 72, def.grade);
    }
  }
}

export function getCardFrontTexture(
  def: CardDefinition,
  effectivePower: number,
  effectiveCritical: number,
  maxAnisotropy = 16,
  mode: CardRenderMode = 'FIELD'
): THREE.CanvasTexture {
  // FIELD_ART_ONLY and HAND_GUARD never draw effectivePower/effectiveCritical onto the card face,
  // so sharing a single texture per (def.id, mode) prevents allocating a fresh 512x746 GPU texture
  // every time a unit receives a trigger/boost/skill power change.
  const key =
    mode === 'FIELD_ART_ONLY' || mode === 'HAND_GUARD'
      ? `${def.id}:${mode}`
      : `${def.id}:${effectivePower}:${effectiveCritical}:${mode}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = TEX_W;
  canvas.height = TEX_H;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  textureCache.set(key, tex);

  const trigUrl = def.triggerType ? TRIGGER_ICON_URLS[def.triggerType] : undefined;
  const gradeHexUrl = GRADE_HEX_ICON_URLS[def.grade];

  const gatherIcons = (): CardIconImages => ({
    trigger: trigUrl ? (imageCache.get(trigUrl) ?? null) : null,
    gradeHex: gradeHexUrl ? (imageCache.get(gradeHexUrl) ?? null) : null,
    crit: imageCache.get(CRIT_SYMBOL_URL) ?? null,
    shield: imageCache.get(SHIELD_SYMBOL_URL) ?? null,
  });

  const repaint = () => {
    const loadedArt = def.imageUrl ? (imageCache.get(def.imageUrl) ?? null) : null;
    paintCardFront(canvas, def, effectivePower, effectiveCritical, loadedArt, mode, gatherIcons());
    tex.needsUpdate = true;
    bumpTextureRevision();
  };

  const cachedImg = def.imageUrl ? loadArtImage(def.imageUrl, repaint) : null;
  if (trigUrl) loadArtImage(trigUrl, repaint);
  if (gradeHexUrl) loadArtImage(gradeHexUrl, repaint);
  loadArtImage(CRIT_SYMBOL_URL, repaint);
  loadArtImage(SHIELD_SYMBOL_URL, repaint);

  // Actively load official Vanguard fonts & repaint once ready so Impact always renders on 3D cards!
  if (typeof document !== 'undefined' && document.fonts) {
    document.fonts
      .load('700 84px "VeraHumana"')
      .then(repaint)
      .catch(() => {});
  }

  paintCardFront(canvas, def, effectivePower, effectiveCritical, cachedImg, mode, gatherIcons());
  tex.needsUpdate = true;
  return tex;
}

/**
 * Returns a cached 2D canvas rendered with the exact same Vanguard ZERO hand-card design
 * (concave iridescent frame, top-left Grade hex, top-right Trigger icon if any, bottom Power bar)
 * for use in DOM UI such as the Deck Builder grid.
 */
export function getHandCardCanvas(def: CardDefinition): HTMLCanvasElement {
  const existing = handCardCanvasCache.get(def.id);
  if (existing && existing.width > 0 && existing.height > 0) {
    // Refresh LRU order
    handCardCanvasCache.delete(def.id);
    handCardCanvasCache.set(def.id, existing);
    return existing;
  }
  if (existing) {
    handCardCanvasCache.delete(def.id);
  }

  if (handCardCanvasCache.size >= MAX_HAND_CANVAS_CACHE) {
    const oldestKey = handCardCanvasCache.keys().next().value;
    if (oldestKey !== undefined) {
      const oldest = handCardCanvasCache.get(oldestKey);
      handCardCanvasCache.delete(oldestKey);
      if (oldest) {
        // Defer bitmap release until after the current synchronous DOM build mounts
        // so newly created tiles in an unattached container are never zeroed out.
        queueMicrotask(() => {
          if (!oldest.isConnected) {
            releaseCanvas(oldest);
          }
        });
      }
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  canvas.className = 'db-card-canvas';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', def.name);
  handCardCanvasCache.set(def.id, canvas);

  const trigUrl = def.triggerType ? TRIGGER_ICON_URLS[def.triggerType] : undefined;
  const gradeHexUrl = GRADE_HEX_ICON_URLS[def.grade];

  const gatherIcons = (): CardIconImages => ({
    trigger: trigUrl ? (imageCache.get(trigUrl) ?? null) : null,
    gradeHex: gradeHexUrl ? (imageCache.get(gradeHexUrl) ?? null) : null,
    crit: imageCache.get(CRIT_SYMBOL_URL) ?? null,
    shield: imageCache.get(SHIELD_SYMBOL_URL) ?? null,
  });

  const repaint = () => {
    if (canvas.width === 0 || canvas.height === 0) return;
    const loadedArt = def.imageUrl ? (imageCache.get(def.imageUrl) ?? null) : null;
    paintCardFront(canvas, def, def.basePower, def.baseCritical, loadedArt, 'HAND', gatherIcons());
  };

  const cachedImg = def.imageUrl ? loadArtImage(def.imageUrl, repaint) : null;
  if (trigUrl) loadArtImage(trigUrl, repaint);
  if (gradeHexUrl) loadArtImage(gradeHexUrl, repaint);
  loadArtImage(CRIT_SYMBOL_URL, repaint);

  if (typeof document !== 'undefined' && document.fonts) {
    document.fonts
      .load('700 84px "VeraHumana"')
      .then(repaint)
      .catch(() => {});
  }

  paintCardFront(canvas, def, def.basePower, def.baseCritical, cachedImg, 'HAND', gatherIcons());
  return canvas;
}

/**
 * Creates a live <canvas> element painted with the exact same Vanguard ZERO hand-card design
 * for use inside DOM popups like View Soul and Heal Damage pickers.
 */
export function createCardFaceCanvas(
  def: CardDefinition,
  effectivePower = def.basePower,
  effectiveCritical = def.baseCritical,
  mode: CardRenderMode = 'HAND'
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  canvas.className = 'vg-card-canvas';

  const trigUrl = def.triggerType ? TRIGGER_ICON_URLS[def.triggerType] : undefined;
  const gradeHexUrl = GRADE_HEX_ICON_URLS[def.grade];

  const gatherIcons = (): CardIconImages => ({
    trigger: trigUrl ? (imageCache.get(trigUrl) ?? null) : null,
    gradeHex: gradeHexUrl ? (imageCache.get(gradeHexUrl) ?? null) : null,
    crit: imageCache.get(CRIT_SYMBOL_URL) ?? null,
    shield: imageCache.get(SHIELD_SYMBOL_URL) ?? null,
  });

  const repaint = () => {
    const loadedArt = def.imageUrl ? (imageCache.get(def.imageUrl) ?? null) : null;
    paintCardFront(canvas, def, effectivePower, effectiveCritical, loadedArt, mode, gatherIcons());
  };

  const cachedImg = def.imageUrl ? loadArtImage(def.imageUrl, repaint) : null;
  if (trigUrl) loadArtImage(trigUrl, repaint);
  if (gradeHexUrl) loadArtImage(gradeHexUrl, repaint);
  loadArtImage(CRIT_SYMBOL_URL, repaint);
  loadArtImage(SHIELD_SYMBOL_URL, repaint);

  if (typeof document !== 'undefined' && document.fonts) {
    document.fonts
      .load('700 84px "VeraHumana"')
      .then(repaint)
      .catch(() => {});
  }

  paintCardFront(canvas, def, effectivePower, effectiveCritical, cachedImg, mode, gatherIcons());
  return canvas;
}

export interface PowerBadgeBattleInfo {
  role: 'NONE' | 'ATTACKER' | 'DEFENDER';
  addedShield?: number;
  isNullified?: boolean;
  isGuarded?: boolean;
}

/**
 * Upright billboard texture for the Power plate (< 10000 >) rendered on a camera-facing THREE.Sprite
 * so Power numbers stay 100% upright while the 3D card lies tilted/rotated on the playmat.
 * During combat, Attacker gets a small Critical box to the right of its power plate,
 * and Defender incorporates total defense + a symmetric Shield box to the right.
 */
export function getPowerBadgeTexture(
  def: CardDefinition,
  effectivePower: number,
  effectiveCritical: number,
  maxAnisotropy = 16,
  battleInfo?: PowerBadgeBattleInfo
): THREE.CanvasTexture {
  const role = battleInfo?.role ?? 'NONE';
  const addedShield = battleInfo?.addedShield ?? 0;
  const isGuarded = !!battleInfo?.isGuarded;
  const isBuffed = effectivePower > def.basePower;

  const hasCritHex = effectiveCritical > 1;
  const key = `${effectivePower}:${effectiveCritical}:${isBuffed ? 1 : 0}:${role}:${addedShield}:${isGuarded ? 1 : 0}`;
  const existing = powerBadgeCache.get(key);
  if (existing) return existing;

  const baseBarW = 396;
  const baseBarH = 116;
  // Critical stretched-hex (< ★1 >) nests at the bottom-left of the Power plate so that
  // Grade hex (top-left) + Critical hex (bottom-left) stack cleanly with zero overlap and
  // stay vertically centered with the Power box.
  const leftPad = hasCritHex ? 110 : 0;
  const bottomPad = hasCritHex ? 48 : 0;
  const cw = baseBarW + leftPad;
  const ch = baseBarH + bottomPad;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  powerBadgeCache.set(key, tex);

  const paint = () => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);

    const barX = leftPad + 14;
    const barY = 10;
    const barW = baseBarW - 28;
    const barH = 96;

    // 1. Main Power Hex Plate — keep original iconic navy-blue + cyan/magenta rim unchanged
    ctx.save();
    drawPowerHexBar(ctx, barX, barY, barW, barH);
    const barFill = ctx.createLinearGradient(barX, barY, barX, barY + barH);
    barFill.addColorStop(0, '#071d4d');
    barFill.addColorStop(0.5, '#041233');
    barFill.addColorStop(1, '#020a1f');
    ctx.fillStyle = barFill;
    ctx.fill();

    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 11;
    ctx.stroke();

    const barRim = ctx.createLinearGradient(barX, barY, barX + barW, barY + barH);
    barRim.addColorStop(0.0, '#22d3ee');
    barRim.addColorStop(0.32, '#38bdf8');
    barRim.addColorStop(0.68, '#a855f7');
    barRim.addColorStop(1.0, '#e879f9');
    ctx.strokeStyle = barRim;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();

    // 2. Power Value Text (always show numeric power — never "NULL" on PG)
    ctx.save();
    const pwrCenterX = leftPad + baseBarW / 2 + (hasCritHex ? 10 : 0);
    const pwrCenterY = barY + barH / 2 + 3;
    ctx.translate(pwrCenterX, pwrCenterY);
    ctx.transform(1, 0, -0.17, 1, 0, 0);
    const pwrText = `${effectivePower}`;
    ctx.font = '700 80px "VeraHumana", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#020617';
    ctx.strokeText(pwrText, 0, 0);
    ctx.fillStyle =
      isBuffed || (role === 'DEFENDER' && addedShield > 0) ? '#38bdf8' : '#facc15';
    ctx.fillText(pwrText, 0, 0);
    ctx.restore();

    // 3. Vanguard ZERO-style Stretched Horizontal Hexagon Critical Badge (< ★1 >) at bottom-left
    if (hasCritHex) {
      const boxW = 162;
      const boxH = 78;
      const boxX = 12;
      const boxY = 74;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
      ctx.shadowBlur = 10;

      drawPowerHexBar(ctx, boxX, boxY, boxW, boxH);
      const fillGrad = ctx.createLinearGradient(boxX, boxY, boxX, boxY + boxH);
      fillGrad.addColorStop(0.0, '#2a2711');
      fillGrad.addColorStop(0.55, '#131309');
      fillGrad.addColorStop(1.0, '#070704');
      ctx.fillStyle = fillGrad;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 10;
      ctx.stroke();

      const rimGrad = ctx.createLinearGradient(boxX, boxY, boxX, boxY + boxH);
      rimGrad.addColorStop(0.0, '#f8fafc');
      rimGrad.addColorStop(0.45, '#94a3b8');
      rimGrad.addColorStop(1.0, '#e2e8f0');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 5;
      ctx.stroke();

      // Tightly paired golden Critical star + bold white numeral
      const critImg = imageCache.get(CRIT_SYMBOL_URL);
      const cx = boxX + boxW / 2;
      const cy = boxY + boxH / 2;
      if (critImg) {
        const cSize = 46;
        ctx.filter =
          'brightness(0.85) sepia(1) saturate(6) hue-rotate(8deg) brightness(1.22)';
        ctx.drawImage(critImg, cx - 44, cy - cSize / 2, cSize, cSize);
        ctx.filter = 'none';
      }

      ctx.font = '700 62px "VeraHumana", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#020617';
      const numX = critImg ? cx + 22 : cx;
      ctx.strokeText(`${effectiveCritical}`, numX, cy + 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${effectiveCritical}`, numX, cy + 3);
      ctx.restore();
    }

    tex.needsUpdate = true;
    bumpTextureRevision();
  };

  loadArtImage(CRIT_SYMBOL_URL, paint);
  loadArtImage(SHIELD_SYMBOL_URL, paint);
  if (typeof document !== 'undefined' && document.fonts) {
    document.fonts
      .load('700 80px "VeraHumana"')
      .then(paint)
      .catch(() => {});
  }
  paint();
  return tex;
}

/**
 * Upright billboard texture for the Grade hexagon badge rendered on a camera-facing THREE.Sprite.
 */
export function getGradeBadgeTexture(
  grade: number,
  maxAnisotropy = 16
): THREE.CanvasTexture {
  const existing = gradeBadgeCache.get(grade);
  if (existing) return existing;

  const cw = 168;
  const ch = 160;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  gradeBadgeCache.set(grade, tex);

  const url = GRADE_HEX_ICON_URLS[grade] ?? GRADE_HEX_ICON_URLS[0];
  const paint = () => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);
    const img = imageCache.get(url);
    if (img) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 10;
      const gW = 148;
      const gH = Math.round(gW * (img.height / img.width));
      ctx.drawImage(img, (cw - gW) / 2, (ch - gH) / 2, gW, gH);
      ctx.restore();
    } else {
      drawGoldBevelGradeHex(ctx, cw / 2, ch / 2, 68, grade);
    }
    tex.needsUpdate = true;
    bumpTextureRevision();
  };

  loadArtImage(url, paint);
  paint();
  return tex;
}

/**
 * Floating "+5000" power gain popup texture with the official Power sword icon,
 * rendered on a camera-facing THREE.Sprite that floats upward and fades out.
 */
export function getPowerGainTexture(
  amount: number,
  maxAnisotropy = 16
): THREE.CanvasTexture {
  const rounded = Math.round(amount);
  const existing = powerGainCache.get(rounded);
  if (existing) return existing;

  const cw = 440;
  const ch = 128;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  powerGainCache.set(rounded, tex);

  const paint = () => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);

    const text = `+${rounded}`;
    const iconSize = 68;
    const gap = 10;

    ctx.save();
    ctx.font = '700 72px "VeraHumana", sans-serif';
    const textW = ctx.measureText(text).width;
    const totalW = iconSize + gap + textW;
    const startX = (cw - totalW) / 2;
    const cy = ch / 2;

    // 1. Official Power icon tinted vibrant cyan with crisp dark drop-shadow
    const powerImg = imageCache.get(POWER_SYMBOL_URL);
    if (powerImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.shadowColor = 'rgba(2, 6, 23, 0.95)';
      ctx.shadowBlur = 10;
      ctx.filter =
        'brightness(0.8) sepia(1) saturate(5) hue-rotate(165deg) brightness(1.22)';
      ctx.drawImage(powerImg, startX, cy - iconSize / 2, iconSize, iconSize);
      ctx.filter = 'none';
      ctx.restore();
    }

    // 2. Bold italic "+VALUE" matching Vanguard ZERO power typography
    ctx.save();
    const textX = startX + iconSize + gap;
    ctx.translate(textX, cy + 4);
    ctx.transform(1, 0, -0.14, 1, 0, 0);
    ctx.font = '700 72px "VeraHumana", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(2, 6, 23, 0.95)';
    ctx.shadowBlur = 12;
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#020617';
    ctx.strokeText(text, 0, 0);

    ctx.fillStyle = '#ffffff';
    ctx.fillText(text, 0, 0);
    ctx.restore();

    ctx.restore();
    tex.needsUpdate = true;
    bumpTextureRevision();
  };

  loadArtImage(POWER_SYMBOL_URL, paint);
  if (typeof document !== 'undefined' && document.fonts) {
    document.fonts
      .load('700 72px "VeraHumana"')
      .then(paint)
      .catch(() => {});
  }
  paint();
  return tex;
}

/**
 * Draws a Vanguard Dear Days–style pointy-top battle clash hexagon ("POW" + live power value)
 * directly onto a reusable canvas so the 3D sprite can animate rolling numbers smoothly.
 */
export function drawBattleClashHex(
  canvas: HTMLCanvasElement,
  power: number,
  role: 'ATTACKER' | 'DEFENDER',
  isNullified = false
): void {
  const cw = canvas.width;
  const ch = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, cw, ch);

  const cx = cw / 2;
  const cy = ch / 2;
  const isAtk = role === 'ATTACKER';
  const borderColor = isAtk ? '#38bdf8' : '#ef4444';

  const traceHex = (radius: number) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 3;
      const x = cx + Math.cos(ang) * radius;
      const y = cy + Math.sin(ang) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  // 1. Clean dark hexagon body
  ctx.save();
  traceHex(128);
  const bgGrad = ctx.createRadialGradient(cx, cy - 16, 18, cx, cy, 134);
  if (isAtk) {
    bgGrad.addColorStop(0.0, 'rgba(12, 54, 88, 0.94)');
    bgGrad.addColorStop(1.0, 'rgba(3, 12, 26, 0.96)');
  } else {
    bgGrad.addColorStop(0.0, 'rgba(88, 14, 22, 0.94)');
    bgGrad.addColorStop(1.0, 'rgba(18, 3, 7, 0.96)');
  }
  ctx.fillStyle = bgGrad;
  ctx.fill();
  ctx.restore();

  // 2. Simple clean single glowing border
  ctx.save();
  ctx.shadowColor = borderColor;
  ctx.shadowBlur = 12;
  traceHex(128);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 9;
  ctx.lineJoin = 'miter';
  ctx.stroke();
  ctx.restore();

  // 3. Italic "POW" header with comfortable inner padding
  ctx.save();
  ctx.translate(cx - 2, cy - 42);
  ctx.transform(1, 0, -0.18, 1, 0, 0);
  ctx.font = '700 38px "VeraHumana", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#020617';
  ctx.strokeText('POW', 0, 0, 150);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('POW', 0, 0, 150);
  ctx.restore();

  // 4. Bold italic golden-yellow power value (or GUARD if nullified) with clean side padding
  const label = isNullified ? 'GUARD' : `${Math.max(0, Math.round(power))}`;
  const fontSize = isNullified
    ? 52
    : label.length >= 6
      ? 54
      : label.length >= 5
        ? 64
        : 74;

  ctx.save();
  ctx.translate(cx, cy + 20);
  ctx.transform(1, 0, -0.16, 1, 0, 0);
  ctx.font = `700 ${fontSize}px "VeraHumana", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
  ctx.shadowBlur = 6;
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#020617';
  ctx.strokeText(label, 0, 0, 166);

  const numGrad = ctx.createLinearGradient(0, -fontSize * 0.5, 0, fontSize * 0.5);
  if (isNullified) {
    numGrad.addColorStop(0.0, '#e0f2fe');
    numGrad.addColorStop(0.5, '#38bdf8');
    numGrad.addColorStop(1.0, '#0284c7');
  } else {
    numGrad.addColorStop(0.0, '#fef9c3');
    numGrad.addColorStop(0.45, '#facc15');
    numGrad.addColorStop(1.0, '#f59e0b');
  }
  ctx.fillStyle = numGrad;
  ctx.fillText(label, 0, 0, 166);
  ctx.restore();
}
