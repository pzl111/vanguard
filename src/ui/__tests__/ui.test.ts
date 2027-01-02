// @vitest-environment happy-dom
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { CARD_REGISTRY, getKageroStarterDeck, getRoyalPaladinStarterDeck } from '../../cards/starterDecks.ts';
import { MinimalVanguardApp } from '../app.ts';
import { CLAN_ICON_URLS, DeckBuilderOverlay } from '../deckBuilder.ts';
import { openAudioSettingsModal } from '../settingsModal.ts';

function findButton(root: HTMLElement, textIncludes: string): HTMLButtonElement | undefined {
  return [...root.querySelectorAll('button')].find((b) =>
    b.textContent?.includes(textIncludes)
  );
}

describe('Real Player UI Click-Through & Card Assets', () => {
  it('shows a continue prompt after startup, enters fullscreen, and dismisses it on tap', async () => {
    const requestFullscreen = vi.fn().mockResolvedValue(undefined);
    const prevRequestFullscreen = document.documentElement.requestFullscreen;
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      writable: true,
      value: requestFullscreen,
    });

    const screen = document.createElement('button');
    screen.id = 'startup-screen';
    screen.disabled = true;
    screen.innerHTML = `
      <span id="startup-title"></span>
      <span id="startup-status"></span>
      <span class="startup-spinner"></span>
      <span id="startup-action" hidden></span>
    `;
    document.body.appendChild(screen);

    const root = document.createElement('div');
    document.body.appendChild(root);
    new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: true,
    });

    expect(screen.disabled).toBe(true);
    expect(requestFullscreen).not.toHaveBeenCalled();
    await new Promise((resolve) => window.setTimeout(resolve, 700));

    expect(screen.disabled).toBe(false);
    expect(screen.querySelector('#startup-title')?.hasAttribute('hidden')).toBe(true);
    expect(screen.querySelector('#startup-status')?.hasAttribute('hidden')).toBe(true);
    expect(screen.querySelector('#startup-action')?.hasAttribute('hidden')).toBe(false);

    screen.click();
    expect(requestFullscreen).toHaveBeenCalledTimes(1);
    expect(screen.classList.contains('is-dismissed')).toBe(true);
    expect(screen.disabled).toBe(true);
    screen.remove();
    root.remove();
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      writable: true,
      value: prevRequestFullscreen,
    });
  });

  it('includes a working fullscreen toggle button in the settings modal', async () => {
    const requestFullscreen = vi.fn().mockResolvedValue(undefined);
    const prevRequestFullscreen = document.documentElement.requestFullscreen;
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      writable: true,
      value: requestFullscreen,
    });

    const container = document.createElement('div');
    document.body.appendChild(container);
    openAudioSettingsModal(container);

    const fsBtn = findButton(container, 'Fullscreen');
    expect(fsBtn).toBeTruthy();
    fsBtn!.click();
    await Promise.resolve();
    expect(requestFullscreen).toHaveBeenCalledTimes(1);

    container.remove();
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      writable: true,
      value: prevRequestFullscreen,
    });
  });

  it('still shows a Fullscreen button with guidance in settings when the Fullscreen API is unavailable (e.g. iPhone Safari)', () => {
    const prevRequestFullscreen = document.documentElement.requestFullscreen;
    const prevWebkitRequestFullscreen = (document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: unknown;
    }).webkitRequestFullscreen;
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      writable: true,
      value: undefined,
    });
    Object.defineProperty(document.documentElement, 'webkitRequestFullscreen', {
      configurable: true,
      writable: true,
      value: undefined,
    });

    const container = document.createElement('div');
    document.body.appendChild(container);
    openAudioSettingsModal(container);

    const fsBtn = findButton(container, 'Fullscreen');
    expect(fsBtn).toBeTruthy();
    fsBtn!.click();
    const hint = container.querySelector<HTMLElement>('.vg-setting-hint');
    expect(hint).toBeTruthy();
    expect(hint!.hidden).toBe(false);
    expect(hint!.textContent).toBeTruthy();

    container.remove();
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      writable: true,
      value: prevRequestFullscreen,
    });
    Object.defineProperty(document.documentElement, 'webkitRequestFullscreen', {
      configurable: true,
      writable: true,
      value: prevWebkitRequestFullscreen,
    });
  });

  it('retries auto-fullscreen on the next user tap if the startup tap fails', async () => {
    let calls = 0;
    const requestFullscreen = vi.fn().mockImplementation(() => {
      calls += 1;
      // Fail on the first two attempts (with options + fallback without options), succeed on retry
      if (calls <= 2) {
        return Promise.reject(new Error('NotAllowedError'));
      }
      return Promise.resolve(undefined);
    });
    const prevRequestFullscreen = document.documentElement.requestFullscreen;
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      writable: true,
      value: requestFullscreen,
    });

    const screen = document.createElement('button');
    screen.id = 'startup-screen';
    screen.disabled = true;
    screen.innerHTML = `
      <span id="startup-title"></span>
      <span id="startup-status"></span>
      <span class="startup-spinner"></span>
      <span id="startup-action" hidden></span>
    `;
    document.body.appendChild(screen);

    const root = document.createElement('div');
    document.body.appendChild(root);
    new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: true,
    });

    await new Promise((resolve) => window.setTimeout(resolve, 700));
    screen.click();
    await new Promise((resolve) => window.setTimeout(resolve, 20));
    const callsAfterStartup = requestFullscreen.mock.calls.length;
    expect(callsAfterStartup).toBeGreaterThanOrEqual(1);

    // Next tap retries and succeeds
    window.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => window.setTimeout(resolve, 20));
    expect(requestFullscreen.mock.calls.length).toBeGreaterThan(callsAfterStartup);

    screen.remove();
    root.remove();
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      writable: true,
      value: prevRequestFullscreen,
    });
  });

  it('lets the player pick a clan first in Select Preset and filters presets below it', () => {
    const overlay = new DeckBuilderOverlay({
      p1Deck: getRoyalPaladinStarterDeck(),
      p2Deck: getKageroStarterDeck(),
      vsBot: true,
      onStart: () => {},
    });
    const el = overlay.getElement();
    document.body.appendChild(el);

    const presetBtn = el.querySelector<HTMLButtonElement>('[data-preset-player="P1"]');
    expect(presetBtn).toBeTruthy();
    presetBtn!.click();

    const clanBtns = [...el.querySelectorAll<HTMLButtonElement>('.db-preset-clan-card')];
    expect(clanBtns.length).toBe(24);
    expect(clanBtns.slice(0, 20).every((b) => !b.disabled)).toBe(true);
    expect(clanBtns.slice(20).every((b) => b.disabled && b.classList.contains('is-locked'))).toBe(
      true
    );

    // Defaults to P1's current clan (Royal Paladin)
    expect(
      el.querySelector('.db-preset-clan-card.is-selected')?.getAttribute('data-clan')
    ).toBe('Royal Paladin');
    const rpPresets = [...el.querySelectorAll<HTMLElement>('.db-preset-card')];
    expect(rpPresets.length).toBeGreaterThan(0);
    expect(rpPresets.every((card) => card.textContent?.includes('Royal Paladin'))).toBe(true);

    // Switching clan updates the preset list below
    const kageroBtn = clanBtns.find((b) => b.dataset.clan === 'Kagero')!;
    kageroBtn.click();
    expect(
      el.querySelector('.db-preset-clan-card.is-selected')?.getAttribute('data-clan')
    ).toBe('Kagero');
    const kgPresets = [...el.querySelectorAll<HTMLElement>('.db-preset-card')];
    expect(kgPresets.length).toBeGreaterThan(0);
    expect(kgPresets.every((card) => card.textContent?.includes('Kagero'))).toBe(true);

    // Every clan emblem exists locally on disk
    for (const rel of Object.values(CLAN_ICON_URLS)) {
      const absPath = path.resolve('public', rel);
      expect(fs.existsSync(absPath), `Missing clan emblem: ${absPath}`).toBe(true);
    }

    el.remove();
  });

  it('orders Select Preset, Edit Deck, and Random top-to-bottom and shows the Vanguard card back when Random is active', () => {
    const onStart = vi.fn();
    const overlay = new DeckBuilderOverlay({
      p1Deck: getRoyalPaladinStarterDeck(),
      p2Deck: getKageroStarterDeck(),
      vsBot: true,
      onStart,
    });
    const el = overlay.getElement();
    document.body.appendChild(el);

    const p2Card = el.querySelector<HTMLElement>('[data-player-card="P2"]')!;
    const p2Buttons = [...p2Card.querySelectorAll<HTMLButtonElement>('.db-lobby-player-actions button')];
    expect(p2Buttons.map((b) => b.textContent)).toEqual(['Select Preset', 'Edit Deck', 'Random']);

    // Click Random for P2
    p2Buttons[2].click();

    const updatedP2Card = el.querySelector<HTMLElement>('[data-player-card="P2"]')!;
    const coverImg = updatedP2Card.querySelector<HTMLImageElement>('.db-lobby-cover')!;
    expect(coverImg.getAttribute('src')).toBe('cards/card_back.webp');
    expect(updatedP2Card.querySelector('.db-lobby-deck-name')?.textContent).toBe('Random Deck');
    expect(updatedP2Card.querySelector('.db-lobby-clan')?.textContent).toBe('???');
    expect(updatedP2Card.querySelector<HTMLButtonElement>('[data-random-player="P2"]')?.textContent).toBe(
      'Random ✓'
    );

    // Start Game resolves a valid 50-card preset deck for P2
    const startBtn = findButton(el, 'Start Game')!;
    expect(startBtn.disabled).toBe(false);
    startBtn.click();
    expect(onStart).toHaveBeenCalledTimes(1);
    const started = onStart.mock.calls[0][0];
    expect(started.p2Deck.deck.length).toBe(49);
    expect(started.p2Deck.starter).toBeTruthy();
    expect(started.p1Random).toBe(false);
    expect(started.p2Random).toBe(true);

    // Selecting a preset clears Random mode
    updatedP2Card.querySelector<HTMLButtonElement>('[data-preset-player="P2"]')!.click();
    el.querySelector<HTMLButtonElement>('[data-select-preset]')!.click();
    const afterPresetP2 = el.querySelector<HTMLElement>('[data-player-card="P2"]')!;
    expect(afterPresetP2.querySelector<HTMLImageElement>('.db-lobby-cover')?.getAttribute('src')).not.toBe(
      'cards/card_back.webp'
    );
    expect(afterPresetP2.querySelector<HTMLButtonElement>('[data-random-player="P2"]')?.textContent).toBe(
      'Random'
    );

    el.remove();
  });

  it('defaults enemy (P2) to Random deck and picks a different random preset deck on New Game', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const app = new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: false,
    });

    // Navigate from Main Menu -> Single Player lobby
    findButton(root, 'Single Player')!.click();

    // Enemy (P2) defaults to Random Deck in the pre-game lobby
    const p2Card = root.querySelector<HTMLElement>('[data-player-card="P2"]')!;
    expect(p2Card.querySelector<HTMLImageElement>('.db-lobby-cover')?.getAttribute('src')).toBe(
      'cards/card_back.webp'
    );
    expect(p2Card.querySelector('.db-lobby-deck-name')?.textContent).toBe('Random Deck');
    expect(p2Card.querySelector<HTMLButtonElement>('[data-random-player="P2"]')?.textContent).toBe(
      'Random ✓'
    );

    // Start the game directly with P2 defaulting to Random
    findButton(root, 'Start Game')!.click();

    const firstDeckSig = (deck: { starter: string; deck: string[] }) =>
      `${deck.starter}|${[...deck.deck].sort().join(',')}`;
    const appInternal = app as unknown as {
      p2Deck: { starter: string; deck: string[] };
      p2Random: boolean;
    };
    expect(appInternal.p2Random).toBe(true);
    const deckBeforeNewGame = firstDeckSig(appInternal.p2Deck);

    // Trigger New Game from the HUD / settings button
    const newGameBtn = findButton(root, '↻ New')!;
    expect(newGameBtn).toBeTruthy();
    newGameBtn.click();

    const deckAfterNewGame = firstDeckSig(appInternal.p2Deck);
    expect(deckAfterNewGame).not.toBe(deckBeforeNewGame);

    root.remove();
  });

  it('layers the ride animation popup below fullscreen menus (view skill, pickers, backdrops)', () => {
    const css = fs.readFileSync(path.resolve('src', 'styles.css'), 'utf8');
    const getZIndex = (selectorPattern: RegExp): number => {
      const m = css.match(selectorPattern);
      expect(m, `Missing z-index for ${selectorPattern}`).toBeTruthy();
      return Number(m![1]);
    };

    const rideZ = getZIndex(/\.reveal-banner\.ride\s*\{[^}]*z-index:\s*(\d+)/);
    const spotlightZ = getZIndex(
      /\.mobile-portrait\s+\.card-inspector\.mobile-spotlight-inspector\s*\{[^}]*z-index:\s*(\d+)/
    );
    const modalBackdropZ = getZIndex(/\.modal-backdrop\s*\{[^}]*z-index:\s*(\d+)/);
    const soulBackdropZ = getZIndex(/\.soul-viewer-backdrop\s*\{[^}]*z-index:\s*(\d+)/);
    const cardSelectZ = getZIndex(/\.picker-modal\.is-card-select\s*\{[^}]*z-index:\s*(\d+)/);
    const drawerBackdropZ = getZIndex(/\.mobile-drawer-backdrop\s*\{[^}]*z-index:\s*(\d+)/);

    expect(rideZ).toBeLessThan(spotlightZ);
    expect(rideZ).toBeLessThan(modalBackdropZ);
    expect(rideZ).toBeLessThan(soulBackdropZ);
    expect(rideZ).toBeLessThan(cardSelectZ);
    expect(rideZ).toBeLessThan(drawerBackdropZ);
  });

  it('keeps top catalog card canvases non-zero in Edit Deck even when All Clans has >48 cards', async () => {
    const overlay = new DeckBuilderOverlay({
      p1Deck: getRoyalPaladinStarterDeck(),
      p2Deck: getKageroStarterDeck(),
      vsBot: true,
      onStart: () => {},
    });
    const el = overlay.getElement();
    document.body.appendChild(el);

    el.querySelector<HTMLButtonElement>('[data-edit-player="P1"]')!.click();
    // Flush microtasks to ensure deferred LRU eviction does not zero out mounted canvases
    await Promise.resolve();

    const tiles = [...el.querySelectorAll<HTMLElement>('.db-card-tile')];
    expect(tiles.length).toBeGreaterThan(48);
    for (const tile of tiles.slice(0, 6)) {
      const canvas = tile.querySelector<HTMLCanvasElement>('canvas.db-card-canvas');
      expect(canvas).toBeTruthy();
      expect(canvas!.width).toBeGreaterThan(0);
      expect(canvas!.height).toBeGreaterThan(0);
    }

    overlay.dispose();
  });

  it('stays in Edit Deck on mobile viewport resize after returning to Main Menu from gameplay', () => {
    const prevW = window.innerWidth;
    const prevH = window.innerHeight;
    Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: 390 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, writable: true, value: 844 });

    const root = document.createElement('div');
    document.body.appendChild(root);
    const app = new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: true,
    }) as unknown as { exitToMainMenu: () => void };

    // Go from gameplay -> Main Menu -> Edit Deck
    app.exitToMainMenu();
    expect(root.querySelector('.deck-builder-overlay.is-lobby')).toBeTruthy();
    root.querySelector<HTMLButtonElement>('[data-edit-player="P1"]')!.click();
    expect(root.querySelector('.deck-builder-overlay.is-editor')).toBeTruthy();

    // Simulate mobile browser resize fired when opening the Select Clan dropdown / keyboard
    window.dispatchEvent(new Event('resize'));

    // Must remain in Edit Deck and NOT kick back to gameplay
    expect(root.querySelector('.deck-builder-overlay.is-editor')).toBeTruthy();

    root.remove();
    Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: prevW });
    Object.defineProperty(window, 'innerHeight', { configurable: true, writable: true, value: prevH });
  });

  it('has a real downloaded Vanguard Wiki .webp photo on disk for every card and card back', () => {
    for (const def of Object.values(CARD_REGISTRY)) {
      expect(def.imageUrl, `Missing imageUrl for ${def.id}`).toBeTruthy();
      const rel = def.imageUrl!.replace(/^\//, '');
      const absPath = path.resolve('public', rel);
      expect(fs.existsSync(absPath), `File missing on disk: ${absPath}`).toBe(true);
      expect(fs.statSync(absPath).size).toBeGreaterThan(5000);
    }
    const backPath = path.resolve('public', 'cards', 'card_back.webp');
    expect(fs.existsSync(backPath), 'Missing official card_back.webp').toBe(true);
    expect(fs.statSync(backPath).size).toBeGreaterThan(5000);
  });

  it('plays through Redraw -> Ride -> Main -> Battle -> Guard -> Click-to-Return Guard with zero debug text', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: true,
    });

    // Zero debug / redundant clutter & never uses "mulligan"
    expect(root.querySelector('.sidebar')).toBeNull();
    expect(root.querySelector('.phase-track')).toBeNull();
    expect(root.querySelector('.plate-counters')).toBeNull();
    expect(root.textContent).not.toContain('Viewing:');
    expect(root.textContent).not.toContain('Event Stream');
    expect(root.textContent?.toLowerCase()).not.toContain('mulligan');

    // Visual 6-pip damage gauges rendered for both players
    expect(root.querySelectorAll('.dmg-pip').length).toBe(12);

    // 1. Setup: Redraw
    expect(findButton(root, 'Confirm Redraw')).toBeTruthy();
    const handCards1 = root.querySelectorAll<HTMLElement>('.hand-dock-2d .hand-card');
    expect(handCards1.length).toBe(5);
    expect(handCards1[0].querySelector('img')?.getAttribute('src')).toMatch(
      /^cards\/(cutouts|non-cutouts)\/.*\.(webp|png|jpg)$/
    );

    handCards1[0].click();
    expect(findButton(root, 'Confirm Redraw (1)')).toBeTruthy();
    findButton(root, 'Confirm Redraw')!.click();

    // P2 Redraw
    findButton(root, 'Confirm Redraw')!.click();

    // 2. Turn 1 (P1): RIDE -> Skip Ride -> MAIN
    expect(findButton(root, 'Skip Ride')).toBeTruthy();
    findButton(root, 'Skip Ride')!.click();

    expect(findButton(root, 'End Turn')).toBeTruthy();
    // Unplayable ACT skill medallions must NOT appear
    expect(findButton(root, 'Activate Skill')).toBeUndefined();
    // Turn 1 cannot enter Battle Phase
    expect(findButton(root, 'Battle Phase')).toBeUndefined();

    // End Turn 1 -> P2 Turn 2
    findButton(root, 'End Turn')!.click();

    // 3. Turn 2 (P2): Skip Ride -> Battle Phase -> Attack P1 VC
    findButton(root, 'Skip Ride')!.click();
    expect(findButton(root, 'Battle Phase')).toBeTruthy();
    findButton(root, 'Battle Phase')!.click();

    const rows = root.querySelectorAll<HTMLElement>('.board-2d-row');
    const topField = rows[0];
    const bottomField = rows[1];
    bottomField.querySelector<HTMLElement>('.circle.vc')!.click();
    topField.querySelector<HTMLElement>('.circle.vc')!.click();

    // 4. GUARD STEP (P1): Staged Hand Guard Selection -> Confirm Guard -> Deselect
    expect(root.querySelector('.clash-meter')).toBeNull();
    expect(findButton(root, 'No Guard')).toBeTruthy();

    const p1HandCards = [
      ...root.querySelectorAll<HTMLElement>('.hand-dock-2d:not(.gc-strip) .hand-card'),
    ];
    // On a Grade 0 Vanguard (Original–Limit Break rules), pick a Grade 0 Trigger (10000 Shield icon) to guard
    const shieldCard = p1HandCards.find(
      (el) =>
        !el.classList.contains('disabled') &&
        el.querySelector('img[alt="Shield"]')?.parentElement?.textContent?.includes('10000')
    )!;
    expect(shieldCard).toBeTruthy();
    const handCountBefore = p1HandCards.length;
    const shieldCardIdx = p1HandCards.indexOf(shieldCard);
    shieldCard.click();

    // Selecting a guard card lifts/highlights it in hand (still in hand) and shows Confirm Guard
    expect(findButton(root, 'Confirm Guard')).toBeTruthy();
    const handAfterSelect = [
      ...root.querySelectorAll<HTMLElement>('.hand-dock-2d:not(.gc-strip) .hand-card'),
    ];
    expect(handAfterSelect.length).toBe(handCountBefore);
    expect(handAfterSelect[shieldCardIdx].classList.contains('selected')).toBe(true);

    // Click the selected hand card again to deselect it
    handAfterSelect[shieldCardIdx].click();

    expect(findButton(root, 'No Guard')).toBeTruthy();
    expect(
      root.querySelectorAll<HTMLElement>('.hand-dock-2d:not(.gc-strip) .hand-card').length
    ).toBe(handCountBefore);

    // Take hit -> resolve any trigger field target or heal modal if needed -> End Battle -> Turn 3
    findButton(root, 'No Guard')!.click();
    for (let i = 0; i < 6; i++) {
      const pickerCard = root.querySelector<HTMLElement>('.picker-card');
      if (pickerCard) {
        pickerCard.click();
        continue;
      }
      const fieldTarget = root.querySelector<HTMLElement>('.circle.prompt-target');
      if (fieldTarget) {
        fieldTarget.click();
        continue;
      }
    }

    findButton(root, 'End Turn')!.click();
    // Back to P1 Ride Phase on Turn 3
    expect(findButton(root, 'Skip Ride')).toBeTruthy();
  });

  it('selects trigger unit targets directly on the field and distinguishes Face-Up vs Flipped cards when healing', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const app = new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: true,
    }) as any;

    const state = app.state;
    const p1 = state.players.P1;
    // Place a second unit on P1 FL so trigger target selection has 2 field choices
    const flCardId = p1.hand.shift()!;
    state.cards[flCardId].zone = 'RC';
    state.cards[flCardId].circleId = 'FL';
    state.cards[flCardId].faceUp = true;
    p1.circles.FL = flCardId;

    // 1. Trigger Power Target -> NO modal, click directly on field unit!
    state.prompt = {
      type: 'TRIGGER_POWER_TARGET',
      playerId: 'P1',
      triggerCardId: flCardId,
      triggerType: 'CRITICAL',
      validTargetIds: [p1.circles.VC!, flCardId],
    };
    app.render();

    expect(root.querySelector('.picker-modal')).toBeNull();
    expect(root.querySelector('.trigger-prompt-box')).not.toBeNull();
    expect(root.textContent).toContain('Critical Trigger');
    expect(root.textContent).toContain('+5000 Power');
    const targets = root.querySelectorAll<HTMLElement>('.circle.prompt-target');
    expect(targets.length).toBe(2);

    state.prompt = {
      type: 'TRIGGER_EFFECT_TARGET',
      playerId: 'P1',
      triggerCardId: flCardId,
      triggerType: 'CRITICAL',
      validTargetIds: [p1.circles.VC!, flCardId],
    };
    app.render();
    expect(root.textContent).toContain('+1 Critical');

    state.cards[flCardId].orientation = 'REST';
    state.prompt = {
      type: 'TRIGGER_EFFECT_TARGET',
      playerId: 'P1',
      triggerCardId: flCardId,
      triggerType: 'STAND',
      validTargetIds: [flCardId],
    };
    app.render();
    expect(root.textContent).toContain('Stand Trigger');
    expect(root.textContent).toContain('Stand a Rear-guard');

    // 2. Heal Trigger -> shows Damage Zone picker with clear FACE-UP vs FLIPPED badges
    const dmg1 = p1.deck.shift()!;
    const dmg2 = p1.deck.shift()!;
    state.cards[dmg1].zone = 'DAMAGE';
    state.cards[dmg1].faceUp = true;
    state.cards[dmg2].zone = 'DAMAGE';
    state.cards[dmg2].faceUp = false; // Flipped (Counter Blasted)
    p1.damage.push(dmg1, dmg2);

    state.prompt = {
      type: 'TRIGGER_EFFECT_TARGET',
      playerId: 'P1',
      triggerCardId: dmg1,
      triggerType: 'HEAL',
      validTargetIds: [dmg1, dmg2],
    };
    app.render();

    expect(root.querySelector('.picker-modal')).toBeTruthy();
    expect(root.querySelectorAll('.picker-card.is-face-up').length).toBe(1);
    expect(root.querySelectorAll('.picker-card.is-face-down').length).toBe(1);
    expect(root.textContent).toContain('FACE-UP');
    expect(root.textContent).toContain('FLIPPED');
  });

  it('requires manual Ride confirmation and supports Undo / Redo for each move', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: true,
    });

    // Complete P1 & P2 Redraw -> P1 RIDE phase
    findButton(root, 'Confirm Redraw')!.click();
    findButton(root, 'Confirm Redraw')!.click();
    expect(findButton(root, 'Skip Ride')).toBeTruthy();

    // Clicking a hand card during RIDE selects it without auto-riding
    const handCards = root.querySelectorAll<HTMLElement>('.hand-dock-2d .hand-card');
    handCards[0].click();
    expect(findButton(root, 'Skip Ride')).toBeTruthy(); // still in RIDE phase!

    // Skip Ride -> MAIN phase, then Undo back to RIDE, then Redo back to MAIN
    findButton(root, 'Skip Ride')!.click();
    expect(findButton(root, 'End Turn')).toBeTruthy();

    const undoBtn = findButton(root, 'Undo')!;
    expect(undoBtn.disabled).toBe(false);
    undoBtn.click();
    expect(findButton(root, 'Skip Ride')).toBeTruthy();

    const redoBtn = findButton(root, 'Redo')!;
    expect(redoBtn.disabled).toBe(false);
    redoBtn.click();
    expect(findButton(root, 'End Turn')).toBeTruthy();
  });

  it('opens minimal pre-game screen on load (Start Game immediately or click Edit Deck), enforces deck rules, and starts with edited decks', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const app = new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
    }) as any;

    // Main Menu is shown initially -> enter Single Player lobby
    expect(root.querySelector('.deck-builder-overlay.is-main-menu')).toBeTruthy();
    findButton(root, 'Single Player')!.click();

    // Minimal pre-game lobby is shown (no full card catalog yet!)
    expect(root.querySelector('.deck-builder-overlay.is-lobby')).toBeTruthy();
    expect(root.querySelector('.db-catalog-grid')).toBeNull();
    const startBtn = () => findButton(root, 'Start Game')!;
    expect(startBtn()).toBeTruthy();
    expect(startBtn().disabled).toBe(false);

    // Click "Edit Deck" for Player 1 to open the on-demand editor
    const editP1Btn = root.querySelector<HTMLButtonElement>('button[data-edit-player="P1"]')!;
    expect(editP1Btn).toBeTruthy();
    editP1Btn.click();
    expect(root.querySelector('.deck-builder-overlay.is-editor')).toBeTruthy();

    // Editor top bar has only Done, Add Cards, and Deck (50/50)
    const headerBtns = [...root.querySelectorAll<HTMLButtonElement>('.db-header button')];
    expect(headerBtns.map((b) => b.textContent)).toEqual(['← Done', 'Add Cards', 'Deck (50/50)']);
    expect(root.querySelector('.db-card-tile canvas.db-card-canvas')).toBeTruthy();

    // Removing a card from P1 makes the deck 49/50 -> Deck tab reflects 49/50 and error banner shows
    const removeAlfredBtn = root.querySelector<HTMLButtonElement>(
      '.db-card-tile[data-card-id="rp_g3_alfred_breakride"] button[aria-label^="Remove"]'
    )!;
    expect(removeAlfredBtn).toBeTruthy();
    removeAlfredBtn.click();
    expect(root.querySelector('[data-mobile-tab="DECK"]')?.textContent).toBe('Deck (49/50)');
    expect(root.querySelector('.db-error-banner')?.textContent).toContain('50 cards');

    // Returning to lobby while invalid disables Start Game
    findButton(root, 'Done')!.click();
    expect(root.querySelector('.deck-builder-overlay.is-lobby')).toBeTruthy();
    expect(startBtn().disabled).toBe(true);

    // Re-open P1 editor and add Soul Saver Dragon to replace it -> back to 50/50 and valid!
    root.querySelector<HTMLButtonElement>('button[data-edit-player="P1"]')!.click();
    const addSsdBtn = root.querySelector<HTMLButtonElement>(
      '.db-card-tile[data-card-id="rp_g3_soul_saver"] button[aria-label^="Add"]'
    )!;
    addSsdBtn.click();
    expect(root.querySelector('[data-mobile-tab="DECK"]')?.textContent).toBe('Deck (50/50)');
    expect(root.querySelector('.db-error-banner')).toBeNull();

    // Set Barcgal as Player 1's Starting Vanguard
    const barcgalFvBtn = root.querySelector<HTMLButtonElement>(
      '.db-card-tile[data-card-id="rp_g0_barcgal"] .db-fv-btn'
    )!;
    barcgalFvBtn.click();

    // Click Done to return to minimal lobby, then open P2's visual Preset Picker and select Amber Dragon Chain
    findButton(root, 'Done')!.click();
    expect(root.querySelector('.deck-builder-overlay.is-lobby')).toBeTruthy();
    expect(startBtn().disabled).toBe(false);
    const p2PresetBtn = root.querySelector<HTMLButtonElement>('button[data-preset-player="P2"]')!;
    expect(p2PresetBtn).toBeTruthy();
    p2PresetBtn.click();
    expect(root.querySelector('.deck-builder-overlay.is-presets')).toBeTruthy();
    root.querySelector<HTMLButtonElement>('.db-preset-clan-card[data-clan="Kagero"]')!.click();
    const amberCard = root.querySelector<HTMLElement>('.db-preset-card[data-preset-id="kg_amber"]')!;
    expect(amberCard.querySelector('canvas.db-preset-art')?.getAttribute('aria-label')).toContain('Amber Dragon, Eclipse');
    const selectAmberBtn = amberCard.querySelector<HTMLButtonElement>('button[data-select-preset="kg_amber"]')!;
    selectAmberBtn.click();
    expect(root.querySelector('.deck-builder-overlay.is-lobby')).toBeTruthy();
    expect(startBtn().disabled).toBe(false);

    // Click Start Game -> closes Deck Builder & starts match with Barcgal (P1) and Amber Dragon, Dawn (P2)!
    startBtn().click();
    expect(root.querySelector('.deck-builder-overlay')).toBeNull();
    const p1Vg = app.state.cards[app.state.players.P1.circles.VC!];
    const p2Vg = app.state.cards[app.state.players.P2.circles.VC!];
    expect(p1Vg.cardDefId).toBe('rp_g0_barcgal');
    expect(p2Vg.cardDefId).toBe('kg_g0_amber_dawn');
    expect(
      Object.values(app.state.cards).some(
        (c: any) => c.ownerId === 'P1' && c.cardDefId === 'rp_g3_soul_saver'
      )
    ).toBe(true);
    root.remove();
  });

  it('keeps Grade 3 cards with activatable ACT [Hand] skills enabled on a Grade 0 VG and allows activating them', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const app = new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: true,
    }) as any;

    // Finish redraws & skip ride so P1 is in MAIN phase with a Grade 0 Vanguard
    findButton(root, 'Confirm Redraw')!.click();
    findButton(root, 'Confirm Redraw')!.click();
    findButton(root, 'Skip Ride')!.click();
    expect(app.state.phase).toBe('MAIN');

    // Place a Grade 3 Gancelot (has ACT [Hand]) and a Grade 3 Alfred (no hand skill) in the active player's hand,
    // and ensure a Blaster Blade exists in their deck.
    const state = app.state;
    const activePid = state.activePlayer;
    const activePlayer = state.players[activePid];
    const gancelotId = 'test_gancelot_hand';
    const alfredId = 'test_alfred_hand';
    const bbId = 'test_bb_deck';
    state.cards[gancelotId] = {
      instanceId: gancelotId,
      cardDefId: 'rp_g3_gancelot_lb4',
      ownerId: activePid,
      zone: 'HAND',
      orientation: 'STAND',
      faceUp: true,
    };
    state.cards[alfredId] = {
      instanceId: alfredId,
      cardDefId: 'rp_g3_alfred_breakride',
      ownerId: activePid,
      zone: 'HAND',
      orientation: 'STAND',
      faceUp: true,
    };
    state.cards[bbId] = {
      instanceId: bbId,
      cardDefId: 'rp_g2_blaster_blade',
      ownerId: activePid,
      zone: 'DECK',
      orientation: 'STAND',
      faceUp: false,
    };
    activePlayer.hand.push(gancelotId, alfredId);
    activePlayer.deck.push(bbId);
    app.render(true);

    const handCards = [...root.querySelectorAll<HTMLElement>('.hand-dock-2d .hand-card')];
    const gancelotEl = handCards.find((el) =>
      el.querySelector('img')?.getAttribute('alt')?.includes('Solitary Knight, Gancelot')
    )!;
    const alfredEl = handCards.find((el) =>
      el.querySelector('img')?.getAttribute('alt')?.includes('King of Knights, Alfred')
    )!;
    expect(gancelotEl).toBeTruthy();
    expect(alfredEl).toBeTruthy();

    // Gancelot is usable (ACT [Hand] available), while Alfred is disabled (G3 > G0 VG and no hand skill)
    expect(gancelotEl.classList.contains('disabled')).toBe(false);
    expect(alfredEl.classList.contains('disabled')).toBe(true);

    // Clicking Gancelot selects it and offers "Activate Skill" without misleading Call guidance
    gancelotEl.click();
    const activateBtn = findButton(root, 'Activate Skill');
    expect(activateBtn).toBeTruthy();
    expect(root.querySelector('.guide-banner')?.textContent).toContain('Activate skill');
    expect(root.querySelector('.guide-banner')?.textContent).not.toContain('Rear-guard circle to Call');

    // Activating Gancelot's hand skill returns it to deck and prompts/searches for Blaster Blade
    activateBtn!.click();
    expect(app.state.cards[gancelotId].zone).toBe('DECK');

    root.remove();
  });

  it('opens the Multi-ACT Skill Box when a Grade 0 starter has 2 playable ACT skills and activates the chosen one', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const app = new MinimalVanguardApp(root, {
      initialViewMode: '2D',
      initialVsBot: false,
      seed: 42,
      skipDeckSetup: true,
    }) as any;

    findButton(root, 'Confirm Redraw')!.click();
    findButton(root, 'Confirm Redraw')!.click();
    findButton(root, 'Skip Ride')!.click();
    expect(app.state.phase).toBe('MAIN');

    const state = app.state;
    const activePid = state.activePlayer;
    const activePlayer = state.players[activePid];

    // Grant 2 distinct ACT skills to the Grade 0 starter on VC
    const vcId = activePlayer.circles.VC!;
    state.grantedAbilities.push(
      {
        targetInstanceId: vcId,
        expiresAt: 'END_OF_TURN',
        ability: {
          id: 'test_g0_act_power',
          type: 'ACT',
          zones: ['VC'],
          description: 'ACT [VC]: This unit gets +2000 Power until end of turn.',
          effects: [
            {
              type: 'ADD_MODIFIER',
              target: 'SELF',
              stat: 'POWER',
              value: 2000,
              duration: 'UNTIL_END_OF_TURN',
            },
          ],
        },
      },
      {
        targetInstanceId: vcId,
        expiresAt: 'END_OF_TURN',
        ability: {
          id: 'test_g0_act_draw',
          type: 'ACT',
          zones: ['VC'],
          description: 'ACT [VC]: Draw 1 card.',
          effects: [{ type: 'DRAW', count: 1 }],
        },
      }
    );
    const handBefore = activePlayer.hand.length;
    app.render(true);

    // Click the Grade 0 starter on VC -> single compact button "Activate Skill (2)"
    const rows = root.querySelectorAll<HTMLElement>('.board-2d-row');
    const vcCircle = rows[1]?.querySelector<HTMLElement>('.circle.vc');
    expect(vcCircle).toBeTruthy();
    vcCircle!.click();

    const multiActBtn = findButton(root, 'Activate Skill (2)');
    expect(multiActBtn).toBeTruthy();

    // Clicking opens the Skill-Box Multi-ACT Chooser with both formatted skills
    multiActBtn!.click();
    const picker = root.querySelector<HTMLElement>('.ability-cutin.is-act-picker');
    expect(picker).toBeTruthy();
    const items = picker!.querySelectorAll<HTMLElement>('.act-picker-item');
    expect(items.length).toBe(2);
    expect(items[0].textContent).toContain('+2000');
    expect(items[1].textContent).toContain('Draw 1 card');

    // Click "Activate" on the 2nd skill (Draw 1) -> resolves & closes chooser
    const secondActivateBtn = items[1].querySelector<HTMLButtonElement>('.act-picker-btn');
    expect(secondActivateBtn).toBeTruthy();
    secondActivateBtn!.click();

    expect(app.state.players[activePid].hand.length).toBe(handBefore + 1);
    expect(root.querySelector('.ability-cutin.is-act-picker')).toBeNull();

    root.remove();
  });
});
