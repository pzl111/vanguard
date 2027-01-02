import * as THREE from 'three';
import { CircleId } from '../engine/types.ts';
import { bumpTextureRevision, getCachedCardImage } from './cardTexture.ts';
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  getCirclePosition,
  getDamagePosition,
  getDeckPosition,
  getDropPosition,
} from './layout3d.ts';

export const TABLE_WIDTH = 13.5;
export const TABLE_DEPTH = 11.2;

let cachedPlaymat: THREE.CanvasTexture | null = null;

export function clearPlaymatTextureCache(): void {
  if (!cachedPlaymat) return;
  const img = cachedPlaymat.image as HTMLCanvasElement | undefined;
  if (img) {
    img.width = 0;
    img.height = 0;
  }
  cachedPlaymat.dispose();
  cachedPlaymat = null;
}

const MAT_PARTS = {
  vc: 'mat/vc_circle.jpg',
  rg: 'mat/rg_circle.jpg',
  damage: 'mat/damage_zone.jpg',
  trigger: 'mat/trigger_zone.png',
  deck: 'mat/deck_zone.jpg',
  drop: 'mat/drop_zone.jpg',
} as const;

type MatPartKey = keyof typeof MAT_PARTS;

function worldToCanvas(x: number, z: number, cw: number, ch: number): { px: number; py: number } {
  const px = ((x + TABLE_WIDTH / 2) / TABLE_WIDTH) * cw;
  const py = ((z + TABLE_DEPTH / 2) / TABLE_DEPTH) * ch;
  return { px, py };
}

function drawGuardianCircuitRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalCompositeOperation = 'screen';

  // Soft blue glow halo
  const glow = ctx.createRadialGradient(0, 0, outerR * 0.52, 0, 0, outerR * 1.15);
  glow.addColorStop(0, 'rgba(37, 99, 235, 0)');
  glow.addColorStop(0.55, 'rgba(37, 99, 235, 0.28)');
  glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, outerR * 1.15, 0, Math.PI * 2);
  ctx.fill();

  const innerR = outerR * 0.64;
  const midR = outerR * 0.82;

  // Crisp concentric blue rings
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, innerR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, outerR, 0, Math.PI * 2);
  ctx.stroke();

  // Geometric segmented tech circuit arcs between innerR and outerR
  const segs = 16;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2 + 0.04;
    const a1 = ((i + 0.72) / segs) * Math.PI * 2;
    const r = i % 2 === 0 ? midR : (midR + outerR) / 2;

    ctx.strokeStyle = i % 2 === 0 ? '#60a5fa' : '#2563eb';
    ctx.lineWidth = i % 2 === 0 ? 3.5 : 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, a0, a1);
    ctx.stroke();

    // Radial circuit connector traces
    ctx.beginPath();
    ctx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    ctx.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
    ctx.stroke();

    if (i % 3 === 0) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(a1) * r, Math.sin(a1) * r);
      ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawPart(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | undefined,
  cx: number,
  cy: number,
  w: number,
  h: number,
  upsideDown: boolean,
  additive = false
): void {
  if (!img) return;
  ctx.save();
  ctx.translate(cx, cy);
  if (upsideDown) ctx.rotate(Math.PI);
  if (additive) ctx.globalCompositeOperation = 'screen';
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.restore();
}

