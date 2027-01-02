import { homeHref, startRouter } from './composables/useRoute';
import { mountSite } from './createSite';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import './style.css';

const root = document.getElementById('app');

if (startRouter()) {
  if (root) mountSite(root);
} else {
  // En développement seulement : en ligne, la racine et la page 404 sont des fichiers à part.
  window.location.replace(homeHref());
}
