import './styles.css';
import { MinimalVanguardApp } from './ui/app.ts';
import { initAutoFullscreen } from './ui/fullscreen.ts';
import { initAudioUnlock } from './ui/sound.ts';

initAutoFullscreen();
initAudioUnlock();

const root = document.getElementById('app');
if (root) {
  new MinimalVanguardApp(root);
}
