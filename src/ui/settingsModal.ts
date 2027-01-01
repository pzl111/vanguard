import { fitButtonsIn } from './fitButtons.ts';
import {
  isFullscreen,
  isFullscreenSupported,
  isIOSDevice,
  isStandaloneDisplayMode,
  toggleAppFullscreen,
} from './fullscreen.ts';
import {
  getMusicVolume,
  getSfxVolume,
  isMusicMuted,
  isSfxMuted,
  playMenuClickSound,
  setMusicMuted,
  setMusicVolume,
  setSfxMuted,
  setSfxVolume,
} from './sound.ts';

const SPEAKER_ON_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.22"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const SPEAKER_OFF_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

let activeBackdrop: HTMLElement | null = null;
let activeCleanup: (() => void) | null = null;

export function openAudioSettingsModal(container: HTMLElement = document.body): void {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
  if (activeBackdrop) {
    activeBackdrop.remove();
    activeBackdrop = null;
  }

  const backdrop = document.createElement('div');
  backdrop.className = 'vg-settings-backdrop';

  let cleanupListeners: (() => void) | null = null;

  const close = () => {
    if (activeCleanup === cleanupListeners) activeCleanup = null;
    cleanupListeners?.();
    cleanupListeners = null;
    backdrop.remove();
    if (activeBackdrop === backdrop) activeBackdrop = null;
  };

  backdrop.onclick = (e) => {
    if (e.target === backdrop) {
      playMenuClickSound();
      close();
    }
  };

  const modal = document.createElement('div');
  modal.className = 'vg-settings-modal';
  modal.onclick = (e) => e.stopPropagation();

  const header = document.createElement('div');
  header.className = 'vg-settings-header';
  header.innerHTML = `<div class="vg-settings-title">Settings</div>`;

  const closeX = document.createElement('button');
  closeX.type = 'button';
  closeX.className = 'vg-settings-close';
  closeX.setAttribute('aria-label', 'Close settings');
  closeX.textContent = '✕';
  closeX.onclick = () => {
    playMenuClickSound();
    close();
  };
  header.appendChild(closeX);

  const body = document.createElement('div');
  body.className = 'vg-settings-body';

  const makeSliderRow = (opts: {
    label: string;
    initialVal: number;
    initialMuted: boolean;
    defaultUnmuteVal: number;
    onVolumeInput: (val: number) => void;
    onMuteChange: (muted: boolean) => void;
    onCommit?: () => void;
  }) => {
    const row = document.createElement('div');
    row.className = 'vg-setting-row';

    let currentPct = Math.round(opts.initialVal * 100);
    let muted = opts.initialMuted || currentPct === 0;

    const top = document.createElement('div');
    top.className = 'vg-setting-top';

    const nameEl = document.createElement('span');
    nameEl.className = 'vg-setting-label';
    nameEl.textContent = opts.label;

    const pctEl = document.createElement('span');
    pctEl.className = 'vg-setting-value';

    top.append(nameEl, pctEl);

    const controlRow = document.createElement('div');
    controlRow.className = 'vg-setting-control';

    const muteBtn = document.createElement('button');
    muteBtn.type = 'button';
    muteBtn.className = 'vg-mute-btn';

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = '100';
    slider.step = '1';
    slider.className = 'vg-slider';
    slider.setAttribute('aria-label', opts.label);

    const syncUi = () => {
      const displayPct = muted ? 0 : currentPct;
      slider.value = String(displayPct);
      slider.style.setProperty('--slider-pct', `${displayPct}%`);
      slider.classList.toggle('is-muted', muted);
      pctEl.textContent = muted ? 'Muted' : `${currentPct}%`;
      pctEl.classList.toggle('is-muted', muted);
      muteBtn.innerHTML = muted ? SPEAKER_OFF_SVG : SPEAKER_ON_SVG;
      muteBtn.classList.toggle('is-muted', muted);
      muteBtn.setAttribute('aria-pressed', String(muted));
      muteBtn.setAttribute('aria-label', muted ? `Unmute ${opts.label}` : `Mute ${opts.label}`);
      muteBtn.title = muted ? `Unmute ${opts.label}` : `Mute ${opts.label}`;
    };

    syncUi();

    muteBtn.onclick = () => {
      if (muted) {
        muted = false;
        if (currentPct === 0) {
          currentPct = Math.round(opts.defaultUnmuteVal * 100);
          opts.onVolumeInput(currentPct / 100);
        }
        opts.onMuteChange(false);
        syncUi();
        playMenuClickSound();
      } else {
        playMenuClickSound();
        muted = true;
        opts.onMuteChange(true);
        syncUi();
      }
    };

    slider.oninput = () => {
      const pct = Number(slider.value);
      currentPct = pct;
      if (pct === 0) {
        muted = true;
        opts.onVolumeInput(0);
        opts.onMuteChange(true);
      } else {
        if (muted) {
          muted = false;
          opts.onMuteChange(false);
        }
        opts.onVolumeInput(pct / 100);
      }
      syncUi();
    };
    if (opts.onCommit) {
      slider.onchange = () => {
        if (!muted && currentPct > 0) opts.onCommit?.();
      };
    }

    controlRow.append(muteBtn, slider);
    row.append(top, controlRow);
    return row;
  };

  body.append(
    makeSliderRow({
      label: 'Music Volume',
      initialVal: getMusicVolume(),
      initialMuted: isMusicMuted(),
      defaultUnmuteVal: 0.7,
      onVolumeInput: (v) => setMusicVolume(v),
      onMuteChange: (m) => setMusicMuted(m),
    }),
    makeSliderRow({
      label: 'Sound Effects',
      initialVal: getSfxVolume(),
      initialMuted: isSfxMuted(),
      defaultUnmuteVal: 0.5,
      onVolumeInput: (v) => setSfxVolume(v),
      onMuteChange: (m) => setSfxMuted(m),
      onCommit: () => playMenuClickSound(),
    })
  );

  const fsBlock = document.createElement('div');
  fsBlock.className = 'vg-setting-row vg-setting-row-display';

  const fsRow = document.createElement('div');
  fsRow.className = 'vg-setting-row-action';

  const label = document.createElement('span');
  label.className = 'vg-setting-label';
  label.textContent = 'Display';

  const fsBtn = document.createElement('button');
  fsBtn.type = 'button';
  fsBtn.className = 'vg-setting-action-btn';

  const fsHint = document.createElement('div');
  fsHint.className = 'vg-setting-hint';
  fsHint.hidden = true;

  const canUseFsApi = isFullscreenSupported();
  const isStandalone = isStandaloneDisplayMode();
  const isIOS = isIOSDevice();

  const showFallbackHint = () => {
    if (isStandalone) {
      fsHint.textContent = 'Already running in fullscreen app mode.';
    } else if (isIOS) {
      fsHint.textContent =
        'iOS browsers restrict automatic fullscreen. Tap Share → Add to Home Screen for true fullscreen, or tap aA / ▤ → Hide Toolbar.';
    } else {
      fsHint.textContent = 'Fullscreen is blocked or unavailable in this browser.';
    }
    fsHint.hidden = false;
  };

  const syncFsBtn = () => {
    const active = isFullscreen() || (isStandalone && !canUseFsApi);
    if (isStandalone && !canUseFsApi) {
      fsBtn.textContent = '⛶ Fullscreen Active';
      fsBtn.disabled = true;
    } else {
      fsBtn.textContent = active ? '⛶ Exit Fullscreen' : '⛶ Fullscreen';
      fsBtn.disabled = false;
    }
    fsBtn.classList.toggle('is-active', active);
    fsBtn.setAttribute('aria-pressed', String(active));
  };
  syncFsBtn();

  if (!canUseFsApi && !isStandalone && isIOS) {
    showFallbackHint();
  }

  fsBtn.onclick = () => {
    if (canUseFsApi) {
      // Request fullscreen synchronously inside the click handler before playing audio
      // so Safari/iOS WebKit preserves transient user activation.
      const wasActive = isFullscreen();
      const fsPromise = toggleAppFullscreen();
      playMenuClickSound();
      void fsPromise
        .then((entered) => {
          if (!wasActive && !entered && !isFullscreen()) {
            showFallbackHint();
          } else {
            fsHint.hidden = true;
          }
        })
        .finally(() => {
          syncFsBtn();
        });
    } else {
      playMenuClickSound();
      window.scrollTo?.(0, 1);
      showFallbackHint();
    }
  };

  if (canUseFsApi) {
    const onFsChange = () => {
      if (isFullscreen()) fsHint.hidden = true;
      syncFsBtn();
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    cleanupListeners = () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
    activeCleanup = cleanupListeners;
  }

  fsRow.append(label, fsBtn);
  fsBlock.append(fsRow, fsHint);
  body.append(fsBlock);

  const footer = document.createElement('div');
  footer.className = 'vg-settings-footer';
  const doneBtn = document.createElement('button');
  doneBtn.type = 'button';
  doneBtn.className = 'vg-btn cyan';
  doneBtn.textContent = 'Done';
  doneBtn.onclick = () => {
    playMenuClickSound();
    close();
  };
  footer.appendChild(doneBtn);

  modal.append(header, body, footer);
  backdrop.appendChild(modal);
  container.appendChild(backdrop);
  activeBackdrop = backdrop;
  fitButtonsIn(modal);
}
