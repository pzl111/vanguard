interface FullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

interface FullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  webkitFullscreenEnabled?: boolean;
}

export function isFullscreenSupported(): boolean {
  const doc = document as FullscreenDocument;
  const el = document.documentElement as FullscreenElement;
  return Boolean(
    doc.fullscreenEnabled ||
      doc.webkitFullscreenEnabled ||
      el.requestFullscreen ||
      el.webkitRequestFullscreen
  );
}

export function isFullscreen(): boolean {
  const doc = document as FullscreenDocument;
  return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
}

export async function requestAppFullscreen(): Promise<boolean> {
  if (isFullscreen()) return true;
  const el = document.documentElement as FullscreenElement;
  try {
    if (el.requestFullscreen) {
      await el.requestFullscreen({ navigationUI: 'hide' });
      return true;
    }
    if (el.webkitRequestFullscreen) {
      await el.webkitRequestFullscreen();
      return true;
    }
  } catch {
    // Fallback without options in case navigationUI isn't supported
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
        return true;
      }
    } catch {
      return false;
    }
  }
  return false;
}

export async function exitAppFullscreen(): Promise<void> {
  const doc = document as FullscreenDocument;
  try {
    if (doc.exitFullscreen) {
      await doc.exitFullscreen();
    } else if (doc.webkitExitFullscreen) {
      await doc.webkitExitFullscreen();
    }
  } catch {
    // Ignore errors when already exited
  }
}

export async function toggleAppFullscreen(): Promise<boolean> {
  if (isFullscreen()) {
    await exitAppFullscreen();
    return false;
  }
  return requestAppFullscreen();
}

/**
 * Attempts to enter fullscreen immediately on load, and falls back to entering
 * fullscreen on the very first user gesture (required by mobile & desktop browsers).
 * Once fullscreen has been entered, the auto-trigger listeners are removed so
 * manually exiting fullscreen is respected.
 */
export function initAutoFullscreen(): void {
  if (!isFullscreenSupported()) return;

  let enteredOnce = false;

  const cleanup = () => {
    window.removeEventListener('pointerdown', onFirstGesture, true);
    window.removeEventListener('touchstart', onFirstGesture, true);
    window.removeEventListener('click', onFirstGesture, true);
    window.removeEventListener('keydown', onFirstGesture, true);
  };

  const tryEnter = () => {
    if (enteredOnce || isFullscreen()) {
      enteredOnce = true;
      cleanup();
      return;
    }
    void requestAppFullscreen().then((ok) => {
      if (ok || isFullscreen()) {
        enteredOnce = true;
        cleanup();
      }
    });
  };

  const onFirstGesture = () => {
    tryEnter();
  };

  // Try immediately on load (succeeds in standalone/kiosk contexts)
  tryEnter();

  // Browsers typically require a user gesture to enter fullscreen
  if (!enteredOnce) {
    window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true });
    window.addEventListener('click', onFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
  }
}
