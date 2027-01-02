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

/**
 * Fits the mobile/deck-builder spotlight card inspector to the viewport:
 * - If the skill text overflows the viewport, shrinks the card up to 30% (scale >= 0.70).
 * - If the text still overflows after the 30% shrink, constrains the text container so it
 *   scrolls smoothly downwards (with scrollbar hidden via CSS).
 */
export function fitSpotlightInspector(
  stackEl: HTMLElement,
  cardEl: HTMLElement,
  skillsEl: HTMLElement
): void {
  if (typeof window === 'undefined') return;
  const availH = window.innerHeight - 36;
  if (availH <= 0) return;

  cardEl.style.width = '';
  skillsEl.style.maxHeight = 'none';

  const cardRect = cardEl.getBoundingClientRect();
  const stackRect = stackEl.getBoundingClientRect();
  if (cardRect.width <= 0 || cardRect.height <= 0 || stackRect.height <= 0) {
    skillsEl.style.maxHeight = '';
    return;
  }

  const overflow = stackRect.height - availH;
  if (overflow <= 0) return;

  // Shrink the card by just enough to eliminate overflow, capped at 30% smaller (0.70x)
  const maxShrinkH = cardRect.height * 0.3;
  const shrinkH = Math.min(overflow, maxShrinkH);
  const scale = Math.max(0.7, (cardRect.height - shrinkH) / cardRect.height);
  cardEl.style.width = `${Math.round(cardRect.width * scale)}px`;

  // If text still overflows even at 30% smaller card size, cap skills height so it scrolls down
  const remaining = stackEl.getBoundingClientRect().height - availH;
  if (remaining > 0) {
    const allowedSkillsH = Math.max(100, Math.floor(skillsEl.scrollHeight - remaining));
    skillsEl.style.maxHeight = `${allowedSkillsH}px`;
  }
}
