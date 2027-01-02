import {
  createClient,
  type RealtimeChannel,
  type SupabaseClient,
} from '@supabase/supabase-js';
import type { DeckConfig } from '../cards/registry.ts';
import type { GameState, PlayerId, PlayerInput } from '../engine/types.ts';

const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ROOM_CODE_LENGTH = 5;

export interface PresencePlayer {
  clientId: string;
  role: PlayerId;
  name: string;
  deck: DeckConfig;
  joinedAt: number;
}

export interface MatchStartPayload {
  matchId: string;
  seed: number;
  firstPlayer: PlayerId;
  p1Name: string;
  p2Name: string;
  p1Deck: DeckConfig;
  p2Deck: DeckConfig;
}

export interface InputBroadcastPayload {
  matchId: string;
  seq: number;
  input: PlayerInput;
}

export interface RedrawChoicePayload {
  matchId: string;
  playerId: PlayerId;
  returnCardIds: string[];
}

export interface ForfeitPayload {
  matchId: string;
  playerId: PlayerId;
  reason: 'SURRENDER' | 'LEFT';
}

export interface SyncRequestPayload {
  matchId: string;
  fromClientId: string;
}

export interface SyncStatePayload {
  matchId: string;
  seq: number;
  state: GameState;
  pendingRedraws?: Partial<Record<PlayerId, string[]>>;
}

export interface SavedOnlineSession {
  roomCode: string;
  role: PlayerId;
  clientId: string;
  playerName: string;
  matchId: string;
  seq: number;
  state: GameState;
  pendingRedraws?: Partial<Record<PlayerId, string[]>>;
  deck: DeckConfig;
  p1Deck: DeckConfig;
  p2Deck: DeckConfig;
  savedAt: number;
}

const ONLINE_SESSION_KEY = 'vg_active_online_session';
const ONLINE_SESSION_TTL_MS = 15 * 60 * 1000;

export function saveOnlineSession(session: SavedOnlineSession): void {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.setItem(ONLINE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota/privacy errors
  }
}

export function loadOnlineSession(): SavedOnlineSession | null {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    const raw = window.sessionStorage.getItem(ONLINE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedOnlineSession;
    if (
      !parsed?.roomCode ||
      !parsed?.matchId ||
      !parsed?.role ||
      !parsed?.clientId ||
      !parsed?.state ||
      Date.now() - (parsed.savedAt ?? 0) > ONLINE_SESSION_TTL_MS
    ) {
      clearOnlineSession();
      return null;
    }
    return parsed;
  } catch {
    clearOnlineSession();
    return null;
  }
}