function paintPlaymat(
  canvas: HTMLCanvasElement,
  images: Partial<Record<MatPartKey, HTMLImageElement>>
): void {
  const cw = canvas.width;
  const ch = canvas.height;
  const ctx = canvas.getContext('2d')!;

  // 1. Sleek matte-black official Vanguard playmat background
  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 0, cw, ch);

  // Subtle dark horizontal divider & outer frame matching the sample mat
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, cw - 36, ch - 36);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(24, ch / 2);
  ctx.lineTo(cw - 24, ch / 2);
  ctx.stroke();

  const cardPxW = (CARD_WIDTH / TABLE_WIDTH) * cw;
  const cardPxH = (CARD_HEIGHT / TABLE_DEPTH) * ch;

  // 2. Center Guardian Circle: stretched HD rear-guard rune design tinted to vibrant cyber-blue
  if (images.rg) {
    ctx.save();
    ctx.translate(cw / 2, ch / 2);
    ctx.globalCompositeOperation = 'screen';
    // Shift emerald green -> true deep dark blue (no purple)
    ctx.filter = 'hue-rotate(84deg) saturate(1.65) brightness(0.68)';
    const gcW = cardPxW * 3.35;
    const gcH = cardPxW * 1.42;
    ctx.drawImage(images.rg, -gcW / 2, -gcH / 2, gcW, gcH);
    ctx.filter = 'none';
    ctx.restore();
  } else {
    drawGuardianCircuitRing(ctx, cw / 2, ch / 2, cardPxW * 1.48);
  }

  // 3. Draw both sides of the official playmat
  // (VC & RC circles are rendered as individual planes in scene3d.ts so highlights cleanly replace them)
  for (const isTop of [false, true]) {

    // Subtle column connector pins between front & back Rear-guard circles (matching sample mat)
    for (const [f, b] of [
      ['FL', 'BL'],
      ['FR', 'BR'],
    ] as [CircleId, CircleId][]) {
      const fp = getCirclePosition(f, isTop);
      const bp = getCirclePosition(b, isTop);
      const midPt = worldToCanvas(fp.x, (fp.z + bp.z) / 2, cw, ch);
      ctx.save();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
      ctx.fillStyle = 'rgba(226, 232, 240, 0.8)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(midPt.px, midPt.py - 18);
      ctx.lineTo(midPt.px, midPt.py + 18);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(midPt.px, midPt.py - 18, 5, 0, Math.PI * 2);
      ctx.arc(midPt.px, midPt.py + 18, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Trigger Zone (sits cleanly above the Deck on each player's right edge with zero overlap)
    const deckPos = getDeckPosition(0, isTop);
    const trigZ = isTop ? -0.58 : 0.58;
    const trigPt = worldToCanvas(deckPos.x, trigZ, cw, ch);
    const trigW = cardPxW * 1.12;
    const trigH = trigW * (3 / 4);
    drawPart(ctx, images.trigger, trigPt.px, trigPt.py, trigW, trigH, isTop, false);

    // Deck Zone (aligned directly under the 3D Deck pile)
    const deckPt = worldToCanvas(deckPos.x, deckPos.z, cw, ch);
    drawPart(ctx, images.deck, deckPt.px, deckPt.py, cardPxW * 1.06, cardPxH * 1.06, isTop, false);

    // Drop Zone (aligned directly under the 3D Drop pile)
    const dropPos = getDropPosition(0, isTop);
    const dropPt = worldToCanvas(dropPos.x, dropPos.z, cw, ch);
    drawPart(ctx, images.drop, dropPt.px, dropPt.py, cardPxW * 1.06, cardPxH * 1.06, isTop, false);

    // Damage Zone (vertical silver strip aligned along the 6 Damage slots)
    const d0 = getDamagePosition(0, isTop);
    const d5 = getDamagePosition(5, isTop);
    const dmgPt = worldToCanvas(d0.x, (d0.z + d5.z) / 2, cw, ch);
    const dmgW = cardPxH * 1.02;
    const dmgH = ((Math.abs(d5.z - d0.z) + CARD_WIDTH * 1.05) / TABLE_DEPTH) * ch;
    drawPart(ctx, images.damage, dmgPt.px, dmgPt.py, dmgW, dmgH, isTop, false);
  }
}

export function getPlaymatTexture(maxAnisotropy = 16): THREE.CanvasTexture {
  if (cachedPlaymat) return cachedPlaymat;

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1696;

  cachedPlaymat = new THREE.CanvasTexture(canvas);
  cachedPlaymat.colorSpace = THREE.SRGBColorSpace;
  cachedPlaymat.anisotropy = maxAnisotropy;
  cachedPlaymat.minFilter = THREE.LinearMipmapLinearFilter;
  cachedPlaymat.magFilter = THREE.LinearFilter;
  cachedPlaymat.generateMipmaps = true;

  const loaded: Partial<Record<MatPartKey, HTMLImageElement>> = {};
  let repaintScheduled = false;
  const scheduleRepaint = () => {
    if (repaintScheduled) return;
    repaintScheduled = true;
    queueMicrotask(() => {
      repaintScheduled = false;
      paintPlaymat(canvas, loaded);
      if (cachedPlaymat) {
        cachedPlaymat.needsUpdate = true;
        bumpTextureRevision();
      }
    });
  };

  for (const [key, url] of Object.entries(MAT_PARTS) as [MatPartKey, string][]) {
    const existing = getCachedCardImage(url);
    if (existing) {
      loaded[key] = existing;
      continue;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loaded[key] = img;
      scheduleRepaint();
    };
    img.src = url;
  }

  paintPlaymat(canvas, loaded);
  cachedPlaymat.needsUpdate = true;
  bumpTextureRevision();

  return cachedPlaymat;
}
