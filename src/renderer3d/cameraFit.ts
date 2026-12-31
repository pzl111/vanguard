import * as THREE from 'three';
import { CARD_HEIGHT, CARD_WIDTH } from './layout3d.ts';

export const PORTRAIT_DEFAULT_FOV = 54;
export const PORTRAIT_MAX_FOV = 66;
export const PORTRAIT_DEFAULT_LOOK_Z = 1.35;
export const PORTRAIT_MAT_POS = { x: 0, y: 0.35, z: -0.55 } as const;
export const PORTRAIT_MAT_ROT_X = (3 * Math.PI) / 180;

export const MAX_HAND_SHRINK = 0.1;
export const MIN_HAND_CARD_SCALE = 1 - MAX_HAND_SHRINK; // 0.90 (at most 10% shrink)
export const SELECTED_CARD_LIFT_PX = 22;

// Rear-guard footprint in matGroup local space covering all 6 RG circles of both players
const RG_COL_X = 1.82;
const RG_BACK_Z = 3.18;
const RG_HALF_SIZE = Math.max(CARD_HEIGHT / 2, (CARD_WIDTH * 1.46) / 2); // ~0.9344
const RG_VISUAL_PAD = 0.08;
const RG_BOUND_X = RG_COL_X + RG_HALF_SIZE + RG_VISUAL_PAD;
const RG_BOUND_Z = RG_BACK_Z + RG_HALF_SIZE + RG_VISUAL_PAD;
const RG_BOUND_Y = 0.03;

const RG_CORNER_POINTS: ReadonlyArray<readonly [number, number, number]> = [
  [-RG_BOUND_X, RG_BOUND_Y, -RG_BOUND_Z],
  [0, RG_BOUND_Y, -RG_BOUND_Z],
  [RG_BOUND_X, RG_BOUND_Y, -RG_BOUND_Z],
  [-RG_BOUND_X, RG_BOUND_Y, RG_BOUND_Z],
  [0, RG_BOUND_Y, RG_BOUND_Z],
  [RG_BOUND_X, RG_BOUND_Y, RG_BOUND_Z],
];

export interface PortraitCameraParams {
  fov: number;
  dist: number;
  lookZ: number;
  camY: number;
  camZ: number;
}

export interface ScreenBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export interface PortraitSafeInsets {
  topPx: number;
  bottomPx: number;
  sideMarginPx?: number;
}

export interface PortraitLayoutInput {
  viewportWidth: number;
  viewportHeight: number;
  topHudBottomPx: number;
  handBaseBottomPx: number;
  bottomUiHeightPx: number;
  handCount: number;
  selectedLiftPx?: number;
  clearancePx?: number;
  sideMarginPx?: number;
}

export interface PortraitLayoutResult {
  baseCardW: number;
  baseCardH: number;
  cardScale: number;
  cardW: number;
  cardH: number;
  safeTopY: number;
  safeBottomY: number;
  camera: PortraitCameraParams;
}

export function getBasePortraitCardSize(viewportWidth: number): { cardW: number; cardH: number } {
  const cardW = Math.min(143, Math.max(106, Math.round(viewportWidth * 0.3036)));
  const cardH = Math.round(cardW * (CARD_HEIGHT / CARD_WIDTH));
  return { cardW, cardH };
}

export function getDefaultPortraitCamera(aspect: number): PortraitCameraParams {
  const tanHalfV = Math.tan((PORTRAIT_DEFAULT_FOV * Math.PI) / 360);
  const tanHalfH = tanHalfV * Math.max(0.38, aspect);
  const targetHalfW = 3.12;
  const dist = Math.min(16.5, Math.max(9.6, targetHalfW / tanHalfH));
  return {
    fov: PORTRAIT_DEFAULT_FOV,
    dist,
    lookZ: PORTRAIT_DEFAULT_LOOK_Z,
    camY: dist * 0.86,
    camZ: dist * 0.48,
  };
}

