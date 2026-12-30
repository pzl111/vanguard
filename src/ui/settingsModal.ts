import {
  getMusicVolume,
  getSfxVolume,
  playMenuClickSound,
  setMusicVolume,
  setSfxVolume,
} from './sound.ts';

let activeBackdrop: HTMLElement | null = null;

export function openAudioSettingsModal(container: HTMLElement = document.body): void {
  if (activeBackdrop) {
    activeBackdrop.remove();
    activeBackdrop = null;
  }

  const backdrop = document.createElement('div');
  backdrop.className = 'vg-settings-backdrop';

  const close = () => {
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
