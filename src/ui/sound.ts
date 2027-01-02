import { fetchCachedAsset } from './assetCache.ts';

const CALL_SOUND_URLS = ['sounds/call_fast.mp3', 'sounds/summon_fast.mp3'] as const;
const CARD_MOVE_SOUND_URLS = [
  'sounds/cardmove1.mp3',
  'sounds/cardmove2.mp3',
  'sounds/cardmove3.mp3',
] as const;
const CARD_ROTATE_SOUND_URL = 'sounds/rotatecard.mp3';
const TRIGGER_SOUND_URL = 'sounds/trigger.mp3';
const BOOST_SOUND_URL = 'sounds/boost.mp3';
const STATS_GAIN_SOUND_URL = 'sounds/stats_gain.mp3';
const POWERUP_SOUND_URL = 'sounds/powerup.mp3';
const GUARD_SOUND_URL = 'sounds/guard.mp3';
const RETIRE_SOUND_URL = 'sounds/retire.mp3';
const MENU_CLICK_SOUND_URL = 'sounds/menu_click.mp3';
const STAND_UP_VANGUARD_SOUND_URL = 'sounds/standupvanguard.mp3';
const SKILL_ACTIVATE_SOUND_URL = 'sounds/skill_activate.mp3';
const ATTACK_SOUND_URLS = [
  'sounds/attack/attack1.mp3',
  'sounds/attack/attack2.mp3',
  'sounds/attack/attack3.mp3',
  'sounds/attack/attack4.mp3',
] as const;

export const ALL_SFX_URLS = [
  ...CALL_SOUND_URLS,
  ...CARD_MOVE_SOUND_URLS,
  CARD_ROTATE_SOUND_URL,
  TRIGGER_SOUND_URL,
  BOOST_SOUND_URL,
  STATS_GAIN_SOUND_URL,
  POWERUP_SOUND_URL,
  GUARD_SOUND_URL,
  RETIRE_SOUND_URL,
  MENU_CLICK_SOUND_URL,
  STAND_UP_VANGUARD_SOUND_URL,
  SKILL_ACTIVATE_SOUND_URL,
  ...ATTACK_SOUND_URLS,
] as const;

const STORAGE_KEY_MUSIC_VOL = 'vg_music_volume';
const STORAGE_KEY_SFX_VOL = 'vg_sfx_volume';
const STORAGE_KEY_MUSIC_MUTED = 'vg_music_muted';
const STORAGE_KEY_SFX_MUTED = 'vg_sfx_muted';
const TARGET_SFX_RMS = 0.16;

function loadStoredBool(key: string, fallback: boolean): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === '1' || raw === 'true') return true;
    if (raw === '0' || raw === 'false') return false;
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