// Reusable scratch objects to keep projection zero-allocation
const _scratchCam = new THREE.PerspectiveCamera(54, 0.5, 0.1, 60);
const _scratchMat = new THREE.Matrix4();
const _scratchEuler = new THREE.Euler(PORTRAIT_MAT_ROT_X, 0, 0, 'XYZ');
const _scratchQuat = new THREE.Quaternion().setFromEuler(_scratchEuler);
const _scratchPos = new THREE.Vector3(PORTRAIT_MAT_POS.x, PORTRAIT_MAT_POS.y, PORTRAIT_MAT_POS.z);
const _scratchScale = new THREE.Vector3(1, 1, 1);
_scratchMat.compose(_scratchPos, _scratchQuat, _scratchScale);
const _scratchVec = new THREE.Vector3();

export function projectRearGuardBounds(
  cam: PortraitCameraParams,
  viewportWidth: number,
  viewportHeight: number
): ScreenBounds {
  const w = Math.max(1, viewportWidth);
  const h = Math.max(1, viewportHeight);
  _scratchCam.fov = cam.fov;
  _scratchCam.aspect = w / h;
  _scratchCam.position.set(0, cam.camY, cam.camZ);
  _scratchCam.lookAt(0, 0, cam.lookZ);
  _scratchCam.updateProjectionMatrix();
  _scratchCam.updateMatrixWorld(true);

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (let i = 0; i < RG_CORNER_POINTS.length; i++) {
    const pt = RG_CORNER_POINTS[i];
    _scratchVec.set(pt[0], pt[1], pt[2]).applyMatrix4(_scratchMat).project(_scratchCam);
    const sx = ((_scratchVec.x + 1) / 2) * w;
    const sy = ((1 - _scratchVec.y) / 2) * h;
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }

  return { minX, maxX, minY, maxY };
}

function buildCameraAtZoom(
  base: PortraitCameraParams,
  zoom: number,
  lookZ: number
): PortraitCameraParams {
  const extra = Math.max(0, zoom - 1);
  const fov = Math.min(PORTRAIT_MAX_FOV, PORTRAIT_DEFAULT_FOV + extra * 18);
  const dist = base.dist * (1 + extra * 0.75);
  const deltaZ = lookZ - PORTRAIT_DEFAULT_LOOK_Z;
  return {
    fov,
    dist,
    lookZ,
    camY: dist * 0.86,
    camZ: dist * 0.48 + deltaZ,
  };
}

