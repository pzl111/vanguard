import { describe, expect, it } from 'vitest';
import {
  MIN_HAND_CARD_SCALE,
  PORTRAIT_DEFAULT_FOV,
  PORTRAIT_MAX_FOV,
  projectRearGuardBounds,
  SELECTED_CARD_LIFT_PX,
  solvePortraitLayout,
} from '../cameraFit.ts';

describe('Adaptive portrait hand shrinking & camera framing', () => {
  const TEST_VIEWPORTS = [
    { name: 'Tall modern phone (390x844)', w: 390, h: 844 },
    { name: 'Compact 9:16 phone (360x640)', w: 360, h: 640 },
    { name: 'Mid phone w/ address bar (390x700)', w: 390, h: 700 },
    { name: 'Screenshot-like aspect (480x850)', w: 480, h: 850 },
    { name: 'Short wide portrait (500x680)', w: 500, h: 680 },
    { name: 'Portrait tablet (768x1024)', w: 768, h: 1024 },
  ];

  for (const vp of TEST_VIEWPORTS) {
    for (const hasActions of [false, true]) {
      it(`keeps all player & opponent rear-guards unobstructed on ${vp.name} (actions=${hasActions})`, () => {
        const handBaseBottomPx = hasActions ? 124 : 72;
        const bottomUiHeightPx = hasActions ? 110 : 58;
        const topHudBottomPx = 56;
        const clearancePx = 8;
        const sideMarginPx = 6;

        const result = solvePortraitLayout({
          viewportWidth: vp.w,
          viewportHeight: vp.h,
          topHudBottomPx,
          handBaseBottomPx,
          bottomUiHeightPx,
          handCount: 5,
          selectedLiftPx: SELECTED_CARD_LIFT_PX,
          clearancePx,
          sideMarginPx,
        });

        // Card shrink is strictly capped at 10% (scale in [0.90, 1.0])
        expect(result.cardScale).toBeGreaterThanOrEqual(MIN_HAND_CARD_SCALE - 1e-6);
        expect(result.cardScale).toBeLessThanOrEqual(1.0 + 1e-6);

        // FOV stays within natural bounds
        expect(result.camera.fov).toBeGreaterThanOrEqual(PORTRAIT_DEFAULT_FOV);
        expect(result.camera.fov).toBeLessThanOrEqual(PORTRAIT_MAX_FOV + 1e-6);

        // Project all rear-guard corners of BOTH players with the solved camera
        const bounds = projectRearGuardBounds(result.camera, vp.w, vp.h);

        // Top HUD never blocks opponent's back-row rear-guards
        expect(bounds.minY).toBeGreaterThanOrEqual(result.safeTopY - 0.5);

        // Hand cards (even when selected & lifted 22px) never block player's bottom-row rear-guards
        const selectedHandTopY =
          vp.h - (handBaseBottomPx + result.cardH + SELECTED_CARD_LIFT_PX + clearancePx);
        expect(bounds.maxY).toBeLessThanOrEqual(selectedHandTopY + 0.5);

        // Left & right rear-guards stay inside the viewport horizontally
        expect(bounds.minX).toBeGreaterThanOrEqual(sideMarginPx - 0.5);
        expect(bounds.maxX).toBeLessThanOrEqual(vp.w - sideMarginPx + 0.5);
      });
    }
  }

  it('shrinks cards by at most 10% and adjusts camera when overlap still remains', () => {
    const result = solvePortraitLayout({
      viewportWidth: 390,
      viewportHeight: 680,
      topHudBottomPx: 56,
      handBaseBottomPx: 124,
      bottomUiHeightPx: 110,
      handCount: 5,
    });

    // Hits the 10% shrink cap
    expect(result.cardScale).toBeCloseTo(0.9, 4);
    expect(result.cardW).toBe(Math.round(result.baseCardW * 0.9));
    expect(result.cardH).toBe(Math.round(result.baseCardH * 0.9));

    // And then zooms/moves the camera so everything still fits
    expect(result.camera.fov).toBeGreaterThan(PORTRAIT_DEFAULT_FOV);
    const bounds = projectRearGuardBounds(result.camera, 390, 680);
    expect(bounds.minY).toBeGreaterThanOrEqual(result.safeTopY - 0.5);
    expect(bounds.maxY).toBeLessThanOrEqual(result.safeBottomY + 0.5);
  });

  it('does not shrink cards when hand is empty or there is plenty of vertical room', () => {
    const emptyHand = solvePortraitLayout({
      viewportWidth: 390,
      viewportHeight: 844,
      topHudBottomPx: 56,
      handBaseBottomPx: 72,
      bottomUiHeightPx: 58,
      handCount: 0,
    });
    expect(emptyHand.cardScale).toBe(1);

    const veryTall = solvePortraitLayout({
      viewportWidth: 430,
      viewportHeight: 1000,
      topHudBottomPx: 56,
      handBaseBottomPx: 72,
      bottomUiHeightPx: 58,
      handCount: 5,
    });
    expect(veryTall.cardScale).toBe(1);
    expect(veryTall.camera.fov).toBeLessThanOrEqual(PORTRAIT_DEFAULT_FOV + 2);
    const bounds = projectRearGuardBounds(veryTall.camera, 430, 1000);
    expect(bounds.minY).toBeGreaterThanOrEqual(veryTall.safeTopY - 0.5);
    expect(bounds.maxY).toBeLessThanOrEqual(veryTall.safeBottomY + 0.5);
  });

  it('keeps cards at 100% size when the unzoomed board can fit by centering the camera', () => {
    const result = solvePortraitLayout({
      viewportWidth: 390,
      viewportHeight: 844,
      topHudBottomPx: 56,
      handBaseBottomPx: 72,
      bottomUiHeightPx: 58,
      handCount: 5,
    });
    expect(result.cardScale).toBe(1);
    expect(result.cardW).toBe(result.baseCardW);
    expect(result.cardH).toBe(result.baseCardH);
    const bounds = projectRearGuardBounds(result.camera, 390, 844);
    expect(bounds.minY).toBeGreaterThanOrEqual(result.safeTopY - 0.5);
    expect(bounds.maxY).toBeLessThanOrEqual(result.safeBottomY + 0.5);
  });
});
