import { CircleId } from '../engine/types.ts';

export const CARD_WIDTH = 1.28;
export const CARD_HEIGHT = 1.8;
export const CARD_THICKNESS = 0.024;

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface CardTransform {
  position: Vec3;
  rotation: Vec3; // Euler XYZ in radians
  scale?: number;
}

const COL_X = {
  LEFT: -1.82,
  CENTER: 0,
  RIGHT: 1.82,
};

const ROW_Z = {
  FRONT: 1.28,
  BACK: 3.18,
};

export function getCirclePosition(circleId: CircleId, isTop: boolean): Vec3 {
  if (!isTop) {
    switch (circleId) {
      case 'FL': return { x: COL_X.LEFT, y: 0.03, z: ROW_Z.FRONT };
      case 'VC': return { x: COL_X.CENTER, y: 0.03, z: ROW_Z.FRONT };
      case 'FR': return { x: COL_X.RIGHT, y: 0.03, z: ROW_Z.FRONT };
      case 'BL': return { x: COL_X.LEFT, y: 0.03, z: ROW_Z.BACK };
      case 'BC': return { x: COL_X.CENTER, y: 0.03, z: ROW_Z.BACK };
      case 'BR': return { x: COL_X.RIGHT, y: 0.03, z: ROW_Z.BACK };
    }
  } else {
    // Mirrored for opponent
    switch (circleId) {
      case 'FL': return { x: COL_X.RIGHT, y: 0.03, z: -ROW_Z.FRONT };
      case 'VC': return { x: COL_X.CENTER, y: 0.03, z: -ROW_Z.FRONT };
      case 'FR': return { x: COL_X.LEFT, y: 0.03, z: -ROW_Z.FRONT };
      case 'BL': return { x: COL_X.RIGHT, y: 0.03, z: -ROW_Z.BACK };
      case 'BC': return { x: COL_X.CENTER, y: 0.03, z: -ROW_Z.BACK };
      case 'BR': return { x: COL_X.LEFT, y: 0.03, z: -ROW_Z.BACK };
    }
  }
}

export function getDeckPosition(index: number, isTop: boolean): Vec3 {
  const y = 0.02 + index * 0.0045;
  return isTop ? { x: -3.85, y, z: -1.85 } : { x: 3.85, y, z: 1.85 };
}

export function getDropPosition(index: number, isTop: boolean): Vec3 {
  const y = 0.02 + index * 0.005;
  return isTop ? { x: -3.85, y, z: -3.75 } : { x: 3.85, y, z: 3.75 };
}

export function getDamagePosition(index: number, isTop: boolean): Vec3 {
  const step = 0.58;
  const y = 0.03 + index * 0.014;
  return isTop
    ? { x: 3.85, y, z: -0.9 - index * step }
    : { x: -3.85, y, z: 0.9 + index * step };
}

export const GUARD_CARD_SCALE = 1;

export function getGuardPosition(index: number, total: number): Vec3 {
  // Horizontal cards at original size (width = CARD_HEIGHT) centered side-by-side up to the
  // outer width of FL..FR, then overlapping cleanly within that max width.
  const guardWidth = CARD_HEIGHT * GUARD_CARD_SCALE;
  const idealSpacing = guardWidth + 0.12;
  const maxOuterSpan = COL_X.RIGHT - COL_X.LEFT + CARD_WIDTH;
  const maxCenterSpan = Math.max(0, maxOuterSpan - guardWidth);
  const spacing = total <= 1 ? 0 : Math.min(idealSpacing, maxCenterSpan / (total - 1));
  const offset = (index - (total - 1) / 2) * spacing;
  return { x: offset, y: 0.1 + index * 0.02, z: 0 };
}

export function getHandTransform(
  index: number,
  total: number,
  isTop: boolean,
  hovered: boolean,
  selected: boolean,
  revealTop = false,
  expandBottom = true
): CardTransform {
  if (isTop) {
    // Closed: compact ~30% screen width (overlapping in equal spacing); Opened: slides down & unravels wide
    const maxSpan = revealTop ? 7.8 : 3.4;
    const spacing = total <= 1 ? 0 : Math.min(1.26, maxSpan / (total - 1));
    const centered = index - (total - 1) / 2;
    const x = centered * spacing;
    // Clean depth layering so overlapping opponent cards never clip
    const layerY = index * 0.02;
    const layerZ = index * 0.022;
    return {
      position: {
        x,
        y: (revealTop ? 2.35 : 1.7) + layerY,
        z: (revealTop ? -1.85 : -5.35) + layerZ,
      },
      rotation: { x: revealTop ? Math.PI * 0.34 : Math.PI * 0.42, y: 0, z: revealTop ? 0 : Math.PI },
    };
  }

  // Closed: compact stack; Opened: stays tight & clean without wide gaps or oversized hover pop
  const maxSpan = expandBottom ? 3.55 : 2.65;
  const spacing = total <= 1 ? 0 : Math.min(0.82, maxSpan / (total - 1));
  const centered = index - (total - 1) / 2;
  const x = centered * spacing;
  // Step strictly along the camera ray (dy/dz ≈ 2.0) so every card stays dead-level on screen with zero clipping
  const layerZ = index * 0.014;
  const layerY = index * 0.028;
  const tiltOffset = (-10 * Math.PI) / 180;

  if (!expandBottom) {
    // Tucked slightly cut off at the bottom edge, compact overlapping stack
    return {
      position: { x, y: 1.34 + layerY, z: 5.3 + layerZ },
      rotation: { x: Math.PI * 0.22 + tiltOffset, y: 0, z: 0 },
      scale: 0.73,
    };
  }

  // Expanded: compact spacing & gentle hover/select lift
  const liftY = selected ? 0.36 : hovered ? 0.24 : 0;
  const liftZ = selected ? 0.08 : hovered ? 0.05 : 0;
  const scale = selected ? 0.8 : hovered ? 0.78 : 0.68;

  return {
    position: { x, y: 1.76 + liftY + layerY, z: 4.7 + liftZ + layerZ },
    rotation: { x: Math.PI * 0.26 + tiltOffset, y: 0, z: 0 },
    scale,
  };
}
