import { isFullscreen, isFullscreenSupported, toggleAppFullscreen } from './fullscreen.ts';
import {
  getMusicVolume,
  getSfxVolume,
  playMenuClickSound,
  setMusicVolume,
  setSfxVolume,
} from './sound.ts';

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

  const makeSliderRow = (
    label: string,
    initialVal: number,
    onInput: (val: number) => void,
    onCommit?: () => void
  ) => {
    const row = document.createElement('div');
    row.className = 'vg-setting-row';

    const top = document.createElement('div');
    top.className = 'vg-setting-top';

    const nameEl = document.createElement('span');
    nameEl.className = 'vg-setting-label';
    nameEl.textContent = label;

    const pctEl = document.createElement('span');
    pctEl.className = 'vg-setting-value';
    pctEl.textContent = `${Math.round(initialVal * 100)}%`;

    top.append(nameEl, pctEl);

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = '100';
    slider.step = '1';
    slider.value = String(Math.round(initialVal * 100));
    slider.className = 'vg-slider';
    slider.setAttribute('aria-label', label);

    const updateFill = (pct: number) => {
      slider.style.setProperty('--slider-pct', `${pct}%`);
    };
    updateFill(Math.round(initialVal * 100));

    slider.oninput = () => {
      const pct = Number(slider.value);
      pctEl.textContent = `${pct}%`;
      updateFill(pct);
      onInput(pct / 100);
    };
    if (onCommit) {
      slider.onchange = () => onCommit();
    }

    row.append(top, slider);
    return row;
  };

  body.append(
    makeSliderRow('Music Volume', getMusicVolume(), (v) => setMusicVolume(v)),
    makeSliderRow(
      'Sound Effects',
      getSfxVolume(),
      (v) => setSfxVolume(v),
      () => playMenuClickSound()
    )
  );

  if (isFullscreenSupported()) {
    const fsRow = document.createElement('div');
    fsRow.className = 'vg-setting-row vg-setting-row-action';

    const label = document.createElement('span');
    label.className = 'vg-setting-label';
    label.textContent = 'Display';

    const fsBtn = document.createElement('button');
    fsBtn.type = 'button';
    fsBtn.className = 'vg-setting-action-btn';

    const syncFsBtn = () => {
      const active = isFullscreen();
      fsBtn.textContent = active ? '⛶ Exit Fullscreen' : '⛶ Fullscreen';
      fsBtn.classList.toggle('is-active', active);
      fsBtn.setAttribute('aria-pressed', String(active));
    };
    syncFsBtn();

    fsBtn.onclick = () => {
      playMenuClickSound();
      void toggleAppFullscreen().finally(() => {
        syncFsBtn();
      });
    };

    const onFsChange = () => syncFsBtn();
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    cleanupListeners = () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
    activeCleanup = cleanupListeners;

    fsRow.append(label, fsBtn);
    body.append(fsRow);
  }

  const footer = document.createElement('div');
  footer.className = 'vg-settings-footer';
  const doneBtn = document.createElement('button');
  doneBtn.type = 'button';
  doneBtn.className = 'vg-btn gold';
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
}
