/**
 * Auto-fits UI button labels so they stay large when space allows and scale down
 * (or cleanly wrap as a last resort) instead of truncating with an ellipsis.
 */

const BUTTON_GROUP_SPECS: Array<{ container: string; button: string; minSize?: number }> = [
  { container: '.action-dock', button: '.vg-btn', minSize: 11 },
  { container: '.ability-cutin-actions', button: '.vg-btn', minSize: 11 },
  { container: '.picker-footer', button: '.vg-btn', minSize: 11 },
  { container: '.modal-actions', button: '.vg-btn', minSize: 11 },
  { container: '.vg-settings-footer', button: '.vg-btn', minSize: 11 },
  { container: '.field-card-menu', button: '.field-menu-btn', minSize: 10.5 },
  { container: '.mobile-drawer', button: '.mobile-drawer-btn', minSize: 11 },
  { container: '.db-lobby-player-actions', button: '.db-btn', minSize: 10 },
  { container: '.db-lobby-right-btns', button: '.db-btn', minSize: 10.5 },
  { container: '.db-lobby-footer', button: '.db-btn', minSize: 10.5 },
  { container: '.db-header', button: '.db-btn', minSize: 10.5 },
];

const STANDALONE_BUTTON_SELECTOR =
  '.vg-btn, .db-btn, .field-menu-btn, .mobile-drawer-btn, .vg-setting-action-btn';

function isButtonOverflowing(btn: HTMLButtonElement): boolean {
  if (btn.scrollWidth > btn.clientWidth + 1) return true;
  const style = getComputedStyle(btn);
  const padL = parseFloat(style.paddingLeft) || 0;
  const padR = parseFloat(style.paddingRight) || 0;
  const available = btn.clientWidth - padL - padR;
  if (available <= 0) return false;
  if (typeof document.createRange === 'function') {
    const range = document.createRange();
    range.selectNodeContents(btn);
    const rect = range.getBoundingClientRect();
    if (rect.width > available + 1) return true;
  }
  return false;
}

function fitButtonGroup(buttons: HTMLButtonElement[], minUniformSize = 10.5): void {
  const visible = buttons.filter((b) => b.clientWidth > 0);
  if (visible.length === 0) return;

  // Reset prior inline adjustments so we always start from the CSS base size
  for (const b of visible) {
    b.classList.remove('is-wrapped');
    b.style.fontSize = '';
    b.style.letterSpacing = '';
    b.style.paddingLeft = '';
    b.style.paddingRight = '';
  }

  const baseSize = parseFloat(getComputedStyle(visible[0]).fontSize) || 15;
  let size = baseSize;

  // Step down uniformly across sibling buttons only while at least one overflows
  while (size > minUniformSize && visible.some((b) => isButtonOverflowing(b))) {
    size = Math.max(minUniformSize, size - 0.5);
    for (const b of visible) {
      b.style.fontSize = `${size}px`;
      if (size <= 12.5) {
        b.style.letterSpacing = '0.015em';
        b.style.paddingLeft = '6px';
        b.style.paddingRight = '6px';
      } else if (size <= 14.5) {
        b.style.letterSpacing = '0.03em';
        b.style.paddingLeft = '8px';
        b.style.paddingRight = '8px';
      }
    }
  }

  // Fallback: if an unusually long label still overflows at minUniformSize, wrap cleanly to 2 lines
  for (const b of visible) {
    if (isButtonOverflowing(b)) {
      b.classList.add('is-wrapped');
      b.style.fontSize = `${minUniformSize}px`;
      b.style.letterSpacing = '0.015em';
      b.style.paddingLeft = '6px';
      b.style.paddingRight = '6px';
    }
  }
}

export function fitButtonsIn(root: ParentNode | null | undefined): void {
  if (!root) return;
  const handled = new Set<HTMLButtonElement>();

  for (const spec of BUTTON_GROUP_SPECS) {
    const containers = root.querySelectorAll<HTMLElement>(spec.container);
    for (const container of containers) {
      const btns = Array.from(container.querySelectorAll<HTMLButtonElement>(spec.button)).filter(
        (b) => !handled.has(b)
      );
      if (btns.length === 0) continue;
      fitButtonGroup(btns, spec.minSize ?? 10.5);
      for (const b of btns) handled.add(b);
    }
  }

  // Fit any remaining standalone UI buttons individually
  const standalone = root.querySelectorAll<HTMLButtonElement>(STANDALONE_BUTTON_SELECTOR);
  for (const btn of standalone) {
    if (handled.has(btn)) continue;
    fitButtonGroup([btn], 10.5);
    handled.add(btn);
  }
}
