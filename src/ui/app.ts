import { chooseBotInput } from '../ai/bot.ts';
import { DeckConfig } from '../cards/registry.ts';
import {
  CARD_REGISTRY,
  getKageroStarterDeck,
  getRoyalPaladinStarterDeck,
} from '../cards/starterDecks.ts';
import {
  DeckBuilderOverlay,
  type MenuViewKind,
  pickRandomPresetDeck,
} from './deckBuilder.ts';
import {
  clearOnlineSession,
  loadOnlineSession,
  saveOnlineSession,
  type InputBroadcastPayload,
  type MatchStartPayload,
  OnlineRoomClient,
  type SavedOnlineSession,
} from '../net/multiplayer.ts';
import { fitButtonsIn, fitSpotlightInspector } from './fitButtons.ts';
import {
  applyInput,
  canActivateAct,
  canCallFromHand,
  canGuardFromHand,
  canRideFromHand,
  canUnitIntercept,
  createInitialState,
  getExpectedInterceptShield,
  isHandCardUsable,
} from '../engine/engine.ts';
import { BEHIND_CIRCLE, getCardDef, opponentOf } from '../engine/state.ts';
import { getEffectiveStats } from '../engine/stats.ts';
import {
  CircleId,
  FrontCircleId,
  GameEvent,
  GameState,
  PlayerId,
  PlayerInput,
  RearguardCircleId,
} from '../engine/types.ts';
import {
  clearDeckBuilderCanvasCache,
  clearGameplayTextureCaches,
  createCardFaceCanvas,
  GRADE_HEX_ICON_URLS,
  pruneUnusedCardImages,
  TRIGGER_ICON_URLS,
} from '../renderer3d/cardTexture.ts';
import { clearPlaymatTextureCache } from '../renderer3d/playmatTexture.ts';
import {
  PortraitSafeInsets,
  SELECTED_CARD_LIFT_PX,
  solvePortraitLayout,
} from '../renderer3d/cameraFit.ts';
import {
  CameraPanMode,
  DEFAULT_VIEW_TUNING,
  Vanguard3DScene,
  ViewTuning,
} from '../renderer3d/scene3d.ts';
import { preloadAllGameAssets } from './assetPreloader.ts';
import {
  initAutoFullscreen,
  isFullscreen,
  isFullscreenSupported,
  isStandaloneDisplayMode,
  requestAppFullscreen,
  toggleAppFullscreen,
} from './fullscreen.ts';
import { openAudioSettingsModal } from './settingsModal.ts';
import {
  playAttackSound,
  playBoostSound,
  playCallSound,
  playCardClickSound,
  playCardMoveSound,
  playCardRotateSound,
  playFinalTurnMusic,
  playGuardSound,
  playLobbyMusic,
  playMenuClickSound,
  playPowerupSound,
  playRetireSound,
  playSkillActivateSound,
  playStandUpVanguardSound,
  playStatsGainSound,
  playTriggerSound,
  returnToNormalBattleMusic,
  startBattleMusic,
  stopBattleMusic,
  stopLobbyMusic,
} from './sound.ts';

export interface AppOptions {
  initialViewMode?: '3D' | '2D';
  initialVsBot?: boolean;
  seed?: number;
  skipDeckSetup?: boolean;
}

export class MinimalVanguardApp {
  private root: HTMLElement;
  private state!: GameState;
  private viewMode: '3D' | '2D' = '3D';
  private vsBot = true;
  private onlineRoom: OnlineRoomClient | null = null;
  private onlineRole: PlayerId | null = null;
  private onlineStatusBanner: string | null = null;
  private remoteInputQueue: InputBroadcastPayload[] = [];
  private remoteDrainTimer: number | null = null;
  private isApplyingRemoteInput = false;
  private pendingOnlineRedraws: Partial<Record<PlayerId, string[]>> = {};
  private disconnectTimer: number | null = null;
  private disconnectDeadlineMs: number | null = null;
  private disconnectedOpponentName: string | null = null;
  private rejoinTimeoutTimer: number | null = null;
  private rematchRequested = false;
  private lastMenuView: MenuViewKind = 'MAIN_MENU';
  private fixedSeed?: number;
  private botTimer: number | null = null;
  private revealTimer: number | null = null;
  private revealStartTimer: number | null = null;
  private promptDelayTimer: number | null = null;
  private deckRevealTimer: number | null = null;
  private isPresentingReveal = false;
  private isDeckRevealPlaying = false;

  private scene3d: Vanguard3DScene | null = null;
  private shellEl: HTMLElement | null = null;
  private canvasHost: HTMLElement | null = null;
  private hudLayer: HTMLElement | null = null;
  private inspectorEl: HTMLElement | null = null;
  private revealEl: HTMLElement | null = null;
  private standUpEl: HTMLElement | null = null;
  private standUpTimer: number | null = null;
  private standUpRaf: number | null = null;
  private screenGlowEl: HTMLElement | null = null;
  private screenGlowTimer: number | null = null;

  // Lightweight UI selection state
  private selectedHandCardId: string | null = null;
  private selectedAttackerCircle: FrontCircleId | null = null;
  private selectedFieldCircle: CircleId | null = null;
  private viewingSoulOf: PlayerId | null = null;
  private viewingDropOf: PlayerId | null = null;
  private viewingBindOf: PlayerId | null = null;
  private actSkillPickerCardId: string | null = null;
  private boostToggle = true;
  private revealOpponentHand = false;
  private showViewTuner = false;
  private mobileDrawerOpen = false;
  private abilityCutinMinimized = false;
  private abilityCutinPromptKey: string | null = null;
  private lastMobilePortrait = false;
  private prevMobileHandIds = new Set<string>();
  private prevSelectedHandIds = new Set<string>();
  private mobileHandScrollLeft = 0;
  private lastMyTurnScrollKey = '';
  private portraitSafeInsets: PortraitSafeInsets | null = null;
  private isLongPressInspecting = false;
  private revealingDriveCardIds = new Set<string>();
  private arrivedDriveCardIds = new Set<string>();
  private viewTuning: ViewTuning = { ...DEFAULT_VIEW_TUNING };
  private tunerEl: HTMLElement | null = null;
  private redrawSelection = new Set<string>();
  private guardSelection = new Set<string>();
  private chooseCardSelection = new Set<string>();
  private interceptSelection = new Set<RearguardCircleId>();
  private isCommittingGuard = false;
  private undoStack: GameState[] = [];
  private redoStack: GameState[] = [];
  private startupScreen = document.querySelector<HTMLButtonElement>('#startup-screen');
  private startupStartedAt = 0;
  private startupReadyTimer: number | null = null;
  private startupSceneReady = false;
  private startupAssetsReady = false;
  private p1Deck: DeckConfig = getRoyalPaladinStarterDeck();
  private p2Deck: DeckConfig = getKageroStarterDeck();
  private p1Random = false;
  private p2Random = true;
  private deckBuilder: DeckBuilderOverlay | null = null;
  private isDeckSetupOpen = false;
  private cameraPan: CameraPanMode = 'CENTER';
  private finalTurnPlayer: PlayerId | null = null;
  private finalTurnTurnNumber: number | null = null;
  private powerGainPopups2D: { cardId: string; amount: number; createdAt: number }[] = [];

