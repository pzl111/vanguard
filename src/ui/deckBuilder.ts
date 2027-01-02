import { DeckConfig, validateDeck } from '../cards/registry.ts';
import {
  CARD_REGISTRY,
  DECK_PRESETS,
  DeckPreset,
  getKageroStarterDeck,
  getRoyalPaladinStarterDeck,
} from '../cards/starterDecks.ts';
import { CardDefinition, PlayerId } from '../engine/types.ts';
import {
  isSupabaseConfigured,
  isValidRoomCode,
  normalizeRoomCode,
  type MatchStartPayload,
  OnlineRoomClient,
} from '../net/multiplayer.ts';
import {
  createCardFaceCanvas,
  getHandCardCanvas,
  TRIGGER_ICON_URLS,
} from '../renderer3d/cardTexture.ts';
import { fitButtonsIn, fitSpotlightInspector } from './fitButtons.ts';
import { openAudioSettingsModal } from './settingsModal.ts';
import { playMenuClickSound } from './sound.ts';

const PLAYER_NAME_STORAGE_KEY = 'vg_online_player_name';

function getSavedPlayerName(): string {
  try {
    return window.localStorage.getItem(PLAYER_NAME_STORAGE_KEY)?.trim() || '';
  } catch {
    return '';
  }
}

function savePlayerName(name: string): void {
  try {
    window.localStorage.setItem(PLAYER_NAME_STORAGE_KEY, name.trim());
  } catch {
    // Ignore storage errors
  }
}

function getInviteLinkForRoom(code: string): string {
  if (typeof window === 'undefined') return code;
  const url = new URL(window.location.href);
  url.searchParams.set('room', code);
  return url.toString();
}

export type MenuViewKind = 'MAIN_MENU' | 'LOBBY' | 'MULTIPLAYER';

export interface DeckBuilderOptions {
  p1Deck: DeckConfig;
  p2Deck: DeckConfig;
  p1Random?: boolean;
  p2Random?: boolean;
  vsBot: boolean;
  initialView?: MenuViewKind;
  initialRoomCode?: string;
  allowCancel?: boolean;
  formatSkillHtml?: (text: string) => string;
  onStart: (result: {
    p1Deck: DeckConfig;
    p2Deck: DeckConfig;
    p1Random: boolean;
    p2Random: boolean;
    vsBot: boolean;
  }) => void;
  onOnlineMatchReady?: (result: {
    room: OnlineRoomClient;
    payload: MatchStartPayload;
    localRole: PlayerId;
    p1Deck: DeckConfig;
    p1Random: boolean;
  }) => void;
  onCancel?: () => void;
}

type ClanFilter =
  | 'ALL'
  | 'Royal Paladin'
  | 'Oracle Think Tank'
  | 'Angel Feather'
  | 'Shadow Paladin'
  | 'Gold Paladin'
  | 'Kagero'
  | 'Tachikaze'
  | 'Nubatama'
  | 'Murakumo'
  | 'Narukami'
  | 'Nova Grappler'
  | 'Dimension Police'
  | 'Spike Brothers'
  | 'Dark Irregulars'
  | 'Pale Moon'
  | 'Granblue'
  | 'Bermuda Triangle'
  | 'Aqua Force'
  | 'Megacolony'
  | 'Great Nature'
  | 'Neo Nectar';
type GradeFilter = 'ALL' | '0' | '1' | '2' | '3' | 'TRIGGER';
type MobileTab = 'CATALOG' | 'DECK';
type ViewState =
  | { kind: 'MAIN_MENU' }
  | { kind: 'LOBBY' }
  | { kind: 'MULTIPLAYER' }
  | { kind: 'PRESETS'; playerId: PlayerId; selectedClan?: string; returnTo: 'LOBBY' | 'MULTIPLAYER' }
  | { kind: 'EDITOR'; playerId: PlayerId; returnTo: 'LOBBY' | 'MULTIPLAYER' };

export const CLAN_ICON_URLS: Record<string, string> = {
  'Royal Paladin': 'icons/clans/Icon_RoyalPaladin.webp',
  'Oracle Think Tank': 'icons/clans/Icon_OracleThinkTank.webp',
  'Angel Feather': 'icons/clans/Icon_AngelFeather.webp',
  'Shadow Paladin': 'icons/clans/Icon_ShadowPaladin.webp',
  'Gold Paladin': 'icons/clans/Icon_GoldPaladin.webp',
  Genesis: 'icons/clans/Icon_Genesis.webp',
  Kagero: 'icons/clans/Icon_Kagero.webp',
  Nubatama: 'icons/clans/Icon_Nubatama.webp',
  Tachikaze: 'icons/clans/Icon_Tachikaze.webp',
  Murakumo: 'icons/clans/Icon_Murakumo.webp',
  Narukami: 'icons/clans/Icon_Narukami.webp',
  'Nova Grappler': 'icons/clans/Icon_NovaGrappler.webp',
  'Dimension Police': 'icons/clans/Icon_DimensionPolice.webp',
  'Link Joker': 'icons/clans/Icon_LinkJoker.webp',
  'Spike Brothers': 'icons/clans/Icon_SpikeBrothers.webp',
  'Dark Irregulars': 'icons/clans/Icon_DarkIrregulars.webp',
  'Pale Moon': 'icons/clans/Icon_PaleMoon.webp',
  'Gear Chronicle': 'icons/clans/Icon_GearChronicle.webp',
  Granblue: 'icons/clans/Icon_Granblue.webp',
  'Bermuda Triangle': 'icons/clans/Icon_BermudaTriangle.webp',
  'Aqua Force': 'icons/clans/Icon_AquaForce.webp',
  Megacolony: 'icons/clans/Icon_Megacolony.webp',
  'Great Nature': 'icons/clans/Icon_GreatNature.webp',
  'Neo Nectar': 'icons/clans/Icon_NeoNectar.webp',
};

type ClanTone = 'rp' | 'kagero' | 'sp' | 'di' | 'sg' | 'mg' | 'zoo';

function getClanTone(clan: string): ClanTone {
  if (
    clan === 'Kagero' ||
    clan === 'Nubatama' ||
    clan === 'Tachikaze' ||
    clan === 'Murakumo' ||
    clan === 'Narukami'
  ) {
    return 'kagero';
  }
  if (clan === 'Shadow Paladin') return 'sp';
  if (
    clan === 'Dark Irregulars' ||
    clan === 'Spike Brothers' ||
    clan === 'Pale Moon' ||
    clan === 'Gear Chronicle'
  ) {
    return 'di';
  }
  if (clan === 'Nova Grappler' || clan === 'Dimension Police' || clan === 'Link Joker') {
    return 'sg';
  }
  if (clan === 'Granblue' || clan === 'Bermuda Triangle' || clan === 'Aqua Force') {
    return 'mg';
  }
  if (clan === 'Megacolony' || clan === 'Great Nature' || clan === 'Neo Nectar') {
    return 'zoo';
  }
  return 'rp';
}

function cloneDeck(d: DeckConfig): DeckConfig {
  return { starter: d.starter, deck: [...d.deck] };
}

function deckSignature(d: DeckConfig): string {
  return `${d.starter}|${[...d.deck].sort().join(',')}`;
}

function matchPreset(d: DeckConfig): DeckPreset | null {
  const sig = deckSignature(d);
  return DECK_PRESETS.find((p) => deckSignature(p.getDeck()) === sig) ?? null;
}

export function pickRandomPresetDeck(excludeDeck?: DeckConfig): DeckConfig {
  const excludeSig = excludeDeck ? deckSignature(excludeDeck) : null;
  const candidates =
    excludeSig && DECK_PRESETS.length > 1
      ? DECK_PRESETS.filter((p) => deckSignature(p.getDeck()) !== excludeSig)
      : DECK_PRESETS;
  const pool = candidates.length > 0 ? candidates : DECK_PRESETS;
  const idx = Math.floor(Math.random() * pool.length);
  const preset = pool[idx] ?? DECK_PRESETS[0];
  return cloneDeck(preset.getDeck());
}