export function clearOnlineSession(): void {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.removeItem(ONLINE_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

export interface RematchReadyPayload {
  fromRole: PlayerId;
  name: string;
  deck: DeckConfig;
}

export interface OnlineRoomCallbacks {
  onStatusChange?: (status: string) => void;
  onPresenceChange?: (players: PresencePlayer[]) => void;
  onMatchStart: (payload: MatchStartPayload, localRole: PlayerId) => void;
  onRemoteInput: (payload: InputBroadcastPayload) => void;
  onRemoteRedraw?: (payload: RedrawChoicePayload) => void;
  onRemoteForfeit?: (payload: ForfeitPayload) => void;
  onSyncRequested: (payload: SyncRequestPayload) => void;
  onSyncState: (payload: SyncStatePayload) => void;
  onOpponentDisconnected?: (opponentName: string) => void;
  onOpponentReconnected?: (opponentName: string) => void;
  onError?: (message: string) => void;
}

export function generateRoomCode(length = ROOM_CODE_LENGTH): string {
  let code = '';
  for (let i = 0; i < length; i++) {
    const idx = Math.floor(Math.random() * ROOM_CODE_ALPHABET.length);
    code += ROOM_CODE_ALPHABET[idx];
  }
  return code;
}

export function normalizeRoomCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function isValidRoomCode(raw: string): boolean {
  return /^[A-Z0-9]{4,8}$/.test(normalizeRoomCode(raw));
}

export function getSupabaseConfig(): { url: string; key: string } | null {
  const url = (import.meta.env?.VITE_SUPABASE_URL ?? '').trim();
  const key = (
    import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY ??
    import.meta.env?.VITE_SUPABASE_ANON_KEY ??
    ''
  ).trim();
  if (!url || !key) return null;
  return { url, key };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}

function makeClientId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `client-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Deterministic Lockstep room client backed by Supabase Realtime
 * (Presence for room membership + Broadcast for PlayerInput sync).
 */
export class OnlineRoomClient {
  private supabase: SupabaseClient | null = null;
  private channel: RealtimeChannel | null = null;
  private callbacks: OnlineRoomCallbacks;

  public clientId: string = makeClientId();
  public roomCode = '';
  public localRole: PlayerId = 'P1';
  public localName = 'Player';
  public matchId = '';
  public seq = 0;

  private localDeck: DeckConfig | null = null;
  private matchStarted = false;
  private opponentPreviouslyPresent = false;
  private lastOpponentName = 'Opponent';
  private rematchReady: Partial<Record<PlayerId, RematchReadyPayload>> = {};

  constructor(callbacks: OnlineRoomCallbacks) {
    this.callbacks = callbacks;
  }

  public setCallbacks(next: Partial<OnlineRoomCallbacks>): void {
    this.callbacks = { ...this.callbacks, ...next };
  }

  private ensureSupabase(): SupabaseClient {
    if (this.supabase) return this.supabase;
    const cfg = getSupabaseConfig();
    if (!cfg) {
      throw new Error(
        'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.'
      );
    }
    this.supabase = createClient(cfg.url, cfg.key, {
      realtime: {
        params: {
          eventsPerSecond: 20,
        },
      },
    });
    return this.supabase;
  }

  public async createRoom(playerName: string, deck: DeckConfig): Promise<string> {
    const code = generateRoomCode();
    await this.connect(code, 'P1', playerName, deck);
    return code;
  }

  public async joinRoom(
    rawRoomCode: string,
    playerName: string,
    deck: DeckConfig
  ): Promise<string> {
    const code = normalizeRoomCode(rawRoomCode);
    if (!isValidRoomCode(code)) {
      throw new Error('Enter a valid room code (4–8 letters/numbers).');
    }
    await this.connect(code, 'P2', playerName, deck);
    return code;
  }

  public async rejoinRoom(session: SavedOnlineSession): Promise<void> {
    this.clientId = session.clientId;
    await this.connect(
      session.roomCode,
      session.role,
      session.playerName,
      session.deck,
      session.matchId,
      session.seq
    );
    await this.requestSync();
  }

  private async connect(
    code: string,
    role: PlayerId,
    playerName: string,
    deck: DeckConfig,
    existingMatchId?: string,
    existingSeq = 0
  ): Promise<void> {
    await this.disconnect();

    const sb = this.ensureSupabase();
    this.roomCode = code;
    this.localRole = role;
    this.localName = playerName.trim() || (role === 'P1' ? 'Player 1' : 'Player 2');
    this.localDeck = { starter: deck.starter, deck: [...deck.deck] };
    this.matchId = existingMatchId ?? '';
    this.seq = existingSeq;
    this.matchStarted = Boolean(existingMatchId);
    this.opponentPreviouslyPresent = Boolean(existingMatchId);
    this.rematchReady = {};

    const ch = sb.channel(`vanguard-room-${code}`, {
      config: {
        broadcast: { self: false, ack: true },
        presence: { key: this.clientId },
      },
    });
    this.channel = ch;

    ch.on('presence', { event: 'sync' }, () => {
      this.handlePresenceSync();
    });

    ch.on('broadcast', { event: 'match_start' }, ({ payload }) => {
      const data = payload as MatchStartPayload;
      if (!data?.matchId || data.matchId === this.matchId) return;
      this.matchId = data.matchId;
      this.seq = 0;
      this.matchStarted = true;
      this.rematchReady = {};
      this.lastOpponentName =
        this.localRole === 'P1' ? data.p2Name : data.p1Name;
      this.callbacks.onStatusChange?.('Match started!');
      this.callbacks.onMatchStart(data, this.localRole);
    });

    ch.on('broadcast', { event: 'player_input' }, ({ payload }) => {
      const data = payload as InputBroadcastPayload;
      if (!data || data.matchId !== this.matchId) return;
      this.callbacks.onRemoteInput(data);
    });

    ch.on('broadcast', { event: 'redraw_choice' }, ({ payload }) => {
      const data = payload as RedrawChoicePayload;
      if (!data || data.matchId !== this.matchId) return;
      this.callbacks.onRemoteRedraw?.(data);
    });

    ch.on('broadcast', { event: 'player_forfeit' }, ({ payload }) => {
      const data = payload as ForfeitPayload;
      if (!data || data.matchId !== this.matchId) return;
      this.callbacks.onRemoteForfeit?.(data);
    });

    ch.on('broadcast', { event: 'sync_request' }, ({ payload }) => {
      const data = payload as SyncRequestPayload;
      if (!data || !this.matchStarted) return;
      if (data.matchId && data.matchId !== this.matchId) return;
      this.callbacks.onSyncRequested(data);
    });

    ch.on('broadcast', { event: 'sync_state' }, ({ payload }) => {
      const data = payload as SyncStatePayload;
      if (!data || !data.state) return;
      if (this.matchId && data.matchId !== this.matchId) return;
      // Only adopt incoming sync if it is at least as recent as our local seq
      if (data.seq < this.seq) return;
      this.matchId = data.matchId;
      this.seq = data.seq;
      this.matchStarted = true;
      this.callbacks.onSyncState(data);
    });

    ch.on('broadcast', { event: 'rematch_ready' }, ({ payload }) => {
      const data = payload as RematchReadyPayload;
      if (!data?.fromRole) return;
      this.rematchReady[data.fromRole] = data;
      this.tryStartRematchIfHost();
    });

    this.callbacks.onStatusChange?.('Connecting to room...');

    await new Promise<void>((resolve, reject) => {
      let settled = false;
      ch.subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          try {
            const presencePayload: PresencePlayer = {
              clientId: this.clientId,
              role: this.localRole,
              name: this.localName,
              deck: this.localDeck!,
              joinedAt: Date.now(),
            };
            await ch.track(presencePayload);
            if (!settled) {
              settled = true;
              resolve();
            }
          } catch (err) {
            if (!settled) {
              settled = true;
              reject(err);
            }
          }
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          if (!settled) {
            settled = true;
            reject(new Error(`Realtime connection failed (${status}).`));
          } else {
            this.callbacks.onError?.(`Connection interrupted (${status}).`);
          }
        }
      });
    });

    this.callbacks.onStatusChange?.(
      role === 'P1'
        ? `Room ${code} created! Waiting for opponent...`
        : `Joined room ${code}. Waiting for host...`
    );
  }

  private getPresentPlayers(): PresencePlayer[] {
    if (!this.channel) return [];
    const raw = this.channel.presenceState<PresencePlayer>();
    const list: PresencePlayer[] = [];
    for (const entries of Object.values(raw)) {
      if (entries.length > 0) {
        list.push(entries[0]);
      }
    }
    return list.sort((a, b) => a.joinedAt - b.joinedAt);
  }

  private handlePresenceSync(): void {
    const players = this.getPresentPlayers();
    this.callbacks.onPresenceChange?.(players);

    const p1 = players.find((p) => p.role === 'P1');
    const p2 = players.find((p) => p.role === 'P2');

    // Reject a 3rd player trying to join an already-full room
    const otherP2s = players.filter(
      (p) => p.role === 'P2' && p.clientId !== this.clientId
    );
    if (this.localRole === 'P2' && otherP2s.length > 0 && !this.matchStarted) {
      this.callbacks.onError?.('Room is already full (2 players connected).');
      void this.disconnect();
      return;
    }

    const opponent = this.localRole === 'P1' ? p2 : p1;
    if (opponent) {
      this.lastOpponentName = opponent.name;
      if (this.matchStarted && !this.opponentPreviouslyPresent) {
        this.callbacks.onOpponentReconnected?.(opponent.name);
      }
      this.opponentPreviouslyPresent = true;
    } else if (this.matchStarted && this.opponentPreviouslyPresent) {
      this.opponentPreviouslyPresent = false;
      this.callbacks.onOpponentDisconnected?.(this.lastOpponentName);
    }

    // Host automatically starts the match once both P1 and P2 are present
    if (!this.matchStarted && this.localRole === 'P1' && p1 && p2) {
      void this.launchMatchAsHost(p1, p2);
    }
  }

  private rollRandomSeed(): number {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      return (buf[0] % 1_000_000) + 1;
    }
    return Math.floor(Math.random() * 1_000_000) + 1;
  }

  private rollFirstPlayer(): PlayerId {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      return (buf[0] & 1) === 0 ? 'P1' : 'P2';
    }
    return Math.random() < 0.5 ? 'P1' : 'P2';
  }

  private async launchMatchAsHost(
    p1: PresencePlayer,
    p2: PresencePlayer
  ): Promise<void> {
    if (!this.channel) return;
    const matchId = makeClientId();
    const seed = this.rollRandomSeed();
    const firstPlayer = this.rollFirstPlayer();
    const payload: MatchStartPayload = {
      matchId,
      seed,
      firstPlayer,
      p1Name: p1.name,
      p2Name: p2.name,
      p1Deck: p1.deck,
      p2Deck: p2.deck,
    };
    this.matchId = matchId;
    this.seq = 0;
    this.matchStarted = true;
    this.rematchReady = {};

    this.callbacks.onStatusChange?.('Opponent joined! Starting duel...');
    await this.channel.send({
      type: 'broadcast',
      event: 'match_start',
      payload,
    });
    this.callbacks.onMatchStart(payload, 'P1');
  }

  public async sendInput(input: PlayerInput): Promise<number> {
    if (!this.channel || !this.matchId) return this.seq;
    this.seq += 1;
    const payload: InputBroadcastPayload = {
      matchId: this.matchId,
      seq: this.seq,
      input,
    };
    await this.channel.send({
      type: 'broadcast',
      event: 'player_input',
      payload,
    });
    return this.seq;
  }

  public async sendRedrawChoice(
    playerId: PlayerId,
    returnCardIds: string[]
  ): Promise<void> {
    if (!this.channel || !this.matchId) return;
    const payload: RedrawChoicePayload = {
      matchId: this.matchId,
      playerId,
      returnCardIds,
    };
    await this.channel.send({
      type: 'broadcast',
      event: 'redraw_choice',
      payload,
    });
  }

  public async sendForfeit(
    playerId: PlayerId,
    reason: 'SURRENDER' | 'LEFT'
  ): Promise<void> {
    if (!this.channel || !this.matchId) return;
    const payload: ForfeitPayload = {
      matchId: this.matchId,
      playerId,
      reason,
    };
    await this.channel.send({
      type: 'broadcast',
      event: 'player_forfeit',
      payload,
    });
  }

  public async requestSync(): Promise<void> {
    if (!this.channel || !this.matchId) return;
    const payload: SyncRequestPayload = {
      matchId: this.matchId,
      fromClientId: this.clientId,
    };
    await this.channel.send({
      type: 'broadcast',
      event: 'sync_request',
      payload,
    });
  }

  public async sendStateSync(
    state: GameState,
    seq: number,
    pendingRedraws?: Partial<Record<PlayerId, string[]>>
  ): Promise<void> {
    if (!this.channel || !this.matchId) return;
    const payload: SyncStatePayload = {
      matchId: this.matchId,
      seq,
      state,
      pendingRedraws,
    };
    await this.channel.send({
      type: 'broadcast',
      event: 'sync_state',
      payload,
    });
  }

  public async requestRematch(deck: DeckConfig): Promise<void> {
    if (!this.channel) return;
    const payload: RematchReadyPayload = {
      fromRole: this.localRole,
      name: this.localName,
      deck: { starter: deck.starter, deck: [...deck.deck] },
    };
    this.rematchReady[this.localRole] = payload;
    await this.channel.send({
      type: 'broadcast',
      event: 'rematch_ready',
      payload,
    });
    this.callbacks.onStatusChange?.('Waiting for opponent to accept rematch...');
    this.tryStartRematchIfHost();
  }

  private tryStartRematchIfHost(): void {
    if (this.localRole !== 'P1') return;
    const p1 = this.rematchReady.P1;
    const p2 = this.rematchReady.P2;
    if (!p1 || !p2) return;
    const p1Presence: PresencePlayer = {
      clientId: this.clientId,
      role: 'P1',
      name: p1.name,
      deck: p1.deck,
      joinedAt: 0,
    };
    const p2Presence: PresencePlayer = {
      clientId: 'opponent',
      role: 'P2',
      name: p2.name,
      deck: p2.deck,
      joinedAt: 1,
    };
    void this.launchMatchAsHost(p1Presence, p2Presence);
  }

  public async disconnect(): Promise<void> {
    if (this.channel) {
      const ch = this.channel;
      this.channel = null;
      try {
        await ch.unsubscribe();
      } catch {
        // Ignore cleanup errors on already-closed channels
      }
    }
    this.roomCode = '';
    this.matchId = '';
    this.seq = 0;
    this.matchStarted = false;
    this.opponentPreviouslyPresent = false;
    this.rematchReady = {};
  }
}
