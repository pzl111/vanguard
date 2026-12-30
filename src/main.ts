import './styles.css';
import { MinimalVanguardApp } from './ui/app.ts';
import { initAudioUnlock } from './ui/sound.ts';

initAudioUnlock();

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  window.addEventListener(
    'pointerdown',
    (ev) => {
      const fx = document.createElement('span');
      fx.className = 'click-rune-fx';
      fx.setAttribute('aria-hidden', 'true');
      fx.style.left = `${ev.clientX}px`;
      fx.style.top = `${ev.clientY}px`;
      document.body.appendChild(fx);
      const cleanup = () => fx.remove();
      fx.addEventListener('animationend', cleanup, { once: true });
      window.setTimeout(cleanup, 460);
    },
    true
  );
}

const root = document.getElementById('app');
if (root) {
  new MinimalVanguardApp(root);
}