function getDeckCoverCard(d: DeckConfig): CardDefinition | null {
  const preset = matchPreset(d);
  if (preset && CARD_REGISTRY[preset.coverCardId]) {
    return CARD_REGISTRY[preset.coverCardId];
  }
  // Fallback for custom decks: pick the highest-grade (and most-copied) unit in the deck
  const counts = new Map<string, number>();
  for (const id of d.deck) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  let best: CardDefinition | null = null;
  let bestScore = -1;
  for (const [id, count] of counts.entries()) {
    const def = CARD_REGISTRY[id];
    if (!def) continue;
    const score = def.grade * 100000 + def.basePower + count * 100;
    if (score > bestScore) {
      bestScore = score;
      best = def;
    }
  }
  return best ?? CARD_REGISTRY[d.starter] ?? null;
}

function getDeckStats(d: DeckConfig) {
  const all = [d.starter, ...d.deck];
  let triggers = 0;
  let heal = 0;
  let sentinels = 0;
  const clanCounts: Record<string, number> = {};
  const nameCounts: Record<string, number> = {};

  for (const id of all) {
    const def = CARD_REGISTRY[id];
    if (!def) continue;
    clanCounts[def.clan] = (clanCounts[def.clan] ?? 0) + 1;
    nameCounts[def.name] = (nameCounts[def.name] ?? 0) + 1;
    if (def.triggerType) {
      triggers++;
      if (def.triggerType === 'HEAL') heal++;
    }
    if (def.tags?.includes('SENTINEL')) sentinels++;
  }

  const clans = Object.entries(clanCounts).sort((a, b) => b[1] - a[1]);
  const clanLabel =
    clans.length === 0 ? 'Empty' : clans.length === 1 ? clans[0][0] : `${clans[0][0]} / Mixed`;

  return {
    total: all.length,
    triggers,
    heal,
    sentinels,
    clanLabel,
    maxCopies: Math.max(0, ...Object.values(nameCounts)),
  };
}

export class DeckBuilderOverlay {
  private el: HTMLElement;
  private p1Deck: DeckConfig;
  private p2Deck: DeckConfig;
  private randomPlayers: Record<PlayerId, boolean> = { P1: false, P2: false };
  private vsBot: boolean;
  private view: ViewState = { kind: 'LOBBY' };
  private mpRoom: OnlineRoomClient | null = null;
  private mpHandoffComplete = false;
  private mpMode: 'CHOOSING' | 'WAITING_HOST' | 'JOINING' = 'CHOOSING';
  private mpStatusMessage = '';
  private mpStatusTone: 'neutral' | 'ok' | 'err' = 'neutral';
  private mpRoomCode = '';
  private mpPlayerName = 'Fighter';
  private mobileTab: MobileTab = 'CATALOG';
  private clanFilter: ClanFilter = 'ALL';
  private gradeFilter: GradeFilter = 'ALL';
  private searchQuery = '';
  private holdOverlayEl: HTMLDivElement | null = null;
  private holdLastTouchY: number | null = null;
  private catalogObserver: IntersectionObserver | null = null;
  private readonly dismissHoldOverlay = () => {
    this.hideHoldInspector();
  };
  private readonly onHoldTouchEnd = (ev: TouchEvent) => {
    if (ev.touches.length === 0) {
      this.hideHoldInspector();
    }
  };
  private readonly onHoldTouchMove = (ev: TouchEvent) => {
    if (!this.holdOverlayEl) {
      this.holdLastTouchY = null;
      return;
    }
    const touch = ev.touches[0];
    if (!touch) return;
    ev.preventDefault();
    const skillsEl = this.holdOverlayEl.querySelector<HTMLElement>('.mobile-spotlight-skills');
    if (skillsEl && this.holdLastTouchY !== null && skillsEl.scrollHeight > skillsEl.clientHeight) {
      skillsEl.scrollTop += this.holdLastTouchY - touch.clientY;
    }
    this.holdLastTouchY = touch.clientY;
  };
  private readonly onHoldPointerUp = (ev: PointerEvent) => {
    if (ev.pointerType !== 'touch') {
      this.hideHoldInspector();
    }
  };
  private options: DeckBuilderOptions;