function saveStoredBool(key: string, value: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(key, value ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

function loadStoredVolume(key: string, fallback: number): number {
  if (typeof window === 'undefined' || !window.localStorage) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const num = Number(raw);
    if (Number.isFinite(num)) return Math.max(0, Math.min(1, num));
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

function saveStoredVolume(key: string, value: number): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage errors
  }
}

let musicVolume = loadStoredVolume(STORAGE_KEY_MUSIC_VOL, 0.7);
let sfxVolume = loadStoredVolume(STORAGE_KEY_SFX_VOL, 0.5);
let musicMuted = loadStoredBool(STORAGE_KEY_MUSIC_MUTED, false);
let sfxMuted = loadStoredBool(STORAGE_KEY_SFX_MUTED, false);

let lastAttackSoundIdx = -1;

let audioCtx: AudioContext | null = null;
const rawSoundBuffers = new Map<string, ArrayBuffer>();
const decodedBuffers = new Map<string, AudioBuffer>();
const normalizedGains = new Map<string, number>();
const loadingPromises = new Map<string, Promise<AudioBuffer | null>>();
let lastMoveSoundTime = 0;
let lastRotateSoundTime = 0;
let lastBoostSoundTime = 0;
let lastStatsGainSoundTime = 0;
let lastRetireSoundTime = 0;
let lastSkillActivateSoundTime = 0;
let lastCardClickSoundTime = 0;

function computeNormalizationGain(buf: AudioBuffer): number {
  let activeSumSq = 0;
  let activeCount = 0;
  let totalSumSq = 0;
  let totalCount = 0;
  let peak = 0;

  for (let ch = 0; ch < buf.numberOfChannels; ch++) {
    const data = buf.getChannelData(ch);
    for (let i = 0; i < data.length; i++) {
      const s = data[i];
      const abs = s < 0 ? -s : s;
      if (abs > peak) peak = abs;
      const sq = s * s;
      totalSumSq += sq;
      totalCount++;
      if (abs > 0.015) {
        activeSumSq += sq;
        activeCount++;
      }
    }
  }

  const rms =
    activeCount > 0
      ? Math.sqrt(activeSumSq / activeCount)
      : totalCount > 0
        ? Math.sqrt(totalSumSq / totalCount)
        : 0;

  if (rms <= 1e-4 || peak <= 1e-4) return 1.0;
  const targetGain = TARGET_SFX_RMS / rms;
  const peakSafeGain = 0.95 / peak;
  return Math.max(0.1, Math.min(targetGain, peakSafeGain, 3.0));
}

export function getMusicVolume(): number {
  return musicVolume;
}

export function isMusicMuted(): boolean {
  return musicMuted;
}

function applyActiveBgmVolume(): void {
  const effective = getEffectiveBgmVolume();
  if (activeBgmAudio && !activeBgmAudio.paused) {
    cancelFade(activeBgmAudio);
    try {
      activeBgmAudio.volume = effective;
    } catch {
      // Ignore volume errors
    }
  }
}

export function setMusicMuted(muted: boolean): void {
  musicMuted = muted;
  saveStoredBool(STORAGE_KEY_MUSIC_MUTED, musicMuted);
  applyActiveBgmVolume();
}

export function setMusicVolume(volume: number): void {
  musicVolume = Math.max(0, Math.min(1, volume));
  saveStoredVolume(STORAGE_KEY_MUSIC_VOL, musicVolume);
  applyActiveBgmVolume();
}

export function getSfxVolume(): number {
  return sfxVolume;
}

export function isSfxMuted(): boolean {
  return sfxMuted;
}

export function setSfxMuted(muted: boolean): void {
  sfxMuted = muted;
  saveStoredBool(STORAGE_KEY_SFX_MUTED, sfxMuted);
}

export function setSfxVolume(volume: number): void {
  sfxVolume = Math.max(0, Math.min(1, volume));
  saveStoredVolume(STORAGE_KEY_SFX_VOL, sfxVolume);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

/**
 * Fetches an SFX file into RAM during the loading screen so Web Audio can decode it
 * instantly on first user gesture without any second network request.
 */
export async function preloadSfxAsset(url: string): Promise<void> {
  if (decodedBuffers.has(url) || rawSoundBuffers.has(url)) return;
  if (typeof fetch === 'undefined') return;
  try {
    const res = await fetchCachedAsset(url);
    if (!res.ok) return;
    const arr = await res.arrayBuffer();
    rawSoundBuffers.set(url, arr);
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'running') {
      void preloadBuffer(url);
    }
  } catch {
    // Ignore sound prefetch errors so startup is never blocked
  }
}

function preloadBuffer(url: string): Promise<AudioBuffer | null> {
  const existing = decodedBuffers.get(url);
  if (existing) return Promise.resolve(existing);
  const inFlight = loadingPromises.get(url);
  if (inFlight) return inFlight;

  const ctx = getAudioContext();
  if (!ctx || typeof fetch === 'undefined') return Promise.resolve(null);

  const promise = (async () => {
    try {
      let arr: ArrayBuffer;
      const cached = rawSoundBuffers.get(url);
      if (cached) {
        arr = cached.slice(0);
      } else {
        const res = await fetchCachedAsset(url);
        if (!res.ok) return null;
        arr = await res.arrayBuffer();
        rawSoundBuffers.set(url, arr.slice(0));
      }
      const buf = await ctx.decodeAudioData(arr);
      decodedBuffers.set(url, buf);
      normalizedGains.set(url, computeNormalizationGain(buf));
      return buf;
    } catch {
      return null;
    } finally {
      loadingPromises.delete(url);
    }
  })();

  loadingPromises.set(url, promise);
  return promise;
}

/**
 * Unlocks Web Audio on the first user gesture and preloads all game SFX into memory
 * so mobile browsers (iOS Safari / Android Chrome) play sounds reliably even on
 * timers, landing callbacks, and bot turns.
 */
export function initAudioUnlock(): void {
  if (typeof window === 'undefined') return;
  const unlock = () => {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    for (const url of ALL_SFX_URLS) {
      void preloadBuffer(url);
    }
    window.removeEventListener('pointerdown', unlock, true);
    window.removeEventListener('touchstart', unlock, true);
    window.removeEventListener('click', unlock, true);
  };
  window.addEventListener('pointerdown', unlock, { capture: true, passive: true });
  window.addEventListener('touchstart', unlock, { capture: true, passive: true });
  window.addEventListener('click', unlock, { capture: true, passive: true });
}

function startBuffer(ctx: AudioContext, buf: AudioBuffer, volume: number): void {
  try {
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start(0);
  } catch {
    // Ignore playback error
  }
}

function playSoundUrl(url: string, gainMultiplier = 1.0): void {
  if (sfxMuted || sfxVolume <= 0.001) return;
  const ctx = getAudioContext();
  if (ctx) {
    const playNow = (buf: AudioBuffer | null) => {
      if (!buf || !audioCtx || sfxMuted || sfxVolume <= 0.001) return;
      const gainVal = (normalizedGains.get(url) ?? 1.0) * sfxVolume * gainMultiplier;
      if (audioCtx.state === 'suspended') {
        void audioCtx
          .resume()
          .then(() => {
            if (audioCtx) startBuffer(audioCtx, buf, gainVal);
          })
          .catch(() => {});
      } else {
        startBuffer(audioCtx, buf, gainVal);
      }
    };

    const buf = decodedBuffers.get(url);
    if (buf) {
      playNow(buf);
    } else {
      void preloadBuffer(url).then(playNow);
    }
    return;
  }

  // Fallback for environments without Web Audio API
  if (typeof Audio === 'undefined') return;
  try {
    const audio = new Audio(url);
    audio.volume = Math.max(0, Math.min(1, sfxVolume * gainMultiplier));
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch {
    // Ignore autoplay errors
  }
}

/**
 * Plays call_fast.mp3 when a card lands on the mat; also layers summon_fast.mp3 for Vanguard placements.
 */
export function playCallSound(includeSummon = false): void {
  playSoundUrl(CALL_SOUND_URLS[0]);
  if (includeSummon) {
    playSoundUrl(CALL_SOUND_URLS[1]);
  }
}

/**
 * Plays one randomly chosen cardmove1/2/3.mp3 sound when a card moves around the game.
 * Lightly throttled (60ms) so simultaneous multi-card movements don't clip loudly.
 */
export function playCardMoveSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastMoveSoundTime < 60) return;
  lastMoveSoundTime = now;
  const idx = Math.floor(Math.random() * CARD_MOVE_SOUND_URLS.length);
  playSoundUrl(CARD_MOVE_SOUND_URLS[idx]);
}

