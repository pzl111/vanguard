const CALL_SOUND_URLS = ['sounds/call_fast.mp3', 'sounds/summon_fast.mp3'] as const;
const CARD_MOVE_SOUND_URLS = [
  'sounds/cardmove1.mp3',
  'sounds/cardmove2.mp3',
  'sounds/cardmove3.mp3',
] as const;
const CARD_ROTATE_SOUND_URL = 'sounds/rotatecard.mp3';
const TRIGGER_SOUND_URL = 'sounds/trigger.mp3';
const MENU_CLICK_SOUND_URL = 'sounds/menu_click.wav';
const ATTACK_SOUND_URLS = [
  'sounds/attack/attack1.wav',
  'sounds/attack/attack2.wav',
  'sounds/attack/attack3.wav',
] as const;

const ALL_SOUND_URLS = [
  ...CALL_SOUND_URLS,
  ...CARD_MOVE_SOUND_URLS,
  CARD_ROTATE_SOUND_URL,
  TRIGGER_SOUND_URL,
  MENU_CLICK_SOUND_URL,
  ...ATTACK_SOUND_URLS,
];

let lastAttackSoundIdx = -1;

let audioCtx: AudioContext | null = null;
const decodedBuffers = new Map<string, AudioBuffer>();
const loadingPromises = new Map<string, Promise<AudioBuffer | null>>();
let lastMoveSoundTime = 0;
let lastRotateSoundTime = 0;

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

function preloadBuffer(url: string): Promise<AudioBuffer | null> {
  const existing = decodedBuffers.get(url);
  if (existing) return Promise.resolve(existing);
  const inFlight = loadingPromises.get(url);
  if (inFlight) return inFlight;

  const ctx = getAudioContext();
  if (!ctx || typeof fetch === 'undefined') return Promise.resolve(null);

  const promise = (async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const arr = await res.arrayBuffer();
      const buf = await ctx.decodeAudioData(arr);
      decodedBuffers.set(url, buf);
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
    for (const url of ALL_SOUND_URLS) {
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

function playSoundUrl(url: string, volume = 1.0): void {
  const ctx = getAudioContext();
  if (ctx) {
    const playNow = (buf: AudioBuffer | null) => {
      if (!buf || !audioCtx) return;
      if (audioCtx.state === 'suspended') {
        void audioCtx
          .resume()
          .then(() => {
            if (audioCtx) startBuffer(audioCtx, buf, volume);
          })
          .catch(() => {});
      } else {
        startBuffer(audioCtx, buf, volume);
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
    audio.volume = Math.min(1, volume);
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
  playSoundUrl(CALL_SOUND_URLS[0], 0.85);
  if (includeSummon) {
    playSoundUrl(CALL_SOUND_URLS[1], 0.85);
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
  playSoundUrl(CARD_MOVE_SOUND_URLS[idx], 1.5);
}

/**
 * Plays cardrotate.mp3 when a unit on the field rotates (rests to attack/boost or stands).
 * Lightly throttled (60ms) so Stand Phase standing multiple units sounds crisp.
 */
export function playCardRotateSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastRotateSoundTime < 60) return;
  lastRotateSoundTime = now;
  playSoundUrl(CARD_ROTATE_SOUND_URL, 1.15);
}

/**
 * Plays trigger.mp3 at the exact moment a Drive Check / Damage Check Trigger bursts open.
 */
export function playTriggerSound(): void {
  playSoundUrl(TRIGGER_SOUND_URL, 1.0);
}

/**
 * Plays a random attack SFX (attack1/2/3.wav, no 2 consecutive) when a unit declares an attack.
 */
export function playAttackSound(): void {
  const idx = pickRandomIndex(ATTACK_SOUND_URLS.length, lastAttackSoundIdx);
  lastAttackSoundIdx = idx;
  playSoundUrl(ATTACK_SOUND_URLS[idx], 0.95);
}

/**
 * Plays menu_click.wav for menu / lobby / deck builder UI button clicks.
 */
export function playMenuClickSound(): void {
  playSoundUrl(MENU_CLICK_SOUND_URL, 0.38);
}

const LOBBY_BGM_URL = 'sounds/lobby_bgm.wav';
const NORMAL_BGM_URLS = [
  'sounds/bgm/normal/normal_1.wav',
  'sounds/bgm/normal/normal_2.wav',
  'sounds/bgm/normal/normal_3.wav',
  'sounds/bgm/normal/normal_4.wav',
] as const;
const FINAL_TURN_BGM_URLS = [
  'sounds/bgm/final_turn/final_turn_1.wav',
  'sounds/bgm/final_turn/final_turn_2.wav',
] as const;

const BGM_TARGET_VOLUME = 0.22;
const BGM_FADE_IN_MS = 750;
const BGM_FADE_OUT_MS = 650;

type BgmMode = 'NONE' | 'LOBBY' | 'NORMAL' | 'FINAL_TURN';

let lobbyBgmAudio: HTMLAudioElement | null = null;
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
    lobbyBgmAudio = new Audio(LOBBY_BGM_URL);
    lobbyBgmAudio.loop = true;
    lobbyBgmAudio.preload = 'auto';
    lobbyBgmAudio.volume = 0;
  }
  return lobbyBgmAudio;
}

function crossfadeToTrack(
  url: string,
  mode: BgmMode,
  loop: boolean,
  onEnded?: () => void
): void {
  if (!isMediaAvailable()) return;

  const previous = activeBgmAudio;
  activeBgmMode = mode;

  if (previous && previous !== lobbyBgmAudio) {
    fadeOutAndStop(previous, BGM_FADE_OUT_MS);
  } else if (previous === lobbyBgmAudio && mode !== 'LOBBY') {
    fadeOutAndStop(lobbyBgmAudio, BGM_FADE_OUT_MS);
  }

  const nextAudio = mode === 'LOBBY' ? ensureLobbyBgm() : new Audio(url);
  if (!nextAudio) return;

  nextAudio.loop = loop;
  nextAudio.preload = 'auto';
  nextAudio.onended = onEnded ?? null;
  activeBgmAudio = nextAudio;

  try {
    cancelFade(nextAudio);
    if (nextAudio.paused) {
      nextAudio.currentTime = 0;
      nextAudio.volume = 0;
      const p = nextAudio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    fadeAudioTo(nextAudio, BGM_TARGET_VOLUME, BGM_FADE_IN_MS);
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
  crossfadeToTrack(NORMAL_BGM_URLS[idx], 'NORMAL', false, () => {
    if (activeBgmMode === 'NORMAL') {
      startBattleMusic();
    }
  });
}

export function playFinalTurnMusic(): void {
  if (!isMediaAvailable()) return;
  const idx = pickRandomIndex(FINAL_TURN_BGM_URLS.length, lastFinalTurnIdx);
  lastFinalTurnIdx = idx;
  crossfadeToTrack(FINAL_TURN_BGM_URLS[idx], 'FINAL_TURN', false, () => {
    if (activeBgmMode === 'FINAL_TURN') {
      playFinalTurnMusic();
    }
  });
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