  constructor(options: DeckBuilderOptions) {
    this.options = options;
    this.p1Deck = cloneDeck(options.p1Deck);
    this.p2Deck = cloneDeck(options.p2Deck);
    this.randomPlayers = {
      P1: Boolean(options.p1Random),
      P2: Boolean(options.p2Random),
    };
    this.vsBot = options.vsBot;
    const defaultView: MenuViewKind = options.onOnlineMatchReady ? 'MAIN_MENU' : 'LOBBY';
    this.view = { kind: options.initialView ?? defaultView };
    this.mpRoomCode = normalizeRoomCode(options.initialRoomCode ?? '');
    this.mpPlayerName = getSavedPlayerName() || 'Fighter';
    if (!isSupabaseConfigured()) {
      this.mpStatusMessage = 'Online multiplayer is not configured.';
      this.mpStatusTone = 'err';
    }
    this.el = document.createElement('div');
    this.el.className = 'deck-builder-overlay';
    this.el.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement | null;
      const btn = target?.closest('button');
      if (btn && !btn.disabled) {
        playMenuClickSound();
      }
    });
    if (typeof window !== 'undefined') {
      window.addEventListener('touchend', this.onHoldTouchEnd, true);
      window.addEventListener('touchmove', this.onHoldTouchMove, { capture: true, passive: false });
      window.addEventListener('pointerup', this.onHoldPointerUp, true);
      window.addEventListener('blur', this.dismissHoldOverlay);
    }
    this.render();
  }

  private showHoldInspector(def: CardDefinition): void {
    this.hideHoldInspector();
    const fmt = this.options.formatSkillHtml ?? ((t: string) => t);
    const skillLabel =
      def.skillIcon === 'TWIN_DRIVE'
        ? 'TwinDrive!!'
        : def.skillIcon === 'INTERCEPT'
          ? 'Intercept'
          : 'Boost';
    const shieldPart = def.baseShield > 0 ? ` · SHIELD ${def.baseShield}` : '';
    const trigPart = def.triggerType ? ` · ${def.triggerType} TRIGGER` : '';

    const abilitiesHtml =
      def.abilities.length > 0
        ? def.abilities
            .map((a) => `<div class="vg-insp-skill-line">${fmt(a.description)}</div>`)
            .join('')
        : `<div class="vg-insp-skill-line">${fmt(
            `${skillLabel} unit${def.triggerType ? ` • ${def.triggerType} Trigger (+5000 Power)` : ''}.`
          )}</div>`;

    const overlay = document.createElement('div');
    overlay.className = 'db-hold-inspector';

    const inner = document.createElement('div');
    inner.className = 'mobile-spotlight-stack';

    const cardCanvas = createCardFaceCanvas(def, def.basePower, def.baseCritical);
    cardCanvas.classList.add('mobile-spotlight-card');
    inner.appendChild(cardCanvas);

    const box = document.createElement('div');
    box.className = 'mobile-spotlight-box';
    box.innerHTML = `
      <div class="mobile-spotlight-top-border" aria-hidden="true">
        <svg class="mobile-spotlight-top-svg" viewBox="0 0 600 20" preserveAspectRatio="none">
          <defs>
            <linearGradient id="dbMsGoldBeam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#f59e0b" stop-opacity="0" />
              <stop offset="4%" stop-color="#f59e0b" stop-opacity="0" />
              <stop offset="20%" stop-color="#fbbf24" stop-opacity="0.78" />
              <stop offset="42%" stop-color="#fef08a" stop-opacity="1" />
              <stop offset="50%" stop-color="#ffffff" stop-opacity="1" />
              <stop offset="58%" stop-color="#fef08a" stop-opacity="1" />
              <stop offset="80%" stop-color="#fbbf24" stop-opacity="0.78" />
              <stop offset="96%" stop-color="#f59e0b" stop-opacity="0" />
              <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="dbMsCyanSub" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0" />
              <stop offset="14%" stop-color="#38bdf8" stop-opacity="0" />
              <stop offset="32%" stop-color="#67e8f9" stop-opacity="0.72" />
              <stop offset="50%" stop-color="#e0f2fe" stop-opacity="0.9" />
              <stop offset="68%" stop-color="#67e8f9" stop-opacity="0.72" />
              <stop offset="86%" stop-color="#38bdf8" stop-opacity="0" />
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
            </linearGradient>
          </defs>
          <polyline points="0,15 186,15 204,7 272,7 284,15 316,15 328,7 396,7 414,15 600,15" fill="none" stroke="url(#dbMsGoldBeam)" stroke-width="2.2" />
          <line x1="60" y1="18.5" x2="540" y2="18.5" stroke="url(#dbMsCyanSub)" stroke-width="1" />
          <polygon points="214,11 262,11 258,14 218,14" fill="#fde047" opacity="0.78" />
          <polygon points="338,11 386,11 382,14 342,14" fill="#fde047" opacity="0.78" />
          <polygon points="300,3 309,11 300,19 291,11" fill="#071326" stroke="#fef08a" stroke-width="1.6" />
          <polygon points="300,7 304,11 300,15 296,11" fill="#ffffff" />
        </svg>
      </div>
      <div class="mobile-spotlight-rune-wrap" aria-hidden="true">
        <img class="mobile-spotlight-rune-img" src="mat/vc_circle_rune.png" alt="" />
      </div>
      <div class="mobile-spotlight-content">
        <div class="mobile-insp-kicker">G${def.grade} · ${def.clan} · ${skillLabel}${shieldPart}${trigPart}</div>
        <div class="ability-cutin-title">${def.name}</div>
        <div class="mobile-spotlight-divider" aria-hidden="true"></div>
        <div class="ability-cutin-desc mobile-spotlight-skills">${abilitiesHtml}</div>
      </div>
    `;
    inner.appendChild(box);
    overlay.appendChild(inner);
    document.body.appendChild(overlay);
    this.holdOverlayEl = overlay;
    const skillsEl = box.querySelector<HTMLElement>('.mobile-spotlight-skills');
    if (skillsEl) {
      fitSpotlightInspector(inner, cardCanvas, skillsEl);
    }
  }

  private hideHoldInspector(): void {
    this.holdLastTouchY = null;
    if (this.holdOverlayEl) {
      this.holdOverlayEl.remove();
      this.holdOverlayEl = null;
    }
  }

  private attachHoldToInspect(el: HTMLElement, def: CardDefinition): void {
    let timer: number | null = null;
    let longPressed = false;
    let startX = 0;
    let startY = 0;

    const cancel = () => {
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
    };

    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0 && ev.pointerType === 'mouse') return;
      const target = ev.target as HTMLElement | null;
      if (target?.closest('button')) return;
      longPressed = false;
      startX = ev.clientX;
      startY = ev.clientY;
      cancel();
      timer = window.setTimeout(() => {
        timer = null;
        longPressed = true;
        this.showHoldInspector(def);
      }, 260);
    });
    el.addEventListener('pointermove', (ev) => {
      if (timer === null) return;
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) {
        cancel();
      }
    });
    el.addEventListener('pointerup', (ev) => {
      cancel();
      if (longPressed && ev.pointerType !== 'touch') this.hideHoldInspector();
    });
    el.addEventListener('pointercancel', () => {
      cancel();
    });
    el.addEventListener('pointerleave', () => {
      cancel();
    });
    el.addEventListener(
      'click',
      (ev) => {
        if (longPressed) {
          longPressed = false;
          ev.preventDefault();
          ev.stopPropagation();
        }
      },
      true
    );
  }

  public getElement(): HTMLElement {
    return this.el;
  }

  public dispose(): void {
    if (this.mpRoom && !this.mpHandoffComplete) {
      void this.mpRoom.disconnect();
      this.mpRoom = null;
    }
    this.catalogObserver?.disconnect();
    this.catalogObserver = null;
    this.hideHoldInspector();
    if (typeof window !== 'undefined') {
      window.removeEventListener('touchend', this.onHoldTouchEnd, true);
      window.removeEventListener('touchmove', this.onHoldTouchMove, true);
      window.removeEventListener('pointerup', this.onHoldPointerUp, true);
      window.removeEventListener('blur', this.dismissHoldOverlay);
    }
    for (const canvas of this.el.querySelectorAll('canvas')) {
      canvas.width = 0;
      canvas.height = 0;
    }
    this.el.remove();
  }

  private getDeck(pid: PlayerId): DeckConfig {
    return pid === 'P1' ? this.p1Deck : this.p2Deck;
  }

  private setDeck(pid: PlayerId, deck: DeckConfig): void {
    if (pid === 'P1') this.p1Deck = deck;
    else this.p2Deck = deck;
  }

  private resolveDeckForStart(pid: PlayerId): DeckConfig {
    if (this.randomPlayers[pid] && DECK_PRESETS.length > 0) {
      return pickRandomPresetDeck();
    }
    return cloneDeck(this.getDeck(pid));
  }

  private getCardCountInDeck(deck: DeckConfig, defId: string): number {
    let count = deck.starter === defId ? 1 : 0;
    for (const id of deck.deck) {
      if (id === defId) count++;
    }
    return count;
  }

  private getNameCountInDeck(deck: DeckConfig, name: string): number {
    let count = CARD_REGISTRY[deck.starter]?.name === name ? 1 : 0;
    for (const id of deck.deck) {
      if (CARD_REGISTRY[id]?.name === name) count++;
    }
    return count;
  }

  private addCard(pid: PlayerId, defId: string): void {
    const def = CARD_REGISTRY[defId];
    if (!def) return;
    const deck = this.getDeck(pid);
    if (this.getNameCountInDeck(deck, def.name) >= 4) return;
    deck.deck.push(defId);
    this.render();
  }

  private removeCard(pid: PlayerId, defId: string): void {
    const deck = this.getDeck(pid);
    const idx = deck.deck.lastIndexOf(defId);
    if (idx === -1) return;
    deck.deck.splice(idx, 1);
    this.render();
  }

  private setStarter(pid: PlayerId, defId: string): void {
    const def = CARD_REGISTRY[defId];
    if (!def || def.grade !== 0) return;
    const deck = this.getDeck(pid);
    if (deck.starter === defId) return;
    deck.starter = defId;
    while (this.getNameCountInDeck(deck, def.name) > 4) {
      const idx = deck.deck.findIndex((id) => CARD_REGISTRY[id]?.name === def.name);
      if (idx === -1) break;
      deck.deck.splice(idx, 1);
    }
    this.render();
  }

  private getFilteredCatalog(): CardDefinition[] {
    const q = this.searchQuery.trim().toLowerCase();
    return Object.values(CARD_REGISTRY)
      .filter((def) => {
        if (this.clanFilter !== 'ALL' && def.clan !== this.clanFilter) return false;
        if (this.gradeFilter === 'TRIGGER') {
          if (!def.triggerType) return false;
        } else if (this.gradeFilter !== 'ALL') {
          if (def.grade !== Number(this.gradeFilter)) return false;
        }
        if (q) {
          const hay = [
            def.name,
            def.clan,
            def.race ?? '',
            def.triggerType ?? '',
            ...def.abilities.map((a) => a.description),
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.clan !== b.clan) return a.clan.localeCompare(b.clan);
        if (a.grade !== b.grade) return b.grade - a.grade;
        return a.name.localeCompare(b.name);
      });
  }

  public getP1Deck(): DeckConfig {
    return cloneDeck(this.p1Deck);
  }

  public isP1Random(): boolean {
    return this.randomPlayers.P1;
  }

  private disconnectWaitingMpRoom(): void {
    if (this.mpRoom && !this.mpHandoffComplete) {
      void this.mpRoom.disconnect();
      this.mpRoom = null;
    }
    this.mpMode = 'CHOOSING';
    this.mpStatusMessage = isSupabaseConfigured()
      ? ''
      : 'Online multiplayer is not configured.';
    this.mpStatusTone = isSupabaseConfigured() ? 'neutral' : 'err';
  }

  private render(): void {
    this.catalogObserver?.disconnect();
    this.catalogObserver = null;
    if (this.view.kind === 'MAIN_MENU') {
      this.renderMainMenu();
    } else if (this.view.kind === 'LOBBY') {
      this.renderLobby();
    } else if (this.view.kind === 'MULTIPLAYER') {
      this.renderMultiplayer();
    } else if (this.view.kind === 'PRESETS') {
      this.renderPresetPicker(this.view.playerId, this.view.selectedClan, this.view.returnTo);
    } else {
      this.renderEditor(this.view.playerId, this.view.returnTo);
    }
    fitButtonsIn(this.el);
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => fitButtonsIn(this.el));
    }
  }

  private createLobbyHeader(): HTMLElement {
    const head = document.createElement('div');
    head.className = 'db-lobby-head';
    head.innerHTML = `
      <img class="db-lobby-logo" src="./icons/vg_logo.png" alt="Cardfight!! Vanguard" />
    `;
    const settingsBtn = document.createElement('button');
    settingsBtn.type = 'button';
    settingsBtn.className = 'db-lobby-settings-btn';
    settingsBtn.setAttribute('aria-label', 'Settings');
    settingsBtn.title = 'Settings';
    settingsBtn.textContent = '⚙';
    settingsBtn.onclick = () => openAudioSettingsModal();
    head.appendChild(settingsBtn);
    return head;
  }

  private renderMainMenu(): void {
    this.el.className = 'deck-builder-overlay is-lobby is-main-menu';
    this.el.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'db-lobby-card db-main-menu-card';

    const topBar = document.createElement('div');
    topBar.className = 'db-main-menu-topbar';
    const settingsBtn = document.createElement('button');
    settingsBtn.type = 'button';
    settingsBtn.className = 'db-lobby-settings-btn';
    settingsBtn.setAttribute('aria-label', 'Settings');
    settingsBtn.title = 'Settings';
    settingsBtn.textContent = '⚙';
    settingsBtn.onclick = () => openAudioSettingsModal();
    topBar.appendChild(settingsBtn);
    card.appendChild(topBar);

    const center = document.createElement('div');
    center.className = 'db-main-menu-center';

    const logo = document.createElement('img');
    logo.className = 'db-main-menu-logo';
    logo.src = './icons/vg_logo.png';
    logo.alt = 'Cardfight!! Vanguard';

    const spBtn = document.createElement('button');
    spBtn.type = 'button';
    spBtn.className = 'db-btn secondary db-main-menu-btn';
    spBtn.textContent = 'Single Player';
    spBtn.onclick = () => {
      this.view = { kind: 'LOBBY' };
      this.render();
    };

    const mpBtn = document.createElement('button');
    mpBtn.type = 'button';
    mpBtn.className = 'db-btn secondary db-main-menu-btn';
    mpBtn.textContent = 'Multiplayer';
    mpBtn.onclick = () => {
      this.view = { kind: 'MULTIPLAYER' };
      this.render();
    };

    center.append(logo, spBtn, mpBtn);
    card.appendChild(center);
    this.el.appendChild(card);
  }

  private createLobbyPlayerBox(
    pid: PlayerId,
    title: string,
    valid: boolean,
    errors: string[],
    overrides?: {
      disabled?: boolean;
      onRandom?: () => void;
      onSelectPreset?: () => void;
      onEditDeck?: () => void;
    }
  ): HTMLElement {
    const isRandom = this.randomPlayers[pid];
    const deck = this.getDeck(pid);
    const stats = getDeckStats(deck);
    const preset = matchPreset(deck);
    const cover = getDeckCoverCard(deck);
    const starterDef = CARD_REGISTRY[deck.starter];
    const clanTone = isRandom ? 'rp' : getClanTone(stats.clanLabel.split(' / ')[0]);

    const box = document.createElement('div');
    box.className = `db-lobby-player tone-${clanTone} ${valid ? 'is-valid' : 'is-invalid'}${isRandom ? ' is-random' : ''}`;
    box.dataset.playerCard = pid;

    const hero = document.createElement('div');
    hero.className = 'db-lobby-hero';

    if (isRandom || cover) {
      const coverWrap = document.createElement('div');
      coverWrap.className = `db-lobby-cover-wrap${!isRandom ? ' is-vg-card' : ''}`;
      if (isRandom) {
        const img = document.createElement('img');
        img.className = 'db-lobby-cover';
        img.src = 'cards/card_back.webp';
        img.alt = 'Cardfight!! Vanguard Card Back';
        coverWrap.appendChild(img);
      } else if (cover) {
        const canvas = createCardFaceCanvas(cover, cover.basePower, cover.baseCritical);
        canvas.classList.add('db-lobby-cover');
        coverWrap.appendChild(canvas);
      }
      hero.appendChild(coverWrap);
    }

    const info = document.createElement('div');
    info.className = 'db-lobby-info';
    const totalDisplay = isRandom ? 50 : stats.total;
    info.innerHTML = `
      <div class="db-lobby-role-row">
        <span class="db-lobby-role">${title}</span>
        <span class="db-lobby-status ${valid ? 'ok' : 'err'}">
          ${valid ? `✓ ${totalDisplay}/50` : `⚠ ${totalDisplay}/50`}
        </span>
      </div>
      <div class="db-lobby-deck-name">${isRandom ? 'Random Deck' : preset ? preset.name : 'Custom Deck'}</div>
      <div class="db-lobby-clan">${isRandom ? '???' : stats.clanLabel}</div>
      <div class="db-lobby-fv">Ace: ${isRandom ? '???' : (cover?.name ?? '—')}</div>
      <div class="db-lobby-fv">FV: ${isRandom ? '???' : (starterDef?.name ?? 'None')}</div>
    `;

    const actions = document.createElement('div');
    actions.className = 'db-lobby-player-actions';

    const randomBtn = document.createElement('button');
    randomBtn.type = 'button';
    randomBtn.className = `db-btn ${isRandom ? 'selected-pill' : 'accent-outline'} db-lobby-random-btn`;
    randomBtn.dataset.randomPlayer = pid;
    randomBtn.textContent = isRandom ? 'Random ✓' : 'Random';
    randomBtn.disabled = !!overrides?.disabled;
    randomBtn.onclick = () => {
      if (overrides?.onRandom) {
        overrides.onRandom();
      } else {
        this.randomPlayers[pid] = !this.randomPlayers[pid];
        this.render();
      }
    };

    const presetBtn = document.createElement('button');
    presetBtn.type = 'button';
    presetBtn.className = 'db-btn accent-outline';
    presetBtn.dataset.presetPlayer = pid;
    presetBtn.textContent = 'Select Preset';
    presetBtn.disabled = !!overrides?.disabled;
    presetBtn.onclick = () => {
      if (overrides?.onSelectPreset) {
        overrides.onSelectPreset();
      } else {
        this.view = { kind: 'PRESETS', playerId: pid, returnTo: 'LOBBY' };
        this.render();
      }
    };

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'db-btn secondary';
    editBtn.dataset.editPlayer = pid;
    editBtn.textContent = 'Edit Deck';
    editBtn.disabled = !!overrides?.disabled;
    editBtn.onclick = () => {
      if (overrides?.onEditDeck) {
        overrides.onEditDeck();
      } else {
        this.randomPlayers[pid] = false;
        this.view = { kind: 'EDITOR', playerId: pid, returnTo: 'LOBBY' };
        this.mobileTab = 'CATALOG';
        this.render();
      }
    };

    actions.append(presetBtn, editBtn, randomBtn);
    info.appendChild(actions);

    if (!valid && errors.length > 0) {
      const err = document.createElement('div');
      err.className = 'db-lobby-err';
      err.textContent = errors[0];
      info.appendChild(err);
    }

    hero.appendChild(info);
    box.appendChild(hero);
    return box;
  }

  private makeMpRoomClient(): OnlineRoomClient {
    return new OnlineRoomClient({
      onStatusChange: (msg) => {
        this.mpStatusMessage = msg;
        this.mpStatusTone = 'neutral';
        if (this.view.kind === 'MULTIPLAYER') this.render();
      },
      onError: (msg) => {
        this.mpStatusMessage = msg;
        this.mpStatusTone = 'err';
        this.mpMode = 'CHOOSING';
        if (this.view.kind === 'MULTIPLAYER') this.render();
      },
      onMatchStart: (payload, localRole) => {
        this.mpHandoffComplete = true;
        const room = this.mpRoom!;
        this.options.onOnlineMatchReady?.({
          room,
          payload,
          localRole,
          p1Deck: this.getP1Deck(),
          p1Random: this.randomPlayers.P1,
        });
      },
      onRemoteInput: () => {
        // Handled after handoff to MinimalVanguardApp
      },
      onSyncRequested: () => {
        // Handled after handoff to MinimalVanguardApp
      },
      onSyncState: () => {
        // Handled after handoff to MinimalVanguardApp
      },
    });
  }

  private renderMultiplayer(): void {
    const p1Val = validateDeck(this.p1Deck.starter, this.p1Deck.deck, CARD_REGISTRY);
    const p1Valid = this.randomPlayers.P1 || p1Val.valid;
    const configured = isSupabaseConfigured();

    this.el.className = 'deck-builder-overlay is-lobby is-multiplayer';
    this.el.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'db-lobby-card db-mp-card';
    card.appendChild(this.createLobbyHeader());

    const body = document.createElement('div');
    body.className = 'db-mp-body';

    const deckWrap = document.createElement('div');
    deckWrap.className = 'online-deck-card-wrap db-mp-deck-wrap';
    deckWrap.appendChild(
      this.createLobbyPlayerBox(
        'P1',
        'Your Deck',
        p1Valid,
        this.randomPlayers.P1 ? [] : p1Val.errors,
        {
          disabled: this.mpMode !== 'CHOOSING',
          onRandom: () => {
            this.randomPlayers.P1 = !this.randomPlayers.P1;
            this.render();
          },
          onSelectPreset: () => {
            this.view = { kind: 'PRESETS', playerId: 'P1', returnTo: 'MULTIPLAYER' };
            this.render();
          },
          onEditDeck: () => {
            this.randomPlayers.P1 = false;
            this.view = { kind: 'EDITOR', playerId: 'P1', returnTo: 'MULTIPLAYER' };
            this.mobileTab = 'CATALOG';
            this.render();
          },
        }
      )
    );
    body.appendChild(deckWrap);

    const panel = document.createElement('div');
    panel.className = 'db-mp-panel';

    if (this.mpMode === 'WAITING_HOST') {
      const waitBox = document.createElement('div');
      waitBox.className = 'online-wait-box';
      waitBox.innerHTML = `
        <div class="online-wait-label">SHARE THIS ROOM CODE</div>
        <div class="online-room-code">${this.mpRoomCode}</div>
      `;

      const copyRow = document.createElement('div');
      copyRow.className = 'online-copy-row';

      const copyCodeBtn = document.createElement('button');
      copyCodeBtn.type = 'button';
      copyCodeBtn.className = 'db-btn accent-outline';
      copyCodeBtn.textContent = 'Copy Code';
      copyCodeBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(this.mpRoomCode);
          this.mpStatusMessage = `Copied room code ${this.mpRoomCode}!`;
          this.mpStatusTone = 'ok';
          this.render();
        } catch {
          this.mpStatusMessage = `Room code: ${this.mpRoomCode}`;
          this.mpStatusTone = 'neutral';
          this.render();
        }
      };

      const copyLinkBtn = document.createElement('button');
      copyLinkBtn.type = 'button';
      copyLinkBtn.className = 'db-btn primary';
      copyLinkBtn.textContent = 'Copy Invite Link';
      copyLinkBtn.onclick = async () => {
        const link = getInviteLinkForRoom(this.mpRoomCode);
        try {
          await navigator.clipboard.writeText(link);
          this.mpStatusMessage = 'Invite link copied to clipboard!';
          this.mpStatusTone = 'ok';
          this.render();
        } catch {
          this.mpStatusMessage = link;
          this.mpStatusTone = 'neutral';
          this.render();
        }
      };

      copyRow.append(copyCodeBtn, copyLinkBtn);
      waitBox.appendChild(copyRow);
      panel.appendChild(waitBox);

      if (this.mpStatusMessage) {
        const statusEl = document.createElement('div');
        statusEl.className = `online-status is-${this.mpStatusTone}`;
        statusEl.textContent = this.mpStatusMessage;
        panel.appendChild(statusEl);
      }

      const cancelWaitBtn = document.createElement('button');
      cancelWaitBtn.type = 'button';
      cancelWaitBtn.className = 'db-btn secondary online-full-btn';
      cancelWaitBtn.textContent = 'Cancel Room';
      cancelWaitBtn.onclick = () => {
        this.disconnectWaitingMpRoom();
        this.render();
      };
      panel.appendChild(cancelWaitBtn);
    } else {
      const nameGroup = document.createElement('label');
      nameGroup.className = 'online-field';
      nameGroup.innerHTML = `<span>Display Name</span>`;
      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.maxLength = 18;
      nameInput.placeholder = 'Your Fighter Name';
      nameInput.value = this.mpPlayerName;
      nameInput.disabled = this.mpMode === 'JOINING';
      nameInput.oninput = () => {
        this.mpPlayerName = nameInput.value;
      };
      nameGroup.appendChild(nameInput);
      panel.appendChild(nameGroup);

      const createBtn = document.createElement('button');
      createBtn.type = 'button';
      createBtn.className = 'db-btn primary online-full-btn';
      createBtn.textContent = 'Create Room';
      createBtn.disabled = !configured || !p1Valid || this.mpMode === 'JOINING';
      createBtn.onclick = async () => {
        if (!p1Valid) return;
        const resolvedDeck = this.resolveDeckForStart('P1');
        const trimmedName = this.mpPlayerName.trim() || 'Player 1';
        this.mpPlayerName = trimmedName;
        savePlayerName(trimmedName);
        this.mpMode = 'JOINING';
        this.mpHandoffComplete = false;
        this.mpStatusMessage = 'Creating room...';
        this.mpStatusTone = 'neutral';
        this.render();
        try {
          this.mpRoom = this.makeMpRoomClient();
          const code = await this.mpRoom.createRoom(trimmedName, resolvedDeck);
          this.mpRoomCode = code;
          this.mpMode = 'WAITING_HOST';
          this.mpStatusMessage = `Waiting for opponent to join room ${code}...`;
          this.mpStatusTone = 'neutral';
          this.render();
        } catch (err) {
          this.mpStatusMessage = err instanceof Error ? err.message : String(err);
          this.mpStatusTone = 'err';
          this.mpMode = 'CHOOSING';
          this.render();
        }
      };
      panel.appendChild(createBtn);

      const divider = document.createElement('div');
      divider.className = 'online-divider';
      divider.innerHTML = '<span>OR JOIN EXISTING ROOM</span>';
      panel.appendChild(divider);

      const joinRow = document.createElement('div');
      joinRow.className = 'online-join-row';

      const codeInput = document.createElement('input');
      codeInput.type = 'text';
      codeInput.maxLength = 8;
      codeInput.placeholder = 'ROOM CODE';
      codeInput.value = this.mpRoomCode;
      codeInput.className = 'online-code-input';
      codeInput.disabled = !configured || this.mpMode === 'JOINING';
      codeInput.oninput = () => {
        this.mpRoomCode = normalizeRoomCode(codeInput.value);
        codeInput.value = this.mpRoomCode;
      };

      const joinBtn = document.createElement('button');
      joinBtn.type = 'button';
      joinBtn.className = 'db-btn accent-outline';
      joinBtn.textContent = this.mpMode === 'JOINING' ? 'Joining...' : 'Join Room';
      joinBtn.disabled = !configured || !p1Valid || this.mpMode === 'JOINING';
      joinBtn.onclick = async () => {
        if (!p1Valid) return;
        const code = normalizeRoomCode(codeInput.value);
        if (!isValidRoomCode(code)) {
          this.mpStatusMessage = 'Enter a valid 5-character room code.';
          this.mpStatusTone = 'err';
          this.render();
          return;
        }
        const resolvedDeck = this.resolveDeckForStart('P1');
        const trimmedName = this.mpPlayerName.trim() || 'Player 2';
        this.mpPlayerName = trimmedName;
        savePlayerName(trimmedName);
        this.mpRoomCode = code;
        this.mpMode = 'JOINING';
        this.mpHandoffComplete = false;
        this.mpStatusMessage = `Joining room ${code}...`;
        this.mpStatusTone = 'neutral';
        this.render();
        try {
          this.mpRoom = this.makeMpRoomClient();
          await this.mpRoom.joinRoom(code, trimmedName, resolvedDeck);
          this.mpStatusMessage = `Joined room ${code}! Waiting for host...`;
          this.mpStatusTone = 'ok';
          this.render();
        } catch (err) {
          this.mpStatusMessage = err instanceof Error ? err.message : String(err);
          this.mpStatusTone = 'err';
          this.mpMode = 'CHOOSING';
          this.render();
        }
      };

      joinRow.append(codeInput, joinBtn);
      panel.appendChild(joinRow);

      if (this.mpStatusMessage) {
        const statusEl = document.createElement('div');
        statusEl.className = `online-status is-${this.mpStatusTone}`;
        statusEl.textContent = this.mpStatusMessage;
        panel.appendChild(statusEl);
      }
    }

    body.appendChild(panel);
    card.appendChild(body);

    const footer = document.createElement('div');
    footer.className = 'db-lobby-footer';
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'db-btn secondary';
    backBtn.textContent = '← Back';
    backBtn.onclick = () => {
      this.disconnectWaitingMpRoom();
      this.view = { kind: 'MAIN_MENU' };
      this.render();
    };
    footer.appendChild(backBtn);
    card.appendChild(footer);
    this.el.appendChild(card);
  }

  /** Modern full-screen Match Setup screen showcasing each deck's main ace card */
  private renderLobby(): void {
    const p1Val = validateDeck(this.p1Deck.starter, this.p1Deck.deck, CARD_REGISTRY);
    const p2Val = validateDeck(this.p2Deck.starter, this.p2Deck.deck, CARD_REGISTRY);
    const p1Valid = this.randomPlayers.P1 || p1Val.valid;
    const p2Valid = this.randomPlayers.P2 || p2Val.valid;
    const bothValid = p1Valid && p2Valid;

    this.el.className = 'deck-builder-overlay is-lobby';
    this.el.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'db-lobby-card';
    card.appendChild(this.createLobbyHeader());

    const playersRow = document.createElement('div');
    playersRow.className = 'db-lobby-players';

    const vsDivider = document.createElement('div');
    vsDivider.className = 'db-vs-divider';
    vsDivider.innerHTML = '<span>VS</span>';

    playersRow.append(
      this.createLobbyPlayerBox(
        'P1',
        'Player 1 • Aichi',
        p1Valid,
        this.randomPlayers.P1 ? [] : p1Val.errors
      ),
      vsDivider,
      this.createLobbyPlayerBox(
        'P2',
        this.vsBot ? 'Player 2 • Kai (AI)' : 'Player 2 • Human',
        p2Valid,
        this.randomPlayers.P2 ? [] : p2Val.errors
      )
    );
    card.appendChild(playersRow);

    const footer = document.createElement('div');
    footer.className = 'db-lobby-footer db-lobby-footer-even';

    if (this.options.onOnlineMatchReady) {
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'db-btn secondary';
      backBtn.textContent = '← Back';
      backBtn.onclick = () => {
        this.view = { kind: 'MAIN_MENU' };
        this.render();
      };
      footer.appendChild(backBtn);
    }

    const modeBtn = document.createElement('button');
    modeBtn.type = 'button';
    modeBtn.className = 'db-btn secondary';
    modeBtn.textContent = this.vsBot ? 'Mode: vs AI' : 'Mode: 2 Players';
    modeBtn.onclick = () => {
      this.vsBot = !this.vsBot;
      this.render();
    };
    footer.appendChild(modeBtn);

    if (this.options.allowCancel && this.options.onCancel) {
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'db-btn secondary';
      cancelBtn.textContent = 'Back';
      cancelBtn.onclick = () => this.options.onCancel?.();
      footer.appendChild(cancelBtn);
    }

    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'db-btn primary';
    startBtn.textContent = 'Start Game';
    startBtn.disabled = !bothValid;
    startBtn.onclick = () => {
      if (!bothValid) return;
      this.options.onStart({
        p1Deck: this.resolveDeckForStart('P1'),
        p2Deck: this.resolveDeckForStart('P2'),
        p1Random: this.randomPlayers.P1,
        p2Random: this.randomPlayers.P2,
        vsBot: this.vsBot,
      });
    };
    footer.appendChild(startBtn);

    card.appendChild(footer);
    this.el.appendChild(card);
  }

  /** Clan-first Preset Picker: Select Clan (image + name) on top, Presets for that clan below */
  private renderPresetPicker(
    pid: PlayerId,
    selectedClan?: string,
    returnTo: 'LOBBY' | 'MULTIPLAYER' = 'LOBBY'
  ): void {
    const currentPreset = matchPreset(this.getDeck(pid));
    const playerLabel =
      returnTo === 'MULTIPLAYER'
        ? 'Your Deck'
        : pid === 'P1'
          ? 'Player 1 (Aichi)'
          : this.vsBot
            ? 'Player 2 (Kai • AI)'
            : 'Player 2';

    const playableClans: string[] = [];
    for (const preset of DECK_PRESETS) {
      if (!playableClans.includes(preset.clan)) playableClans.push(preset.clan);
    }
    const lockedClans = Object.keys(CLAN_ICON_URLS).filter(
      (clan) => !playableClans.includes(clan)
    );
    const allClans = [...playableClans, ...lockedClans];

    const activeClan =
      selectedClan && playableClans.includes(selectedClan)
        ? selectedClan
        : currentPreset && playableClans.includes(currentPreset.clan)
          ? currentPreset.clan
          : (playableClans[0] ?? '');

    const prevClanScroll =
      this.el.querySelector<HTMLElement>('.db-preset-clans')?.scrollLeft ?? 0;

    this.el.className = 'deck-builder-overlay is-presets';
    this.el.innerHTML = '';

    const shell = document.createElement('div');
    shell.className = 'db-preset-shell';

    const header = document.createElement('div');
    header.className = 'db-preset-topbar';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'db-btn small';
    backBtn.textContent = '← Back';
    backBtn.onclick = () => {
      this.view = { kind: returnTo };
      this.render();
    };

    const title = document.createElement('div');
    title.className = 'db-preset-header-title';
    title.innerHTML = `
      <strong>Select Preset</strong>
      <span>${playerLabel}</span>
    `;

    const spacer = document.createElement('div');
    spacer.style.width = '64px';

    header.append(backBtn, title, spacer);
    shell.appendChild(header);

    const clanGrid = document.createElement('div');
    clanGrid.className = 'db-preset-clans';
    clanGrid.setAttribute('role', 'tablist');
    clanGrid.setAttribute('aria-label', 'Select Clan');
    let dragMoved = false;
    let isPointerDragging = false;
    let dragStartX = 0;
    let dragStartScrollLeft = 0;

    const onPointerMove = (ev: PointerEvent) => {
      if (!isPointerDragging) return;
      const dx = ev.clientX - dragStartX;
      if (Math.abs(dx) > 6) dragMoved = true;
      if (dragMoved) {
        clanGrid.scrollLeft = dragStartScrollLeft - dx;
      }
    };

    const endPointerDrag = () => {
      if (!isPointerDragging) return;
      isPointerDragging = false;
      clanGrid.classList.remove('is-dragging');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endPointerDrag);
      window.removeEventListener('pointercancel', endPointerDrag);
      if (dragMoved) {
        window.setTimeout(() => {
          dragMoved = false;
        }, 0);
      }
    };

    clanGrid.addEventListener('pointerdown', (ev) => {
      if (ev.pointerType === 'touch') return; // let native touch pan-x handle momentum scrolling
      isPointerDragging = true;
      dragMoved = false;
      dragStartX = ev.clientX;
      dragStartScrollLeft = clanGrid.scrollLeft;
      clanGrid.classList.add('is-dragging');
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', endPointerDrag, { passive: true });
      window.addEventListener('pointercancel', endPointerDrag, { passive: true });
    });

    clanGrid.addEventListener(
      'wheel',
      (ev) => {
        if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
          ev.preventDefault();
          clanGrid.scrollLeft += ev.deltaY;
        }
      },
      { passive: false }
    );

    for (const clan of allClans) {
      const isLocked = !playableClans.includes(clan);
      const isActive = !isLocked && clan === activeClan;
      const clanTone = getClanTone(clan);
      const firstPreset = DECK_PRESETS.find((p) => p.clan === clan);
      const fallbackCard = firstPreset ? CARD_REGISTRY[firstPreset.coverCardId] : undefined;
      const iconUrl = CLAN_ICON_URLS[clan];

      const clanBtn = document.createElement('button');
      clanBtn.type = 'button';
      clanBtn.className = `db-preset-clan-card tone-${clanTone} ${isActive ? 'is-selected' : ''} ${isLocked ? 'is-locked' : ''}`;
      clanBtn.dataset.clan = clan;
      clanBtn.setAttribute('role', 'tab');
      clanBtn.setAttribute('aria-selected', String(isActive));
      if (isLocked) {
        clanBtn.disabled = true;
        clanBtn.setAttribute('aria-disabled', 'true');
        clanBtn.tabIndex = -1;
      }

      const iconWrap = document.createElement('div');
      iconWrap.className = 'db-preset-clan-icon-wrap';

      const img = document.createElement('img');
      img.className = 'db-preset-clan-icon';
      img.alt = clan;
      img.draggable = false;
      if (iconUrl) {
        img.src = iconUrl;
      } else if (fallbackCard?.imageUrl) {
        img.classList.add('is-fallback-art');
        img.src = fallbackCard.imageUrl;
      }
      iconWrap.appendChild(img);

      if (isLocked) {
        const lockEl = document.createElement('span');
        lockEl.className = 'db-preset-clan-lock';
        lockEl.setAttribute('aria-hidden', 'true');
        lockEl.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
        iconWrap.appendChild(lockEl);
      }

      const labelEl = document.createElement('span');
      labelEl.className = 'db-preset-clan-label';
      labelEl.textContent = clan;

      clanBtn.append(iconWrap, labelEl);
      if (!isLocked) {
        clanBtn.onclick = () => {
          if (dragMoved || clan === activeClan) return;
          this.view = { kind: 'PRESETS', playerId: pid, selectedClan: clan, returnTo };
          this.render();
        };
      }

      clanGrid.appendChild(clanBtn);
    }

    shell.appendChild(clanGrid);

    const list = document.createElement('div');
    list.className = 'db-preset-list';

    const filteredPresets = DECK_PRESETS.filter((p) => p.clan === activeClan);

    for (const preset of filteredPresets) {
      const cover = CARD_REGISTRY[preset.coverCardId];
      const isSelected = currentPreset?.id === preset.id;
      const clanTone = getClanTone(preset.clan);

      const item = document.createElement('div');
      item.className = `db-preset-card tone-${clanTone} ${isSelected ? 'is-selected' : ''}`;
      item.dataset.presetId = preset.id;

      const artWrap = document.createElement('div');
      artWrap.className = `db-preset-art-wrap${cover ? ' is-vg-card' : ''}`;
      if (cover) {
        const canvas = getHandCardCanvas(cover);
        canvas.classList.add('db-preset-art');
        artWrap.appendChild(canvas);
        this.attachHoldToInspect(artWrap, cover);
      }

      const content = document.createElement('div');
      content.className = 'db-preset-content';
      content.innerHTML = `
        <div class="db-preset-clan">${preset.clan}</div>
        <div class="db-preset-name">${preset.name}</div>
        <div class="db-preset-sub">${preset.subtitle}</div>
      `;

      const selectBtn = document.createElement('button');
      selectBtn.type = 'button';
      selectBtn.className = `db-btn ${isSelected ? 'selected-pill' : 'primary small-primary'} db-preset-select-btn`;
      selectBtn.dataset.selectPreset = preset.id;
      selectBtn.textContent = isSelected ? 'Selected ✓' : 'Select';
      selectBtn.onclick = () => {
        this.randomPlayers[pid] = false;
        this.setDeck(pid, cloneDeck(preset.getDeck()));
        this.view = { kind: returnTo };
        this.render();
      };

      content.appendChild(selectBtn);
      item.append(artWrap, content);
      list.appendChild(item);
    }

    shell.appendChild(list);
    this.el.appendChild(shell);
    if (prevClanScroll > 0) {
      clanGrid.scrollLeft = prevClanScroll;
    }
  }

  /** Clean, mobile-first Deck Editor */
  private renderEditor(pid: PlayerId, returnTo: 'LOBBY' | 'MULTIPLAYER' = 'LOBBY'): void {
    const currentDeck = this.getDeck(pid);
    const currentVal = validateDeck(currentDeck.starter, currentDeck.deck, CARD_REGISTRY);
    const stats = getDeckStats(currentDeck);

    const prevCatalogScroll =
      this.el.querySelector<HTMLElement>('.db-catalog-grid')?.scrollTop ?? 0;
    const prevDeckScroll =
      this.el.querySelector<HTMLElement>('.db-deck-list')?.scrollTop ?? 0;
    const wasSearchFocused =
      document.activeElement === this.el.querySelector<HTMLInputElement>('.db-search');

    this.el.className = `deck-builder-overlay is-editor mobile-tab-${this.mobileTab.toLowerCase()}`;
    this.el.innerHTML = '';

    const shell = document.createElement('div');
    shell.className = 'db-shell';

    // 1. Single-row floating top bar: Done, Add Cards, Deck
    const header = document.createElement('div');
    header.className = 'db-header';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'db-btn small db-editor-done-btn';
    backBtn.textContent = '← Done';
    backBtn.onclick = () => {
      this.view = { kind: returnTo };
      this.render();
    };

    const catTabBtn = document.createElement('button');
    catTabBtn.type = 'button';
    catTabBtn.className = `db-mobile-tab ${this.mobileTab === 'CATALOG' ? 'active' : ''}`;
    catTabBtn.dataset.mobileTab = 'CATALOG';
    catTabBtn.textContent = 'Add Cards';
    catTabBtn.onclick = () => {
      this.mobileTab = 'CATALOG';
      this.render();
    };

    const deckTabBtn = document.createElement('button');
    deckTabBtn.type = 'button';
    deckTabBtn.className = `db-mobile-tab ${this.mobileTab === 'DECK' ? 'active' : ''} ${currentVal.valid ? 'ok' : 'err'}`;
    deckTabBtn.dataset.mobileTab = 'DECK';
    deckTabBtn.textContent = `Deck (${stats.total}/50)`;
    deckTabBtn.onclick = () => {
      this.mobileTab = 'DECK';
      this.render();
    };

    header.append(backBtn, catTabBtn, deckTabBtn);
    shell.appendChild(header);

    // 3. Body
    const body = document.createElement('div');
    body.className = 'db-body';

    // Left: Card Catalog
    const catalogPane = document.createElement('div');
    catalogPane.className = 'db-catalog-pane';

    const toolbar = document.createElement('div');
    toolbar.className = 'db-toolbar';

    const clanSelect = document.createElement('select');
    clanSelect.className = 'db-filter-select';
    clanSelect.setAttribute('aria-label', 'Filter by Clan');
    for (const [val, lbl] of [
      ['ALL', 'All Clans'],
      ['Royal Paladin', 'Royal Paladin'],
      ['Oracle Think Tank', 'Oracle Think Tank'],
      ['Angel Feather', 'Angel Feather'],
      ['Shadow Paladin', 'Shadow Paladin'],
      ['Gold Paladin', 'Gold Paladin'],
      ['Kagero', 'Kagero'],
      ['Tachikaze', 'Tachikaze'],
      ['Murakumo', 'Murakumo'],
      ['Nubatama', 'Nubatama'],
      ['Narukami', 'Narukami'],
      ['Nova Grappler', 'Nova Grappler'],
      ['Dimension Police', 'Dimension Police'],
      ['Spike Brothers', 'Spike Brothers'],
      ['Dark Irregulars', 'Dark Irregulars'],
      ['Pale Moon', 'Pale Moon'],
      ['Granblue', 'Granblue'],
      ['Bermuda Triangle', 'Bermuda Triangle'],
      ['Aqua Force', 'Aqua Force'],
      ['Megacolony', 'Megacolony'],
      ['Neo Nectar', 'Neo Nectar'],
      ['Great Nature', 'Great Nature'],
    ] as [ClanFilter, string][]) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = lbl;
      opt.selected = this.clanFilter === val;
      clanSelect.appendChild(opt);
    }
    clanSelect.onchange = () => {
      this.clanFilter = clanSelect.value as ClanFilter;
      this.render();
    };

    const gradeSelect = document.createElement('select');
    gradeSelect.className = 'db-filter-select';
    gradeSelect.setAttribute('aria-label', 'Filter by Grade');
    for (const [val, lbl] of [
      ['ALL', 'All Grades'],
      ['3', 'Grade 3'],
      ['2', 'Grade 2'],
      ['1', 'Grade 1'],
      ['0', 'Grade 0'],
      ['TRIGGER', 'Triggers'],
    ] as [GradeFilter, string][]) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = lbl;
      opt.selected = this.gradeFilter === val;
      gradeSelect.appendChild(opt);
    }
    gradeSelect.onchange = () => {
      this.gradeFilter = gradeSelect.value as GradeFilter;
      this.render();
    };

    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'db-search';
    searchInput.placeholder = 'Search…';
    searchInput.value = this.searchQuery;
    searchInput.oninput = () => {
      this.searchQuery = searchInput.value;
      this.render();
    };

    toolbar.append(clanSelect, gradeSelect, searchInput);
    catalogPane.appendChild(toolbar);

    if (!currentVal.valid) {
      const errBanner = document.createElement('div');
      errBanner.className = 'db-error-banner';
      errBanner.textContent = currentVal.errors[0];
      catalogPane.appendChild(errBanner);
    }

    const grid = document.createElement('div');
    grid.className = 'db-catalog-grid';
    const filteredCatalog = this.getFilteredCatalog();
    const pendingArtByWrap = new WeakMap<Element, CardDefinition>();
    const useLazyObserver = typeof IntersectionObserver !== 'undefined';
    if (useLazyObserver) {
      this.catalogObserver = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const wrap = entry.target;
            const def = pendingArtByWrap.get(wrap);
            if (def && wrap.childElementCount === 0) {
              wrap.appendChild(getHandCardCanvas(def));
            }
            pendingArtByWrap.delete(wrap);
            obs.unobserve(wrap);
          }
        },
        { root: grid, rootMargin: '400px 0px' }
      );
    }

    for (let i = 0; i < filteredCatalog.length; i++) {
      const def = filteredCatalog[i];
      const count = this.getCardCountInDeck(currentDeck, def.id);
      const nameCount = this.getNameCountInDeck(currentDeck, def.name);
      const isStarter = currentDeck.starter === def.id;

      const tile = document.createElement('div');
      tile.className = `db-card-tile ${count > 0 ? 'in-deck' : ''}`;
      tile.dataset.cardId = def.id;
      this.attachHoldToInspect(tile, def);

      const artWrap = document.createElement('div');
      artWrap.className = 'db-card-art-wrap';
      if (!useLazyObserver || i < 18) {
        artWrap.appendChild(getHandCardCanvas(def));
      } else {
        pendingArtByWrap.set(artWrap, def);
        this.catalogObserver!.observe(artWrap);
      }

      const meta = document.createElement('div');
      meta.className = 'db-card-meta';
      meta.innerHTML = `<div class="db-card-name" title="${def.name}">${def.name}</div>`;

      const controls = document.createElement('div');
      controls.className = 'db-card-controls';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'db-qty-btn';
      minusBtn.textContent = '−';
      minusBtn.setAttribute('aria-label', `Remove ${def.name}`);
      minusBtn.disabled = currentDeck.deck.filter((id) => id === def.id).length === 0;
      minusBtn.onclick = (e) => {
        e.stopPropagation();
        this.removeCard(pid, def.id);
      };

      const qtySpan = document.createElement('span');
      qtySpan.className = 'db-qty-val';
      qtySpan.textContent = `${count}`;

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'db-qty-btn';
      plusBtn.textContent = '+';
      plusBtn.setAttribute('aria-label', `Add ${def.name}`);
      plusBtn.disabled = nameCount >= 4;
      plusBtn.onclick = (e) => {
        e.stopPropagation();
        this.addCard(pid, def.id);
      };

      controls.append(minusBtn, qtySpan, plusBtn);

      tile.append(artWrap, meta, controls);

      if (def.grade === 0) {
        const fvBtn = document.createElement('button');
        fvBtn.type = 'button';
        fvBtn.className = `db-fv-btn ${isStarter ? 'active' : ''}`;
        fvBtn.textContent = isStarter ? '★ FV' : 'Set FV';
        fvBtn.title = 'Set as Starting Vanguard';
        fvBtn.disabled = isStarter;
        fvBtn.onclick = (e) => {
          e.stopPropagation();
          this.setStarter(pid, def.id);
        };
        tile.appendChild(fvBtn);
      }

      grid.appendChild(tile);
    }
    catalogPane.appendChild(grid);

    // Right: Deck List
    const deckPane = document.createElement('div');
    deckPane.className = 'db-deck-pane';

    const deckTop = document.createElement('div');
    deckTop.className = 'db-deck-top';

    const rulesStrip = document.createElement('div');
    rulesStrip.className = 'db-rules-strip';
    const items = [
      { ok: stats.total === 50, text: `${stats.total}/50` },
      { ok: stats.triggers === 16, text: `Trig ${stats.triggers}/16` },
      { ok: stats.heal <= 4, text: `Heal ${stats.heal}/4` },
      { ok: stats.sentinels <= 4, text: `PG ${stats.sentinels}/4` },
    ];
    rulesStrip.innerHTML = items
      .map((r) => `<span class="db-rule-chip ${r.ok ? 'ok' : 'err'}">${r.text}</span>`)
      .join('');

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'db-btn small';
    resetBtn.textContent = 'Reset';
    resetBtn.onclick = () => {
      this.setDeck(
        pid,
        cloneDeck(pid === 'P1' ? getRoyalPaladinStarterDeck() : getKageroStarterDeck())
      );
      this.render();
    };

    deckTop.append(rulesStrip, resetBtn);
    deckPane.appendChild(deckTop);

    if (!currentVal.valid) {
      const errBanner = document.createElement('div');
      errBanner.className = 'db-error-banner';
      errBanner.textContent = currentVal.errors.join(' ');
      deckPane.appendChild(errBanner);
    }

    const deckList = document.createElement('div');
    deckList.className = 'db-deck-list';

    const starterDef = CARD_REGISTRY[currentDeck.starter];
    if (starterDef) {
      const fvRow = document.createElement('div');
      fvRow.className = 'db-deck-row is-starter';
      fvRow.innerHTML = `
        <span class="db-row-grade">FV</span>
        <span class="db-row-name">${starterDef.name}</span>
      `;
      this.attachHoldToInspect(fvRow, starterDef);
      deckList.appendChild(fvRow);
    }

    const grouped = new Map<number, Map<string, number>>();
    for (const id of currentDeck.deck) {
      const d = CARD_REGISTRY[id];
      if (!d) continue;
      if (!grouped.has(d.grade)) grouped.set(d.grade, new Map());
      const m = grouped.get(d.grade)!;
      m.set(id, (m.get(id) ?? 0) + 1);
    }

    for (const g of [3, 2, 1, 0]) {
      const map = grouped.get(g);
      if (!map || map.size === 0) continue;
      const secCount = [...map.values()].reduce((a, b) => a + b, 0);
      const sec = document.createElement('div');
      sec.className = 'db-list-section';
      sec.textContent = `Grade ${g} (${secCount})`;
      deckList.appendChild(sec);

      for (const [id, count] of [...map.entries()].sort((a, b) =>
        CARD_REGISTRY[a[0]].name.localeCompare(CARD_REGISTRY[b[0]].name)
      )) {
        const def = CARD_REGISTRY[id];
        const row = document.createElement('div');
        row.className = 'db-deck-row';

        const nameEl = document.createElement('span');
        nameEl.className = 'db-row-name';
        nameEl.textContent = def.name;
        if (def.triggerType && TRIGGER_ICON_URLS[def.triggerType]) {
          const tImg = document.createElement('img');
          tImg.className = 'db-row-trig-icon';
          tImg.src = TRIGGER_ICON_URLS[def.triggerType];
          tImg.alt = `${def.triggerType} Trigger`;
          nameEl.appendChild(tImg);
        }

        const actions = document.createElement('div');
        actions.className = 'db-row-actions';

        const minus = document.createElement('button');
        minus.type = 'button';
        minus.className = 'db-mini-btn';
        minus.textContent = '−';
        minus.onclick = (e) => {
          e.stopPropagation();
          this.removeCard(pid, id);
        };

        const qty = document.createElement('span');
        qty.className = 'db-row-qty';
        qty.textContent = `${count}`;

        const plus = document.createElement('button');
        plus.type = 'button';
        plus.className = 'db-mini-btn';
        plus.textContent = '+';
        plus.disabled = this.getNameCountInDeck(currentDeck, def.name) >= 4;
        plus.onclick = (e) => {
          e.stopPropagation();
          this.addCard(pid, id);
        };

        actions.append(minus, qty, plus);
        row.append(nameEl, actions);
        this.attachHoldToInspect(row, def);
        deckList.appendChild(row);
      }
    }

    deckPane.appendChild(deckList);
    body.append(catalogPane, deckPane);
    shell.appendChild(body);
    this.el.appendChild(shell);

    const newGrid = this.el.querySelector<HTMLElement>('.db-catalog-grid');
    if (newGrid) newGrid.scrollTop = prevCatalogScroll;
    const newList = this.el.querySelector<HTMLElement>('.db-deck-list');
    if (newList) newList.scrollTop = prevDeckScroll;
    if (wasSearchFocused) {
      const s = this.el.querySelector<HTMLInputElement>('.db-search');
      if (s) {
        s.focus();
        s.setSelectionRange(s.value.length, s.value.length);
      }
    }
  }
}