/**
 * Plays cardrotate.mp3 when a unit on the field rotates (rests to attack/boost or stands).
 * Lightly throttled (60ms) so Stand Phase standing multiple units sounds crisp.
 */
export function playCardRotateSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastRotateSoundTime < 60) return;
  lastRotateSoundTime = now;
  playSoundUrl(CARD_ROTATE_SOUND_URL);
}

/**
 * Plays trigger.mp3 at the exact moment a Drive Check / Damage Check Trigger bursts open.
 */
export function playTriggerSound(): void {
  playSoundUrl(TRIGGER_SOUND_URL);
}

/**
 * Plays boost.wav when a unit boosts.
 */
export function playBoostSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastBoostSoundTime < 60) return;
  lastBoostSoundTime = now;
  playSoundUrl(BOOST_SOUND_URL);
}

/**
 * Plays stats_gain.wav when a card gains power or other stats from skills, abilities, or triggers.
 * Lightly throttled (60ms) so simultaneous multi-unit buffs don't clip.
 */
export function playStatsGainSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastStatsGainSoundTime < 60) return;
  lastStatsGainSoundTime = now;
  playSoundUrl(STATS_GAIN_SOUND_URL);
}

/**
 * Plays powerup.wav when the battle clash power hexagons appear.
 */
export function playPowerupSound(): void {
  playSoundUrl(POWERUP_SOUND_URL);
}

