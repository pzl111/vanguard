import './styles.css';
import { MinimalVanguardApp } from './ui/app.ts';
import { initAudioUnlock } from './ui/sound.ts';

initAudioUnlock();

const root = document.getElementById('app');
if (root) {
  new MinimalVanguardApp(root);
}