function centerLookZForZoom(
  base: PortraitCameraParams,
  zoom: number,
  viewportWidth: number,
  viewportHeight: number,
  targetCenterY: number
): { cam: PortraitCameraParams; bounds: ScreenBounds } {
  let lo = -3.5;
  let hi = 5.5;
  let bestCam = buildCameraAtZoom(base, zoom, PORTRAIT_DEFAULT_LOOK_Z);
  let bestBounds = projectRearGuardBounds(bestCam, viewportWidth, viewportHeight);

  for (let iter = 0; iter < 12; iter++) {
    const mid = (lo + hi) * 0.5;
    const cam = buildCameraAtZoom(base, zoom, mid);
    const bounds = projectRearGuardBounds(cam, viewportWidth, viewportHeight);
    bestCam = cam;
    bestBounds = bounds;
    const curCenterY = (bounds.minY + bounds.maxY) * 0.5;
    // Larger lookZ shifts the board UP on screen (smaller screen Y)
    if (curCenterY > targetCenterY) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  return { cam: bestCam, bounds: bestBounds };
}

function fitsWithinSafeRect(
  bounds: ScreenBounds,
  safeTopY: number,
  safeBottomY: number,
  sideMarginPx: number,
  viewportWidth: number
): boolean {
  return (
    bounds.minY >= safeTopY &&
    bounds.maxY <= safeBottomY &&
    bounds.minX >= sideMarginPx &&
    bounds.maxX <= viewportWidth - sideMarginPx
  );
}

export function solvePortraitCameraForSafeRect(
  viewportWidth: number,
  viewportHeight: number,
  safeTopY: number,
  safeBottomY: number,
  sideMarginPx = 6
): PortraitCameraParams {
  const w = Math.max(1, viewportWidth);
  const h = Math.max(1, viewportHeight);
  const clampedTop = Math.max(0, Math.min(safeTopY, h - 80));
  const clampedBottom = Math.max(clampedTop + 80, Math.min(safeBottomY, h));

  const base = getDefaultPortraitCamera(w / h);
  const baseBounds = projectRearGuardBounds(base, w, h);
  if (fitsWithinSafeRect(baseBounds, clampedTop, clampedBottom, sideMarginPx, w)) {
    return base;
  }

  const targetCenterY = (clampedTop + clampedBottom) * 0.5;

  // First try re-centering lookZ without zooming out at all
  const unzoomed = centerLookZForZoom(base, 1.0, w, h, targetCenterY);
  if (fitsWithinSafeRect(unzoomed.bounds, clampedTop, clampedBottom, sideMarginPx, w)) {
    return unzoomed.cam;
  }

  // Binary search for the minimum zoom factor that fits all rear-guards cleanly inside the safe rect
  let lo = 1.0;
  let hi = 3.2;
  let result = centerLookZForZoom(base, hi, w, h, targetCenterY).cam;

  for (let iter = 0; iter < 16; iter++) {
    const mid = (lo + hi) * 0.5;
    const candidate = centerLookZForZoom(base, mid, w, h, targetCenterY);
    if (fitsWithinSafeRect(candidate.bounds, clampedTop, clampedBottom, sideMarginPx, w)) {
      result = candidate.cam;
      hi = mid;
    } else {
      lo = mid;
    }
  }

  return result;
}

export function solvePortraitLayout(input: PortraitLayoutInput): PortraitLayoutResult {
  const w = Math.max(1, input.viewportWidth);
  const h = Math.max(1, input.viewportHeight);
  const selectedLiftPx = input.selectedLiftPx ?? SELECTED_CARD_LIFT_PX;
  const clearancePx = input.clearancePx ?? 8;
  const sideMarginPx = input.sideMarginPx ?? 6;

  const { cardW: baseCardW, cardH: baseCardH } = getBasePortraitCardSize(w);
  const defaultCam = getDefaultPortraitCamera(w / h);
  const safeTopY = Math.max(0, input.topHudBottomPx) + clearancePx;

  // Stage 1: Only shrink hand cards (by at most 10%) if full-size cards cannot fit without zooming out
  let cardScale = 1.0;
  if (input.handCount > 0) {
    const unshrunkSafeBottomY = Math.max(
      safeTopY + 80,
      Math.min(h, h - (input.handBaseBottomPx + baseCardH + selectedLiftPx + clearancePx))
    );
    const unshrunkAvailH = unshrunkSafeBottomY - safeTopY;
    const targetCenterY = (safeTopY + unshrunkSafeBottomY) * 0.5;
    const unzoomed = centerLookZForZoom(defaultCam, 1.0, w, h, targetCenterY);
    const unzoomedBoardH = unzoomed.bounds.maxY - unzoomed.bounds.minY;

    if (unzoomedBoardH > unshrunkAvailH) {
      const overflowPx = unzoomedBoardH - unshrunkAvailH;
      const neededCardH = baseCardH - overflowPx;
      cardScale = Math.max(MIN_HAND_CARD_SCALE, Math.min(1.0, neededCardH / baseCardH));
    }
  }

  const cardW = Math.round(baseCardW * cardScale);
  const cardH = Math.round(baseCardH * cardScale);

  const rawSafeBottomY =
    input.handCount > 0
      ? h - (input.handBaseBottomPx + cardH + selectedLiftPx + clearancePx)
      : h - (input.bottomUiHeightPx + clearancePx);
  const safeBottomY = Math.max(safeTopY + 80, Math.min(h, rawSafeBottomY));

  // Stage 2: If cards still overlap bottom rear-guards (or top HUD blocks opponent rear-guards),
  // adjust camera FOV, distance, and lookZ so all rear-guards of both players remain unobstructed.
  const camera = solvePortraitCameraForSafeRect(w, h, safeTopY, safeBottomY, sideMarginPx);

  return {
    baseCardW,
    baseCardH,
    cardScale,
    cardW,
    cardH,
    safeTopY,
    safeBottomY,
    camera,
  };
}