  constructor(root: HTMLElement, options: AppOptions = {}) {
    this.root = root;
    this.root.addEventListener(
      'click',
      (ev) => {
        const target = ev.target as HTMLElement | null;
        const btn = target?.closest('button');
        if (btn && !btn.disabled && !btn.closest('.deck-builder-overlay')) {
          playMenuClickSound();
        }
      },
      true
    );
    this.startupStartedAt = performance.now();
    this.startupScreen?.addEventListener('click', this.dismissStartupScreen);
    this.viewMode = options.initialViewMode ?? '3D';
    this.vsBot = options.initialVsBot ?? true;
    this.fixedSeed = options.seed;
    this.lastMobilePortrait = this.isMobilePortrait();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', () => {
        const next = this.isMobilePortrait();
        if (this.isDeckSetupOpen) {
          this.lastMobilePortrait = next;
          fitButtonsIn(this.root);
          return;
        }
        if (next !== this.lastMobilePortrait) {
          this.lastMobilePortrait = next;
          if (!next) {
            this.mobileDrawerOpen = false;
          }
          this.render(false);
        } else if (next) {
          // Re-layout portrait hand sizing & HUD when viewport height/width changes (e.g. fullscreen / address bar)
          this.render(false);
        } else {
          fitButtonsIn(this.root);
        }
      });
      if (typeof document !== 'undefined' && document.fonts?.ready) {
        void document.fonts.ready.then(() => fitButtonsIn(this.root));
      }

      let holdLastTouchY: number | null = null;
      const dismissHoldInspector = () => {
        holdLastTouchY = null;
        if (this.isLongPressInspecting) {
          this.isLongPressInspecting = false;
          this.updateInspector(null);
        }
      };
      // Touch: dismiss ONLY when the finger actually lifts off the screen (never on finger movement/pointercancel/touchcancel)
      window.addEventListener(
        'touchend',
        (ev) => {
          if (ev.touches.length === 0) dismissHoldInspector();
        },
        true
      );
      window.addEventListener(
        'touchmove',
        (ev) => {
          if (!this.isLongPressInspecting || !this.inspectorEl) {
            holdLastTouchY = null;
            return;
          }
          const touch = ev.touches[0];
          if (!touch) return;
          ev.preventDefault();
          const skillsEl = this.inspectorEl.querySelector<HTMLElement>('.mobile-spotlight-skills');
          if (skillsEl && holdLastTouchY !== null && skillsEl.scrollHeight > skillsEl.clientHeight) {
            skillsEl.scrollTop += holdLastTouchY - touch.clientY;
          }
          holdLastTouchY = touch.clientY;
        },
        { capture: true, passive: false }
      );
      window.addEventListener('blur', dismissHoldInspector);
      // Mouse / pen: dismiss on pointerup
      window.addEventListener(
        'pointerup',
        (ev) => {
          if (ev.pointerType !== 'touch') dismissHoldInspector();
        },
        true
      );
    }
    this.newGame(!options.skipDeckSetup);
    if (!options.skipDeckSetup) {
      const savedSession = loadOnlineSession();
      const inviteRoom = this.getInviteRoomFromUrl();
      if (savedSession) {
        this.lastMenuView = 'MULTIPLAYER';
        this.attemptRejoinOnlineMatch(savedSession);
      } else if (inviteRoom) {
        this.lastMenuView = 'MULTIPLAYER';
        this.openDeckBuilder(false, 'MULTIPLAYER', inviteRoom);
      } else {
        this.openDeckBuilder(false, 'MAIN_MENU');
      }
    }
    this.startAssetPreload();
    if (this.viewMode === '2D') {
      requestAnimationFrame(() => this.markSceneReady());
    }
  }

  private openDeckBuilder(
    allowCancel: boolean,
    initialView: MenuViewKind = 'MAIN_MENU',
    initialRoomCode?: string
  ): void {
    if (this.botTimer !== null) {
      window.clearTimeout(this.botTimer);
      this.botTimer = null;
    }
    this.closeDeckBuilder();
    this.isDeckSetupOpen = true;
    this.scene3d?.setPaused(true);
    this.deckBuilder = new DeckBuilderOverlay({
      p1Deck: this.p1Deck,
      p2Deck: this.p2Deck,
      p1Random: this.p1Random,
      p2Random: this.p2Random,
      vsBot: this.vsBot,
      initialView,
      initialRoomCode,
      allowCancel,
      formatSkillHtml: (text: string) => this.formatSkillHtml(text),
      onStart: ({ p1Deck, p2Deck, p1Random, p2Random, vsBot }) => {
        this.disconnectOnlineRoom();
        this.lastMenuView = 'LOBBY';
        this.p1Deck = p1Deck;
        this.p2Deck = p2Deck;
        this.p1Random = p1Random;
        this.p2Random = p2Random;
        this.vsBot = vsBot;
        this.closeDeckBuilder();
        if (this.scene3d) {
          this.scene3d.dispose();
          this.scene3d = null;
          clearGameplayTextureCaches();
          clearPlaymatTextureCache();
        }
        this.newGame(false);
      },
      onOnlineMatchReady: ({ room, payload, localRole, p1Deck, p1Random }) => {
        this.lastMenuView = 'MULTIPLAYER';
        this.p1Deck = p1Deck;
        this.p1Random = p1Random;
        this.startOnlineMatch(room, payload, localRole);
      },
      onCancel: allowCancel
        ? () => {
            this.closeDeckBuilder();
            startBattleMusic();
            this.scheduleBotIfNeeded();
          }
        : undefined,
    });
    this.root.appendChild(this.deckBuilder.getElement());
    const startupDismissed =
      !this.startupScreen ||
      !this.startupScreen.isConnected ||
      this.startupScreen.classList.contains('is-dismissed');
    if (startupDismissed) {
      stopBattleMusic();
      playLobbyMusic();
    }
  }

  private collectActiveDeckImageUrls(): Set<string> {
    const keep = new Set<string>();
    for (const deck of [this.p1Deck, this.p2Deck]) {
      const ids = [deck.starter, ...deck.deck];
      for (const id of ids) {
        const def = CARD_REGISTRY[id];
        if (def?.imageUrl) keep.add(def.imageUrl);
      }
    }
    return keep;
  }

  private closeDeckBuilder(): void {
    this.isDeckSetupOpen = false;
    this.scene3d?.setPaused(false);
    stopLobbyMusic();
    if (this.deckBuilder) {
      this.deckBuilder.dispose();
      this.deckBuilder = null;
    }
    // Free Deck Builder / Preset canvases and prune browsed-clan images not in active decks
    clearDeckBuilderCanvasCache();
    pruneUnusedCardImages(this.collectActiveDeckImageUrls());
  }

  private exitToMainMenu(): void {
    const returnView: MenuViewKind =
      this.isOnline() || this.lastMenuView === 'MULTIPLAYER'
        ? 'MULTIPLAYER'
        : 'LOBBY';
    this.disconnectOnlineRoom(true);
    this.mobileDrawerOpen = false;
    this.showViewTuner = false;
    if (this.botTimer !== null) {
      window.clearTimeout(this.botTimer);
      this.botTimer = null;
    }
    if (this.revealStartTimer !== null) {
      window.clearTimeout(this.revealStartTimer);
      this.revealStartTimer = null;
    }
    if (this.promptDelayTimer !== null) {
      window.clearTimeout(this.promptDelayTimer);
      this.promptDelayTimer = null;
    }
    this.isPresentingReveal = false;
    this.clearStandUpCinematic();
    this.clearSelections();
    this.undoStack = [];
    this.redoStack = [];
    if (this.scene3d) {
      this.scene3d.dispose();
      this.scene3d = null;
    }
    clearGameplayTextureCaches();
    clearPlaymatTextureCache();
    pruneUnusedCardImages();
    this.openDeckBuilder(false, returnView);
  }

  private startAssetPreload(): void {
    const status = this.startupScreen?.querySelector('#startup-status');
    void preloadAllGameAssets((loaded, total, statusText) => {
      if (status && !this.startupAssetsReady) {
        if (statusText) {
          status.textContent = statusText;
        } else if (total > 0) {
          status.textContent = `Loading assets (${loaded} / ${total})`;
        }
      }
    }).finally(() => {
      this.startupAssetsReady = true;
      this.tryFinishStartup();
    });
  }

  private markSceneReady(): void {
    this.startupSceneReady = true;
    this.tryFinishStartup();
  }

  private tryFinishStartup(): void {
    if (!this.startupSceneReady || !this.startupAssetsReady) return;
    this.markStartupReady();
  }

  private markStartupReady(): void {
    const screen = this.startupScreen;
    if (!screen || !screen.disabled || this.startupReadyTimer !== null) return;

    const minimumLoadingTime = 600;
    const remaining = Math.max(
      0,
      minimumLoadingTime - (performance.now() - this.startupStartedAt)
    );
    this.startupReadyTimer = window.setTimeout(() => {
      this.startupReadyTimer = null;
      if (!screen.isConnected) return;

      const title = screen.querySelector('#startup-title');
      const status = screen.querySelector('#startup-status');
      const spinner = screen.querySelector<HTMLElement>('.startup-spinner');
      const action = screen.querySelector<HTMLElement>('#startup-action');
      if (!title || !status || !spinner || !action) return;

      title.setAttribute('hidden', '');
      status.setAttribute('hidden', '');
      spinner.hidden = true;
      action.hidden = false;
      screen.disabled = false;
      screen.classList.add('is-ready');
      screen.setAttribute('aria-label', 'Touch anywhere to continue');
    }, remaining);
  }

  private dismissStartupScreen = (): void => {
    const screen = this.startupScreen;
    if (!screen || screen.disabled) return;

    screen.disabled = true;
    screen.setAttribute('aria-hidden', 'true');
    screen.classList.add('is-dismissed');
    if (isFullscreenSupported() && !isStandaloneDisplayMode()) {
      void requestAppFullscreen().then((ok) => {
        if (!ok && !isFullscreen()) {
          initAutoFullscreen();
        }
      });
    }
    playMenuClickSound();
    if (this.isDeckSetupOpen) {
      playLobbyMusic();
    } else {
      startBattleMusic();
    }
    window.setTimeout(() => screen.remove(), 400);
  };

  private isMobilePortrait(): boolean {
    return (
      typeof window !== 'undefined' &&
      window.innerWidth <= 900 &&
      window.innerHeight > window.innerWidth
    );
  }

  private newGame(rerollRandom = true): void {
    if (rerollRandom) {
      if (this.p1Random) {
        this.p1Deck = pickRandomPresetDeck(this.p1Deck);
      }
      if (this.p2Random) {
        this.p2Deck = pickRandomPresetDeck(this.p2Deck);
      }
    }
    if (this.botTimer !== null) {
      window.clearTimeout(this.botTimer);
      this.botTimer = null;
    }
    if (this.revealStartTimer !== null) {
      window.clearTimeout(this.revealStartTimer);
      this.revealStartTimer = null;
    }
    if (this.promptDelayTimer !== null) {
      window.clearTimeout(this.promptDelayTimer);
      this.promptDelayTimer = null;
    }
    this.isPresentingReveal = false;
    this.clearStandUpCinematic();
    const res = createInitialState({
      seed: this.fixedSeed ?? Math.floor(Math.random() * 100000),
      p1Name: 'Aichi',
      p2Name: this.vsBot ? 'Kai' : 'Player 2',
      p1StarterDefId: this.p1Deck.starter,
      p1DeckDefIds: this.p1Deck.deck,
      p2StarterDefId: this.p2Deck.starter,
      p2DeckDefIds: this.p2Deck.deck,
      registry: CARD_REGISTRY,
    });
    this.state = res.state;
    this.undoStack = [];
    this.redoStack = [];
    this.cameraPan = 'CENTER';
    this.mobileHandScrollLeft = 0;
    this.lastMyTurnScrollKey = '';
    this.finalTurnPlayer = null;
    this.finalTurnTurnNumber = null;
    this.scene3d?.setCameraPan('CENTER');
    this.clearSelections();
    this.render(true);
    const startupDismissed =
      !this.startupScreen ||
      !this.startupScreen.isConnected ||
      this.startupScreen.classList.contains('is-dismissed');
    if (!this.isDeckSetupOpen) {
      if (startupDismissed) {
        startBattleMusic();
      }
      this.scheduleBotIfNeeded();
    }
  }

  private isOnline(): boolean {
    return this.onlineRoom !== null && this.onlineRole !== null;
  }

  private getInviteRoomFromUrl(): string | null {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room')?.trim();
    return roomParam || null;
  }

  private clearDisconnectCountdown(): void {
    if (this.disconnectTimer !== null) {
      window.clearInterval(this.disconnectTimer);
      this.disconnectTimer = null;
    }
    this.disconnectDeadlineMs = null;
    this.disconnectedOpponentName = null;
  }

  private startDisconnectCountdown(opponentName: string): void {
    if (this.state.phase === 'GAME_OVER' || !this.onlineRole) return;
    this.clearDisconnectCountdown();
    this.disconnectedOpponentName = opponentName;
    this.disconnectDeadlineMs = Date.now() + 30_000;
    this.render();

    this.disconnectTimer = window.setInterval(() => {
      if (!this.disconnectDeadlineMs || !this.onlineRole || this.state.phase === 'GAME_OVER') {
        this.clearDisconnectCountdown();
        return;
      }
      const remainingMs = this.disconnectDeadlineMs - Date.now();
      if (remainingMs <= 0) {
        const oppRole = opponentOf(this.onlineRole);
        this.clearDisconnectCountdown();
        this.applyOnlineForfeit(oppRole, 'DISCONNECTED');
        return;
      }
      this.render();
    }, 1000);
  }

  private disconnectOnlineRoom(notifyLeave = false): void {
    this.clearDisconnectCountdown();
    if (this.rejoinTimeoutTimer !== null) {
      window.clearTimeout(this.rejoinTimeoutTimer);
      this.rejoinTimeoutTimer = null;
    }
    if (this.remoteDrainTimer !== null) {
      window.clearTimeout(this.remoteDrainTimer);
      this.remoteDrainTimer = null;
    }
    this.remoteInputQueue = [];
    this.isApplyingRemoteInput = false;
    this.pendingOnlineRedraws = {};
    this.rematchRequested = false;
    this.onlineStatusBanner = null;
    clearOnlineSession();
    if (this.onlineRoom) {
      const room = this.onlineRoom;
      const role = this.onlineRole;
      const shouldNotify =
        notifyLeave && role !== null && this.state?.phase !== 'GAME_OVER';
      this.onlineRoom = null;
      this.onlineRole = null;
      if (shouldNotify && role) {
        void room.sendForfeit(role, 'LEFT').finally(() => {
          void room.disconnect();
        });
      } else {
        void room.disconnect();
      }
    } else {
      this.onlineRole = null;
    }
  }

  private applyOnlineForfeit(
    forfeitingPlayer: PlayerId,
    reason: 'SURRENDER' | 'LEFT' | 'DISCONNECTED'
  ): void {
    if (this.state.phase === 'GAME_OVER') return;
    this.clearDisconnectCountdown();
    clearOnlineSession();
    const winner = opponentOf(forfeitingPlayer);
    const forfeiterName = this.state.players[forfeitingPlayer].name;
    this.state = {
      ...this.state,
      phase: 'GAME_OVER',
      winner,
      winReason:
        reason === 'SURRENDER'
          ? `${forfeiterName} surrendered`
          : reason === 'DISCONNECTED'
            ? `${forfeiterName} disconnected`
            : `${forfeiterName} left the match`,
      prompt: null,
    };
    this.pendingOnlineRedraws = {};
    this.remoteInputQueue = [];
    this.clearSelections();
    this.isPresentingReveal = false;
    this.render();
  }

  private surrenderOnlineMatch(): void {
    if (!this.isOnline() || !this.onlineRoom || !this.onlineRole) return;
    if (this.state.phase === 'GAME_OVER') return;
    void this.onlineRoom.sendForfeit(this.onlineRole, 'SURRENDER');
    this.applyOnlineForfeit(this.onlineRole, 'SURRENDER');
  }

  private persistOnlineSession(): void {
    if (!this.onlineRoom || !this.onlineRole || !this.onlineRoom.matchId || !this.state) return;
    if (this.state.phase === 'GAME_OVER') {
      clearOnlineSession();
      return;
    }
    saveOnlineSession({
      roomCode: this.onlineRoom.roomCode,
      role: this.onlineRole,
      clientId: this.onlineRoom.clientId,
      playerName: this.onlineRoom.localName,
      matchId: this.onlineRoom.matchId,
      seq: this.onlineRoom.seq,
      state: this.state,
      pendingRedraws: { ...this.pendingOnlineRedraws },
      deck: this.onlineRole === 'P1' ? this.p1Deck : this.p2Deck,
      p1Deck: this.p1Deck,
      p2Deck: this.p2Deck,
      savedAt: Date.now(),
    });
  }

  private bindOnlineRoomCallbacks(room: OnlineRoomClient): void {
    room.setCallbacks({
      onMatchStart: (nextPayload, nextRole) => {
        this.startOnlineMatch(room, nextPayload, nextRole);
      },
      onRemoteInput: (msg) => {
        this.remoteInputQueue.push(msg);
        this.remoteInputQueue.sort((a, b) => a.seq - b.seq);
        this.drainRemoteInputQueue();
      },
      onRemoteRedraw: (msg) => {
        this.pendingOnlineRedraws[msg.playerId] = msg.returnCardIds;
        this.persistOnlineSession();
        this.tryResolveSimultaneousOnlineRedraws();
      },
      onRemoteForfeit: (msg) => {
        this.applyOnlineForfeit(msg.playerId, msg.reason);
      },
      onSyncRequested: () => {
        if (this.onlineRoom && this.state) {
          void this.onlineRoom.sendStateSync(
            this.state,
            this.onlineRoom.seq,
            this.pendingOnlineRedraws
          );
        }
      },
      onSyncState: (sync) => {
        if (this.rejoinTimeoutTimer !== null) {
          window.clearTimeout(this.rejoinTimeoutTimer);
          this.rejoinTimeoutTimer = null;
        }
        this.clearDisconnectCountdown();
        this.remoteInputQueue = [];
        this.pendingOnlineRedraws = sync.pendingRedraws ? { ...sync.pendingRedraws } : {};
        this.state = sync.state;
        this.clearSelections();
        this.onlineStatusBanner = null;
        this.persistOnlineSession();
        this.closeDeckBuilder();
        this.render(true);
        startBattleMusic();
      },
      onOpponentDisconnected: (name) => {
        this.startDisconnectCountdown(name);
      },
      onOpponentReconnected: (name) => {
        if (this.rejoinTimeoutTimer !== null) {
          window.clearTimeout(this.rejoinTimeoutTimer);
          this.rejoinTimeoutTimer = null;
        }
        this.clearDisconnectCountdown();
        this.onlineStatusBanner = `${name} reconnected!`;
        if (this.onlineRoom && this.state) {
          void this.onlineRoom.sendStateSync(
            this.state,
            this.onlineRoom.seq,
            this.pendingOnlineRedraws
          );
        }
        this.render();
        window.setTimeout(() => {
          if (this.onlineStatusBanner === `${name} reconnected!`) {
            this.onlineStatusBanner = null;
            this.render();
          }
        }, 2500);
      },
      onError: (msg) => {
        this.onlineStatusBanner = msg;
        this.render();
      },
    });
  }

  private attemptRejoinOnlineMatch(session: SavedOnlineSession): void {
    this.p1Deck = session.p1Deck;
    this.p2Deck = session.p2Deck;
    this.vsBot = false;
    this.revealOpponentHand = false;
    this.onlineRole = session.role;
    this.state = session.state;
    this.pendingOnlineRedraws = session.pendingRedraws ? { ...session.pendingRedraws } : {};
    this.clearSelections();
    this.onlineStatusBanner = `Reconnecting to room ${session.roomCode}...`;

    const room = new OnlineRoomClient({
      onMatchStart: () => {},
      onRemoteInput: () => {},
      onSyncRequested: () => {},
      onSyncState: () => {},
    });
    this.onlineRoom = room;
    this.bindOnlineRoomCallbacks(room);
    this.render(true);

    this.rejoinTimeoutTimer = window.setTimeout(() => {
      this.rejoinTimeoutTimer = null;
      if (this.onlineStatusBanner === `Reconnecting to room ${session.roomCode}...`) {
        this.onlineStatusBanner = null;
        if (this.onlineRole) {
          const oppName = this.state.players[opponentOf(this.onlineRole)].name;
          this.startDisconnectCountdown(oppName);
        }
      }
    }, 5000);

    void room.rejoinRoom(session).catch(() => {
      if (this.rejoinTimeoutTimer !== null) {
        window.clearTimeout(this.rejoinTimeoutTimer);
        this.rejoinTimeoutTimer = null;
      }
      this.disconnectOnlineRoom(false);
      this.openDeckBuilder(false, 'MULTIPLAYER');
    });
  }

  private startOnlineMatch(
    room: OnlineRoomClient,
    payload: MatchStartPayload,
    localRole: PlayerId
  ): void {
    this.clearDisconnectCountdown();
    if (this.rejoinTimeoutTimer !== null) {
      window.clearTimeout(this.rejoinTimeoutTimer);
      this.rejoinTimeoutTimer = null;
    }
    if (this.botTimer !== null) {
      window.clearTimeout(this.botTimer);
      this.botTimer = null;
    }
    if (this.remoteDrainTimer !== null) {
      window.clearTimeout(this.remoteDrainTimer);
      this.remoteDrainTimer = null;
    }
    if (this.revealStartTimer !== null) {
      window.clearTimeout(this.revealStartTimer);
      this.revealStartTimer = null;
    }
    if (this.promptDelayTimer !== null) {
      window.clearTimeout(this.promptDelayTimer);
      this.promptDelayTimer = null;
    }

    this.onlineRoom = room;
    this.onlineRole = localRole;
    this.onlineStatusBanner = null;
    this.remoteInputQueue = [];
    this.isApplyingRemoteInput = false;
    this.pendingOnlineRedraws = {};
    this.rematchRequested = false;
    this.vsBot = false;
    this.revealOpponentHand = false;
    this.p1Deck = payload.p1Deck;
    this.p2Deck = payload.p2Deck;

    this.bindOnlineRoomCallbacks(room);

    this.closeDeckBuilder();
    if (this.scene3d) {
      this.scene3d.dispose();
      this.scene3d = null;
      clearGameplayTextureCaches();
      clearPlaymatTextureCache();
    }

    this.isPresentingReveal = false;
    this.clearStandUpCinematic();
    const res = createInitialState({
      seed: payload.seed,
      firstPlayer: payload.firstPlayer,
      p1Name: payload.p1Name,
      p2Name: payload.p2Name,
      p1StarterDefId: payload.p1Deck.starter,
      p1DeckDefIds: payload.p1Deck.deck,
      p2StarterDefId: payload.p2Deck.starter,
      p2DeckDefIds: payload.p2Deck.deck,
      registry: CARD_REGISTRY,
    });
    this.state = res.state;
    this.persistOnlineSession();
    this.undoStack = [];
    this.redoStack = [];
    this.cameraPan = 'CENTER';
    this.mobileHandScrollLeft = 0;
    this.lastMyTurnScrollKey = '';
    this.finalTurnPlayer = null;
    this.finalTurnTurnNumber = null;
    this.clearSelections();
    this.render(true);
    startBattleMusic();
  }

  private drainRemoteInputQueue(): void {
    if (!this.onlineRoom || this.remoteInputQueue.length === 0) return;
    if (this.isPresentingReveal || this.isDeckRevealPlaying || this.isCommittingGuard) {
      if (this.remoteDrainTimer === null) {
        this.remoteDrainTimer = window.setTimeout(() => {
          this.remoteDrainTimer = null;
          this.drainRemoteInputQueue();
        }, 160);
      }
      return;
    }

    const next = this.remoteInputQueue[0];
    if (next.seq <= this.onlineRoom.seq) {
      this.remoteInputQueue.shift();
      this.drainRemoteInputQueue();
      return;
    }
    if (next.seq > this.onlineRoom.seq + 1) {
      void this.onlineRoom.requestSync();
      return;
    }

    this.remoteInputQueue.shift();
    this.onlineRoom.seq = next.seq;
    this.isApplyingRemoteInput = true;
    try {
      this.dispatch(next.input);
    } finally {
      this.isApplyingRemoteInput = false;
    }
    if (this.remoteInputQueue.length > 0 && this.remoteDrainTimer === null) {
      this.remoteDrainTimer = window.setTimeout(() => {
        this.remoteDrainTimer = null;
        this.drainRemoteInputQueue();
      }, 120);
    }
  }

  private isBotTurnFor(state: GameState): boolean {
    if (this.isOnline()) return false;
    if (!this.vsBot || state.phase === 'GAME_OVER') return false;
    const acting = state.prompt ? state.prompt.playerId : state.activePlayer;
    return acting === 'P2';
  }

  private isBotTurn(): boolean {
    return this.isBotTurnFor(this.state);
  }

  private submitOnlineRedraw(returnCardIds: string[]): void {
    if (!this.isOnline() || !this.onlineRoom || !this.onlineRole) return;
    if (this.pendingOnlineRedraws[this.onlineRole] !== undefined) return;
    const ids = [...returnCardIds];
    this.pendingOnlineRedraws[this.onlineRole] = ids;
    this.redrawSelection.clear();
    this.persistOnlineSession();
    void this.onlineRoom.sendRedrawChoice(this.onlineRole, ids);
    this.tryResolveSimultaneousOnlineRedraws();
    this.render();
  }

  private tryResolveSimultaneousOnlineRedraws(): void {
    if (
      !this.isOnline() ||
      this.state.phase !== 'SETUP' ||
      this.state.prompt?.type !== 'REDRAW'
    ) {
      return;
    }
    const p1Ids = this.pendingOnlineRedraws.P1;
    const p2Ids = this.pendingOnlineRedraws.P2;
    if (p1Ids === undefined || p2Ids === undefined) return;

    const firstPid = this.state.prompt.playerId;
    const secondPid = opponentOf(firstPid);
    const firstIds = firstPid === 'P1' ? p1Ids : p2Ids;
    const secondIds = secondPid === 'P1' ? p1Ids : p2Ids;
    this.pendingOnlineRedraws = {};

    this.isApplyingRemoteInput = true;
    try {
      this.dispatch({ type: 'REDRAW', playerId: firstPid, returnCardIds: firstIds });
      if (this.state.prompt?.type === 'REDRAW' && this.state.prompt.playerId === secondPid) {
        this.dispatch({ type: 'REDRAW', playerId: secondPid, returnCardIds: secondIds });
      }
    } finally {
      this.isApplyingRemoteInput = false;
    }
  }

  private isOpponentTurnFor(state: GameState): boolean {
    if (state.phase === 'GAME_OVER') return false;
    if (this.isOnline() && this.onlineRole) {
      if (state.phase === 'SETUP' && state.prompt?.type === 'REDRAW') {
        return this.pendingOnlineRedraws[this.onlineRole] !== undefined;
      }
      const acting = state.prompt ? state.prompt.playerId : state.activePlayer;
      return acting !== this.onlineRole;
    }
    return this.isBotTurnFor(state);
  }

  private isOpponentTurn(): boolean {
    return this.isOpponentTurnFor(this.state);
  }

  private undo(): void {
    if (this.isOnline()) return;
    if (this.undoStack.length === 0) return;
    if (this.botTimer !== null) {
      window.clearTimeout(this.botTimer);
      this.botTimer = null;
    }
    if (this.revealStartTimer !== null) {
      window.clearTimeout(this.revealStartTimer);
      this.revealStartTimer = null;
    }
    if (this.promptDelayTimer !== null) {
      window.clearTimeout(this.promptDelayTimer);
      this.promptDelayTimer = null;
    }
    this.isPresentingReveal = false;
    this.clearStandUpCinematic();
    this.redoStack.push(structuredClone(this.state));
    let target = this.undoStack.pop()!;
    if (this.vsBot) {
      while (this.isBotTurnFor(target) && this.undoStack.length > 0) {
        this.redoStack.push(target);
        target = this.undoStack.pop()!;
      }
    }
    this.state = target;
    this.clearSelections();
    this.revealEl?.classList.add('hidden');
    this.render();
    if (this.isBotTurn()) this.scheduleBotIfNeeded();
  }

  private redo(): void {
    if (this.isOnline()) return;
    if (this.redoStack.length === 0) return;
    if (this.botTimer !== null) {
      window.clearTimeout(this.botTimer);
      this.botTimer = null;
    }
    if (this.revealStartTimer !== null) {
      window.clearTimeout(this.revealStartTimer);
      this.revealStartTimer = null;
    }
    if (this.promptDelayTimer !== null) {
      window.clearTimeout(this.promptDelayTimer);
      this.promptDelayTimer = null;
    }
    this.isPresentingReveal = false;
    this.clearStandUpCinematic();
    this.undoStack.push(structuredClone(this.state));
    let target = this.redoStack.pop()!;
    if (this.vsBot) {
      while (this.isBotTurnFor(target) && this.redoStack.length > 0) {
        this.undoStack.push(target);
        target = this.redoStack.pop()!;
      }
    }
    this.state = target;
    this.clearSelections();
    this.revealEl?.classList.add('hidden');
    this.render();
    this.scheduleBotIfNeeded();
  }

  private scheduleBotIfNeeded(delayMs = 1150): void {
    if (this.botTimer !== null) {
      window.clearTimeout(this.botTimer);
      this.botTimer = null;
    }
    if (!this.isBotTurn()) return;
    this.botTimer = window.setTimeout(() => {
      this.botTimer = null;
      const move = chooseBotInput(this.state, CARD_REGISTRY, 'P2');
      if (move) {
        this.dispatch(move);
      }
    }, delayMs);
  }

  private showRevealBanner(events: GameEvent[], skipOwnAbilityBanner = false): number {
    if (!this.revealEl) return 1150;

    const triggerEv = [...events].reverse().find((e) => e.type === 'TRIGGER_ACTIVATED');
    const checkEv = [...events]
      .reverse()
      .find((e) => e.type === 'DRIVE_CHECKED' || e.type === 'DAMAGE_CHECKED');
    const rawAbilityEv = [...events].reverse().find((e) => e.type === 'ABILITY_ACTIVATED');
    const abilityEv =
      rawAbilityEv &&
      !(skipOwnAbilityBanner && rawAbilityEv.playerId === this.getViewingPlayer())
        ? rawAbilityEv
        : undefined;
    const rideEv = [...events].reverse().find((e) => e.type === 'CARD_RODE');

    let kicker = '';
    let title = '';
    let sub = '';
    let cardId: string | null = null;
    let tone = '';
    let duration = 1550;

    if (triggerEv) {
      // In 3D mode, NEVER spoil the trigger before the card flips open!
      // Both the trigger banner and the radial vignette glow fire together via onTriggerBurst once opened.
      if (this.viewMode === '3D') {
        return 1850;
      }
      const tType = String(triggerEv.payload.triggerType ?? '');
      const src = String(triggerEv.payload.source ?? '');
      cardId = String(triggerEv.payload.cardInstanceId ?? '');
      const cardDef = this.state.cards[cardId]
        ? getCardDef(CARD_REGISTRY, this.state.cards[cardId])
        : null;
      kicker = `${src} TRIGGER`;
      title = `${tType} TRIGGER!`;
      sub = this.formatSkillHtml(cardDef ? `${cardDef.name} • +5000 Power` : '+5000 Power');
      tone = 'trigger';
      duration = 1950;
    } else if (checkEv) {
      // In 3D mode, let the 3D card flip itself show non-trigger checks cleanly without spoiling early
      if (this.viewMode === '3D') {
        return 1150;
      }
      cardId = String(checkEv.payload.cardInstanceId ?? '');
      kicker = checkEv.type === 'DRIVE_CHECKED' ? 'DRIVE CHECK' : 'DAMAGE CHECK';
      title = String(checkEv.payload.cardName ?? '');
      sub = 'No Trigger';
      duration = 1350;
    } else if (abilityEv) {
      cardId = String(abilityEv.payload.sourceInstanceId ?? '');
      const cardInst = this.state.cards[cardId];
      const cardDef = cardInst ? getCardDef(CARD_REGISTRY, cardInst) : null;
      const isOppSkill = !!cardInst && cardInst.ownerId !== this.getViewingPlayer();
      kicker = '';
      title = cardDef?.name ?? 'Ability';
      sub = this.formatSkillHtml(String(abilityEv.payload.description ?? ''));
      tone = isOppSkill ? 'trigger skill opp-skill' : 'trigger skill';
      duration = 2100;
    } else if (rideEv) {
      cardId = String(rideEv.payload.newVanguardId ?? '');
      kicker = 'RIDE';
      title = String(rideEv.payload.cardName ?? '');
      sub = `Grade ${rideEv.payload.grade}`;
      tone = 'ride';
      duration = 1550;
    } else {
      return 1150;
    }

    const cardObj = cardId && this.state.cards[cardId] ? this.state.cards[cardId] : null;
    const cardDef = cardObj ? getCardDef(CARD_REGISTRY, cardObj) : null;
    const cardStats = cardObj
      ? getEffectiveStats(this.state, CARD_REGISTRY, cardObj.instanceId)
      : null;
    const trigIconUrl =
      triggerEv && TRIGGER_ICON_URLS[String(triggerEv.payload.triggerType ?? '')]
        ? TRIGGER_ICON_URLS[String(triggerEv.payload.triggerType ?? '')]
        : null;
    const trigIconHtml = trigIconUrl
      ? `<img class="reveal-trig-icon" src="${trigIconUrl}" alt="" />`
      : '';

    if (tone === 'ride') {
      // Option 15: soft silhouette flash -> full color, with slanted anime nameplate
      this.revealEl.className = 'reveal-banner ride';
      this.revealEl.innerHTML = `
        <div class="ride-dim"></div>
        <div class="ride-rays"></div>
        <div class="ride-bar top"></div>
        <div class="ride-bar bot"></div>
        <div class="ride-stage">
          <div class="ride-push">
            <div class="ride-sil">
              <div class="ride-card-wrap">
                <div class="ride-ring"></div>
                <div class="ride-streak"></div>
              </div>
            </div>
          </div>
          <div class="ride-plate">
            <div class="ride-plate-top-border" aria-hidden="true">
              <svg class="ride-plate-top-svg" viewBox="0 0 600 16" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="rpGoldBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#f59e0b" stop-opacity="0" />
                    <stop offset="16%" stop-color="#f59e0b" stop-opacity="0" />
                    <stop offset="32%" stop-color="#fbbf24" stop-opacity="0.82" />
                    <stop offset="45%" stop-color="#fef08a" stop-opacity="1" />
                    <stop offset="50%" stop-color="#ffffff" stop-opacity="1" />
                    <stop offset="55%" stop-color="#fef08a" stop-opacity="1" />
                    <stop offset="68%" stop-color="#fbbf24" stop-opacity="0.82" />
                    <stop offset="84%" stop-color="#f59e0b" stop-opacity="0" />
                    <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <polyline points="0,11 224,11 236,6 278,6 286,11 314,11 322,6 364,6 376,11 600,11" fill="none" stroke="url(#rpGoldBeam)" stroke-width="1.6" />
                <polygon points="300,3 306,8.5 300,14 294,8.5" fill="#071326" stroke="#fef08a" stroke-width="1.3" />
                <polygon points="300,6 302.5,8.5 300,11 297.5,8.5" fill="#ffffff" />
              </svg>
            </div>
            <div class="ride-plate-inner">
              <div class="ride-name">${title}</div>
            </div>
          </div>
        </div>
      `;
      if (cardDef && cardStats) {
        const cardCanvas = createCardFaceCanvas(cardDef, cardStats.power, cardStats.critical);
        cardCanvas.classList.add('ride-card-img');
        this.revealEl.querySelector('.ride-card-wrap')?.prepend(cardCanvas);
        // Clip the shine streak to the exact card silhouette (alpha of the card face canvas)
        const streak = this.revealEl.querySelector<HTMLElement>('.ride-streak');
        if (streak) {
          try {
            const maskUrl = `url(${cardCanvas.toDataURL('image/png')})`;
            streak.style.setProperty('-webkit-mask-image', maskUrl);
            streak.style.setProperty('mask-image', maskUrl);
            streak.classList.add('masked');
          } catch {
            /* tainted canvas: skip streak rather than show a rectangle */
          }
        }
      }
      if (this.revealTimer !== null) window.clearTimeout(this.revealTimer);
      this.revealTimer = window.setTimeout(() => {
        this.revealEl?.classList.add('hidden');
      }, duration);
      return Math.max(1200, duration + 100);
    }

    if (abilityEv) {
      const isOpp = tone.includes('opp-skill');
      const beamColorA = isOpp ? '#e11d48' : '#f59e0b';
      const beamColorB = isOpp ? '#fb7185' : '#fbbf24';
      const beamColorC = isOpp ? '#fecdd3' : '#fef08a';
      const chevColor = isOpp ? '#fda4af' : '#fde047';
      const diamondStroke = isOpp ? '#fecdd3' : '#fef08a';
      const subColorA = isOpp ? '#f43f5e' : '#38bdf8';
      const subColorB = isOpp ? '#fda4af' : '#67e8f9';

      this.revealEl.className = `reveal-banner ${tone}`;
      this.revealEl.innerHTML = `
        <div class="reveal-skill-border" aria-hidden="true">
          <svg class="reveal-skill-border-svg" viewBox="0 0 600 20" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rsBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${beamColorA}" stop-opacity="0" />
                <stop offset="16%" stop-color="${beamColorB}" stop-opacity="0.88" />
                <stop offset="44%" stop-color="${beamColorC}" stop-opacity="1" />
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1" />
                <stop offset="56%" stop-color="${beamColorC}" stop-opacity="1" />
                <stop offset="84%" stop-color="${beamColorB}" stop-opacity="0.88" />
                <stop offset="100%" stop-color="${beamColorA}" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="rsSub" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${subColorA}" stop-opacity="0" />
                <stop offset="30%" stop-color="${subColorB}" stop-opacity="0.7" />
                <stop offset="50%" stop-color="#ffffff" stop-opacity="0.85" />
                <stop offset="70%" stop-color="${subColorB}" stop-opacity="0.7" />
                <stop offset="100%" stop-color="${subColorA}" stop-opacity="0" />
              </linearGradient>
            </defs>
            <polyline points="0,15 186,15 204,7 272,7 284,15 316,15 328,7 396,7 414,15 600,15" fill="none" stroke="url(#rsBeam)" stroke-width="2" />
            <line x1="115" y1="18.5" x2="485" y2="18.5" stroke="url(#rsSub)" stroke-width="1" />
            <polygon points="214,11 262,11 258,14 218,14" fill="${chevColor}" opacity="0.78" />
            <polygon points="338,11 386,11 382,14 342,14" fill="${chevColor}" opacity="0.78" />
            <polygon points="300,3 309,11 300,19 291,11" fill="#071326" stroke="${diamondStroke}" stroke-width="1.6" />
            <polygon points="300,7 304,11 300,15 296,11" fill="#ffffff" />
          </svg>
        </div>
        <div class="ability-cutin-rune-wrap" aria-hidden="true">
          <img class="ability-cutin-rune-img${isOpp ? ' is-opp' : ''}" src="mat/vc_circle_rune.png" alt="" />
        </div>
        <div class="reveal-text">
          ${kicker ? `<div class="reveal-kicker">${kicker}</div>` : ''}
          <div class="reveal-title">${title}</div>
          <div class="reveal-sub">${sub}</div>
        </div>
      `;
      if (cardDef && cardStats) {
        const cardCanvas = createCardFaceCanvas(cardDef, cardStats.power, cardStats.critical);
        cardCanvas.classList.add('reveal-card-img');
        const textEl = this.revealEl.querySelector('.reveal-text');
        if (textEl) {
          this.revealEl.insertBefore(cardCanvas, textEl);
        } else {
          this.revealEl.appendChild(cardCanvas);
        }
      }

      if (this.revealTimer !== null) window.clearTimeout(this.revealTimer);
      this.revealTimer = window.setTimeout(() => {
        this.revealEl?.classList.add('hidden');
      }, duration);

      return Math.max(1200, duration + 100);
    }

    this.revealEl.className = `reveal-banner ${tone}`;
    this.revealEl.innerHTML = `
      <div class="reveal-text">
        ${kicker ? `<div class="reveal-kicker">${kicker}</div>` : ''}
        <div class="reveal-title">${title}</div>
        <div class="reveal-sub">${sub}</div>
      </div>
      ${trigIconHtml}
    `;
    if (cardDef && cardStats) {
      const cardCanvas = createCardFaceCanvas(cardDef, cardStats.power, cardStats.critical);
      cardCanvas.classList.add('reveal-card-img');
      this.revealEl.prepend(cardCanvas);
    }

    if (this.revealTimer !== null) window.clearTimeout(this.revealTimer);
    this.revealTimer = window.setTimeout(() => {
      this.revealEl?.classList.add('hidden');
    }, duration);

    return Math.max(1200, duration + 100);
  }

  private showTriggerAlertNow(triggerType: string, _cardInstanceId: string): void {
    playTriggerSound();
    this.flashTriggerScreenGlow(triggerType);
    // In 3D mode, let the Vanguard ZERO-style 3D Trigger Icon + cross-flare burst shine with no reveal box
    if (this.viewMode === '3D') {
      this.revealEl?.classList.add('hidden');
      return;
    }
    if (!this.revealEl) return;
    const cardObj =
      _cardInstanceId && this.state.cards[_cardInstanceId]
        ? this.state.cards[_cardInstanceId]
        : null;
    const cardDef = cardObj ? getCardDef(CARD_REGISTRY, cardObj) : null;
    const cardStats = cardObj
      ? getEffectiveStats(this.state, CARD_REGISTRY, cardObj.instanceId)
      : null;
    const trigIconUrl = TRIGGER_ICON_URLS[triggerType] ?? null;
    const trigIconHtml = trigIconUrl
      ? `<img class="reveal-trig-icon" src="${trigIconUrl}" alt="" />`
      : '';

    this.revealEl.className = 'reveal-banner trigger';
    this.revealEl.innerHTML = `
      <div class="reveal-text">
        <div class="reveal-kicker">TRIGGER CHECK</div>
        <div class="reveal-title">${triggerType} TRIGGER!</div>
        <div class="reveal-sub">${this.formatSkillHtml(cardDef ? `${cardDef.name} • +5000 Power` : '+5000 Power')}</div>
      </div>
      ${trigIconHtml}
    `;
    if (cardDef && cardStats) {
      const cardCanvas = createCardFaceCanvas(cardDef, cardStats.power, cardStats.critical);
      cardCanvas.classList.add('reveal-card-img');
      this.revealEl.prepend(cardCanvas);
    }

    if (this.revealTimer !== null) window.clearTimeout(this.revealTimer);
    this.revealTimer = window.setTimeout(() => {
      this.revealEl?.classList.add('hidden');
    }, 1250);
  }

  private isLowPowerMobile(): boolean {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(max-width: 900px), (pointer: coarse)').matches;
  }

  private clearStandUpCinematic(): void {
    if (this.standUpRaf !== null) {
      window.cancelAnimationFrame(this.standUpRaf);
      this.standUpRaf = null;
    }
    if (this.standUpTimer !== null) {
      window.clearTimeout(this.standUpTimer);
      this.standUpTimer = null;
    }
    if (this.standUpEl) {
      this.standUpEl.className = 'standup-cinematic hidden';
      this.standUpEl.innerHTML = '';
    }
  }

  private showStandUpCinematic(): void {
    if (!this.standUpEl) return;
    if (this.standUpRaf !== null) {
      window.cancelAnimationFrame(this.standUpRaf);
      this.standUpRaf = null;
    }
    if (this.standUpTimer !== null) {
      window.clearTimeout(this.standUpTimer);
      this.standUpTimer = null;
    }
    const mobile = this.isLowPowerMobile();
    this.standUpEl.className = 'standup-cinematic hidden';
    const glitchInHtml = mobile
      ? `<span></span><span></span><span></span><span></span><span></span><span></span>`
      : `<span></span><span></span><span></span><span></span><span></span><span></span>
         <span></span><span></span><span></span><span></span><span></span><span></span>`;
    const particlesHtml = mobile
      ? `<i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i>
         <i class="sp-spark"></i><i class="sp-spark"></i>
         <i class="sp-streak"></i><i class="sp-streak"></i><i class="sp-streak"></i><i class="sp-streak"></i>
         <i class="sp-orb"></i><i class="sp-orb"></i>`
      : `<i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i>
         <i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i>
         <i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i>
         <i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i><i class="sp-spark"></i>
         <i class="sp-streak"></i><i class="sp-streak"></i><i class="sp-streak"></i><i class="sp-streak"></i>
         <i class="sp-streak"></i><i class="sp-streak"></i><i class="sp-streak"></i><i class="sp-streak"></i>
         <i class="sp-orb"></i><i class="sp-orb"></i><i class="sp-orb"></i><i class="sp-orb"></i>
         <i class="sp-orb"></i><i class="sp-orb"></i><i class="sp-orb"></i><i class="sp-orb"></i>`;
    const glitchOutHtml = mobile
      ? `<span></span><span></span><span></span><span></span><span></span><span></span>`
      : `<span></span><span></span><span></span><span></span><span></span>
         <span></span><span></span><span></span><span></span><span></span>`;
    const desktopSpeedlines = mobile ? '' : `<div class="standup-speedlines" aria-hidden="true"></div>`;
    const desktopP1Rays = mobile ? '' : `<div class="standup-p1-rays" aria-hidden="true"></div>`;
    const desktopLogoRays = mobile ? '' : `<div class="standup-logo-rays"></div>`;
    const desktopExtraVortex = mobile
      ? ''
      : `<svg class="standup-vortex-svg sacred-seal" viewBox="0 0 400 400">
            <g fill="none" stroke="#67e8f9" opacity="0.82">
              <polygon points="200,36 342,118 342,282 200,364 58,282 58,118" stroke-width="1.5" />
              <polygon points="200,36 342,118 342,282 200,364 58,282 58,118" stroke-width="1.2" transform="rotate(30 200 200)" stroke="#38bdf8" />
              <polygon points="200,66 316,266 84,266" stroke-width="1.2" stroke="#bae6fd" opacity="0.72" />
              <polygon points="200,334 316,134 84,134" stroke-width="1.2" stroke="#bae6fd" opacity="0.72" />
            </g>
            <g fill="#ffffff">
              <polygon points="200,28 205,36 200,44 195,36" />
              <polygon points="200,356 205,364 200,372 195,364" />
              <polygon points="28,200 36,195 44,200 36,205" />
              <polygon points="356,200 364,195 372,200 364,205" />
            </g>
          </svg>
          <svg class="standup-vortex-svg inner-blades" viewBox="0 0 400 400">
            <path d="M200,86 A114,114 0 0,1 310,172 A100,100 0 0,0 200,100 Z" fill="#ffffff" opacity="0.92" />
            <path d="M200,314 A114,114 0 0,1 90,228 A100,100 0 0,0 200,300 Z" fill="#ffffff" opacity="0.92" />
            <path d="M298,200 A98,98 0 0,1 226,294 A88,88 0 0,0 288,200 Z" fill="#38bdf8" opacity="0.86" />
            <path d="M102,200 A98,98 0 0,1 174,106 A88,88 0 0,0 112,200 Z" fill="#38bdf8" opacity="0.86" />
          </svg>
          <div class="standup-orbit o1"></div>
          <div class="standup-orbit o2"></div>`;
    this.standUpEl.innerHTML = `
      <div class="standup-vignette"></div>
      ${desktopSpeedlines}
      <div class="standup-impact-flash"></div>
      <div class="standup-anchor">
        <div class="standup-glitch-in" aria-hidden="true">${glitchInHtml}</div>
        <div class="standup-particles" aria-hidden="true">${particlesHtml}</div>
        <div class="standup-phase-one">
          <div class="standup-p1-flash" aria-hidden="true"></div>
          ${desktopP1Rays}
          <div class="standup-p1-ring r1" aria-hidden="true"></div>
          <div class="standup-p1-ring r2" aria-hidden="true"></div>
          <svg class="standup-p1-crest" viewBox="0 0 360 360" aria-hidden="true">
            <defs>
              <linearGradient id="suCrestGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.98" />
                <stop offset="45%" stop-color="#67e8f9" stop-opacity="0.88" />
                <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.18" />
              </linearGradient>
            </defs>
            <circle cx="180" cy="180" r="142" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="10 8 3 8" opacity="0.85" />
            <circle cx="180" cy="180" r="120" fill="none" stroke="url(#suCrestGrad)" stroke-width="2.5" stroke-dasharray="60 22" />
            <polygon points="180,22 212,148 338,180 212,212 180,338 148,212 22,180 148,148" fill="none" stroke="#bae6fd" stroke-width="1.4" opacity="0.72" />
            <polygon points="180,54 270,180 180,306 90,180" fill="none" stroke="#67e8f9" stroke-width="1.8" opacity="0.82" />
          </svg>
          <div class="standup-slash-aura"></div>
          <div class="standup-slash-crimson"></div>
          <svg class="standup-banner-svg" viewBox="0 0 900 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="suPlateBg" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#020617" stop-opacity="0" />
                <stop offset="10%" stop-color="#03152e" stop-opacity="0.88" />
                <stop offset="30%" stop-color="#082f49" stop-opacity="0.94" />
                <stop offset="50%" stop-color="#0c4a6e" stop-opacity="0.96" />
                <stop offset="70%" stop-color="#082f49" stop-opacity="0.94" />
                <stop offset="90%" stop-color="#03152e" stop-opacity="0.88" />
                <stop offset="100%" stop-color="#020617" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="suRailGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#0284c7" stop-opacity="0" />
                <stop offset="15%" stop-color="#38bdf8" stop-opacity="0.9" />
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1" />
                <stop offset="85%" stop-color="#38bdf8" stop-opacity="0.9" />
                <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="suCyanBand" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0" />
                <stop offset="22%" stop-color="#22d3ee" stop-opacity="0.72" />
                <stop offset="50%" stop-color="#e0f2fe" stop-opacity="0.95" />
                <stop offset="78%" stop-color="#22d3ee" stop-opacity="0.72" />
                <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0" />
              </linearGradient>
            </defs>
            <!-- Outer glowing energy wing-blades -->
            <polygon points="4,90 96,52 140,52 68,90 140,128 96,128" fill="url(#suCyanBand)" opacity="0.82" />
            <polygon points="896,90 804,52 760,52 832,90 760,128 804,128" fill="url(#suCyanBand)" opacity="0.82" />
            <!-- Main armored cyber cut-in plate -->
            <polygon points="48,90 102,42 238,42 254,30 646,30 662,42 798,42 852,90 798,138 662,138 646,150 254,150 238,138 102,138" fill="url(#suPlateBg)" />
            <!-- Inner energy core & diagonal armor highlights -->
            <rect x="96" y="84" width="708" height="12" fill="url(#suCyanBand)" opacity="0.35" />
            <polygon points="110,42 155,42 125,138 80,138" fill="#38bdf8" opacity="0.16" />
            <polygon points="790,42 745,42 775,138 820,138" fill="#38bdf8" opacity="0.16" />
            <polygon points="168,42 184,42 154,138 138,138" fill="#a5f3fc" opacity="0.22" />
            <polygon points="732,42 716,42 746,138 762,138" fill="#a5f3fc" opacity="0.22" />
            <!-- Crisp beveled neon-cyan & white armor rails -->
            <polyline points="48,90 102,42 238,42 254,30 646,30 662,42 798,42 852,90" fill="none" stroke="url(#suRailGlow)" stroke-width="2.8" />
            <polyline points="48,90 102,138 238,138 254,150 646,150 662,138 798,138 852,90" fill="none" stroke="url(#suRailGlow)" stroke-width="2.8" />
            <!-- Secondary parallel HUD accent rails -->
            <polyline points="118,52 244,52 258,40 642,40 656,52 782,52" fill="none" stroke="#67e8f9" stroke-width="1.2" opacity="0.78" />
            <polyline points="118,128 244,128 258,140 642,140 656,128 782,128" fill="none" stroke="#67e8f9" stroke-width="1.2" opacity="0.78" />
            <!-- Glowing tech chevrons & diamond accents on left/right -->
            <g fill="#e0f2fe">
              <polygon points="88,90 104,76 116,76 100,90 116,104 104,104" opacity="0.95" />
              <polygon points="114,90 128,78 136,78 122,90 136,102 128,102" fill="#38bdf8" opacity="0.88" />
              <polygon points="812,90 796,76 784,76 800,90 784,104 796,104" opacity="0.95" />
              <polygon points="786,90 772,78 764,78 778,90 764,102 772,102" fill="#38bdf8" opacity="0.88" />
            </g>
            <!-- Top & bottom micro energy bars -->
            <rect x="278" y="23" width="344" height="2.5" fill="url(#suCyanBand)" />
            <rect x="278" y="154.5" width="344" height="2.5" fill="url(#suCyanBand)" />
          </svg>
          <div class="standup-p1-slash s1" aria-hidden="true"></div>
          <div class="standup-p1-slash s2" aria-hidden="true"></div>
          <svg class="standup-p1-lightning" viewBox="0 0 800 200" aria-hidden="true">
            <g fill="none" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="40,118 112,92 146,108 224,70 264,88 330,66" stroke-width="2.6" />
              <polyline points="760,82 688,108 654,92 576,130 536,112 470,134" stroke-width="2.6" />
              <polyline points="90,62 162,78 194,64 252,84" stroke="#67e8f9" stroke-width="1.8" opacity="0.9" />
              <polyline points="710,138 638,122 606,136 548,116" stroke="#67e8f9" stroke-width="1.8" opacity="0.9" />
            </g>
          </svg>
          <div class="standup-title-wrap">
            <div class="standup-title" data-text="STAND UP!!">STAND UP!!</div>
          </div>
        </div>
        <div class="standup-vortex" aria-hidden="true">
          <div class="standup-vortex-glow"></div>
          ${desktopLogoRays}
          <div class="standup-p2-ring r1"></div>
          <div class="standup-p2-ring r2"></div>
          <svg class="standup-vortex-svg outer-swirl" viewBox="0 0 400 400">
            <defs>
              <linearGradient id="suArcA" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
                <stop offset="35%" stop-color="#67e8f9" stop-opacity="0.95" />
                <stop offset="78%" stop-color="#0ea5e9" stop-opacity="0.5" />
                <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="suArcB" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.98" />
                <stop offset="45%" stop-color="#22d3ee" stop-opacity="0.86" />
                <stop offset="100%" stop-color="#0369a1" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path d="M200,10 A190,190 0 0,1 378,132 A176,176 0 0,0 200,24 Z" fill="url(#suArcA)" />
            <path d="M390,200 A190,190 0 0,1 268,378 A176,176 0 0,0 376,200 Z" fill="url(#suArcB)" />
            <path d="M200,390 A190,190 0 0,1 22,268 A176,176 0 0,0 200,376 Z" fill="url(#suArcA)" />
            <path d="M10,200 A190,190 0 0,1 132,22 A176,176 0 0,0 24,200 Z" fill="url(#suArcB)" />
            <path d="M200,38 A162,162 0 0,1 348,134" fill="none" stroke="url(#suArcA)" stroke-width="4" stroke-linecap="round" />
            <path d="M200,362 A162,162 0 0,1 52,266" fill="none" stroke="url(#suArcA)" stroke-width="4" stroke-linecap="round" />
            <path d="M356,200 A156,156 0 0,1 260,346" fill="none" stroke="#a5f3fc" stroke-width="2.2" stroke-dasharray="18 10 4 10" />
            <path d="M44,200 A156,156 0 0,1 140,54" fill="none" stroke="#a5f3fc" stroke-width="2.2" stroke-dasharray="18 10 4 10" />
          </svg>
          <svg class="standup-vortex-svg tech-hud" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="144" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 7" opacity="0.85" />
            <circle cx="200" cy="200" r="126" fill="none" stroke="#67e8f9" stroke-width="2.4" stroke-dasharray="48 16 10 16" opacity="0.92" />
            <circle cx="200" cy="200" r="112" fill="none" stroke="#0ea5e9" stroke-width="1.1" stroke-dasharray="2 5" opacity="0.78" />
            <g stroke="#e0f2fe" stroke-width="2.2" opacity="0.92">
              <line x1="200" y1="46" x2="200" y2="66" />
              <line x1="200" y1="334" x2="200" y2="354" />
              <line x1="46" y1="200" x2="66" y2="200" />
              <line x1="334" y1="200" x2="354" y2="200" />
              <line x1="91" y1="91" x2="105" y2="105" />
              <line x1="295" y1="295" x2="309" y2="309" />
              <line x1="309" y1="91" x2="295" y2="105" />
              <line x1="105" y1="295" x2="91" y2="309" />
            </g>
            <g fill="none" stroke="#67e8f9" stroke-width="2" opacity="0.9">
              <path d="M166,56 L200,38 L234,56" />
              <path d="M166,344 L200,362 L234,344" />
              <path d="M56,166 L38,200 L56,234" />
              <path d="M344,166 L362,200 L344,234" />
            </g>
          </svg>
          ${desktopExtraVortex}
          <div class="standup-vortex-ribbon b1"></div>
          <div class="standup-vortex-ribbon b2"></div>
          ${mobile ? '' : `<div class="standup-vortex-ribbon b3"></div>`}
        </div>
        <div class="standup-phase-two">
          <div class="standup-logo-wrap">
            <img class="standup-logo" src="./icons/vg_logo.png" alt="Cardfight!! Vanguard" decoding="async" />
            <div class="standup-logo-sheen" aria-hidden="true"></div>
          </div>
        </div>
        <div class="standup-land-ring" aria-hidden="true"></div>
        <div class="standup-glitch-out" aria-hidden="true">${glitchOutHtml}</div>
      </div>
    `;
    const activeClass = mobile
      ? 'standup-cinematic standup-mobile active'
      : 'standup-cinematic active';
    this.standUpRaf = window.requestAnimationFrame(() => {
      this.standUpRaf = null;
      if (this.standUpEl) {
        this.standUpEl.className = activeClass;
      }
    });
    this.standUpTimer = window.setTimeout(() => {
      this.standUpTimer = null;
      this.clearStandUpCinematic();
    }, 3350);
  }

  private flashTriggerScreenGlow(triggerType: string): void {
    if (!this.screenGlowEl) return;
    const cls = triggerType.toLowerCase();
    this.screenGlowEl.className = 'trigger-screen-glow';
    // Force reflow so back-to-back triggers re-trigger the glow animation cleanly
    void this.screenGlowEl.offsetWidth;
    this.screenGlowEl.classList.add('active', cls);
    if (this.screenGlowTimer !== null) window.clearTimeout(this.screenGlowTimer);
    this.screenGlowTimer = window.setTimeout(() => {
      this.screenGlowEl?.classList.remove('active');
    }, 1500);
  }

  private getNationFlagUrl(clan: string): string | null {
    if (clan === 'Royal Paladin' || clan === 'Oracle Think Tank' || clan === 'Shadow Paladin') {
      return 'icons/vg/USflag.jpg';
    }
    if (
      clan === 'Kagero' ||
      clan === 'Tachikaze' ||
      clan === 'Nubatama' ||
      clan === 'Murakumo' ||
      clan === 'Narukami'
    ) {
      return 'icons/vg/DEflag.jpg';
    }
    return null;
  }

  private formatSkillHtml(desc: string): string {
    const sym = (file: string, alt: string, extraCls = '') =>
      `<img class="vg-sym ${extraCls}" src="icons/symbols/${file}" alt="${alt}" />`;

    const tokenRe =
      /\b(AUTO|ACT|CONT)\b|\[VC\/RC\]|\[VC\]|\[RC\]|\[GC\]|\b(VC|RC|GC)\b|Counter Blast (\d+)|Counter Charge (\d+)|Soul Blast (\d+)|Soul Charge (\d+)|Rest this unit|Stand this unit|([+-]?\d+)\s*Power|([+-]?\d+)\s*Critical|([+-]?\d+)\s*Shield|\b(CRITICAL|DRAW|STAND|HEAL) Trigger\b|\b(Boost|Intercept|Twin\s?Drive!!?)\b|\b(1\/Turn|Once per turn)\b/g;

    return desc.replace(
      tokenRe,
      (
        match,
        abType,
        bareZone,
        cbNum,
        ccNum,
        sbNum,
        scNum,
        pwrVal,
        critVal,
        shieldVal,
        trigType,
        skillKw,
        optKw
      ) => {
        if (abType === 'AUTO') return sym('auto.png', 'AUTO', 'vg-sym-type');
        if (abType === 'ACT') return sym('act.png', 'ACT', 'vg-sym-type');
        if (abType === 'CONT') return sym('cont.png', 'CONT', 'vg-sym-type');
        if (match === '[VC/RC]') {
          return `【${sym('vanguard.png', 'VC', 'vg-sym-zone')}/${sym('rearguard.png', 'RC', 'vg-sym-zone')}】`;
        }
        if (match === '[VC]') return `【${sym('vanguard.png', 'VC', 'vg-sym-zone')}】`;
        if (match === '[RC]') return `【${sym('rearguard.png', 'RC', 'vg-sym-zone')}】`;
        if (match === '[GC]') return `【${sym('guardian.png', 'GC', 'vg-sym-zone')}】`;
        if (bareZone === 'VC') return sym('vanguard.png', 'VC', 'vg-sym-zone');
        if (bareZone === 'RC') return sym('rearguard.png', 'RC', 'vg-sym-zone');
        if (bareZone === 'GC') return sym('guardian.png', 'GC', 'vg-sym-zone');
        if (cbNum) {
          return `${sym('counterblast.png', 'Counter Blast', 'vg-sym-cost')}<span class="vg-cost-num">${cbNum}</span>`;
        }
        if (ccNum) {
          return `${sym('countercharge.png', 'Counter Charge', 'vg-sym-cost')}<span class="vg-cost-num">${ccNum}</span>`;
        }
        if (sbNum) {
          return `${sym('soulblast.png', 'Soul Blast', 'vg-sym-cost')}<span class="vg-cost-num">${sbNum}</span>`;
        }
        if (scNum) {
          return `${sym('soulcharge.png', 'Soul Charge', 'vg-sym-cost')}<span class="vg-cost-num">${scNum}</span>`;
        }
        if (match === 'Rest this unit') {
          return `${sym('rest.png', 'Rest')} this unit`;
        }
        if (match === 'Stand this unit') {
          return `${sym('stand.png', 'Stand')} this unit`;
        }
        if (pwrVal) return `${sym('power.png', 'Power')}${pwrVal}`;
        if (critVal) return `${sym('critical.png', 'Critical', 'vg-sym-gold')}${critVal}`;
        if (shieldVal) return `${sym('shield.png', 'Shield', 'vg-sym-cyan')}${shieldVal}`;
        if (trigType) {
          const trigMap: Record<string, string> = {
            CRITICAL: 'crittrigger.png',
            DRAW: 'draw.png',
            STAND: 'standtrigger.png',
            HEAL: 'heal.png',
          };
          return `${sym(trigMap[trigType], trigType, 'vg-sym-cost')} ${trigType} Trigger`;
        }
        if (skillKw === 'Boost') return `${sym('boost.png', 'Boost')} Boost`;
        if (skillKw === 'Intercept') return `${sym('intercept.png', 'Intercept')} Intercept`;
        if (skillKw && skillKw.startsWith('Twin Drive')) {
          return `${sym('twindrive.png', 'Twin Drive')} Twin Drive!!`;
        }
        if (optKw) return sym('_onceperturn.png', '1/Turn', 'vg-sym-type');
        return match;
      }
    );
  }

  private updateInspector(cardInstanceId: string | null): void {
    if (!this.inspectorEl) return;
    if (!cardInstanceId || !this.state.cards[cardInstanceId]) {
      this.inspectorEl.className = 'card-inspector hidden';
      this.inspectorEl.innerHTML = '';
      return;
    }
    const card = this.state.cards[cardInstanceId];
    const def = getCardDef(CARD_REGISTRY, card);
    const stats = getEffectiveStats(this.state, CARD_REGISTRY, cardInstanceId);

    const skillLabel =
      def.skillIcon === 'TWIN_DRIVE'
        ? 'TwinDrive!!'
        : def.skillIcon === 'INTERCEPT'
          ? 'Intercept'
          : 'Boost';
    const flagUrl = this.getNationFlagUrl(def.clan);
    const clanCls =
      def.clan === 'Kagero'
        ? 'clan-kagero'
        : def.clan === 'Royal Paladin'
          ? 'clan-royal-paladin'
          : def.clan === 'Dark Irregulars'
            ? 'clan-dark-irregulars'
            : def.clan === 'Dimension Police'
              ? 'clan-dimension-police'
              : '';
    const trigIcon = def.triggerType ? TRIGGER_ICON_URLS[def.triggerType] : null;
    const raceLabel = def.race ?? (def.baseShield > 0 ? `Shield ${def.baseShield}` : 'Normal Unit');
    const extraHtml = trigIcon
      ? `<img class="vg-rib-trig-icon" src="${trigIcon}" alt="${def.triggerType}" />${raceLabel}`
      : raceLabel;

    const abilitiesHtml =
      def.abilities.length > 0
        ? def.abilities
            .map((a) => {
              const hasOpt = a.conditions?.some((c) => c.type === 'ONCE_PER_TURN');
              const optPrefix = hasOpt
                ? '<img class="vg-sym vg-sym-type" src="icons/symbols/_onceperturn.png" alt="1/Turn" /> '
                : '';
              return `<div class="vg-insp-skill-line">${optPrefix}${this.formatSkillHtml(a.description)}</div>`;
            })
            .join('')
        : `<div class="vg-insp-skill-line">${this.formatSkillHtml(
            `${skillLabel} unit${def.triggerType ? ` • ${def.triggerType} Trigger (+5000 Power)` : ''}.`
          )}</div>`;

    if (this.isMobilePortrait()) {
      const shieldPart = def.baseShield > 0 ? ` · SHIELD ${def.baseShield}` : '';
      const trigPart = def.triggerType ? ` · ${def.triggerType} TRIGGER` : '';
      this.inspectorEl.innerHTML = '';
      this.inspectorEl.className = 'card-inspector mobile-spotlight-inspector';
      this.inspectorEl.onclick = null;

      const inner = document.createElement('div');
      inner.className = 'mobile-spotlight-stack';

      const cardCanvas = createCardFaceCanvas(def, stats.power, stats.critical);
      cardCanvas.classList.add('mobile-spotlight-card');
      inner.appendChild(cardCanvas);

      const box = document.createElement('div');
      box.className = 'mobile-spotlight-box';
      box.innerHTML = `
        <div class="mobile-spotlight-top-border" aria-hidden="true">
          <svg class="mobile-spotlight-top-svg" viewBox="0 0 600 20" preserveAspectRatio="none">
            <defs>
              <linearGradient id="msGoldBeam" x1="0%" y1="0%" x2="100%" y2="0%">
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
              <linearGradient id="msCyanSub" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0" />
                <stop offset="14%" stop-color="#38bdf8" stop-opacity="0" />
                <stop offset="32%" stop-color="#67e8f9" stop-opacity="0.72" />
                <stop offset="50%" stop-color="#e0f2fe" stop-opacity="0.9" />
                <stop offset="68%" stop-color="#67e8f9" stop-opacity="0.72" />
                <stop offset="86%" stop-color="#38bdf8" stop-opacity="0" />
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
              </linearGradient>
            </defs>
            <polyline points="0,15 186,15 204,7 272,7 284,15 316,15 328,7 396,7 414,15 600,15" fill="none" stroke="url(#msGoldBeam)" stroke-width="2.2" />
            <line x1="60" y1="18.5" x2="540" y2="18.5" stroke="url(#msCyanSub)" stroke-width="1" />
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
          <div class="mobile-insp-kicker">G${stats.grade} · ${def.clan} · ${skillLabel}${shieldPart}${trigPart}</div>
          <div class="ability-cutin-title">${def.name}</div>
          <div class="mobile-spotlight-divider" aria-hidden="true"></div>
          <div class="ability-cutin-desc mobile-spotlight-skills">${abilitiesHtml}</div>
        </div>
      `;
      inner.appendChild(box);
      this.inspectorEl.appendChild(inner);
      const skillsEl = box.querySelector<HTMLElement>('.mobile-spotlight-skills');
      if (skillsEl) {
        fitSpotlightInspector(inner, cardCanvas, skillsEl);
      }
      return;
    }

    const imgSrc = def.imageUrl ?? 'cards/card_back.webp';
    const isBuffed = stats.power > def.basePower;

    this.inspectorEl.className = 'card-inspector';
    this.inspectorEl.innerHTML = `
      <span class="vg-insp-corner tl"></span>
      <span class="vg-insp-corner tr"></span>
      <span class="vg-insp-corner bl"></span>
      <span class="vg-insp-corner br"></span>
      <span class="vg-insp-tab-arrow"></span>
      <div class="vg-insp-header">
        <img class="vg-insp-grade-hex" src="${GRADE_HEX_ICON_URLS[stats.grade] ?? GRADE_HEX_ICON_URLS[0]}" alt="Grade ${stats.grade}" />
        <div class="vg-insp-name ${def.name.length > 22 ? 'is-long' : ''}">${def.name}</div>
      </div>
      <div class="vg-insp-hero">
        <div class="vg-insp-portrait-wrap">
          <div class="vg-insp-portrait"><img src="${imgSrc}" alt="${def.name}" /></div>
        </div>
        <div class="vg-insp-power-wrap">
          <span class="vg-insp-power-lbl">POWER</span>
          <span class="vg-insp-power-val ${isBuffed ? 'buffed' : ''}">${stats.power}</span>
        </div>
      </div>
      <div class="vg-insp-ribbon">
        <div class="vg-rib-skill">${skillLabel}</div>
        <div class="vg-rib-clan-wrap">
          <div class="vg-rib-clan ${clanCls}">${def.clan}</div>
        </div>
        <div class="vg-rib-flag-box">${flagUrl ? `<img class="vg-rib-flag" src="${flagUrl}" alt="" />` : ''}</div>
        <div class="vg-rib-extra">${extraHtml}</div>
      </div>
      <div class="vg-insp-body">
        ${abilitiesHtml}
      </div>
    `;
    this.inspectorEl.classList.remove('hidden');
  }

  private clearSelections(): void {
    this.selectedHandCardId = null;
    this.selectedAttackerCircle = null;
    this.selectedFieldCircle = null;
    this.viewingSoulOf = null;
    this.viewingDropOf = null;
    this.viewingBindOf = null;
    this.actSkillPickerCardId = null;
    this.redrawSelection.clear();
    this.guardSelection.clear();
    this.chooseCardSelection.clear();
    this.interceptSelection.clear();
    this.isCommittingGuard = false;
  }

  private getStagedGuardStats(playerId: PlayerId): {
    stagedShield: number;
    stagedHasPG: boolean;
    stagedCount: number;
  } {
    if (this.state.prompt?.type !== 'GUARD_ACTION' || this.state.prompt.playerId !== playerId) {
      return { stagedShield: 0, stagedHasPG: false, stagedCount: 0 };
    }
    const player = this.state.players[playerId];
    let stagedShield = 0;
    let stagedHasPG = false;
    let stagedCount = 0;
    for (const id of [...this.guardSelection]) {
      if (!player.hand.includes(id)) {
        this.guardSelection.delete(id);
        continue;
      }
      const def = getCardDef(CARD_REGISTRY, this.state.cards[id]);
      if (def.tags?.includes('SENTINEL')) stagedHasPG = true;
      stagedShield += getEffectiveStats(this.state, CARD_REGISTRY, id).shield;
      stagedCount++;
    }
    for (const c of [...this.interceptSelection]) {
      const uid = player.circles[c];
      if (!uid || !canUnitIntercept(this.state, CARD_REGISTRY, playerId, c)) {
        this.interceptSelection.delete(c);
        continue;
      }
      stagedShield += getExpectedInterceptShield(this.state, CARD_REGISTRY, uid);
      stagedCount++;
    }
    return { stagedShield, stagedHasPG, stagedCount };
  }

  private commitAndConfirmGuard(playerId: PlayerId): void {
    if (this.isCommittingGuard) return;
    const handIds = [...this.guardSelection];
    const interceptCircles = [...this.interceptSelection];
    this.guardSelection.clear();
    this.interceptSelection.clear();

    if (handIds.length === 0 && interceptCircles.length === 0) {
      this.dispatch({ type: 'PASS_GUARD', playerId });
      return;
    }

    this.undoStack.push(structuredClone(this.state));
    if (this.undoStack.length > 100) this.undoStack.shift();
    this.redoStack = [];
    const collectedEvents: GameEvent[] = [];
    const committedInputs: PlayerInput[] = [];
    for (const cId of handIds) {
      const callInput: PlayerInput = {
        type: 'CALL_GUARD',
        playerId,
        cardInstanceId: cId,
      };
      const res = applyInput(this.state, CARD_REGISTRY, callInput);
      if (!res.error) {
        this.state = res.state;
        collectedEvents.push(...res.events);
        committedInputs.push(callInput);
      }
      // Auto-activate Sentinel / Perfect Guard skill without prompting "Activate skill?"
      if (
        this.state.prompt?.type === 'ABILITY_CONFIRM' &&
        this.state.prompt.playerId === playerId &&
        getCardDef(CARD_REGISTRY, this.state.cards[cId]).tags?.includes('SENTINEL')
      ) {
        const autoInput: PlayerInput = {
          type: 'RESPOND_PROMPT',
          playerId,
          accept: true,
        };
        const autoRes = applyInput(this.state, CARD_REGISTRY, autoInput);
        if (!autoRes.error) {
          this.state = autoRes.state;
          collectedEvents.push(...autoRes.events);
          committedInputs.push(autoInput);
        }
      }
      // If a Sentinel discard or other on-GC ability opened a prompt, stop so the player resolves it
      if (this.state.prompt?.type !== 'GUARD_ACTION') break;
    }
    if (this.state.prompt?.type === 'GUARD_ACTION') {
      for (const circleId of interceptCircles) {
        const intInput: PlayerInput = {
          type: 'INTERCEPT',
          playerId,
          circleId,
        };
        const res = applyInput(this.state, CARD_REGISTRY, intInput);
        if (!res.error) {
          this.state = res.state;
          collectedEvents.push(...res.events);
          committedInputs.push(intInput);
        }
        if (this.state.prompt?.type !== 'GUARD_ACTION') break;
      }
    }

    if (this.isOnline() && !this.isApplyingRemoteInput && this.onlineRoom) {
      for (const ci of committedInputs) {
        void this.onlineRoom.sendInput(ci);
      }
      this.persistOnlineSession();
    }

    if (collectedEvents.some((e) => e.type === 'UNIT_BOOSTED')) {
      playBoostSound();
    }
    if (
      collectedEvents.some(
        (e) => e.type === 'MODIFIER_ADDED' && Number(e.payload.value) > 0
      )
    ) {
      playStatsGainSound();
    }
    if (this.scene3d && collectedEvents.length > 0) {
      this.scene3d.playEventEffects(collectedEvents, this.state);
    }
    this.record2DPowerGains(collectedEvents);
    this.render();

    // If a Sentinel / on-GC prompt is now active, let the player resolve it first
    if (this.state.prompt?.type !== 'GUARD_ACTION') {
      this.scheduleBotIfNeeded();
      return;
    }

    // In 3D mode, let the full-size cards visibly land on the Guardian Circle before Drive/Drop
    if (this.scene3d) {
      this.isCommittingGuard = true;
      window.setTimeout(() => {
        this.isCommittingGuard = false;
        if (this.state.prompt?.type === 'GUARD_ACTION' && this.state.prompt.playerId === playerId) {
          this.dispatch({ type: 'PASS_GUARD', playerId });
        }
      }, 540);
    } else {
      this.dispatch({ type: 'PASS_GUARD', playerId });
    }
  }

  private getPlayableActAbilities(playerId: PlayerId, unitId: string) {
    const def = getCardDef(CARD_REGISTRY, this.state.cards[unitId]);
    const allAbilities = [
      ...def.abilities,
      ...this.state.grantedAbilities
        .filter((g) => g.targetInstanceId === unitId)
        .map((g) => g.ability),
    ];
    return allAbilities.filter(
      (ab) => ab.type === 'ACT' && canActivateAct(this.state, CARD_REGISTRY, playerId, unitId, ab.id)
    );
  }

  private triggerActSelection(playerId: PlayerId, cardId: string): void {
    const acts = this.getPlayableActAbilities(playerId, cardId);
    if (acts.length === 0) return;
    this.viewingSoulOf = null;
    this.viewingDropOf = null;
    this.viewingBindOf = null;
    if (acts.length === 1) {
      this.actSkillPickerCardId = null;
      this.dispatch({
        type: 'ACTIVATE_ACT',
        playerId,
        sourceInstanceId: cardId,
        abilityId: acts[0].id,
      });
      return;
    }
    this.actSkillPickerCardId = cardId;
    this.render();
  }

  private getPlayableZoneActCardIds(
    playerId: PlayerId,
    zone: 'DROP' | 'DAMAGE' | 'SOUL'
  ): string[] {
    if (this.state.phase !== 'MAIN' || this.state.activePlayer !== playerId || this.state.prompt) {
      return [];
    }
    const p = this.state.players[playerId];
    const ids = zone === 'DROP' ? p.drop : zone === 'DAMAGE' ? p.damage : p.soul;
    return ids.filter((id) => this.getPlayableActAbilities(playerId, id).length > 0);
  }

  private getPlayableActCircles(playerId: PlayerId): CircleId[] {
    if (this.state.phase !== 'MAIN' || this.state.activePlayer !== playerId || this.state.prompt) {
      return [];
    }
    const result: CircleId[] = [];
    for (const [c, unitId] of Object.entries(this.state.players[playerId].circles) as [
      CircleId,
      string | null,
    ][]) {
      if (unitId && this.getPlayableActAbilities(playerId, unitId).length > 0) {
        result.push(c);
      }
    }
    return result;
  }

  private getPairedColumnCircle(c: CircleId): 'FL' | 'BL' | 'FR' | 'BR' | null {
    switch (c) {
      case 'FL': return 'BL';
      case 'BL': return 'FL';
      case 'FR': return 'BR';
      case 'BR': return 'FR';
      default: return null;
    }
  }

  private dispatch(input: PlayerInput): void {
    if (this.isOnline() && !this.isApplyingRemoteInput && input.playerId !== this.onlineRole) {
      return;
    }
    if (this.revealStartTimer !== null) {
      window.clearTimeout(this.revealStartTimer);
      this.revealStartTimer = null;
    }
    const prevSnapshot = structuredClone(this.state);
    const res = applyInput(this.state, CARD_REGISTRY, input);
    let nextBotDelay = 1250;
    if (!res.error) {
      if (this.isOnline() && !this.isApplyingRemoteInput && this.onlineRoom) {
        void this.onlineRoom.sendInput(input);
      }
      this.undoStack.push(prevSnapshot);
      if (this.undoStack.length > 100) this.undoStack.shift();
      this.redoStack = [];
      this.state = res.state;
      if (this.isOnline()) {
        if (this.state.phase === 'GAME_OVER') {
          this.clearDisconnectCountdown();
          clearOnlineSession();
        } else {
          this.persistOnlineSession();
        }
      }
      this.clearSelections();
      const hasStandUpEv = res.events.some((e) => e.type === 'STAND_UP_VANGUARD');
      if (hasStandUpEv) {
        playStandUpVanguardSound();
        this.showStandUpCinematic();
      }
      const abilityEvents = res.events.filter((e) => e.type === 'ABILITY_ACTIVATED');
      if (abilityEvents.length > 0) {
        const hasLimitBreakEv = abilityEvents.some((e) => Boolean(e.payload.isLimitBreak));
        if (hasLimitBreakEv) {
          // Limit Break activation plays the Rear-guard placement sound
          playCallSound(false);
        } else {
          playSkillActivateSound();
        }
      }
      if (res.events.some((e) => e.type === 'ATTACK_HIT')) {
        playAttackSound();
      } else if (res.events.some((e) => e.type === 'ATTACK_MISSED')) {
        playGuardSound();
      }
      if (
        res.events.some(
          (e) => e.type === 'UNIT_RETIRED' && Boolean(e.payload.byOpponent)
        )
      ) {
        playRetireSound();
      }
      if (res.events.some((e) => e.type === 'UNIT_BOOSTED')) {
        playBoostSound();
      }
      if (
        res.events.some(
          (e) => e.type === 'MODIFIER_ADDED' && Number(e.payload.value) > 0
        )
      ) {
        playStatsGainSound();
      }
      const skipOwnAbilityBanner =
        input.type === 'RESPOND_PROMPT' && input.accept === true;
      const hasRideEvent = res.events.some((e) => e.type === 'CARD_RODE');
      if (hasRideEvent) {
        if (this.revealStartTimer !== null) {
          window.clearTimeout(this.revealStartTimer);
        }
        this.revealStartTimer = window.setTimeout(() => {
          this.revealStartTimer = null;
          this.showRevealBanner(res.events, skipOwnAbilityBanner);
        }, 450);
        nextBotDelay = 2050;
      } else {
        nextBotDelay = this.showRevealBanner(res.events, skipOwnAbilityBanner);
      }
      const hasBanner =
        res.events.some(
          (e) =>
            e.type === 'TRIGGER_ACTIVATED' ||
            e.type === 'DRIVE_CHECKED' ||
            e.type === 'DAMAGE_CHECKED' ||
            (e.type === 'ABILITY_ACTIVATED' &&
              !(skipOwnAbilityBanner && e.playerId === this.getViewingPlayer())) ||
            e.type === 'CARD_RODE' ||
            e.type === 'ATTACK_HIT' ||
            e.type === 'ATTACK_MISSED'
        );
      const deckRevealCount = res.events.filter(
        (e) => e.type === 'DRIVE_CHECKED' || e.type === 'DAMAGE_CHECKED'
      ).length;
      if (this.isMobilePortrait() && this.viewMode === '3D') {
        const viewingNow = this.getViewingPlayer();
        const myDriveCards = res.events
          .filter((e) => e.type === 'DRIVE_CHECKED' && e.playerId === viewingNow)
          .map((e) => String(e.payload.cardInstanceId ?? ''))
          .filter(Boolean);
        for (const dId of myDriveCards) {
          this.revealingDriveCardIds.add(dId);
          window.setTimeout(() => {
            if (this.revealingDriveCardIds.delete(dId)) {
              this.arrivedDriveCardIds.add(dId);
              this.render();
            }
          }, 3400);
        }
      }
      const hasTriggerEv = res.events.some((e) => e.type === 'TRIGGER_ACTIVATED');
      const hasRideOrCallEv = res.events.some(
        (e) => e.type === 'CARD_RODE' || e.type === 'UNIT_CALLED'
      );
      const hasFieldPlacementEv = res.events.some(
        (e) =>
          e.type === 'CARD_RODE' ||
          e.type === 'UNIT_CALLED' ||
          e.type === 'GUARD_CALLED' ||
          e.type === 'INTERCEPTED'
      );
      if (hasFieldPlacementEv && this.viewMode === '2D') {
        playCallSound(hasRideEvent);
      }
      const hasDeckMoveEv = res.events.some(
        (e) =>
          e.type === 'CARD_DRAWN' ||
          e.type === 'DRIVE_CHECKED' ||
          e.type === 'DAMAGE_CHECKED' ||
          e.type === 'DAMAGE_PLACED'
      );
      if (hasDeckMoveEv && !hasStandUpEv && this.viewMode === '2D') {
        playCardMoveSound();
      }
      if (deckRevealCount > 0) {
        const revealMs =
          this.viewMode === '3D'
            ? (hasTriggerEv ? 1850 : 1450) +
              (deckRevealCount - 1) * (hasTriggerEv ? 1650 : 1150)
            : hasTriggerEv
              ? 1950
              : 1450 + (deckRevealCount - 1) * 1150;
        nextBotDelay = Math.max(nextBotDelay, revealMs);
        if (this.deckRevealTimer !== null) {
          window.clearTimeout(this.deckRevealTimer);
        }
        this.isDeckRevealPlaying = true;
        this.deckRevealTimer = window.setTimeout(() => {
          this.deckRevealTimer = null;
          this.isDeckRevealPlaying = false;
          this.render();
        }, revealMs);
      }
      if (hasStandUpEv) {
        nextBotDelay = Math.max(nextBotDelay, 3400);
      }
      this.scene3d?.playEventEffects(res.events, this.state);
      this.record2DPowerGains(res.events);

      // Keep interactive prompts behind the reveal animation (3D) or banner (2D).
      if (this.promptDelayTimer !== null) {
        window.clearTimeout(this.promptDelayTimer);
        this.promptDelayTimer = null;
      }
      this.isPresentingReveal = false;
      const hasPendingUserPrompt =
        (!!this.state.prompt && !this.isOpponentTurn()) || this.state.phase === 'GAME_OVER';
      if (hasStandUpEv && this.viewMode === '3D') {
        this.isPresentingReveal = true;
        this.promptDelayTimer = window.setTimeout(() => {
          this.promptDelayTimer = null;
          this.isPresentingReveal = false;
          this.render();
        }, 3350);
      } else if ((this.viewMode === '3D' || deckRevealCount > 0) && hasPendingUserPrompt) {
        const isRideCinematic = !!this.revealEl?.classList.contains('ride') &&
          !this.revealEl.classList.contains('hidden');
        const waitMs =
          deckRevealCount > 0
            ? this.viewMode === '3D'
              ? (hasTriggerEv ? 2350 : 1300) +
                (deckRevealCount - 1) * (hasTriggerEv ? 2150 : 1150)
              : hasTriggerEv
                ? 1950
                : 1350
            : isRideCinematic
              ? 2050
              : hasRideEvent
              ? 2050
              : hasRideOrCallEv
              ? 950
              : hasBanner
                ? 1100
                : 0;
        if (waitMs > 0) {
          this.isPresentingReveal = true;
          this.promptDelayTimer = window.setTimeout(() => {
            this.promptDelayTimer = null;
            this.isPresentingReveal = false;
            this.revealEl?.classList.add('hidden');
            this.render();
          }, waitMs);
        } else {
          // Immediately clear any lingering opponent/previous skill banner when a player prompt (e.g. Guard Step) starts
          if (this.revealTimer !== null) {
            window.clearTimeout(this.revealTimer);
            this.revealTimer = null;
          }
          this.revealEl?.classList.add('hidden');
        }
      }
    }
    this.render();
    // If Perfect Guard just resolved (cannotHit is active), auto-finish Guard Step
    // so the player isn't prompted to select more guard cards from hand
    if (
      !res.error &&
      this.state.prompt?.type === 'GUARD_ACTION' &&
      this.state.battle &&
      !this.isOpponentTurn() &&
      getEffectiveStats(this.state, CARD_REGISTRY, this.state.battle.targetId).cannotHit
    ) {
      const guardPid = this.state.prompt.playerId;
      if (this.scene3d) {
        this.isCommittingGuard = true;
        window.setTimeout(() => {
          this.isCommittingGuard = false;
          if (
            this.state.prompt?.type === 'GUARD_ACTION' &&
            this.state.prompt.playerId === guardPid
          ) {
            this.dispatch({ type: 'PASS_GUARD', playerId: guardPid });
          }
        }, 480);
      } else {
        this.dispatch({ type: 'PASS_GUARD', playerId: guardPid });
      }
      return;
    }
    this.scheduleBotIfNeeded(nextBotDelay);
  }

  private getViewingPlayer(): PlayerId {
    if (this.onlineRole) return this.onlineRole;
    if (this.vsBot) return 'P1';
    return this.state.prompt ? this.state.prompt.playerId : this.state.activePlayer;
  }

  private handleChooseCardClick(cId: string): void {
    const prompt = this.state.prompt;
    if (!prompt || prompt.type !== 'CHOOSE_CARD') return;
    if (!prompt.validCardIds.includes(cId)) return;
    if (prompt.min === 1 && prompt.max === 1) {
      this.dispatch({
        type: 'RESPOND_PROMPT',
        playerId: prompt.playerId,
        selectedIds: [cId],
      });
      return;
    }
    if (this.chooseCardSelection.has(cId)) {
      this.chooseCardSelection.delete(cId);
    } else if (this.chooseCardSelection.size < prompt.max) {
      this.chooseCardSelection.add(cId);
    }
    this.render();
  }

  private onCircleClick(playerId: PlayerId, circleId: CircleId, isTopPlayer: boolean): void {
    if (this.isPresentingReveal || this.isOpponentTurn()) return;
    const viewing = this.getViewingPlayer();
    const prompt = this.state.prompt;
    const unitId = this.state.players[playerId].circles[circleId];

    // 1. Prompt target selection on field (units or open Rear-guard circles)
    if (
      prompt?.type === 'CHOOSE_CIRCLE' &&
      !isTopPlayer &&
      circleId !== 'VC' &&
      prompt.validCircles.includes(circleId as RearguardCircleId)
    ) {
      this.dispatch({
        type: 'RESPOND_PROMPT',
        playerId: prompt.playerId,
        selectedCircle: circleId as RearguardCircleId,
      });
      return;
    }

    if (prompt && unitId) {
      if (prompt.type === 'CHOOSE_CARD' && prompt.validCardIds.includes(unitId)) {
        this.handleChooseCardClick(unitId);
        return;
      }
      const validIds =
        prompt.type === 'TRIGGER_POWER_TARGET' || prompt.type === 'TRIGGER_EFFECT_TARGET'
          ? prompt.validTargetIds
          : null;
      if (validIds && validIds.includes(unitId)) {
        this.dispatch({
          type: 'RESPOND_PROMPT',
          playerId: prompt.playerId,
          selectedIds: [unitId],
        });
        return;
      }
    }

    // 1b. Manual Ride confirmation by clicking your Vanguard Circle (VC), or inspect Soul if no card selected
    if (!prompt && this.state.phase === 'RIDE' && circleId === 'VC') {
      if (!isTopPlayer && this.selectedHandCardId) {
        this.dispatch({
          type: 'RIDE',
          playerId: viewing,
          cardInstanceId: this.selectedHandCardId,
        });
        return;
      }
      if (!isTopPlayer && this.state.players[playerId].soul.length > 0) {
        this.viewingSoulOf = this.viewingSoulOf === playerId ? null : playerId;
        this.render();
        return;
      }
    }

    // 2. Intercept during Guard Step (toggle staged intercept selection — supports front-row, back-row, and granted intercept)
    if (
      prompt?.type === 'GUARD_ACTION' &&
      !isTopPlayer &&
      circleId !== 'VC' &&
      unitId
    ) {
      if (!canUnitIntercept(this.state, CARD_REGISTRY, prompt.playerId, circleId)) return;
      if (this.interceptSelection.has(circleId)) {
        this.interceptSelection.delete(circleId);
      } else {
        // Deselect any staged Sentinel since player is choosing a normal Intercept
        for (const id of [...this.guardSelection]) {
          if (getCardDef(CARD_REGISTRY, this.state.cards[id]).tags?.includes('SENTINEL')) {
            this.guardSelection.delete(id);
          }
        }
        this.interceptSelection.add(circleId);
      }
      this.render();
      return;
    }

    // 3. MAIN phase: Call from hand or select a field unit (for ACT skill / Soul / column swap)
    if (!prompt && this.state.phase === 'MAIN') {
      if (isTopPlayer) {
        return;
      }

      if (this.selectedHandCardId && circleId !== 'VC') {
        if (canCallFromHand(this.state, CARD_REGISTRY, viewing, this.selectedHandCardId)) {
          this.dispatch({
            type: 'CALL',
            playerId: viewing,
            cardInstanceId: this.selectedHandCardId,
            circleId: circleId as RearguardCircleId,
          });
          return;
        }
        // Selected hand card can only use a hand skill (cannot be called at current VG grade);
        // deselect it and allow normal field interaction.
        this.selectedHandCardId = null;
      }

      if (!this.selectedHandCardId) {
        // Clicking the paired circle in the same side column swaps/moves the Rear-guard
        if (
          this.selectedFieldCircle &&
          circleId === this.getPairedColumnCircle(this.selectedFieldCircle)
        ) {
          const frontCircle: 'FL' | 'FR' =
            circleId === 'FL' || circleId === 'BL' ? 'FL' : 'FR';
          this.dispatch({
            type: 'SWAP_COLUMN',
            playerId: viewing,
            frontCircle,
          });
          return;
        }

        // Clicking the same selected circle again deselects it
        if (this.selectedFieldCircle === circleId) {
          this.selectedFieldCircle = null;
          this.viewingSoulOf = null;
          this.render();
          return;
        }

        // Clicking your Vanguard: select VC so its floating menu shows Activate Skill + Soul (N)
        // instead of immediately hijacking the click into the full Soul popup!
        if (circleId === 'VC' && unitId) {
          const acts = this.getPlayableActAbilities(viewing, unitId);
          const hasSoul = this.state.players[viewing].soul.length > 0;
          if (acts.length > 0 || hasSoul) {
            this.selectedFieldCircle = 'VC';
            this.viewingSoulOf = null;
          } else {
            this.selectedFieldCircle = null;
          }
          this.render();
          return;
        }

        // Clicking any Rear-guard with a playable ACT skill OR in a movable side column selects it
        if (unitId) {
          const isSideRg =
            circleId === 'FL' || circleId === 'BL' || circleId === 'FR' || circleId === 'BR';
          const hasAct = this.getPlayableActAbilities(viewing, unitId).length > 0;
          if (isSideRg || hasAct) {
            this.selectedFieldCircle = circleId;
            this.viewingSoulOf = null;
            this.render();
            return;
          }
        }

        this.selectedFieldCircle = null;
        this.viewingSoulOf = null;
        this.render();
        return;
      }
    }

    // 4. Battle Phase attack declaration (or click rested/opponent VC to view Soul)
    if (!prompt && this.state.phase === 'BATTLE' && !this.state.battle) {
      if (!isTopPlayer && (circleId === 'VC' || circleId === 'FL' || circleId === 'FR') && unitId) {
        if (circleId === 'VC' && this.state.cards[unitId].orientation === 'REST') {
          if (this.state.players[viewing].soul.length > 0) {
            this.viewingSoulOf = this.viewingSoulOf === viewing ? null : viewing;
            this.render();
          }
          return;
        }
        if (getEffectiveStats(this.state, CARD_REGISTRY, unitId).cannotAttack) {
          return;
        }
        this.selectedAttackerCircle = circleId;
        this.viewingSoulOf = null;
        this.render();
        return;
      }
      if (
        isTopPlayer &&
        this.selectedAttackerCircle &&
        (circleId === 'VC' || circleId === 'FL' || circleId === 'FR') &&
        unitId
      ) {
        const backId =
          this.state.players[viewing].circles[BEHIND_CIRCLE[this.selectedAttackerCircle]];
        const canBoost =
          !!backId &&
          this.state.cards[backId].orientation === 'STAND' &&
          getCardDef(CARD_REGISTRY, this.state.cards[backId]).skillIcon === 'BOOST';
        this.dispatch({
          type: 'DECLARE_ATTACK',
          playerId: viewing,
          attackerCircle: this.selectedAttackerCircle,
          targetCircle: circleId,
          boost: this.boostToggle && canBoost,
        });
      }
    }
  }

  private getDisabledHandCardIds(playerId: PlayerId): Set<string> {
    const disabled = new Set<string>();
    const player = this.state.players[playerId];
    for (const id of player.hand) {
      if (!isHandCardUsable(this.state, CARD_REGISTRY, playerId, id)) {
        disabled.add(id);
      }
    }
    return disabled;
  }

  private onHandCardClick(cId: string): void {
    if (this.isPresentingReveal || this.isOpponentTurn()) return;
    const viewing = this.getViewingPlayer();
    const prompt = this.state.prompt;
    if (this.getDisabledHandCardIds(viewing).has(cId)) {
      return;
    }
    playCardClickSound();
    if (prompt?.type === 'REDRAW') {
      if (this.redrawSelection.has(cId)) this.redrawSelection.delete(cId);
      else this.redrawSelection.add(cId);
      this.render();
    } else if (prompt?.type === 'GUARD_ACTION') {
      if (this.isCommittingGuard) return;
      if (
        this.state.battle &&
        getEffectiveStats(this.state, CARD_REGISTRY, this.state.battle.targetId).cannotHit
      ) {
        return;
      }
      if (this.guardSelection.has(cId)) {
        this.guardSelection.delete(cId);
      } else {
        const def = getCardDef(CARD_REGISTRY, this.state.cards[cId]);
        if (def.tags?.includes('SENTINEL')) {
          // Selecting a Perfect Guard clears any other staged non-PG cards
          this.guardSelection.clear();
          this.interceptSelection.clear();
        } else {
          // Selecting a normal guard clears any staged Sentinel
          for (const id of [...this.guardSelection]) {
            if (getCardDef(CARD_REGISTRY, this.state.cards[id]).tags?.includes('SENTINEL')) {
              this.guardSelection.delete(id);
            }
          }
        }
        this.guardSelection.add(cId);
      }
      this.render();
    } else if (prompt?.type === 'CHOOSE_CARD' && prompt.validCardIds.includes(cId)) {
      this.handleChooseCardClick(cId);
    } else if (!prompt && this.state.phase === 'RIDE') {
      // Manual Ride: clicking a hand card selects it; confirm via Ride button or clicking VC
      this.selectedHandCardId = this.selectedHandCardId === cId ? null : cId;
      this.render();
    } else if (!prompt && this.state.phase === 'MAIN') {
      this.selectedFieldCircle = null;
      this.viewingSoulOf = null;
      this.selectedHandCardId = this.selectedHandCardId === cId ? null : cId;
      this.render();
    }
  }

  private makeBtn(
    label: string,
    style: 'gold' | 'cyan' | 'crimson' | 'ghost',
    onClick: () => void
  ): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.className = `vg-btn ${style}`;
    btn.textContent = label;
    btn.onclick = onClick;
    return btn;
  }

  private appendFieldCardMenu(
    circleId: CircleId,
    mobilePortrait: boolean,
    buttons: HTMLButtonElement[]
  ): void {
    if (!this.hudLayer || buttons.length === 0) return;
    const rect = this.scene3d?.getCircleScreenRect(circleId, false) ?? null;
    const vw = typeof window !== 'undefined' ? window.innerWidth : 390;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 844;

    const menu = document.createElement('div');
    menu.className = 'field-card-menu';
    menu.append(...buttons);
    this.hudLayer.appendChild(menu);

    if (rect) {
      const positionMenu = () => {
        const containerW = this.hudLayer?.clientWidth || vw;
        const containerH = this.hudLayer?.clientHeight || vh;
        const gap = 8;
        const margin = 8;

        // Measure natural single-line width before constraining
        menu.style.maxWidth = `${Math.max(80, containerW - margin * 2)}px`;
        const naturalW = Math.max(menu.offsetWidth, menu.scrollWidth);

        const rightEdge = Math.round(rect.right + gap);
        const rightSpace = Math.max(0, containerW - margin - rightEdge);
        const leftSpace = Math.max(0, Math.round(rect.left - gap) - margin);

        let useLeft = false;
        if (rightSpace >= naturalW) {
          useLeft = false;
        } else if (leftSpace >= naturalW) {
          useLeft = true;
        } else {
          useLeft = leftSpace > rightSpace;
        }

        const chosenSpace = useLeft ? leftSpace : rightSpace;
        const maxSideW = Math.max(
          Math.min(72, containerW - margin * 2),
          Math.min(chosenSpace, containerW - margin * 2)
        );
        menu.style.maxWidth = `${Math.round(maxSideW)}px`;
        menu.classList.toggle('is-left', useLeft);

        const finalW = Math.min(containerW - margin * 2, Math.max(menu.offsetWidth, menu.scrollWidth));
        const finalH = menu.offsetHeight || 36;

        const rawLeft = useLeft ? Math.round(rect.left - gap - finalW) : rightEdge;
        const clampedLeft = Math.max(margin, Math.min(containerW - margin - finalW, rawLeft));
        menu.style.left = `${Math.round(clampedLeft)}px`;

        const halfH = finalH / 2;
        const minTop = (mobilePortrait ? 90 : 72) + halfH;
        const maxTop = Math.max(minTop, containerH - (mobilePortrait ? 150 : 96) - halfH);
        const clampedY = Math.max(minTop, Math.min(maxTop, Math.round(rect.cy)));
        menu.style.top = `${Math.round(clampedY)}px`;
      };
      positionMenu();
      requestAnimationFrame(positionMenu);
    } else {
      menu.classList.add('is-centered');
      menu.style.left = '50%';
      menu.style.top = '56%';
    }
  }

  private renderPlayerPlate(playerId: PlayerId, isOpponent: boolean): HTMLElement {
    const p = this.state.players[playerId];
    const plate = document.createElement('div');
    plate.className = `player-plate ${isOpponent ? 'opponent' : 'self'}`;
    if (this.state.activePlayer === playerId) plate.classList.add('is-active');

    const vg = p.circles.VC ? this.state.cards[p.circles.VC] : null;
    const clan = vg ? getCardDef(CARD_REGISTRY, vg).clan : '';
    const flagUrl = this.getNationFlagUrl(clan);

    // 6-pip visual Damage Gauge (glowing crimson = face-up CB ready, slate = face-down used CB, gold pulse = playable Damage ACT)
    const pipsEl = document.createElement('div');
    pipsEl.className = 'damage-pips';
    for (let i = 0; i < 6; i++) {
      const dmgId = p.damage[i];
      const pip = document.createElement('div');
      if (!dmgId) {
        pip.className = 'dmg-pip';
      } else {
        const cls = this.state.cards[dmgId].faceUp ? 'filled' : 'used';
        const dmgActs =
          !isOpponent && !this.isOpponentTurn() ? this.getPlayableActAbilities(playerId, dmgId) : [];
        pip.className = `dmg-pip ${cls}${dmgActs.length > 0 ? ' has-playable-act' : ''}`;
        if (dmgActs.length > 0) {
          const dmgDef = getCardDef(CARD_REGISTRY, this.state.cards[dmgId]);
          pip.title = `${dmgDef.name} — Activate Damage Zone Skill`;
          pip.onclick = (e) => {
            e.stopPropagation();
            playCardClickSound();
            this.triggerActSelection(playerId, dmgId);
          };
        }
      }
      pipsEl.appendChild(pip);
    }

    plate.innerHTML = `
      <div class="plate-head">
        <span class="plate-name">${p.name}</span>
        <span class="plate-clan">${flagUrl ? `<img class="plate-flag" src="${flagUrl}" alt="" />` : ''}${clan}</span>
      </div>
    `;
    plate.appendChild(pipsEl);
    return plate;
  }

  private attachHoldToInspect(
    el: HTMLElement,
    cardInstanceId: string,
    onTap?: () => void
  ): void {
    let pressTimer: number | null = null;
    let longPressed = false;
    let startX = 0;
    let startY = 0;
    let moved = false;

    const cancelPress = () => {
      if (pressTimer !== null) {
        window.clearTimeout(pressTimer);
        pressTimer = null;
      }
    };

    el.oncontextmenu = (e) => e.preventDefault();
    el.onpointerdown = (ev) => {
      longPressed = false;
      moved = false;
      startX = ev.clientX;
      startY = ev.clientY;
      cancelPress();
      pressTimer = window.setTimeout(() => {
        pressTimer = null;
        longPressed = true;
        this.isLongPressInspecting = true;
        this.updateInspector(cardInstanceId);
      }, 340);
    };
    el.onpointermove = (ev) => {
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) {
        moved = true;
        cancelPress();
      }
    };
    el.onpointerup = cancelPress;
    el.onpointercancel = cancelPress;
    el.onpointerleave = cancelPress;
    el.onclick = (e) => {
      e.stopPropagation();
      if (longPressed || moved) {
        longPressed = false;
        moved = false;
        return;
      }
      onTap?.();
    };
  }

  private renderVisualCardPicker(
    playerId: PlayerId,
    cardIds: string[],
    showDamageFaceState: boolean,
    selectableIds?: Set<string>
  ): HTMLElement {
    const row = document.createElement('div');
    row.className = 'card-picker-row';
    for (const cId of cardIds) {
      const card = this.state.cards[cId];
      if (!card) continue;
      const def = getCardDef(CARD_REGISTRY, card);
      const stats = getEffectiveStats(this.state, CARD_REGISTRY, cId);
      const isSelectable = !selectableIds || selectableIds.has(cId);

      const tile = document.createElement('div');
      tile.className = 'picker-card';
      if (!isSelectable) tile.classList.add('is-unselectable');

      const thumb = document.createElement('div');
      thumb.className = 'picker-card-thumb';
      thumb.appendChild(createCardFaceCanvas(def, stats.power, stats.critical));
      if (showDamageFaceState && !card.faceUp) {
        const stamp = document.createElement('img');
        stamp.className = 'picker-back-stamp';
        stamp.src = 'cards/card_back.webp';
        stamp.alt = 'Face-Down';
        thumb.appendChild(stamp);
      }
      if (this.chooseCardSelection.has(cId)) {
        tile.classList.add('is-selected');
        const check = document.createElement('div');
        check.className = 'picker-check-badge';
        check.textContent = '✓';
        thumb.appendChild(check);
      }
      tile.appendChild(thumb);

      if (showDamageFaceState) {
        const isFaceUp = card.faceUp;
        tile.classList.add(isFaceUp ? 'is-face-up' : 'is-face-down');
        const badge = document.createElement('div');
        badge.className = `picker-face-badge ${isFaceUp ? 'face-up' : 'face-down'}`;
        badge.textContent = isFaceUp ? 'FACE-UP' : 'FLIPPED';
        tile.appendChild(badge);
      } else {
        const label = document.createElement('div');
        label.className = 'picker-card-label';
        label.textContent = def.name;
        tile.appendChild(label);
      }

      this.attachHoldToInspect(tile, cId, () => {
        if (!isSelectable) return;
        playCardClickSound();
        if (this.state.prompt?.type === 'CHOOSE_CARD') {
          this.handleChooseCardClick(cId);
        } else {
          this.dispatch({
            type: 'RESPOND_PROMPT',
            playerId,
            selectedIds: [cId],
          });
        }
      });
      row.appendChild(tile);
    }
    return row;
  }

  private renderDamagePipsHtml(playerId: PlayerId): string {
    const p = this.state.players[playerId];
    let pipsHtml = '';
    for (let i = 0; i < 6; i++) {
      const dmgId = p.damage[i];
      if (!dmgId) {
        pipsHtml += `<div class="dmg-pip"></div>`;
      } else {
        const cls = this.state.cards[dmgId].faceUp ? 'filled' : 'used';
        pipsHtml += `<div class="dmg-pip ${cls}"></div>`;
      }
    }
    return pipsHtml;
  }

  private renderMobilePortraitChrome(viewing: PlayerId, opp: PlayerId): void {
    if (!this.hudLayer) return;
    const oppPlayer = this.state.players[opp];
    const selfPlayer = this.state.players[viewing];
    const oppCb = oppPlayer.damage.filter((id) => this.state.cards[id]?.faceUp).length;
    const selfCb = selfPlayer.damage.filter((id) => this.state.cards[id]?.faceUp).length;

    // 1. Vanguard ZERO-style Top HUD (Crimson Opponent Bar)
    const topHud = document.createElement('div');
    topHud.className = 'vz-top-hud';

    const oppPlate = document.createElement('div');
    oppPlate.className = `vz-opp-plate ${this.state.activePlayer === opp ? 'is-active' : ''}`;
    oppPlate.innerHTML = `
      <div class="vz-plate-top">
        <span class="vz-plate-name">${oppPlayer.name}</span>
      </div>
      <div class="vz-dmg-pips">${this.renderDamagePipsHtml(opp)}</div>
    `;

    const topRight = document.createElement('div');
    topRight.className = 'vz-top-right';

    const oppRibbon = document.createElement('div');
    oppRibbon.className = 'vz-ribbon crimson';
    oppRibbon.innerHTML = `
      <span class="vz-seg"><b>H</b> ${oppPlayer.hand.length}</span>
      <span class="vz-seg"><b>CB</b> ${oppCb}</span>
      <span class="vz-seg"><b>SB</b> ${oppPlayer.soul.length}</span>
      <span class="vz-seg"><b>D</b> ${oppPlayer.deck.length}</span>
    `;
    if (oppPlayer.bind.length > 0) {
      const oppBindSeg = document.createElement('button');
      oppBindSeg.className = 'vz-seg interactive';
      oppBindSeg.innerHTML = `<b>BND</b> ${oppPlayer.bind.length}`;
      oppBindSeg.onclick = (e) => {
        e.stopPropagation();
        this.viewingBindOf = opp;
        this.viewingSoulOf = null;
        this.viewingDropOf = null;
        this.render();
      };
      oppRibbon.appendChild(oppBindSeg);
    }

    const menuBtn = document.createElement('button');
    menuBtn.className = `mobile-menu-btn ${this.mobileDrawerOpen ? 'active' : ''}`;
    menuBtn.textContent = this.mobileDrawerOpen ? '✕' : '☰';
    menuBtn.setAttribute('aria-label', 'Match Controls');
    menuBtn.onclick = (e) => {
      e.stopPropagation();
      this.mobileDrawerOpen = !this.mobileDrawerOpen;
      this.render();
    };

    topRight.append(oppRibbon, menuBtn);
    topHud.append(oppPlate, topRight);
    this.hudLayer.appendChild(topHud);

    // 2. Slide-Over Utility Drawer (replaces the 7 desktop pills on portrait mobile)
    if (this.mobileDrawerOpen) {
      const backdrop = document.createElement('div');
      backdrop.className = 'mobile-drawer-backdrop';
      backdrop.onclick = () => {
        this.mobileDrawerOpen = false;
        this.render();
      };

      const drawer = document.createElement('div');
      drawer.className = 'mobile-drawer';
      drawer.onclick = (e) => e.stopPropagation();

      const header = document.createElement('div');
      header.className = 'mobile-drawer-head';
      header.innerHTML = `<span>Match Controls</span>`;
      const closeBtn = document.createElement('button');
      closeBtn.className = 'mobile-drawer-close';
      closeBtn.textContent = '✕';
      closeBtn.onclick = () => {
        this.mobileDrawerOpen = false;
        this.render();
      };
      header.appendChild(closeBtn);
      drawer.appendChild(header);

      const grid = document.createElement('div');
      grid.className = 'mobile-drawer-grid';

      const makeDrawerBtn = (
        label: string,
        onClick: () => void,
        opts?: { active?: boolean; disabled?: boolean; danger?: boolean }
      ) => {
        const b = document.createElement('button');
        b.className = `mobile-drawer-btn${opts?.active ? ' active' : ''}${opts?.danger ? ' danger' : ''}`;
        b.textContent = label;
        b.disabled = !!opts?.disabled;
        b.onclick = onClick;
        return b;
      };

      if (!this.isOnline()) {
        grid.append(
          makeDrawerBtn(
            '↩ Undo',
            () => {
              this.mobileDrawerOpen = false;
              this.undo();
            },
            { disabled: this.undoStack.length === 0 }
          ),
          makeDrawerBtn(
            '↪ Redo',
            () => {
              this.mobileDrawerOpen = false;
              this.redo();
            },
            { disabled: this.redoStack.length === 0 }
          ),
          makeDrawerBtn(
            this.revealOpponentHand ? '👁 Hide Opp' : '👁 Opp Hand',
            () => {
              this.revealOpponentHand = !this.revealOpponentHand;
              this.mobileDrawerOpen = false;
              this.render();
            },
            { active: this.revealOpponentHand }
          ),
          makeDrawerBtn(this.vsBot ? 'Mode: vs AI' : 'Mode: 2P', () => {
            this.vsBot = !this.vsBot;
            this.state.players.P2.name = this.vsBot ? 'Kai' : 'Player 2';
            this.mobileDrawerOpen = false;
            this.render(true);
            this.scheduleBotIfNeeded();
          })
        );
      }

      if (isFullscreenSupported()) {
        grid.append(
          makeDrawerBtn(
            isFullscreen() ? '⛶ Exit Full' : '⛶ Fullscreen',
            () => {
              void toggleAppFullscreen().then(() => {
                this.mobileDrawerOpen = false;
                this.render();
              });
            },
            { active: isFullscreen() }
          )
        );
      }

      grid.append(
        makeDrawerBtn('⚙ Settings', () => {
          this.mobileDrawerOpen = false;
          this.render();
          openAudioSettingsModal();
        }),
        makeDrawerBtn(this.isOnline() ? 'Leave Match' : 'Exit', () => {
          this.exitToMainMenu();
        }),
        this.isOnline()
          ? makeDrawerBtn(
              '🏳 Surrender',
              () => {
                this.mobileDrawerOpen = false;
                this.surrenderOnlineMatch();
              },
              { danger: true, disabled: this.state.phase === 'GAME_OVER' }
            )
          : makeDrawerBtn(
              '↻ New Game',
              () => {
                this.mobileDrawerOpen = false;
                if (this.scene3d) {
                  this.scene3d.dispose();
                  this.scene3d = null;
                }
                this.newGame();
              },
              { danger: true }
            )
      );

      drawer.appendChild(grid);
      backdrop.appendChild(drawer);
      this.hudLayer.appendChild(backdrop);
    }

    // 3. Vanguard ZERO-style Bottom HUD (Azure Player Ribbon + Right Damage Gauge)
    const bottomHud = document.createElement('div');
    bottomHud.className = 'vz-bottom-hud';

    const selfRibbon = document.createElement('div');
    selfRibbon.className = 'vz-ribbon azure';

    const deckSeg = document.createElement('span');
    deckSeg.className = 'vz-seg';
    deckSeg.innerHTML = `<b>D</b> ${selfPlayer.deck.length}`;

    const dropSeg = document.createElement('button');
    dropSeg.className = 'vz-seg interactive';
    dropSeg.innerHTML = `<b>DRP</b> ${selfPlayer.drop.length}`;
    dropSeg.disabled = selfPlayer.drop.length === 0;
    dropSeg.onclick = (e) => {
      e.stopPropagation();
      this.viewingDropOf = viewing;
      this.viewingSoulOf = null;
      this.render();
    };

    const soulSeg = document.createElement('button');
    soulSeg.className = 'vz-seg interactive';
    soulSeg.innerHTML = `<b>SB</b> ${selfPlayer.soul.length}`;
    soulSeg.disabled = selfPlayer.soul.length === 0;
    soulSeg.onclick = (e) => {
      e.stopPropagation();
      this.viewingSoulOf = viewing;
      this.viewingDropOf = null;
      this.render();
    };

    const cbSeg = document.createElement('span');
    cbSeg.className = 'vz-seg';
    cbSeg.innerHTML = `<b>CB</b> ${selfCb}`;

    selfRibbon.append(deckSeg, dropSeg, soulSeg, cbSeg);
    if (selfPlayer.bind.length > 0) {
      const bindSeg = document.createElement('button');
      bindSeg.className = 'vz-seg interactive';
      bindSeg.innerHTML = `<b>BND</b> ${selfPlayer.bind.length}`;
      bindSeg.onclick = (e) => {
        e.stopPropagation();
        this.viewingBindOf = viewing;
        this.viewingSoulOf = null;
        this.viewingDropOf = null;
        this.render();
      };
      selfRibbon.appendChild(bindSeg);
    }

    const selfDmg = document.createElement('div');
    selfDmg.className = `vz-self-plate ${this.state.activePlayer === viewing ? 'is-active' : ''}`;
    selfDmg.innerHTML = `
      <div class="vz-dmg-label azure">${selfPlayer.name}</div>
      <div class="vz-dmg-pips">${this.renderDamagePipsHtml(viewing)}</div>
    `;

    bottomHud.append(selfRibbon, selfDmg);
    this.hudLayer.appendChild(bottomHud);

    // Shrink BOTH stats ribbon and damage indicator together ONLY when the screen is too narrow
    const fitHudRow = (row: HTMLElement) => {
      row.style.setProperty('--vz-hud-scale', '1');
      const avail = row.clientWidth - 24;
      if (avail <= 0) return;
      const children = [...row.children] as HTMLElement[];
      const needed =
        children.reduce((sum, el) => sum + Math.max(el.scrollWidth, el.offsetWidth), 0) +
        Math.max(0, children.length - 1) * 8 +
        8;
      if (needed > avail) {
        const ratio = Math.max(0.58, (avail / needed) * 0.96);
        row.style.setProperty('--vz-hud-scale', ratio.toFixed(3));
      }
    };
    requestAnimationFrame(() => {
      fitHudRow(bottomHud);
      const topHud = this.hudLayer?.querySelector<HTMLElement>('.vz-top-hud');
      if (topHud) fitHudRow(topHud);
    });
  }

  private renderMobilePortraitHand(viewing: PlayerId, hasMobileActions: boolean): void {
    if (!this.hudLayer) return;
    const selfPlayer = this.state.players[viewing];

    // 4. Frameless 2D Vanguard Hand Overlay (hidden once 3D Heal Damage camera focus activates)
    const is3DHealFocus =
      this.viewMode === '3D' &&
      !this.isPresentingReveal &&
      this.state.prompt?.type === 'TRIGGER_EFFECT_TARGET' &&
      this.state.prompt.triggerType === 'HEAL' &&
      this.state.prompt.playerId === viewing;

    const disabledHand = this.getDisabledHandCardIds(viewing);
    // Never keep a card selected once it becomes unusable or leaves the hand
    if (
      this.selectedHandCardId &&
      (!selfPlayer.hand.includes(this.selectedHandCardId) ||
        disabledHand.has(this.selectedHandCardId))
    ) {
      this.selectedHandCardId = null;
    }
    const orderedHand = [...selfPlayer.hand].sort((a, b) => {
      const da = disabledHand.has(a) ? 1 : 0;
      const db = disabledHand.has(b) ? 1 : 0;
      if (da !== db) return da - db;
      const defA = getCardDef(CARD_REGISTRY, this.state.cards[a]);
      const defB = getCardDef(CARD_REGISTRY, this.state.cards[b]);
      if (defA.grade !== defB.grade) return defA.grade - defB.grade;
      if (defA.basePower !== defB.basePower) return defB.basePower - defA.basePower;
      return defA.name.localeCompare(defB.name);
    });

    const vw = typeof window !== 'undefined' ? window.innerWidth : 390;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 844;
    const topHudEl = this.hudLayer.querySelector<HTMLElement>('.vz-top-hud');
    const topRectBottom = topHudEl ? topHudEl.getBoundingClientRect().bottom : 0;
    const topHudBottomPx = topRectBottom > 0 ? topRectBottom : 56;

    const bottomHudEl = this.hudLayer.querySelector<HTMLElement>('.vz-bottom-hud');
    let safeAreaBottomPx = 0;
    if (bottomHudEl && typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      const padBottom = parseFloat(window.getComputedStyle(bottomHudEl).paddingBottom) || 8;
      safeAreaBottomPx = Math.max(0, padBottom - 8);
    }
    const handBaseBottomPx = (hasMobileActions ? 110 : 58) + 14 + safeAreaBottomPx;
    const bottomUiHeightPx = (hasMobileActions ? 110 : 58) + safeAreaBottomPx;

    const layout = solvePortraitLayout({
      viewportWidth: vw,
      viewportHeight: vh,
      topHudBottomPx,
      handBaseBottomPx,
      bottomUiHeightPx,
      handCount: is3DHealFocus ? 0 : orderedHand.length,
      selectedLiftPx: SELECTED_CARD_LIFT_PX,
      clearancePx: 8,
      sideMarginPx: 6,
    });

    this.portraitSafeInsets = {
      topPx: layout.safeTopY,
      bottomPx: Math.max(0, vh - layout.safeBottomY),
      sideMarginPx: 6,
    };
    this.scene3d?.setPortraitSafeInsets(this.portraitSafeInsets);

    if (is3DHealFocus) return;

    const handWrap = document.createElement('div');
    handWrap.className = 'vz-hand-2d';

    const cardW = layout.cardW;
    const cardH = layout.cardH;
    const sidePadPx = Math.max(14, Math.round(vw * 0.04));
    const availW = vw - sidePadPx * 2;
    const n = orderedHand.length;
    const idealGap = 4;
    // Detect boundary between usable (left) and unusable (right) cards with a subtle 2px gap
    const splitIndex = orderedHand.findIndex((id, i) => i > 0 && disabledHand.has(id) && !disabledHand.has(orderedHand[i - 1]));
    const hasGroupSplit = splitIndex > 0;
    const groupGapPx = hasGroupSplit ? 2 : 0;
    // Cap overlap so at least 56% of every card stays visible and easy to tap; swipe horizontally when wider
    const minVisibleStep = Math.round(cardW * 0.56);
    const minMarginLeft = -(cardW - minVisibleStep);
    let marginLeftPx = idealGap;
    let isScrollable = false;
    if (n > 1) {
      const intraCount = hasGroupSplit ? n - 2 : n - 1;
      const totalIdeal = n * cardW + intraCount * idealGap + groupGapPx;
      if (totalIdeal > availW) {
        if (intraCount > 0) {
          const fittedMargin = Math.floor((availW - n * cardW - groupGapPx) / intraCount);
          if (fittedMargin < minMarginLeft) {
            marginLeftPx = minMarginLeft;
            isScrollable = true;
          } else {
            marginLeftPx = fittedMargin;
          }
        } else {
          isScrollable = true;
        }
      }
    }

    if (isScrollable) {
      handWrap.classList.add('is-scrollable');
      // Smooth drag-to-scroll support for mouse/touchpad testing in addition to native mobile touch pan-x
      let dragging = false;
      let dragStartX = 0;
      let dragStartScroll = 0;
      handWrap.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType === 'touch') return; // let native mobile touch-action: pan-x handle touch momentum
        dragging = true;
        dragStartX = ev.clientX;
        dragStartScroll = handWrap.scrollLeft;
      });
      handWrap.addEventListener('pointermove', (ev) => {
        if (!dragging) return;
        const dx = ev.clientX - dragStartX;
        handWrap.scrollLeft = dragStartScroll - dx;
        this.mobileHandScrollLeft = handWrap.scrollLeft;
      });
      const stopDrag = () => {
        dragging = false;
      };
      handWrap.addEventListener('pointerup', stopDrag);
      handWrap.addEventListener('pointercancel', stopDrag);
      handWrap.addEventListener('pointerleave', stopDrag);
    }
    handWrap.onscroll = () => {
      this.mobileHandScrollLeft = handWrap.scrollLeft;
    };

    // Keep floating action dock cleanly above the 2D hand on every phone width/height
    const bottomHudPx = 68;
    const handTopPx = n > 0 ? bottomHudPx + cardH + 14 : bottomHudPx + 12;
    document.documentElement.style.setProperty('--mobile-hand-top', `${handTopPx}px`);

    const hadPrevHand = this.prevMobileHandIds.size > 0;
    const newCardIds = hadPrevHand
      ? orderedHand.filter((id) => !this.prevMobileHandIds.has(id))
      : [];
    const scrollBeforeDraw = isScrollable && newCardIds.length > 0;
    const nextSelectedHandIds = new Set<string>();
    let firstNewTile: HTMLElement | null = null;
    let enterIndex = 0;
    orderedHand.forEach((cId, idx) => {
      const card = this.state.cards[cId];
      const def = getCardDef(CARD_REGISTRY, card);
      const stats = getEffectiveStats(this.state, CARD_REGISTRY, cId);

      const tile = document.createElement('div');
      tile.className = 'vz-hand-2d-card';
      const isDrivePlaceholder = this.revealingDriveCardIds.has(cId);
      const justArrivedFromDrive = this.arrivedDriveCardIds.delete(cId);
      const isNewCard =
        hadPrevHand &&
        !this.prevMobileHandIds.has(cId) &&
        !justArrivedFromDrive &&
        !isDrivePlaceholder;
      if (isDrivePlaceholder) {
        tile.classList.add('drive-slot-placeholder');
        if (hadPrevHand && !this.prevMobileHandIds.has(cId)) {
          tile.classList.add('slot-opening');
        }
      } else if (isNewCard) {
        if (!firstNewTile) firstNewTile = tile;
        tile.classList.add('hand-enter');
        const baseDelay = scrollBeforeDraw ? 180 : 0;
        tile.style.animationDelay = `${baseDelay + enterIndex * 55}ms`;
        enterIndex++;
      } else if (justArrivedFromDrive) {
        tile.classList.add('drive-arrived');
      }
      if (disabledHand.has(cId)) tile.classList.add('disabled');
      const isSelected =
        this.selectedHandCardId === cId ||
        this.redrawSelection.has(cId) ||
        this.guardSelection.has(cId) ||
        this.chooseCardSelection.has(cId);
      if (isSelected) {
        nextSelectedHandIds.add(cId);
        tile.classList.add('selected');
        if (!isNewCard && !this.prevSelectedHandIds.has(cId)) {
          tile.classList.add('just-selected');
        }
      } else if (!isNewCard && this.prevSelectedHandIds.has(cId)) {
        tile.classList.add('just-deselected');
      }

      tile.style.width = `${cardW}px`;
      tile.style.height = `${cardH}px`;
      // Natural left-to-right stacking inside each group; single-selected card pops to front
      tile.style.zIndex = `${this.selectedHandCardId === cId ? 40 : idx + 1}`;
      if (idx > 0) {
        tile.style.marginLeft = `${idx === splitIndex ? groupGapPx : marginLeftPx}px`;
      }

      const isMyGuardStep =
        this.state.prompt?.type === 'GUARD_ACTION' && this.state.prompt.playerId === viewing;
      const canvas = createCardFaceCanvas(
        def,
        stats.power,
        stats.critical,
        isMyGuardStep ? 'HAND_GUARD' : 'HAND'
      );
      tile.appendChild(canvas);

      // Long-press (380ms) opens the card inspector sheet; swipe cancels long-press; tap selects/plays
      let pressTimer: number | null = null;
      let longPressed = false;
      let startX = 0;
      let startY = 0;
      let moved = false;
      tile.oncontextmenu = (e) => e.preventDefault();
      tile.onpointerdown = (ev) => {
        longPressed = false;
        moved = false;
        startX = ev.clientX;
        startY = ev.clientY;
        pressTimer = window.setTimeout(() => {
          longPressed = true;
          this.isLongPressInspecting = true;
          this.updateInspector(cId);
        }, 380);
      };
      const cancelPress = () => {
        if (pressTimer !== null) {
          window.clearTimeout(pressTimer);
          pressTimer = null;
        }
      };
      tile.onpointermove = (ev) => {
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) {
          moved = true;
          cancelPress();
        }
      };
      tile.onpointerup = cancelPress;
      tile.onpointercancel = cancelPress;
      tile.onpointerleave = cancelPress;
      tile.onclick = (e) => {
        e.stopPropagation();
        if (longPressed || moved) {
          longPressed = false;
          moved = false;
          return;
        }
        if (!this.isOpponentTurn()) this.onHandCardClick(cId);
      };

      handWrap.appendChild(tile);
    });

    this.prevMobileHandIds = new Set(orderedHand);
    this.prevSelectedHandIds = nextSelectedHandIds;
    this.hudLayer.appendChild(handWrap);

    const isMyTurn =
      this.state.activePlayer === viewing &&
      this.state.phase !== 'SETUP' &&
      this.state.phase !== 'GAME_OVER';
    const turnKey = `${this.state.turnNumber}:${this.state.activePlayer}`;
    const shouldAutoScrollLeft = isMyTurn && turnKey !== this.lastMyTurnScrollKey;
    if (shouldAutoScrollLeft) {
      this.lastMyTurnScrollKey = turnKey;
    }

    if (isScrollable) {
      handWrap.scrollLeft = this.mobileHandScrollLeft;
      if (shouldAutoScrollLeft) {
        if (this.mobileHandScrollLeft > 0) {
          requestAnimationFrame(() => {
            this.mobileHandScrollLeft = 0;
            handWrap.scrollTo({ left: 0, behavior: 'smooth' });
          });
        } else {
          this.mobileHandScrollLeft = 0;
          handWrap.scrollLeft = 0;
        }
      } else if (scrollBeforeDraw && firstNewTile) {
        // Scroll smoothly to bring the newly drawn card into view before it glides in
        const targetEl: HTMLElement = firstNewTile;
        requestAnimationFrame(() => {
          const maxScroll = Math.max(0, handWrap.scrollWidth - handWrap.clientWidth);
          const cardLeft = targetEl.offsetLeft;
          const cardRight = cardLeft + targetEl.offsetWidth;
          let nextScroll = handWrap.scrollLeft;
          if (cardRight > handWrap.scrollLeft + handWrap.clientWidth - 16) {
            nextScroll = Math.min(maxScroll, cardRight - handWrap.clientWidth + 24);
          } else if (cardLeft < handWrap.scrollLeft + 16) {
            nextScroll = Math.max(0, cardLeft - 24);
          }
          if (nextScroll !== handWrap.scrollLeft) {
            this.mobileHandScrollLeft = nextScroll;
            handWrap.scrollTo({ left: nextScroll, behavior: 'smooth' });
          }
        });
      }
    } else {
      this.mobileHandScrollLeft = 0;
    }
  }

  private renderFloatingHud(viewing: PlayerId, opp: PlayerId): void {
    if (!this.hudLayer) return;
    this.hudLayer.innerHTML = '';

    const mobilePortrait = this.isMobilePortrait() && this.viewMode === '3D';
    this.shellEl?.classList.toggle('mobile-portrait', mobilePortrait);

    if (mobilePortrait) {
      this.renderMobilePortraitChrome(viewing, opp);
    } else {
      // 1. Corner Player Plates
      this.hudLayer.append(
        this.renderPlayerPlate(opp, true),
        this.renderPlayerPlate(viewing, false)
      );

      // 2. Top-Right Utility Pills
      const util = document.createElement('div');
      util.className = 'utility-bar';

      const undoPill = document.createElement('button');
      undoPill.className = 'util-pill';
      undoPill.textContent = '↩ Undo';
      undoPill.disabled = this.undoStack.length === 0;
      undoPill.onclick = () => this.undo();

      const redoPill = document.createElement('button');
      redoPill.className = 'util-pill';
      redoPill.textContent = '↪ Redo';
      redoPill.disabled = this.redoStack.length === 0;
      redoPill.onclick = () => this.redo();

      const aiPill = document.createElement('button');
      aiPill.className = 'util-pill';
      aiPill.textContent = this.vsBot ? 'vs AI' : '2P';
      aiPill.onclick = () => {
        this.vsBot = !this.vsBot;
        this.state.players.P2.name = this.vsBot ? 'Kai' : 'Player 2';
        this.render(true);
        this.scheduleBotIfNeeded();
      };

      const peekPill = document.createElement('button');
      peekPill.className = `util-pill ${this.revealOpponentHand ? 'active' : ''}`;
      peekPill.textContent = this.revealOpponentHand ? '👁 Hide Opp' : '👁 Opp Hand';
      peekPill.onclick = () => {
        this.revealOpponentHand = !this.revealOpponentHand;
        this.render();
      };

      const tunePill = document.createElement('button');
      tunePill.className = `util-pill ${this.showViewTuner ? 'active' : ''}`;
      tunePill.textContent = '🎛 Tune View';
      tunePill.onclick = () => {
        this.showViewTuner = !this.showViewTuner;
        this.renderViewTuner();
        this.render();
      };

      const decksPill = document.createElement('button');
      decksPill.className = 'util-pill';
      decksPill.textContent = this.isOnline() ? 'Leave' : 'Exit';
      decksPill.onclick = () => {
        this.exitToMainMenu();
      };

      const settingsPill = document.createElement('button');
      settingsPill.className = 'util-pill';
      settingsPill.textContent = '⚙ Settings';
      settingsPill.onclick = () => {
        openAudioSettingsModal();
      };

      const resetPill = document.createElement('button');
      resetPill.className = 'util-pill';
      resetPill.textContent = this.isOnline() ? '🏳 Surrender' : '↻ New';
      resetPill.disabled = this.isOnline() && this.state.phase === 'GAME_OVER';
      resetPill.onclick = () => {
        if (this.isOnline()) {
          this.surrenderOnlineMatch();
          return;
        }
        if (this.scene3d) {
          this.scene3d.dispose();
          this.scene3d = null;
        }
        this.newGame();
      };

      const utilPills: HTMLButtonElement[] = this.isOnline()
        ? [tunePill, settingsPill, decksPill]
        : [undoPill, redoPill, peekPill, tunePill, aiPill, decksPill, settingsPill];
      if (isFullscreenSupported()) {
        const fsPill = document.createElement('button');
        fsPill.className = `util-pill ${isFullscreen() ? 'active' : ''}`;
        fsPill.textContent = isFullscreen() ? '⛶ Exit' : '⛶ Full';
        fsPill.onclick = () => {
          void toggleAppFullscreen().then(() => {
            fsPill.className = `util-pill ${isFullscreen() ? 'active' : ''}`;
            fsPill.textContent = isFullscreen() ? '⛶ Exit' : '⛶ Full';
          });
        };
        utilPills.push(fsPill);
      }
      utilPills.push(resetPill);

      util.append(...utilPills);
      this.hudLayer.appendChild(util);
    }

    // 3. Top-Center Contextual Guidance + Battle Clash Meter (no redundant turn/phase clutter)
    const topCenter = document.createElement('div');
    topCenter.className = 'top-center-hud';

    const prompt = this.state.prompt;
    const dock = document.createElement('div');
    dock.className = 'action-dock';

    let guideText = '';
    let guideAccent = false;
    let triggerPromptBox: {
      tone: 'power' | 'crit' | 'stand' | 'heal';
      position: 'bottom' | 'top';
      title: string;
      effect: string;
      effectIconUrl?: string;
      effectIconClass?: string;
      hint: string;
      iconUrl?: string;
    } | null = null;
    const formatTriggerTitle = (t: string) =>
      `${t.charAt(0).toUpperCase()}${t.slice(1).toLowerCase()} Trigger`;

    if (this.isPresentingReveal) {
      // Wait cleanly while the current reveal/animation finishes before showing ANY prompt or Game Over modal
    } else if (this.state.phase === 'GAME_OVER') {
      const viewing = this.getViewingPlayer();
      const opp = opponentOf(viewing);
      const viewingPlayer = this.state.players[viewing];
      const oppPlayer = this.state.players[opp];
      const winnerName = this.state.winner ? this.state.players[this.state.winner].name : '';
      const isFixedView = this.vsBot || this.isOnline();
      const isVictory = isFixedView ? this.state.winner === viewing : true;
      const verdictTitle = isFixedView
        ? isVictory
          ? 'VICTORY'
          : 'DEFEAT'
        : `${winnerName} WINS`;

      const aceOwnerId = this.state.winner ?? viewing;
      const aceCardId =
        this.state.players[aceOwnerId].circles.VC ?? viewingPlayer.circles.VC ?? null;
      const aceInst = aceCardId ? this.state.cards[aceCardId] : null;
      const aceDef = aceInst ? getCardDef(CARD_REGISTRY, aceInst) : null;
      const aceStats = aceCardId ? getEffectiveStats(this.state, CARD_REGISTRY, aceCardId) : null;

      const buildDamagePips = (count: number, tone: 'cyan' | 'crimson'): string => {
        let html = '';
        for (let i = 0; i < 6; i++) {
          html += `<span class="gameover-pip${i < count ? ` is-filled is-${tone}` : ''}"></span>`;
        }
        return html;
      };

      const yourDmg = viewingPlayer.damage.length;
      const oppDmg = oppPlayer.damage.length;
      const yourLabel = this.vsBot ? 'YOU' : viewingPlayer.name;
      const oppLabel = this.vsBot ? 'BOT' : oppPlayer.name;

      const overlay = document.createElement('div');
      overlay.className = `gameover-overlay ${isVictory ? 'is-victory' : 'is-defeat'}`;
      overlay.addEventListener('pointerdown', (e) => e.stopPropagation());
      overlay.addEventListener('click', (e) => e.stopPropagation());

      const winReason = this.state.winReason ?? '';
      if (/surrendered|disconnected|left the match/i.test(winReason)) {
        const reasonBadge = document.createElement('div');
        reasonBadge.className = 'gameover-reason-badge';
        reasonBadge.textContent = winReason;
        overlay.appendChild(reasonBadge);
      }

      const stage = document.createElement('div');
      stage.className = 'gameover-stage';

      // Left / Top: Hero Ace Vanguard Card with Vanguard Magic Circle Rune behind it (no outer card border)
      if (aceDef && aceStats) {
        const cardWrap = document.createElement('div');
        cardWrap.className = 'gameover-card-wrap';
        cardWrap.innerHTML = `
          <div class="gameover-rune-aura" aria-hidden="true"></div>
          <img class="gameover-rune-img" src="mat/vc_circle_rune.png" alt="" aria-hidden="true" />
        `;
        const cardFrame = document.createElement('div');
        cardFrame.className = 'gameover-card-frame';
        const cardCanvas = createCardFaceCanvas(aceDef, aceStats.power, aceStats.critical);
        cardCanvas.classList.add('gameover-card-canvas');
        cardFrame.appendChild(cardCanvas);
        cardWrap.appendChild(cardFrame);
        stage.appendChild(cardWrap);
      }

      // Right / Bottom: Verdict, Mirrored VS Damage Board, Neutral White Actions
      const details = document.createElement('div');
      details.className = 'gameover-details';
      details.innerHTML = `
        <div class="gameover-header">
          <div class="gameover-verdict">${verdictTitle}</div>
        </div>
        <div class="gameover-scoreboard">
          <div class="gameover-score-side is-you">
            <div class="gameover-score-top">
              <span class="gameover-player-label is-you">${yourLabel}</span>
              <span class="gameover-score-num is-you">${yourDmg}</span>
            </div>
            <div class="gameover-pips">${buildDamagePips(yourDmg, 'cyan')}</div>
          </div>
          <div class="gameover-score-divider" aria-hidden="true">
            <span class="gameover-score-divider-tag">DMG</span>
          </div>
          <div class="gameover-score-side is-opp">
            <div class="gameover-score-top">
              <span class="gameover-score-num is-opp">${oppDmg}</span>
              <span class="gameover-player-label is-opp">${oppLabel}</span>
            </div>
            <div class="gameover-pips is-reversed">${buildDamagePips(oppDmg, 'crimson')}</div>
          </div>
        </div>
      `;

      const actions = document.createElement('div');
      actions.className = 'gameover-actions';
      if (this.isOnline() && this.onlineRoom) {
        const rematchBtn = this.makeBtn(
          this.rematchRequested ? 'Waiting for Opponent...' : 'Rematch',
          'ghost',
          () => {
            if (this.rematchRequested || !this.onlineRoom || !this.onlineRole) return;
            this.rematchRequested = true;
            rematchBtn.disabled = true;
            rematchBtn.textContent = 'Waiting for Opponent...';
            const myDeck = this.onlineRole === 'P1' ? this.p1Deck : this.p2Deck;
            void this.onlineRoom.requestRematch(myDeck);
          }
        );
        rematchBtn.disabled = this.rematchRequested;
        rematchBtn.classList.add('gameover-btn', 'is-primary');
        actions.appendChild(rematchBtn);
      } else {
        const playAgainBtn = this.makeBtn('Play Again', 'ghost', () => this.newGame());
        playAgainBtn.classList.add('gameover-btn', 'is-primary');
        actions.appendChild(playAgainBtn);
      }
      const exitBtn = this.makeBtn('Exit', 'ghost', () => this.exitToMainMenu());
      exitBtn.classList.add('gameover-btn');
      actions.appendChild(exitBtn);
      details.appendChild(actions);

      stage.appendChild(details);
      overlay.appendChild(stage);
      this.hudLayer.appendChild(overlay);
    } else if (this.isOpponentTurn()) {
      // Keep human action controls hidden while the opponent acts
      if (this.isOnline()) {
        const oppName = this.state.players[opp].name;
        const waitBar = document.createElement('div');
        waitBar.className = 'online-wait-dock-bar';
        waitBar.setAttribute('role', 'status');

        const beacon = document.createElement('span');
        beacon.className = 'online-wait-dot';
        beacon.setAttribute('aria-hidden', 'true');

        const labelEl = document.createElement('span');
        labelEl.className = 'online-wait-text';
        labelEl.textContent = `Waiting for ${oppName}`;

        const dots = document.createElement('span');
        dots.className = 'online-wait-dots';
        dots.setAttribute('aria-hidden', 'true');
        dots.innerHTML = '<i></i><i></i><i></i>';

        waitBar.append(beacon, labelEl, dots);
        dock.appendChild(waitBar);
      }
    } else if (this.isPresentingReveal) {
      // Wait cleanly while the current card flip / trigger / ride reveal finishes before showing the next prompt
    } else if (prompt) {
      if (prompt.type === 'REDRAW') {
        const firstLabel =
          (this.vsBot || this.isOnline()) && this.state.activePlayer === viewing
            ? 'You go first'
            : `${this.state.players[this.state.activePlayer].name} goes first`;
        guideText = `${firstLabel} — select cards to return to your deck, then confirm`;
        guideAccent = true;
        const label =
          this.redrawSelection.size > 0
            ? `Confirm Redraw (${this.redrawSelection.size})`
            : 'Confirm Redraw';
        dock.appendChild(
          this.makeBtn(label, 'gold', () => {
            if (this.isOnline()) {
              this.submitOnlineRedraw([...this.redrawSelection]);
            } else {
              this.dispatch({
                type: 'REDRAW',
                playerId: prompt.playerId,
                returnCardIds: [...this.redrawSelection],
              });
            }
          })
        );
      } else if (prompt.type === 'GUARD_ACTION') {
        const b = this.state.battle!;
        const atkStats = getEffectiveStats(this.state, CARD_REGISTRY, b.attackerId);
        const boostPwr = b.boosterId
          ? getEffectiveStats(this.state, CARD_REGISTRY, b.boosterId).power
          : 0;
        const tgtStats = getEffectiveStats(this.state, CARD_REGISTRY, b.targetId);
        const shieldSum = b.guardIds.reduce(
          (s, id) => s + getEffectiveStats(this.state, CARD_REGISTRY, id).shield,
          0
        );
        const { stagedShield, stagedHasPG, stagedCount } = this.getStagedGuardStats(
          prompt.playerId
        );
        const totalShield = shieldSum + stagedShield;
        const totalAtk = atkStats.power + boostPwr;
        const totalDef = tgtStats.power + totalShield;
        const isNullified = tgtStats.cannotHit || stagedHasPG;
        const isSafe = isNullified || totalDef > totalAtk;

        const defender = this.state.players[prompt.playerId];
        const canAddHandGuard = defender.hand.some(
          (id) =>
            !this.guardSelection.has(id) &&
            canGuardFromHand(this.state, CARD_REGISTRY, prompt.playerId, id)
        );
        const canIntercept = (['FL', 'FR', 'BL', 'BC', 'BR'] as const).some((c) => {
          if (this.interceptSelection.has(c)) return false;
          return canUnitIntercept(this.state, CARD_REGISTRY, prompt.playerId, c);
        });
        const canAddMore = canAddHandGuard || canIntercept;
        const hasAnyGuard = b.guardIds.length > 0 || stagedCount > 0;

        if (!hasAnyGuard) {
          guideText = 'Tap cards in your hand to Guard, or front-row Grade 2s to Intercept';
          guideAccent = true;
          dock.appendChild(
            this.makeBtn('No Guard', 'crimson', () =>
              this.dispatch({ type: 'PASS_GUARD', playerId: prompt.playerId })
            )
          );
        } else if (isSafe) {
          guideText = 'Tap selected cards to deselect, or confirm your guard';
          guideAccent = true;
          dock.appendChild(
            this.makeBtn('Confirm Guard', 'cyan', () =>
              this.commitAndConfirmGuard(prompt.playerId)
            )
          );
        } else {
          guideText = canAddMore
            ? 'Guard is short — select another guard, or choose No Guard'
            : 'Guard is not enough to block — clear selection and No Guard';
          guideAccent = true;
          dock.appendChild(
            this.makeBtn('Clear & No Guard', 'crimson', () => {
              this.guardSelection.clear();
              this.interceptSelection.clear();
              const locked = new Set(b.lockedGuardIds ?? []);
              const removable = [...b.guardIds].filter((id) => !locked.has(id));
              for (const gId of removable) {
                const res = applyInput(this.state, CARD_REGISTRY, {
                  type: 'REMOVE_GUARD',
                  playerId: prompt.playerId,
                  cardInstanceId: gId,
                });
                if (!res.error) this.state = res.state;
              }
              this.dispatch({ type: 'PASS_GUARD', playerId: prompt.playerId });
            })
          );
        }
      } else if (prompt.type === 'TRIGGER_POWER_TARGET') {
        // Click directly on any eligible unit card on the field
        triggerPromptBox = {
          tone: 'power',
          position: prompt.playerId === viewing ? 'bottom' : 'top',
          title: formatTriggerTitle(prompt.triggerType),
          effect: '+5000 Power',
          effectIconUrl: 'icons/symbols/power.png',
          hint: 'Select a unit',
          iconUrl: TRIGGER_ICON_URLS[prompt.triggerType],
        };
      } else if (prompt.type === 'TRIGGER_EFFECT_TARGET' && prompt.triggerType !== 'HEAL') {
        // Click directly on eligible field units for Critical (+1 Crit) or Stand (Stand a rested RG)
        triggerPromptBox =
          prompt.triggerType === 'STAND'
            ? {
                tone: 'stand',
                position: prompt.playerId === viewing ? 'bottom' : 'top',
                title: formatTriggerTitle(prompt.triggerType),
                effect: 'Stand a Rear-guard',
                effectIconUrl: 'icons/symbols/stand.png',
                hint: 'Select a rested unit',
                iconUrl: TRIGGER_ICON_URLS.STAND,
              }
            : {
                tone: 'crit',
                position: prompt.playerId === viewing ? 'bottom' : 'top',
                title: formatTriggerTitle(prompt.triggerType),
                effect: '+1 Critical',
                effectIconUrl: 'icons/symbols/critical.png',
                effectIconClass: 'vg-sym-gold',
                hint: 'Select a unit',
                iconUrl: TRIGGER_ICON_URLS.CRITICAL,
              };
      } else if (prompt.type === 'TRIGGER_EFFECT_TARGET' && prompt.triggerType === 'HEAL') {
        if (this.viewMode === '3D') {
          // 3D camera pans directly to your Damage Zone so you can tap a card to heal on the mat
          triggerPromptBox = {
            tone: 'heal',
            position: prompt.playerId === viewing ? 'bottom' : 'top',
            title: formatTriggerTitle(prompt.triggerType),
            effect: 'Heal 1 Damage',
            hint: 'Select a damage card',
            iconUrl: TRIGGER_ICON_URLS.HEAL,
          };
        } else {
          // 2D fallback: compact frameless Heal Damage strip
          const backdrop = document.createElement('div');
          backdrop.className = 'modal-backdrop';
          backdrop.addEventListener('pointerdown', (e) => e.stopPropagation());
          backdrop.addEventListener('click', (e) => e.stopPropagation());
          this.hudLayer.appendChild(backdrop);

          const modal = document.createElement('div');
          modal.className = 'picker-modal is-heal-picker';
          modal.innerHTML = `<div class="picker-title">Heal 1 Damage</div>`;
          modal.appendChild(
            this.renderVisualCardPicker(prompt.playerId, prompt.validTargetIds, true)
          );
          this.hudLayer.appendChild(modal);
        }
      } else if (prompt.type === 'CHOOSE_CIRCLE') {
        guideText = prompt.reason;
        guideAccent = true;
      } else if (prompt.type === 'CHOOSE_CARD') {
        const isMulti = prompt.max > 1 || prompt.min === 0;
        const allOnField =
          prompt.validCardIds.length > 0 &&
          prompt.validCardIds.every((id) => {
            const z = this.state.cards[id]?.zone;
            return z === 'VC' || z === 'RC';
          });
        const allInHand =
          prompt.validCardIds.length > 0 &&
          prompt.validCardIds.every((id) => this.state.cards[id]?.zone === 'HAND');
        if (allOnField || allInHand) {
          guideText = isMulti
            ? `${prompt.reason} (${this.chooseCardSelection.size}/${prompt.max} selected)`
            : prompt.reason;
          guideAccent = true;
          if (isMulti) {
            const count = this.chooseCardSelection.size;
            const canConfirm = count >= prompt.min && count <= prompt.max;
            const btnLabel =
              prompt.min === 0 && prompt.max === 1
                ? count === 0
                  ? 'Decline'
                  : 'Confirm'
                : `Confirm (${count}/${prompt.max})`;
            const confirmBtn = this.makeBtn(
              btnLabel,
              count === 0 && prompt.min === 0 ? 'ghost' : 'gold',
              () => {
                if (!canConfirm) return;
                this.dispatch({
                  type: 'RESPOND_PROMPT',
                  playerId: prompt.playerId,
                  selectedIds: [...this.chooseCardSelection],
                });
              }
            );
            confirmBtn.disabled = !canConfirm;
            dock.appendChild(confirmBtn);
          }
        } else {
          const modal = document.createElement('div');
          modal.className = 'picker-modal is-card-select';
          const header = document.createElement('div');
          header.className = 'picker-header';
          const titleEl = document.createElement('div');
          titleEl.className = 'picker-title';
          titleEl.textContent =
            prompt.min === 0 && prompt.max === 0 ? 'Revealed Cards' : 'Choose Cards';
          header.appendChild(titleEl);
          if (prompt.reason) {
            const subEl = document.createElement('div');
            subEl.className = 'picker-sub';
            subEl.textContent = prompt.reason;
            header.appendChild(subEl);
          }
          modal.appendChild(header);
          const displayIds = prompt.displayCardIds ?? prompt.validCardIds;
          const selectableSet = prompt.displayCardIds ? new Set(prompt.validCardIds) : undefined;
          modal.appendChild(
            this.renderVisualCardPicker(prompt.playerId, displayIds, false, selectableSet)
          );
          if (isMulti) {
            const count = this.chooseCardSelection.size;
            const canConfirm = count >= prompt.min && count <= prompt.max;
            const confirmRow = document.createElement('div');
            confirmRow.className = 'picker-footer';
            const btnLabel =
              prompt.min === 0 && prompt.max === 0
                ? 'Continue'
                : prompt.min === 0 && prompt.max === 1
                  ? count === 0
                    ? 'Decline'
                    : 'Confirm'
                  : `Confirm (${count}/${prompt.max})`;
            const btnStyle =
              prompt.min === 0 && prompt.max === 0
                ? 'gold'
                : count === 0 && prompt.min === 0
                  ? 'ghost'
                  : 'gold';
            const confirmBtn = this.makeBtn(btnLabel, btnStyle, () => {
              if (!canConfirm) return;
              this.dispatch({
                type: 'RESPOND_PROMPT',
                playerId: prompt.playerId,
                selectedIds: [...this.chooseCardSelection],
              });
            });
            confirmBtn.disabled = !canConfirm;
            confirmRow.appendChild(confirmBtn);
            modal.appendChild(confirmRow);
          }
          this.hudLayer.appendChild(modal);
        }
      } else if (prompt.type === 'ABILITY_CONFIRM') {
        const promptKey = `${prompt.playerId}:${prompt.sourceInstanceId}:${prompt.abilityId}`;
        if (this.abilityCutinPromptKey !== promptKey) {
          this.abilityCutinPromptKey = promptKey;
          this.abilityCutinMinimized = false;
        }
        const card = this.state.cards[prompt.sourceInstanceId];
        const def = card ? getCardDef(CARD_REGISTRY, card) : null;
        const stats = card
          ? getEffectiveStats(this.state, CARD_REGISTRY, prompt.sourceInstanceId)
          : null;
        const unitName = def?.name ?? 'Activate Skill';
        if (!this.abilityCutinMinimized) {
          const backdrop = document.createElement('div');
          backdrop.className = 'modal-backdrop is-ability-backdrop';
          backdrop.addEventListener('pointerdown', (e) => e.stopPropagation());
          backdrop.addEventListener('click', (e) => e.stopPropagation());
          this.hudLayer.appendChild(backdrop);
        }
        const cutin = document.createElement('div');
        cutin.className = `ability-cutin${this.abilityCutinMinimized ? ' is-minimized' : ''}`;

        const toggleMinimize = (e: Event) => {
          e.stopPropagation();
          this.abilityCutinMinimized = !this.abilityCutinMinimized;
          this.render();
        };

        const topBorder = document.createElement('div');
        topBorder.className = 'ability-cutin-top-border';
        topBorder.innerHTML = `
          <svg class="ability-cutin-top-svg" viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="acGoldBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#f59e0b" stop-opacity="0" />
                <stop offset="16%" stop-color="#fbbf24" stop-opacity="0.88" />
                <stop offset="44%" stop-color="#fef08a" stop-opacity="1" />
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1" />
                <stop offset="56%" stop-color="#fef08a" stop-opacity="1" />
                <stop offset="84%" stop-color="#fbbf24" stop-opacity="0.88" />
                <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="acCyanSub" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0" />
                <stop offset="30%" stop-color="#67e8f9" stop-opacity="0.7" />
                <stop offset="50%" stop-color="#e0f2fe" stop-opacity="0.9" />
                <stop offset="70%" stop-color="#67e8f9" stop-opacity="0.7" />
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
              </linearGradient>
            </defs>
            <polyline points="0,15 186,15 204,7 272,7 284,15 316,15 328,7 396,7 414,15 600,15" fill="none" stroke="url(#acGoldBeam)" stroke-width="2" />
            <line x1="115" y1="18.5" x2="485" y2="18.5" stroke="url(#acCyanSub)" stroke-width="1" />
            <polygon points="214,11 262,11 258,14 218,14" fill="#fde047" opacity="0.78" />
            <polygon points="338,11 386,11 382,14 342,14" fill="#fde047" opacity="0.78" />
          </svg>
        `;

        const crestHandle = document.createElement('button');
        crestHandle.type = 'button';
        crestHandle.className = 'ability-cutin-crest-handle';
        crestHandle.setAttribute(
          'aria-label',
          this.abilityCutinMinimized ? 'Expand skill prompt' : 'Minimize skill prompt'
        );
        crestHandle.setAttribute('aria-expanded', String(!this.abilityCutinMinimized));
        crestHandle.title = this.abilityCutinMinimized ? 'Expand skill' : 'Minimize skill';
        crestHandle.innerHTML = `
          <span class="ability-cutin-crest-diamond" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
              ${
                this.abilityCutinMinimized
                  ? '<polyline points="6 15 12 9 18 15" />'
                  : '<polyline points="6 9 12 15 18 9" />'
              }
            </svg>
          </span>
        `;
        crestHandle.onclick = toggleMinimize;
        topBorder.appendChild(crestHandle);
        cutin.appendChild(topBorder);

        if (this.abilityCutinMinimized) {
          const mini = document.createElement('div');
          mini.className = 'ability-cutin-mini';
          mini.onclick = toggleMinimize;
          mini.innerHTML = `
            <span class="ability-cutin-mini-kicker">◆ SKILL</span>
            <span class="ability-cutin-mini-name">${unitName}</span>
          `;
          cutin.appendChild(mini);
        } else {
          const runeWrap = document.createElement('div');
          runeWrap.className = 'ability-cutin-rune-wrap';
          runeWrap.setAttribute('aria-hidden', 'true');
          runeWrap.innerHTML = `<img class="ability-cutin-rune-img" src="mat/vc_circle_rune.png" alt="" />`;
          cutin.appendChild(runeWrap);

          const inner = document.createElement('div');
          inner.className = 'ability-cutin-inner';

          if (def && stats) {
            const cardCanvas = createCardFaceCanvas(def, stats.power, stats.critical);
            cardCanvas.classList.add('ability-cutin-card');
            inner.appendChild(cardCanvas);
          }

          const content = document.createElement('div');
          content.className = 'ability-cutin-content';

          const titleEl = document.createElement('div');
          titleEl.className = 'ability-cutin-title';
          titleEl.textContent = unitName;

          const descEl = document.createElement('div');
          descEl.className = 'ability-cutin-desc';
          descEl.innerHTML = this.formatSkillHtml(prompt.description);

          const row = document.createElement('div');
          row.className = 'ability-cutin-actions';
          row.append(
            this.makeBtn('Activate', 'gold', () =>
              this.dispatch({ type: 'RESPOND_PROMPT', playerId: prompt.playerId, accept: true })
            ),
            this.makeBtn('Decline', 'ghost', () =>
              this.dispatch({ type: 'RESPOND_PROMPT', playerId: prompt.playerId, accept: false })
            )
          );
          content.append(titleEl, descEl, row);
          inner.appendChild(content);
          cutin.appendChild(inner);
        }
        this.hudLayer.appendChild(cutin);
      }
    } else if (this.state.phase === 'RIDE') {
      const vgId = this.state.players[viewing].circles.VC;
      const vgGrade = vgId ? getEffectiveStats(this.state, CARD_REGISTRY, vgId).grade : 0;
      const selCard = this.selectedHandCardId ? this.state.cards[this.selectedHandCardId] : null;
      const selDef = selCard ? getCardDef(CARD_REGISTRY, selCard) : null;
      const cannotNormalRide = this.state.cannotNormalRideThisTurn.includes(viewing);
      const canRideSel =
        !!this.selectedHandCardId &&
        canRideFromHand(this.state, CARD_REGISTRY, viewing, this.selectedHandCardId);

      if (cannotNormalRide) {
        guideText = 'You cannot normal ride during this Ride Phase';
        guideAccent = false;
      } else if (selDef && canRideSel) {
        guideText = `Click your Vanguard circle to ride ${selDef.name}`;
        guideAccent = true;
      } else if (selDef) {
        guideText = `Cannot ride Grade ${selDef.grade} over Grade ${vgGrade} — choose Grade ${vgGrade} or ${vgGrade + 1}`;
        guideAccent = false;
      } else {
        guideText = 'Select a card in your hand to Ride onto your Vanguard';
        guideAccent = true;
      }

      if (this.finalTurnTurnNumber !== this.state.turnNumber) {
        dock.appendChild(
          this.makeBtn('Final Turn', 'crimson', () => {
            this.finalTurnTurnNumber = this.state.turnNumber;
            this.finalTurnPlayer = viewing;
            const sampleCardId =
              vgId ??
              this.state.players[viewing].hand[0] ??
              this.state.players[viewing].deck[0];
            const clan = sampleCardId
              ? getCardDef(CARD_REGISTRY, this.state.cards[sampleCardId]).clan
              : undefined;
            playFinalTurnMusic(clan);
            this.render(false);
          })
        );
      }

      dock.appendChild(
        this.makeBtn(cannotNormalRide ? 'Main Phase' : 'Skip Ride', 'ghost', () =>
          this.dispatch({ type: 'SKIP_RIDE', playerId: viewing })
        )
      );
    } else if (this.state.phase === 'MAIN') {
      const selUnitId = this.selectedFieldCircle
        ? this.state.players[viewing].circles[this.selectedFieldCircle]
        : null;
      const selActs = selUnitId ? this.getPlayableActAbilities(viewing, selUnitId) : [];
      const selDef = selUnitId ? getCardDef(CARD_REGISTRY, this.state.cards[selUnitId]) : null;
      const isSideSel =
        this.selectedFieldCircle === 'FL' ||
        this.selectedFieldCircle === 'BL' ||
        this.selectedFieldCircle === 'FR' ||
        this.selectedFieldCircle === 'BR';

      if (this.selectedHandCardId) {
        const handActs = this.getPlayableActAbilities(viewing, this.selectedHandCardId);
        const canCallSel = canCallFromHand(
          this.state,
          CARD_REGISTRY,
          viewing,
          this.selectedHandCardId
        );
        if (handActs.length > 0) {
          const handDef = getCardDef(CARD_REGISTRY, this.state.cards[this.selectedHandCardId]);
          guideText = canCallSel
            ? `${handDef.name} — Activate skill or tap a Rear-guard circle to Call`
            : `${handDef.name} — Activate skill`;
          dock.appendChild(
            this.makeBtn(
              handActs.length > 1 ? `Activate Skill (${handActs.length})` : 'Activate Skill',
              'gold',
              () => this.triggerActSelection(viewing, this.selectedHandCardId!)
            )
          );
        } else {
          guideText = 'Tap a Rear-guard circle to Call (calling over a unit retires it)';
        }
        guideAccent = true;
      } else if (this.selectedFieldCircle && selDef) {
        if (selActs.length > 0 && isSideSel) {
          guideText = `${selDef.name} — Activate its skill or tap the paired circle to move/swap`;
        } else if (selActs.length > 0) {
          guideText = `${selDef.name} — ${selActs[0].description}`;
        } else if (this.selectedFieldCircle === 'VC') {
          guideText = `${selDef.name} — Tap Soul to view Soul`;
        } else {
          guideText = 'Tap the other circle in this column to move or swap';
        }
        guideAccent = true;
      } else {
        const hasAnyAct = this.getPlayableActCircles(viewing).length > 0;
        const hasAnyHandAct = this.state.players[viewing].hand.some(
          (id) => this.getPlayableActAbilities(viewing, id).length > 0
        );
        guideText = hasAnyAct
          ? 'Call units, click a glowing unit on the field to use its skill, or advance to Battle'
          : hasAnyHandAct
            ? 'Call units, select a hand card to use its skill, or advance to Battle'
            : 'Call units to Rear-guard circles, click a side Rear-guard to move/swap, or advance to Battle';
      }

      // Field card HUD: compact 1-line action buttons on the right of the clicked card
      // (or flipped to the left if there isn't enough room on the right)
      if (selUnitId && selDef && this.selectedFieldCircle) {
        const hasSoul = this.selectedFieldCircle === 'VC' && this.state.players[viewing].soul.length > 0;
        if (selActs.length > 0 || hasSoul) {
          const buttons: HTMLButtonElement[] = [];

          if (selActs.length > 0) {
            const btn = document.createElement('button');
            btn.className = 'field-menu-btn gold';
            btn.innerHTML =
              selActs.length > 1
                ? `<img class="vg-inline-icon" src="icons/symbols/act.png" alt="ACT" /> Activate Skill (${selActs.length})`
                : '<img class="vg-inline-icon" src="icons/symbols/act.png" alt="ACT" /> Activate Skill';
            btn.title = selActs.map((a) => a.description).join('\n');
            btn.onclick = (e) => {
              e.stopPropagation();
              this.triggerActSelection(viewing, selUnitId);
            };
            buttons.push(btn);
          }

          if (hasSoul) {
            const soulBtn = document.createElement('button');
            soulBtn.className = 'field-menu-btn cyan';
            soulBtn.textContent = `Soul (${this.state.players[viewing].soul.length})`;
            soulBtn.onclick = (e) => {
              e.stopPropagation();
              this.viewingSoulOf = viewing;
              this.selectedFieldCircle = null;
              this.render();
            };
            buttons.push(soulBtn);
          }

          this.appendFieldCardMenu(this.selectedFieldCircle, mobilePortrait, buttons);
        }
      }

          const playableDropActs = this.getPlayableZoneActCardIds(viewing, 'DROP');
          const playableSoulActs = this.getPlayableZoneActCardIds(viewing, 'SOUL');
          const playableDmgActs = this.getPlayableZoneActCardIds(viewing, 'DAMAGE');
          if (!mobilePortrait && playableDropActs.length > 0) {
            dock.appendChild(
              this.makeBtn(`Drop Skill (${playableDropActs.length})`, 'gold', () => {
                this.viewingDropOf = viewing;
                this.viewingSoulOf = null;
                this.render();
              })
            );
          }
          if (!mobilePortrait && playableSoulActs.length > 0) {
            dock.appendChild(
              this.makeBtn(`Soul Skill (${playableSoulActs.length})`, 'gold', () => {
                this.viewingSoulOf = viewing;
                this.viewingDropOf = null;
                this.render();
              })
            );
          }
          if (this.viewMode === '2D' && playableDmgActs.length > 0) {
            for (const dId of playableDmgActs) {
              const dDef = getCardDef(CARD_REGISTRY, this.state.cards[dId]);
              dock.appendChild(
                this.makeBtn(`${dDef.name} (DMG)`, 'gold', () =>
                  this.triggerActSelection(viewing, dId)
                )
              );
            }
          }

          if (this.state.turnNumber > 1) {
        dock.appendChild(
          this.makeBtn('Battle Phase', 'crimson', () =>
            this.dispatch({ type: 'ENTER_BATTLE', playerId: viewing })
          )
        );
      }

      dock.appendChild(
        this.makeBtn('End Turn', 'ghost', () =>
          this.dispatch({ type: 'END_TURN', playerId: viewing })
        )
      );
    } else if (this.state.phase === 'BATTLE') {
      guideText = this.selectedAttackerCircle
        ? 'Select an opponent front-row unit to attack'
        : 'Select one of your standing front-row units to attack';
      guideAccent = !!this.selectedAttackerCircle;

      if (
        !this.state.battle &&
        this.selectedAttackerCircle === 'VC' &&
        this.state.players[viewing].soul.length > 0
      ) {
        const soulBtn = document.createElement('button');
        soulBtn.className = 'field-menu-btn cyan';
        soulBtn.textContent = `Soul (${this.state.players[viewing].soul.length})`;
        soulBtn.onclick = (e) => {
          e.stopPropagation();
          this.viewingSoulOf = viewing;
          this.selectedAttackerCircle = null;
          this.render();
        };
        this.appendFieldCardMenu('VC', mobilePortrait, [soulBtn]);
      }

      const boostLabel = document.createElement('label');
      boostLabel.className = 'boost-toggle';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = this.boostToggle;
      cb.onchange = () => {
        this.boostToggle = cb.checked;
      };
      boostLabel.append(cb, document.createTextNode('Auto-Boost'));
      dock.appendChild(boostLabel);

      dock.appendChild(
        this.makeBtn('End Turn', 'gold', () =>
          this.dispatch({ type: 'END_BATTLE', playerId: viewing })
        )
      );
    }

    if (triggerPromptBox) {
      const box = document.createElement('div');
      box.className = `trigger-prompt-box is-${triggerPromptBox.position} is-${triggerPromptBox.tone}`;
      const paletteByTone = {
        power: { outer: '#f59e0b', mid: '#fbbf24', bright: '#fef08a', sub: '#38bdf8' },
        crit: { outer: '#ea580c', mid: '#fb923c', bright: '#fed7aa', sub: '#fde047' },
        stand: { outer: '#0284c7', mid: '#38bdf8', bright: '#bae6fd', sub: '#a5f3fc' },
        heal: { outer: '#059669', mid: '#34d399', bright: '#a7f3d0', sub: '#6ee7b7' },
      } as const;
      const pal = paletteByTone[triggerPromptBox.tone];
      const gradId = `tpBeam_${triggerPromptBox.tone}`;
      const subId = `tpSub_${triggerPromptBox.tone}`;
      const iconHtml = triggerPromptBox.iconUrl
        ? `<img class="trigger-prompt-icon" src="${triggerPromptBox.iconUrl}" alt="" aria-hidden="true" />`
        : '';
      const effectIconHtml = triggerPromptBox.effectIconUrl
        ? `<img class="trigger-prompt-effect-icon${triggerPromptBox.effectIconClass ? ` ${triggerPromptBox.effectIconClass}` : ''}" src="${triggerPromptBox.effectIconUrl}" alt="" aria-hidden="true" />`
        : '';
      box.innerHTML = `
        <div class="trigger-prompt-crest-border" aria-hidden="true">
          <svg class="trigger-prompt-crest-svg" viewBox="0 0 600 22" preserveAspectRatio="none">
            <defs>
              <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${pal.outer}" stop-opacity="0" />
                <stop offset="16%" stop-color="${pal.mid}" stop-opacity="0.9" />
                <stop offset="44%" stop-color="${pal.bright}" stop-opacity="1" />
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1" />
                <stop offset="56%" stop-color="${pal.bright}" stop-opacity="1" />
                <stop offset="84%" stop-color="${pal.mid}" stop-opacity="0.9" />
                <stop offset="100%" stop-color="${pal.outer}" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="${subId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${pal.sub}" stop-opacity="0" />
                <stop offset="30%" stop-color="${pal.sub}" stop-opacity="0.65" />
                <stop offset="50%" stop-color="#ffffff" stop-opacity="0.85" />
                <stop offset="70%" stop-color="${pal.sub}" stop-opacity="0.65" />
                <stop offset="100%" stop-color="${pal.sub}" stop-opacity="0" />
              </linearGradient>
            </defs>
            <polyline points="0,16 186,16 204,7 272,7 284,16 316,16 328,7 396,7 414,16 600,16" fill="none" stroke="url(#${gradId})" stroke-width="2.2" />
            <line x1="115" y1="19.5" x2="485" y2="19.5" stroke="url(#${subId})" stroke-width="1" />
            <polygon points="214,11 262,11 258,14.5 218,14.5" fill="${pal.bright}" opacity="0.82" />
            <polygon points="338,11 386,11 382,14.5 342,14.5" fill="${pal.bright}" opacity="0.82" />
          </svg>
          <span class="trigger-prompt-crest-diamond">
            <span class="trigger-prompt-crest-core"></span>
          </span>
        </div>
        <div class="trigger-prompt-rune-wrap" aria-hidden="true">
          <img class="trigger-prompt-rune-img${triggerPromptBox.position === 'top' ? ' is-opp' : ''}" src="mat/vc_circle_rune.png" alt="" />
        </div>
        <div class="trigger-prompt-inner">
          ${iconHtml}
          <div class="trigger-prompt-content">
            <div class="trigger-prompt-title">${triggerPromptBox.title}</div>
            <div class="trigger-prompt-sub">
              <span class="trigger-prompt-effect">${effectIconHtml}${triggerPromptBox.effect}</span>
              <span class="trigger-prompt-dot" aria-hidden="true">·</span>
              <span class="trigger-prompt-hint">${triggerPromptBox.hint}</span>
            </div>
          </div>
        </div>
      `;
      this.hudLayer.appendChild(box);
      const subEl = box.querySelector<HTMLElement>('.trigger-prompt-sub');
      if (subEl && typeof window !== 'undefined') {
        window.requestAnimationFrame(() => {
          if (subEl.scrollWidth > subEl.clientWidth + 1) {
            subEl.classList.add('is-stacked');
          }
        });
      }
    }

    if (this.isOnline() && (this.disconnectedOpponentName || this.onlineStatusBanner)) {
      const connBanner = document.createElement('div');
      const isWarning = Boolean(this.disconnectedOpponentName);
      connBanner.className = `online-conn-banner${isWarning ? ' is-warn' : ''}`;
      if (this.disconnectedOpponentName && this.disconnectDeadlineMs) {
        const secs = Math.max(0, Math.ceil((this.disconnectDeadlineMs - Date.now()) / 1000));
        connBanner.textContent = `⚠ ${this.disconnectedOpponentName} disconnected — waiting for reconnect (${secs}s)…`;
      } else {
        connBanner.textContent = this.onlineStatusBanner ?? '';
      }
      topCenter.appendChild(connBanner);
    }

    if (guideText && !mobilePortrait) {
      const guide = document.createElement('div');
      guide.className = `guide-banner ${guideAccent ? 'accent' : ''}`;
      guide.innerHTML = this.formatSkillHtml(guideText);
      topCenter.appendChild(guide);
    }

    // Mobile portrait: simple glowing phase label centered inside the Guardian Circle
    if (mobilePortrait && this.state.phase !== 'GAME_OVER' && !triggerPromptBox) {
      const hasPlacedGuards =
        this.state.prompt?.type === 'GUARD_ACTION' &&
        (this.state.battle?.guardIds.length ?? 0) > 0;
      const hasTriggerCard = Object.values(this.state.cards).some((c) => c.zone === 'TRIGGER');
      if (!hasPlacedGuards && !hasTriggerCard && !this.isDeckRevealPlaying && !this.isPresentingReveal) {
        let phaseText = `${this.state.phase} PHASE`;
        let phaseTone: 'self' | 'opp' | 'guard' = this.isOpponentTurn() ? 'opp' : 'self';
        if (prompt?.type === 'REDRAW') {
          phaseText = 'REDRAW';
        } else if (prompt?.type === 'GUARD_ACTION') {
          phaseText = 'GUARD STEP';
          phaseTone = 'guard';
        } else if (
          prompt?.type === 'TRIGGER_POWER_TARGET' ||
          prompt?.type === 'TRIGGER_EFFECT_TARGET'
        ) {
          phaseText = `${prompt.triggerType} TRIGGER`;
          phaseTone = 'guard';
        } else if (this.state.phase === 'SETUP') {
          phaseText = 'SETUP';
        }

        const is3DHealPrompt =
          this.viewMode === '3D' &&
          prompt?.type === 'TRIGGER_EFFECT_TARGET' &&
          prompt.triggerType === 'HEAL' &&
          prompt.playerId === viewing;
        if (!is3DHealPrompt && this.cameraPan === 'CENTER') {
          const gcLabel = document.createElement('div');
          gcLabel.className = `vz-gc-phase ${phaseTone}`;
          gcLabel.textContent = phaseText;
          this.hudLayer.appendChild(gcLabel);
        }
      }
    }

    // Side camera pan buttons in 3D mode (Left = Damage Zone, Right = Deck & Drop Zone)
    const hasFullscreenPicker = !!this.hudLayer.querySelector('.picker-modal.is-card-select');
    if (this.viewMode === '3D' && this.state.phase !== 'GAME_OVER' && !hasFullscreenPicker) {
      const setPan = (next: CameraPanMode) => {
        this.cameraPan = next;
        this.scene3d?.setCameraPan(next);
        this.render();
      };

      const chevronLeftSvg =
        '<svg class="cam-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.5 3.5L6 8l4.5 4.5"/></svg>';
      const chevronRightSvg =
        '<svg class="cam-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 3.5L10 8l-4.5 4.5"/></svg>';
      const crossSvg =
        '<svg class="cam-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';

      const leftBtn = document.createElement('button');
      leftBtn.type = 'button';
      leftBtn.className = `cam-side-btn left ${this.cameraPan === 'LEFT' ? 'active' : ''}`;
      leftBtn.setAttribute(
        'aria-label',
        this.cameraPan === 'CENTER' ? 'Pan camera to Damage Zone' : 'Return camera to center'
      );
      if (this.cameraPan === 'CENTER') {
        leftBtn.innerHTML = `<span class="cam-arrow">${chevronLeftSvg}</span><span class="cam-lbl">DMG</span>`;
        leftBtn.onclick = (e) => {
          e.stopPropagation();
          setPan('LEFT');
        };
      } else if (this.cameraPan === 'LEFT') {
        leftBtn.innerHTML = `<span class="cam-arrow">${crossSvg}</span><span class="cam-lbl">BACK</span>`;
        leftBtn.onclick = (e) => {
          e.stopPropagation();
          setPan('CENTER');
        };
      } else {
        leftBtn.innerHTML = `<span class="cam-arrow">${chevronLeftSvg}</span><span class="cam-lbl">FIELD</span>`;
        leftBtn.onclick = (e) => {
          e.stopPropagation();
          setPan('CENTER');
        };
      }

      const rightBtn = document.createElement('button');
      rightBtn.type = 'button';
      rightBtn.className = `cam-side-btn right ${this.cameraPan === 'RIGHT' ? 'active' : ''}`;
      rightBtn.setAttribute(
        'aria-label',
        this.cameraPan === 'CENTER' ? 'Pan camera to Deck Zone' : 'Return camera to center'
      );
      if (this.cameraPan === 'CENTER') {
        rightBtn.innerHTML = `<span class="cam-arrow">${chevronRightSvg}</span><span class="cam-lbl">DECK</span>`;
        rightBtn.onclick = (e) => {
          e.stopPropagation();
          setPan('RIGHT');
        };
      } else if (this.cameraPan === 'RIGHT') {
        rightBtn.innerHTML = `<span class="cam-arrow">${crossSvg}</span><span class="cam-lbl">BACK</span>`;
        rightBtn.onclick = (e) => {
          e.stopPropagation();
          setPan('CENTER');
        };
      } else {
        rightBtn.innerHTML = `<span class="cam-arrow">${chevronRightSvg}</span><span class="cam-lbl">FIELD</span>`;
        rightBtn.onclick = (e) => {
          e.stopPropagation();
          setPan('CENTER');
        };
      }

      this.hudLayer.append(leftBtn, rightBtn);
    }

    // Compact Soul / Drop / Bind Zone Viewer Modal
    const viewingPile = this.viewingSoulOf
      ? { playerId: this.viewingSoulOf, kind: 'SOUL' as const }
      : this.viewingDropOf
        ? { playerId: this.viewingDropOf, kind: 'DROP' as const }
        : this.viewingBindOf
          ? { playerId: this.viewingBindOf, kind: 'BIND' as const }
          : null;
    if (viewingPile) {
      const owner = this.state.players[viewingPile.playerId];
      const pileIds =
        viewingPile.kind === 'SOUL'
          ? owner.soul
          : viewingPile.kind === 'DROP'
            ? owner.drop
            : owner.bind;
      const pileLabel =
        viewingPile.kind === 'SOUL'
          ? 'Soul'
          : viewingPile.kind === 'DROP'
            ? 'Drop Zone'
            : 'Bind Zone';
      const closeViewer = () => {
        this.viewingSoulOf = null;
        this.viewingDropOf = null;
        this.viewingBindOf = null;
        this.render();
      };
      const backdrop = document.createElement('div');
      backdrop.className = 'soul-viewer-backdrop';
      backdrop.onclick = closeViewer;
      this.hudLayer.appendChild(backdrop);

      const modal = document.createElement('div');
      modal.className = 'picker-modal is-soul-viewer';

      const title = document.createElement('div');
      title.className = 'picker-title';
      title.textContent = `${owner.name}'s ${pileLabel} (${pileIds.length})`;
      modal.appendChild(title);

      const row = document.createElement('div');
      row.className = 'card-picker-row';
      row.addEventListener(
        'wheel',
        (ev) => {
          if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
            ev.preventDefault();
            row.scrollLeft += ev.deltaY;
          }
        },
        { passive: false }
      );
      let isDraggingRow = false;
      let dragStartX = 0;
      let dragStartScroll = 0;
      row.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
        isDraggingRow = true;
        dragStartX = ev.clientX;
        dragStartScroll = row.scrollLeft;
      });
      row.addEventListener('pointermove', (ev) => {
        if (!isDraggingRow) return;
        row.scrollLeft = dragStartScroll - (ev.clientX - dragStartX);
      });
      const stopRowDrag = () => {
        isDraggingRow = false;
      };
      row.addEventListener('pointerup', stopRowDrag);
      row.addEventListener('pointercancel', stopRowDrag);
      row.addEventListener('pointerleave', stopRowDrag);
      for (const sId of [...pileIds].reverse()) {
        const card = this.state.cards[sId];
        if (!card) continue;
        const def = getCardDef(CARD_REGISTRY, card);
        const playableActs =
          viewingPile.playerId === viewing && !this.isOpponentTurn()
            ? this.getPlayableActAbilities(viewing, sId)
            : [];
        const tile = document.createElement('div');
        tile.className = `picker-card${playableActs.length > 0 ? ' has-playable-act' : ''}`;
        const thumb = document.createElement('div');
        thumb.className = 'picker-card-thumb';
        thumb.appendChild(createCardFaceCanvas(def, def.basePower, def.baseCritical));
        tile.appendChild(thumb);
        this.attachHoldToInspect(tile, sId);
        if (playableActs.length > 0) {
          const actBtn = document.createElement('button');
          actBtn.type = 'button';
          actBtn.className = 'field-menu-btn gold pile-act-btn';
          actBtn.innerHTML =
            playableActs.length > 1
              ? `<img class="vg-inline-icon" src="icons/symbols/act.png" alt="ACT" /> Activate Skill (${playableActs.length})`
              : '<img class="vg-inline-icon" src="icons/symbols/act.png" alt="ACT" /> Activate Skill';
          actBtn.onclick = (ev) => {
            ev.stopPropagation();
            playCardClickSound();
            this.triggerActSelection(viewing, sId);
          };
          tile.appendChild(actBtn);
        }
        row.appendChild(tile);
      }
      modal.appendChild(row);

      const closeBtn = this.makeBtn('Close', 'cyan', closeViewer);
      closeBtn.classList.add('soul-viewer-close-btn');
      modal.appendChild(closeBtn);
      this.hudLayer.appendChild(modal);
    }

    // Skill-Box Multi-ACT Chooser (when a unit has 2+ playable ACT abilities simultaneously)
    if (this.actSkillPickerCardId && !this.isOpponentTurn() && !this.state.prompt) {
      const cardId = this.actSkillPickerCardId;
      const card = this.state.cards[cardId];
      const playableActs = card ? this.getPlayableActAbilities(viewing, cardId) : [];
      if (!card || playableActs.length < 2) {
        this.actSkillPickerCardId = null;
      } else {
        const def = getCardDef(CARD_REGISTRY, card);
        const stats = getEffectiveStats(this.state, CARD_REGISTRY, cardId);
        const closePicker = () => {
          this.actSkillPickerCardId = null;
          this.render();
        };

        const backdrop = document.createElement('div');
        backdrop.className = 'soul-viewer-backdrop';
        backdrop.onclick = closePicker;
        this.hudLayer.appendChild(backdrop);

        const cutin = document.createElement('div');
        cutin.className = 'ability-cutin is-act-picker';
        cutin.onclick = (e) => e.stopPropagation();

        const topBorder = document.createElement('div');
        topBorder.className = 'ability-cutin-top-border';
        topBorder.innerHTML = `
          <svg class="ability-cutin-top-svg" viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="acActBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#f59e0b" stop-opacity="0" />
                <stop offset="16%" stop-color="#fbbf24" stop-opacity="0.88" />
                <stop offset="44%" stop-color="#fef08a" stop-opacity="1" />
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1" />
                <stop offset="56%" stop-color="#fef08a" stop-opacity="1" />
                <stop offset="84%" stop-color="#fbbf24" stop-opacity="0.88" />
                <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
              </linearGradient>
            </defs>
            <polyline points="0,15 186,15 204,7 272,7 284,15 316,15 328,7 396,7 414,15 600,15" fill="none" stroke="url(#acActBeam)" stroke-width="2" />
            <polygon points="214,11 262,11 258,14 218,14" fill="#fde047" opacity="0.78" />
            <polygon points="338,11 386,11 382,14 342,14" fill="#fde047" opacity="0.78" />
          </svg>
        `;
        cutin.appendChild(topBorder);

        const runeWrap = document.createElement('div');
        runeWrap.className = 'ability-cutin-rune-wrap';
        runeWrap.setAttribute('aria-hidden', 'true');
        runeWrap.innerHTML = `<img class="ability-cutin-rune-img" src="mat/vc_circle_rune.png" alt="" />`;
        cutin.appendChild(runeWrap);

        const inner = document.createElement('div');
        inner.className = 'ability-cutin-inner';

        const cardCanvas = createCardFaceCanvas(def, stats.power, stats.critical);
        cardCanvas.classList.add('ability-cutin-card');
        inner.appendChild(cardCanvas);

        const content = document.createElement('div');
        content.className = 'ability-cutin-content';

        const titleEl = document.createElement('div');
        titleEl.className = 'ability-cutin-title';
        titleEl.textContent = `${def.name} — Choose Skill`;
        content.appendChild(titleEl);

        const list = document.createElement('div');
        list.className = 'act-picker-list';
        for (const ab of playableActs) {
          const item = document.createElement('div');
          item.className = 'act-picker-item';
          const desc = document.createElement('div');
          desc.className = 'act-picker-desc';
          desc.innerHTML = this.formatSkillHtml(ab.description);
          const btn = this.makeBtn('Activate', 'gold', () => {
            this.actSkillPickerCardId = null;
            this.dispatch({
              type: 'ACTIVATE_ACT',
              playerId: viewing,
              sourceInstanceId: cardId,
              abilityId: ab.id,
            });
          });
          btn.classList.add('act-picker-btn');
          item.append(desc, btn);
          list.appendChild(item);
        }
        content.appendChild(list);

        const actions = document.createElement('div');
        actions.className = 'ability-cutin-actions';
        actions.appendChild(this.makeBtn('Cancel', 'ghost', closePicker));
        content.appendChild(actions);

        inner.appendChild(content);
        cutin.appendChild(inner);
        this.hudLayer.appendChild(cutin);
      }
    }

    const hasMobileActions = mobilePortrait && dock.childElementCount > 0;
    this.shellEl?.classList.toggle('has-mobile-actions', hasMobileActions);
    this.hudLayer.append(topCenter, dock);

    fitButtonsIn(this.hudLayer);
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => fitButtonsIn(this.hudLayer));
    }

    if (mobilePortrait) {
      this.renderMobilePortraitHand(viewing, hasMobileActions);
    } else {
      this.portraitSafeInsets = null;
      this.scene3d?.setPortraitSafeInsets(null);
    }
  }

  private record2DPowerGains(events: GameEvent[]): void {
    if (this.viewMode !== '2D') return;
    const now = performance.now();
    this.powerGainPopups2D = this.powerGainPopups2D.filter((p) => now - p.createdAt < 800);
    for (const ev of events) {
      if (ev.type === 'MODIFIER_ADDED' && ev.payload.stat === 'POWER') {
        const amount = Number(ev.payload.value ?? 0);
        const cardId = String(ev.payload.targetId ?? '');
        if (cardId && amount > 0) {
          this.powerGainPopups2D.push({ cardId, amount, createdAt: now });
        }
      } else if (ev.type === 'UNIT_BOOSTED') {
        const attackerId = String(ev.payload.attackerId ?? '');
        const boosterId = String(ev.payload.boosterId ?? '');
        if (attackerId && boosterId && this.state.cards[boosterId]) {
          const boostPwr = getEffectiveStats(this.state, CARD_REGISTRY, boosterId).power;
          if (boostPwr > 0) {
            this.powerGainPopups2D.push({ cardId: attackerId, amount: boostPwr, createdAt: now });
          }
        }
      }
    }
  }

  private render2DCircle(playerId: PlayerId, circleId: CircleId, isTopPlayer: boolean): HTMLElement {
    const el = document.createElement('div');
    const unitId = this.state.players[playerId].circles[circleId];
    el.className = 'circle';
    if (circleId === 'VC') el.classList.add('vc');

    if (unitId) {
      const card = this.state.cards[unitId];
      const def = getCardDef(CARD_REGISTRY, card);
      const stats = getEffectiveStats(this.state, CARD_REGISTRY, unitId);
      if (card.orientation === 'REST') el.classList.add('rest');
      if (
        !isTopPlayer &&
        (this.selectedAttackerCircle === circleId ||
          this.selectedFieldCircle === circleId ||
          (circleId !== 'VC' && this.interceptSelection.has(circleId)))
      ) {
        el.classList.add('selected');
      }
      const prompt = this.isPresentingReveal ? null : this.state.prompt;
      const validIds =
        prompt?.type === 'TRIGGER_POWER_TARGET' || prompt?.type === 'TRIGGER_EFFECT_TARGET'
          ? prompt.validTargetIds
          : prompt?.type === 'CHOOSE_CARD'
            ? prompt.validCardIds
            : null;
      if (validIds && validIds.includes(unitId)) el.classList.add('prompt-target');
      if (this.chooseCardSelection.has(unitId)) el.classList.add('selected');

      const b = this.state.battle;
      let displayPower = stats.power;
      let roleClass = '';
      let rightMetaHtml =
        stats.critical > 1
          ? `<span class="unit-crit-box is-high"><img class="vg-inline-icon vg-sym-gold" src="icons/symbols/critical.png" alt="Critical" />${stats.critical}</span>`
          : '';

      if (b && unitId === b.attackerId) {
        const boostPwr = b.boosterId
          ? getEffectiveStats(this.state, CARD_REGISTRY, b.boosterId).power
          : 0;
        displayPower = stats.power + boostPwr;
        roleClass = 'is-attacker';
      } else if (b && unitId === b.targetId) {
        const atkStats = getEffectiveStats(this.state, CARD_REGISTRY, b.attackerId);
        const boostPwr = b.boosterId
          ? getEffectiveStats(this.state, CARD_REGISTRY, b.boosterId).power
          : 0;
        const shieldSum = b.guardIds.reduce(
          (sum, gid) => sum + getEffectiveStats(this.state, CARD_REGISTRY, gid).shield,
          0
        );
        displayPower = stats.power + shieldSum;
        const isGuarded = stats.cannotHit || displayPower > atkStats.power + boostPwr;
        roleClass = isGuarded ? 'is-defender is-guarded' : 'is-defender';
        if (stats.cannotHit) {
          rightMetaHtml = `<span class="unit-shield-box is-guarded">PG</span>`;
        } else if (shieldSum > 0) {
          const shTxt = shieldSum % 1000 === 0 ? `+${shieldSum / 1000}K` : `+${shieldSum}`;
          rightMetaHtml = `<span class="unit-shield-box${isGuarded ? ' is-guarded' : ''}">${shTxt}</span>`;
        } else {
          rightMetaHtml = `<span class="unit-shield-box"><img class="vg-inline-icon vg-sym-cyan" src="icons/symbols/shield.png" alt="Shield" /></span>`;
        }
      }
      if (roleClass) el.classList.add(...roleClass.split(' '));

      const thumbHtml =
        card.faceUp && def.imageUrl
          ? `<img class="card-thumb" src="${def.imageUrl}" alt="${def.name}" />`
          : '';
      const now = performance.now();
      const activePopups = this.powerGainPopups2D.filter(
        (p) => p.cardId === unitId && now - p.createdAt < 800
      );
      const popupsHtml = activePopups
        .map(
          (p) =>
            `<div class="power-gain-popup"><img class="vg-inline-icon vg-sym-cyan" src="icons/symbols/power.png" alt="Power" /><span>+${Math.round(p.amount)}</span></div>`
        )
        .join('');

      el.innerHTML = `
        ${popupsHtml}
        <div class="circle-label">
          <span>${circleId}</span>
          <span>G${stats.grade}</span>
        </div>
        ${thumbHtml}
        <div class="unit-name">${card.faceUp ? def.name : 'Face-Down'}</div>
        <div class="unit-meta">
          <span class="unit-pow-box"><img class="vg-inline-icon vg-sym-cyan" src="icons/symbols/power.png" alt="Power" />${displayPower}</span>
          ${rightMetaHtml}
        </div>
      `;
    } else {
      if (
        !isTopPlayer &&
        this.selectedFieldCircle &&
        circleId === this.getPairedColumnCircle(this.selectedFieldCircle)
      ) {
        el.classList.add('prompt-target');
      }
      el.innerHTML = `<div class="circle-label"><span>${circleId}</span></div>`;
    }

    el.addEventListener('click', () => this.onCircleClick(playerId, circleId, isTopPlayer));
    return el;
  }

  private render2DBoard(viewing: PlayerId, opp: PlayerId): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = 'board-2d-shell';

    const makeField = (pid: PlayerId, isTop: boolean) => {
      const row = document.createElement('div');
      row.className = 'board-2d-row';
      const grid = document.createElement('div');
      grid.className = 'field-grid';
      const order: CircleId[] = isTop
        ? ['BR', 'BC', 'BL', 'FR', 'VC', 'FL']
        : ['FL', 'VC', 'FR', 'BL', 'BC', 'BR'];
      for (const c of order) grid.appendChild(this.render2DCircle(pid, c, isTop));
      row.appendChild(grid);
      return row;
    };

    wrap.appendChild(makeField(opp, true));

    // In 2D mode during Guard Step, show clickable placed Guardian cards in the center
    if (this.state.prompt?.type === 'GUARD_ACTION' && this.state.battle && this.state.battle.guardIds.length > 0) {
      const gcRow = document.createElement('div');
      gcRow.className = 'hand-dock-2d gc-strip';
      for (const gId of this.state.battle.guardIds) {
        const gDef = getCardDef(CARD_REGISTRY, this.state.cards[gId]);
        const isLocked = this.state.battle.lockedGuardIds?.includes(gId);
        const cardEl = document.createElement('div');
        cardEl.className = 'hand-card';
        cardEl.innerHTML = `
          ${gDef.imageUrl ? `<img class="card-thumb" src="${gDef.imageUrl}" alt="${gDef.name}" />` : ''}
          <div class="unit-name">${gDef.name}</div>
          <div class="unit-meta"><span><img class="vg-inline-icon vg-sym-cyan" src="icons/symbols/shield.png" alt="Shield" />${gDef.baseShield}</span><span>${isLocked ? '🔒' : '↩'}</span></div>
        `;
        if (!isLocked) {
          cardEl.onclick = () =>
            this.dispatch({
              type: 'REMOVE_GUARD',
              playerId: this.state.prompt!.playerId,
              cardInstanceId: gId,
            });
        }
        gcRow.appendChild(cardEl);
      }
      wrap.appendChild(gcRow);
    }

    wrap.appendChild(makeField(viewing, false));

    // Hand dock (sorted: playable cards first, unplayable cards grouped on right, then by Grade)
    const handRow = document.createElement('div');
    handRow.className = 'hand-dock-2d';
    const disabledHand = this.getDisabledHandCardIds(viewing);
    const orderedHand = [...this.state.players[viewing].hand].sort((a, b) => {
      const da = disabledHand.has(a) ? 1 : 0;
      const db = disabledHand.has(b) ? 1 : 0;
      if (da !== db) return da - db;
      const defA = getCardDef(CARD_REGISTRY, this.state.cards[a]);
      const defB = getCardDef(CARD_REGISTRY, this.state.cards[b]);
      if (defA.grade !== defB.grade) return defA.grade - defB.grade;
      if (defA.basePower !== defB.basePower) return defB.basePower - defA.basePower;
      return defA.name.localeCompare(defB.name);
    });
    for (const cId of orderedHand) {
      const def = getCardDef(CARD_REGISTRY, this.state.cards[cId]);
      const el = document.createElement('div');
      el.className = 'hand-card';
      if (def.triggerType) el.classList.add('trigger');
      if (disabledHand.has(cId)) el.classList.add('disabled');
      if (
        this.selectedHandCardId === cId ||
        this.redrawSelection.has(cId) ||
        this.guardSelection.has(cId) ||
        this.chooseCardSelection.has(cId)
      ) {
        el.classList.add('selected');
      }
      el.innerHTML = `
        ${def.imageUrl ? `<img class="card-thumb" src="${def.imageUrl}" alt="${def.name}" />` : ''}
        <div class="unit-name">${def.name}</div>
        <div class="unit-meta"><span><img class="vg-inline-icon vg-sym-cyan" src="icons/symbols/power.png" alt="Power" />${def.basePower}</span><span><img class="vg-inline-icon vg-sym-cyan" src="icons/symbols/shield.png" alt="Shield" />${def.baseShield}</span></div>
      `;
      el.onclick = () => this.onHandCardClick(cId);
      handRow.appendChild(el);
    }
    wrap.appendChild(handRow);

    return wrap;
  }

  private renderViewTuner(): void {
    if (!this.tunerEl) return;
    if (!this.showViewTuner) {
      this.tunerEl.classList.add('hidden');
      return;
    }
    this.tunerEl.classList.remove('hidden');
    this.tunerEl.innerHTML = '';

    const title = document.createElement('div');
    title.className = 'tuner-head';
    title.innerHTML = `<span>View &amp; Layout Tuner</span>`;
    const closeBtn = document.createElement('button');
    closeBtn.className = 'tuner-close';
    closeBtn.textContent = '✕';
    closeBtn.onclick = () => {
      this.showViewTuner = false;
      this.renderViewTuner();
      this.render();
    };
    title.appendChild(closeBtn);
    this.tunerEl.appendChild(title);

    const sections: {
      heading: string;
      sliders: { key: keyof ViewTuning; label: string; min: number; max: number; step: number }[];
    }[] = [
      {
        heading: 'Camera & Mat',
        sliders: [
          { key: 'camY', label: 'Cam Height (Y)', min: 4, max: 15, step: 0.1 },
          { key: 'camZ', label: 'Cam Dist (Z)', min: 3, max: 15, step: 0.1 },
          { key: 'lookZ', label: 'Cam Tilt (LookZ)', min: -4, max: 4, step: 0.05 },
          { key: 'fov', label: 'FOV', min: 28, max: 68, step: 1 },
          { key: 'matOffsetY', label: 'Mat Move Y', min: -2, max: 2, step: 0.05 },
          { key: 'matOffsetZ', label: 'Mat Move Z', min: -3, max: 3, step: 0.05 },
          { key: 'matTiltX', label: 'Mat Tilt (°)', min: -25, max: 25, step: 0.5 },
        ],
      },
      {
        heading: "Opponent's Hand",
        sliders: [
          { key: 'oppHandY', label: 'Opp Hand Y', min: -2, max: 4, step: 0.05 },
          { key: 'oppHandZ', label: 'Opp Hand Z', min: -4, max: 4, step: 0.05 },
          { key: 'oppHandTiltX', label: 'Opp Hand Tilt (°)', min: -45, max: 45, step: 1 },
          { key: 'oppHandScale', label: 'Opp Hand Scale', min: 0.5, max: 1.5, step: 0.02 },
        ],
      },
      {
        heading: 'My Hand',
        sliders: [
          { key: 'myHandY', label: 'My Hand Y', min: -2, max: 4, step: 0.05 },
          { key: 'myHandZ', label: 'My Hand Z', min: -4, max: 4, step: 0.05 },
          { key: 'myHandTiltX', label: 'My Hand Tilt (°)', min: -45, max: 45, step: 1 },
          { key: 'myHandScale', label: 'My Hand Scale', min: 0.5, max: 1.5, step: 0.02 },
        ],
      },
    ];

    for (const sec of sections) {
      const sh = document.createElement('div');
      sh.className = 'tuner-section';
      sh.textContent = sec.heading;
      this.tunerEl.appendChild(sh);

      for (const s of sec.sliders) {
        const row = document.createElement('div');
        row.className = 'tuner-row';
        const lbl = document.createElement('span');
        lbl.className = 'tuner-label';
        lbl.textContent = s.label;
        const val = document.createElement('span');
        val.className = 'tuner-val';
        val.textContent = Number(this.viewTuning[s.key]).toFixed(2);
        const input = document.createElement('input');
        input.type = 'range';
        input.min = String(s.min);
        input.max = String(s.max);
        input.step = String(s.step);
        input.value = String(this.viewTuning[s.key]);
        input.oninput = () => {
          const num = parseFloat(input.value);
          this.viewTuning[s.key] = num;
          val.textContent = num.toFixed(2);
          this.scene3d?.setViewTuning({ [s.key]: num });
        };
        row.append(lbl, input, val);
        this.tunerEl.appendChild(row);
      }
    }

    const actions = document.createElement('div');
    actions.className = 'tuner-actions';

    const copyBtn = document.createElement('button');
    copyBtn.className = 'tuner-btn primary';
    copyBtn.textContent = 'Copy Values';
    copyBtn.onclick = () => {
      const json = JSON.stringify(this.viewTuning, null, 2);
      navigator.clipboard?.writeText(json).catch(() => {});
      copyBtn.textContent = 'Copied!';
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy Values';
      }, 1500);
    };

    const resetBtn = document.createElement('button');
    resetBtn.className = 'tuner-btn';
    resetBtn.textContent = 'Reset';
    resetBtn.onclick = () => {
      this.viewTuning = { ...DEFAULT_VIEW_TUNING };
      this.scene3d?.setViewTuning(this.viewTuning);
      this.renderViewTuner();
    };

    actions.append(copyBtn, resetBtn);
    this.tunerEl.appendChild(actions);
  }

  private render(forceRebuild = false): void {
    if (this.isDeckSetupOpen && !forceRebuild) {
      return;
    }
    if (
      this.finalTurnPlayer !== null &&
      (this.state.activePlayer !== this.finalTurnPlayer ||
        this.state.turnNumber !== this.finalTurnTurnNumber)
    ) {
      this.finalTurnPlayer = null;
      this.finalTurnTurnNumber = null;
      if (!this.isDeckSetupOpen && this.state.phase !== 'GAME_OVER') {
        returnToNormalBattleMusic();
      }
    }

    const viewing = this.getViewingPlayer();
    const opp = opponentOf(viewing);

    if (
      this.selectedHandCardId &&
      (!this.state.players[viewing].hand.includes(this.selectedHandCardId) ||
        this.getDisabledHandCardIds(viewing).has(this.selectedHandCardId))
    ) {
      this.selectedHandCardId = null;
    }

    // Fast path: keep WebGL canvas alive in 3D mode without rebuilding DOM!
    if (this.viewMode === '3D' && this.scene3d && !forceRebuild) {
      const stagedGuard = this.getStagedGuardStats(viewing);
      this.renderFloatingHud(viewing, opp);
      this.scene3d.syncState(
        this.state,
        CARD_REGISTRY,
        {
          selectedHandCardId: this.selectedHandCardId,
          selectedAttackerCircle: this.selectedAttackerCircle,
          selectedMoveCircle: this.selectedFieldCircle,
          playableActCircles: this.getPlayableActCircles(viewing),
          playableDamageActIds: this.getPlayableZoneActCardIds(viewing, 'DAMAGE'),
          hasPlayableDropAct:
            !this.isOpponentTurn() && this.getPlayableZoneActCardIds(viewing, 'DROP').length > 0,
          disabledHandCardIds: this.getDisabledHandCardIds(viewing),
          redrawSelection: this.redrawSelection,
          guardSelection: this.guardSelection,
          chooseCardSelection: this.chooseCardSelection,
          interceptSelection: this.interceptSelection,
          stagedShield: stagedGuard.stagedShield,
          stagedHasPG: stagedGuard.stagedHasPG,
          revealOpponentHand: this.revealOpponentHand,
          hideBottom3DHand: this.isMobilePortrait(),
          hideTop3DHand: this.isMobilePortrait() && !this.revealOpponentHand,
          suppressDamageFocus: this.isPresentingReveal,
        },
        this.onlineRole ?? (this.vsBot ? 'P1' : null)
      );
      return;
    }

    if (this.scene3d) {
      this.scene3d.dispose();
      this.scene3d = null;
      // Release previous WebGL context's GPU textures and prune card images no longer in active decks
      clearGameplayTextureCaches();
      clearPlaymatTextureCache();
      pruneUnusedCardImages(this.collectActiveDeckImageUrls());
    }

    this.root.innerHTML = '';
    const shell = document.createElement('div');
    shell.className = 'arena-shell';
    this.shellEl = shell;

    if (this.viewMode === '3D') {
      this.canvasHost = document.createElement('div');
      this.canvasHost.className = 'canvas-host';
      shell.appendChild(this.canvasHost);
    } else {
      shell.appendChild(this.render2DBoard(viewing, opp));
    }

    this.hudLayer = document.createElement('div');
    shell.appendChild(this.hudLayer);

    const stopOverlayEvent = (e: Event) => {
      e.stopPropagation();
    };

    this.inspectorEl = document.createElement('div');
    this.inspectorEl.className = 'card-inspector hidden';
    this.inspectorEl.addEventListener('pointerdown', stopOverlayEvent);
    this.inspectorEl.addEventListener('click', stopOverlayEvent);
    shell.appendChild(this.inspectorEl);

    this.revealEl = document.createElement('div');
    this.revealEl.className = 'reveal-banner hidden';
    this.revealEl.addEventListener('pointerdown', (e) => {
      if (this.revealEl?.classList.contains('ride')) e.stopPropagation();
    });
    this.revealEl.addEventListener('click', (e) => {
      if (this.revealEl?.classList.contains('ride')) e.stopPropagation();
    });
    shell.appendChild(this.revealEl);

    this.standUpEl = document.createElement('div');
    this.standUpEl.className = 'standup-cinematic hidden';
    this.standUpEl.addEventListener('pointerdown', stopOverlayEvent);
    this.standUpEl.addEventListener('click', stopOverlayEvent);
    shell.appendChild(this.standUpEl);

    this.screenGlowEl = document.createElement('div');
    this.screenGlowEl.className = 'trigger-screen-glow';
    shell.appendChild(this.screenGlowEl);

    this.tunerEl = document.createElement('div');
    this.tunerEl.className = 'view-tuner hidden';
    shell.appendChild(this.tunerEl);

    this.root.appendChild(shell);
    this.renderFloatingHud(viewing, opp);
    this.renderViewTuner();

    if (this.viewMode === '3D' && this.canvasHost) {
      this.scene3d = new Vanguard3DScene(this.canvasHost, {
        onReady: () => this.markSceneReady(),
        onCircleClick: (pid, cid, isTop) => {
          if (!this.isOpponentTurn()) this.onCircleClick(pid, cid, isTop);
        },
        onHandCardClick: (cId) => {
          if (!this.isOpponentTurn()) this.onHandCardClick(cId);
        },
        onGuardCardClick: (cId) => {
          if (!this.isOpponentTurn() && this.state.prompt?.type === 'GUARD_ACTION') {
            playCardClickSound();
            this.dispatch({
              type: 'REMOVE_GUARD',
              playerId: this.state.prompt.playerId,
              cardInstanceId: cId,
            });
          }
        },
        onDamageCardClick: (cId) => {
          if (this.isOpponentTurn()) return;
          if (
            this.state.prompt?.type === 'TRIGGER_EFFECT_TARGET' &&
            this.state.prompt.triggerType === 'HEAL' &&
            this.state.prompt.validTargetIds.includes(cId)
          ) {
            playCardClickSound();
            this.dispatch({
              type: 'RESPOND_PROMPT',
              playerId: this.state.prompt.playerId,
              selectedIds: [cId],
            });
            return;
          }
          const viewerId = this.getViewingPlayer();
          const dmgActs = this.getPlayableActAbilities(viewerId, cId);
          if (!this.state.prompt && dmgActs.length > 0) {
            playCardClickSound();
            this.triggerActSelection(viewerId, cId);
          }
        },
        onDropZoneClick: (pid) => {
          if (this.state.players[pid].drop.length > 0) {
            playCardClickSound();
            this.viewingDropOf = this.viewingDropOf === pid ? null : pid;
            this.viewingSoulOf = null;
            this.render();
          }
        },
        onEmptyClick: () => {
          if (
            this.selectedFieldCircle !== null ||
            this.selectedAttackerCircle !== null ||
            this.selectedHandCardId !== null ||
            this.viewingSoulOf !== null ||
            this.viewingDropOf !== null
          ) {
            this.selectedFieldCircle = null;
            this.selectedAttackerCircle = null;
            this.selectedHandCardId = null;
            this.viewingSoulOf = null;
            this.viewingDropOf = null;
            this.render();
          }
        },
        onCardHover: () => {
          // Hold-to-inspect only: do not auto-show card skills on hover
        },
        onCardLongPress: (cId) => {
          this.isLongPressInspecting = true;
          this.updateInspector(cId);
        },
        onCardLand: (isVanguard) => playCallSound(isVanguard),
        onCardMove: () => playCardMoveSound(),
        onCardRotate: () => playCardRotateSound(),
        onDriveCardArrived: (cardId) => {
          if (this.revealingDriveCardIds.delete(cardId)) {
            this.arrivedDriveCardIds.add(cardId);
            this.render();
          }
        },
        onTriggerBurst: (tType, cardId) => this.showTriggerAlertNow(tType, cardId),
        onBattleHexShow: () => playPowerupSound(),
        onContextRestored: () => {
          if (!this.isDeckSetupOpen && this.viewMode === '3D') {
            this.render(true);
          }
        },
      });
      this.scene3d.setCameraPan(this.cameraPan);
      this.scene3d.setViewTuning(this.viewTuning);
      if (this.portraitSafeInsets) {
        this.scene3d.setPortraitSafeInsets(this.portraitSafeInsets, true);
      }
      this.render(false);
    }
  }
}