/**
 * Plays guard.wav when an attack is blocked/guarded.
 */
export function playGuardSound(): void {
  playSoundUrl(GUARD_SOUND_URL);
}

/**
 * Plays retire.wav when a unit on the field is retired by an opponent.
 * Lightly throttled (60ms) so simultaneous multi-retire effects don't clip.
 */
export function playRetireSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastRetireSoundTime < 60) return;
  lastRetireSoundTime = now;
  playSoundUrl(RETIRE_SOUND_URL);
}

/**
 * Plays a random attack SFX (attack1/2/3.wav, no 2 consecutive) when a unit declares an attack.
 */
export function playAttackSound(): void {
  const idx = pickRandomIndex(ATTACK_SOUND_URLS.length, lastAttackSoundIdx);
  lastAttackSoundIdx = idx;
  playSoundUrl(ATTACK_SOUND_URLS[idx]);
}

/**
 * Plays cardmove1.mp3 or cardmove2.mp3 randomly when the player clicks a card during gameplay.
 */
export function playCardClickSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastCardClickSoundTime < 40) return;
  lastCardClickSoundTime = now;
  const idx = Math.floor(Math.random() * 2);
  playSoundUrl(CARD_MOVE_SOUND_URLS[idx]);
}

/**
 * Plays menu_click.wav for menu / lobby / deck builder UI button clicks.
 */
export function playMenuClickSound(): void {
  playSoundUrl(MENU_CLICK_SOUND_URL);
}

/**
 * Plays standupvanguard.mp3 at the start of the game when redraw finishes and Vanguards stand up,
 * boosted to match battle music loudness.
 */
export function playStandUpVanguardSound(): void {
  playSoundUrl(STAND_UP_VANGUARD_SOUND_URL, 2.5);
}

/**
 * Plays skill_activate.wav when a unit's skill / ability activates.
 */
export function playSkillActivateSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastSkillActivateSoundTime < 60) return;
  lastSkillActivateSoundTime = now;
  playSoundUrl(SKILL_ACTIVATE_SOUND_URL);
}

export const LOBBY_BGM_URL = 'sounds/lobby_bgm.mp3';
const NORMAL_BGM_URLS = [
  'sounds/bgm/normal/normal_1.mp3',
  'sounds/bgm/normal/normal_2.mp3',
  'sounds/bgm/normal/normal_3.mp3',
  'sounds/bgm/normal/normal_4.mp3',
] as const;
const FINAL_TURN_BGM_URLS = [
  'sounds/bgm/final_turn/final_turn_1.mp3',
  'sounds/bgm/final_turn/final_turn_2.mp3',
] as const;

export const ALL_BGM_URLS = [
  LOBBY_BGM_URL,
  ...NORMAL_BGM_URLS,
  ...FINAL_TURN_BGM_URLS,
] as const;

const BGM_MAX_VOLUME = 0.34;
const BGM_FADE_IN_MS = 750;
const BGM_FADE_OUT_MS = 650;

function getEffectiveBgmVolume(): number {
  if (musicMuted) return 0;
  return Math.max(0, Math.min(1, BGM_MAX_VOLUME * musicVolume));
}

type BgmMode = 'NONE' | 'LOBBY' | 'NORMAL' | 'FINAL_TURN';

let lobbyBgmAudio: HTMLAudioElement | null = null;
const preloadedBgmAudio = new Map<string, HTMLAudioElement>();
const preloadedBgmBlobUrls = new Map<string, string>();
let activeBgmAudio: HTMLAudioElement | null = null;
let activeBgmMode: BgmMode = 'NONE';
let lastNormalIdx = -1;
let lastFinalTurnIdx = -1;
const fadeTimers = new WeakMap<HTMLAudioElement, number>();

function isMediaAvailable(): boolean {
  if (typeof Audio === 'undefined') return false;
  if ((globalThis as { __vitest_worker__?: unknown }).__vitest_worker__) return false;
  return true;
}

function cancelFade(audio: HTMLAudioElement): void {
  const id = fadeTimers.get(audio);
  if (id !== undefined) {
    window.clearInterval(id);
    fadeTimers.delete(audio);
  }
}

