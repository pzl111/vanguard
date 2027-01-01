interface FullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

interface FullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  webkitFullscreenEnabled?: boolean;
}

interface StandaloneNavigator extends Navigator {
  standalone?: boolean;
}

export function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/iP(hone|ad|od)/i.test(ua)) return true;
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
}

export function isStandaloneDisplayMode(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as StandaloneNavigator;
  if (nav.standalone === true) return true;
  try {
    return Boolean(
      window.matchMedia?.('(display-mode: fullscreen)').matches ||
        window.matchMedia?.('(display-mode: standalone)').matches
    );
  } catch {
    return false;
  }
}

export function isFullscreenSupported(): boolean {
  const doc = document as FullscreenDocument;
  const el = document.documentElement as FullscreenElement;
  if (typeof el.requestFullscreen === 'function') {
    return doc.fullscreenEnabled !== false || doc.webkitFullscreenEnabled === true;
  }
  if (typeof el.webkitRequestFullscreen === 'function') {
    return doc.webkitFullscreenEnabled !== false;
  }
  return false;
}

export function isFullscreen(): boolean {
  const doc = document as FullscreenDocument;
  return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
}

function waitForWebkitFullscreenResult(timeoutMs = 180): Promise<boolean> {
  if (isFullscreen()) return Promise.resolve(true);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
      document.removeEventListener('fullscreenerror', onError);
      document.removeEventListener('webkitfullscreenerror', onError);
      window.clearTimeout(timer);
      resolve(ok);
    };
    const onChange = () => finish(isFullscreen());
    const onError = () => finish(false);
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    document.addEventListener('fullscreenerror', onError);
    document.addEventListener('webkitfullscreenerror', onError);
    const timer = window.setTimeout(() => finish(isFullscreen()), timeoutMs);
  });
}

async function tryWebkitRequestFullscreen(el: FullscreenElement): Promise<boolean> {
  if (typeof el.webkitRequestFullscreen !== 'function') return false;
  try {
    const res = el.webkitRequestFullscreen();
    if (res && typeof (res as Promise<void>).then === 'function') {
      await res;
      return true;
    }
    return await waitForWebkitFullscreenResult();
  } catch {
    return false;
  }
}

export async function requestAppFullscreen(): Promise<boolean> {
  if (isFullscreen()) return true;
  const el = document.documentElement as FullscreenElement;

  // On iOS / iPadOS Safari, avoid passing navigationUI options first so we
  // don't burn the transient user gesture if WebKit rejects the options bag.
  if (isIOSDevice()) {
    if (typeof el.requestFullscreen === 'function') {
      try {
        await el.requestFullscreen();
        return true;
      } catch {
        // Fall through to webkitRequestFullscreen
      }
    }
    return tryWebkitRequestFullscreen(el);
  }

  if (typeof el.requestFullscreen === 'function') {
    try {
      await el.requestFullscreen({ navigationUI: 'hide' });
      return true;
    } catch {
      try {
        await el.requestFullscreen();
        return true;
      } catch {
        // Fall through to webkitRequestFullscreen
      }
    }
  }

  return tryWebkitRequestFullscreen(el);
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
 * Arms gesture listeners to enter fullscreen on the next valid user gesture
 * (click / touchend / keydown). Once fullscreen has been entered once, all
 * auto-trigger listeners are removed so manually exiting fullscreen is respected.
 */
let autoFullscreenCleanup: (() => void) | null = null;

export function initAutoFullscreen(): void {
  if (!isFullscreenSupported() || isStandaloneDisplayMode() || isFullscreen()) return;
  if (autoFullscreenCleanup) return;

  let enteredOnce = false;
  let inFlight = false;

  const cleanup = () => {
    window.removeEventListener('touchend', onFirstGesture, true);
    window.removeEventListener('click', onFirstGesture, true);
    window.removeEventListener('keydown', onFirstGesture, true);
    document.removeEventListener('fullscreenchange', onFsChange);
    document.removeEventListener('webkitfullscreenchange', onFsChange);
    if (autoFullscreenCleanup === cleanup) {
      autoFullscreenCleanup = null;
    }
  };

  const onFsChange = () => {
    if (isFullscreen()) {
      enteredOnce = true;
      cleanup();
    }
  };

  const onFirstGesture = () => {
    if (enteredOnce || isFullscreen()) {
      enteredOnce = true;
      cleanup();
      return;
    }
    if (inFlight) return;
    inFlight = true;
    void requestAppFullscreen()
      .then((ok) => {
        if (ok || isFullscreen()) {
          enteredOnce = true;
          cleanup();
        }
      })
      .finally(() => {
        inFlight = false;
      });
  };

  autoFullscreenCleanup = cleanup;
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);
  window.addEventListener('touchend', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('click', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
}