function fadeAudioTo(
  audio: HTMLAudioElement,
  targetVolume: number,
  durationMs: number,
  onComplete?: () => void
): void {
  cancelFade(audio);
  const startVolume = audio.volume;
  const clampedTarget = Math.max(0, Math.min(1, targetVolume));
  if (durationMs <= 0 || Math.abs(clampedTarget - startVolume) < 0.005) {
    try {
      audio.volume = clampedTarget;
    } catch {
      // Ignore volume errors on restricted devices
    }
    onComplete?.();
    return;
  }

  const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const intervalId = window.setInterval(() => {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const t = Math.min(1, (now - startTime) / durationMs);
    const nextVol = startVolume + (clampedTarget - startVolume) * t;
    try {
      audio.volume = Math.max(0, Math.min(1, nextVol));
    } catch {
      // Ignore volume errors
    }
    if (t >= 1) {
      cancelFade(audio);
      onComplete?.();
    }
  }, 30);
  fadeTimers.set(audio, intervalId);
}

function fadeOutAndStop(audio: HTMLAudioElement | null, durationMs = BGM_FADE_OUT_MS): void {
  if (!audio) return;
  audio.onended = null;
  fadeAudioTo(audio, 0, durationMs, () => {
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch {
      // Ignore
    }
  });
}

function pickRandomIndex(length: number, lastIndex: number): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (next === lastIndex) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

function ensureLobbyBgm(): HTMLAudioElement | null {
  if (!isMediaAvailable()) return null;
  if (!lobbyBgmAudio) {
    const cached = preloadedBgmAudio.get(LOBBY_BGM_URL);
    lobbyBgmAudio = cached ?? new Audio(preloadedBgmBlobUrls.get(LOBBY_BGM_URL) ?? LOBBY_BGM_URL);
    lobbyBgmAudio.loop = true;
    lobbyBgmAudio.preload = 'auto';
    lobbyBgmAudio.volume = 0;
  }
  return lobbyBgmAudio;
}

/**
 * Fetches a BGM track completely into RAM as a Blob URL and primes an HTMLAudioElement
 * during the loading screen so playback starts with zero network buffering delay.
 */
export async function preloadBgmAsset(url: string): Promise<void> {
  if (!isMediaAvailable() || preloadedBgmAudio.has(url)) return;
  if (url === LOBBY_BGM_URL && lobbyBgmAudio) return;
  let srcUrl = url;
  if (typeof fetch !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    try {
      const res = await fetchCachedAsset(url);
      if (res.ok) {
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        preloadedBgmBlobUrls.set(url, blobUrl);
        srcUrl = blobUrl;
      }
    } catch {
      // Fall back to direct URL if fetch fails
    }
  }
  if (preloadedBgmAudio.has(url) || (url === LOBBY_BGM_URL && lobbyBgmAudio)) {
    return;
  }
  try {
    const audio = new Audio(srcUrl);
    audio.preload = 'auto';
    audio.volume = 0;
    if (url === LOBBY_BGM_URL) {
      audio.loop = true;
      lobbyBgmAudio = audio;
    }
    preloadedBgmAudio.set(url, audio);
    audio.load?.();
  } catch {
    // Ignore in environments without full media playback
  }
}

function getOrCreateBgmAudio(url: string): HTMLAudioElement | null {
  if (!isMediaAvailable()) return null;
  const cached = preloadedBgmAudio.get(url);
  if (cached) return cached;
  const audio = new Audio(preloadedBgmBlobUrls.get(url) ?? url);
  audio.preload = 'auto';
  audio.volume = 0;
  preloadedBgmAudio.set(url, audio);
  return audio;
}

function crossfadeToTrack(
  url: string,
  mode: BgmMode,
  loop: boolean,
  onEnded?: () => void,
  preloadedAudio?: HTMLAudioElement | null
): void {
  if (!isMediaAvailable()) return;

  const previous = activeBgmAudio;
  activeBgmMode = mode;

  const nextAudio =
    mode === 'LOBBY' ? ensureLobbyBgm() : (preloadedAudio ?? new Audio(url));
  if (!nextAudio) return;

  if (previous && previous !== nextAudio) {
    fadeOutAndStop(previous, BGM_FADE_OUT_MS);
  }

  nextAudio.loop = loop;
  nextAudio.preload = 'auto';
  nextAudio.onended = onEnded ?? null;
  activeBgmAudio = nextAudio;

  try {
    cancelFade(nextAudio);
    if (mode !== 'LOBBY' || nextAudio.paused) {
      nextAudio.currentTime = 0;
      nextAudio.volume = 0;
      const p = nextAudio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    const startFade = () => {
      if (activeBgmAudio === nextAudio) {
        fadeAudioTo(nextAudio, getEffectiveBgmVolume(), BGM_FADE_IN_MS);
      }
    };
    if (nextAudio.readyState >= 2) {
      startFade();
    } else {
      const onPlaying = () => {
        nextAudio.removeEventListener('playing', onPlaying);
        startFade();
      };
      nextAudio.addEventListener('playing', onPlaying, { once: true });
      // Fallback in case 'playing' doesn't fire in mocked/headless environments
      startFade();
    }
  } catch {
    // Ignore autoplay errors
  }
}

export function preloadLobbyMusic(): void {
  const audio = ensureLobbyBgm();
  if (!audio) return;
  try {
    audio.load?.();
  } catch {
    // Ignore in environments without full media playback
  }
}

/**
 * Pre-picks and buffers the next normal battle BGM track in the background if not already
 * preloaded during the startup screen.
 */
export function preloadBattleMusic(): void {
  if (!isMediaAvailable()) return;
  for (const url of NORMAL_BGM_URLS) {
    if (!preloadedBgmAudio.has(url)) {
      void preloadBgmAsset(url);
      break;
    }
  }
}

export function playLobbyMusic(): void {
  if (activeBgmMode === 'LOBBY' && activeBgmAudio && !activeBgmAudio.paused) return;
  crossfadeToTrack(LOBBY_BGM_URL, 'LOBBY', true);
}

export function stopLobbyMusic(): void {
  if (activeBgmMode === 'LOBBY') {
    activeBgmMode = 'NONE';
    activeBgmAudio = null;
  }
  fadeOutAndStop(lobbyBgmAudio, BGM_FADE_OUT_MS);
}

export function startBattleMusic(): void {
  if (!isMediaAvailable()) return;
  const idx = pickRandomIndex(NORMAL_BGM_URLS.length, lastNormalIdx);
  lastNormalIdx = idx;
  const url = NORMAL_BGM_URLS[idx];
  const preloaded = getOrCreateBgmAudio(url);
  crossfadeToTrack(
    url,
    'NORMAL',
    false,
    () => {
      if (activeBgmMode === 'NORMAL') {
        startBattleMusic();
      }
    },
    preloaded
  );
}

export function playFinalTurnMusic(clan?: string): void {
  if (!isMediaAvailable()) return;
  const normalizedClan = clan?.trim().toLowerCase() ?? '';
  let idx: number;
  if (normalizedClan === 'kagero' || normalizedClan === 'narukami') {
    idx = 0; // final_turn_1.wav (Kai's theme)
  } else if (normalizedClan === 'shadow paladin') {
    idx = 1; // final_turn_2.wav
  } else {
    idx = pickRandomIndex(FINAL_TURN_BGM_URLS.length, lastFinalTurnIdx);
  }
  lastFinalTurnIdx = idx;
  const url = FINAL_TURN_BGM_URLS[idx];
  const preloaded = getOrCreateBgmAudio(url);
  crossfadeToTrack(
    url,
    'FINAL_TURN',
    false,
    () => {
      if (activeBgmMode === 'FINAL_TURN') {
        playFinalTurnMusic(clan);
      }
    },
    preloaded
  );
}

export function returnToNormalBattleMusic(): void {
  if (activeBgmMode !== 'FINAL_TURN') return;
  startBattleMusic();
}

export function stopBattleMusic(): void {
  if (activeBgmMode === 'NORMAL' || activeBgmMode === 'FINAL_TURN') {
    const prev = activeBgmAudio;
    activeBgmMode = 'NONE';
    activeBgmAudio = null;
    fadeOutAndStop(prev, BGM_FADE_OUT_MS);
  }
}
