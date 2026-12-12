import { createApp } from 'vue';
import App from './App.vue';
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

/** Directive d'apparition au scroll via IntersectionObserver. */
const revealDirective = {
  mounted(el: HTMLElement, binding: { value?: number }) {
    el.classList.add('reveal');
    if (binding.value !== undefined) {
      el.style.setProperty('--reveal-delay', `${binding.value}ms`);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
  },
};

/**
 * Directive de scrollspy : marque l'élément actif quand la section ciblée
 * (sélecteur passé en valeur, ex. v-spy="'#fonctionnalites'") occupe le viewport.
 * Pose la classe `spy-active` sur l'élément observé.
 */
const spyDirective = {
  mounted(el: HTMLElement, binding: { value?: string }) {
    const selector = binding.value;
    if (!selector) return;
    const target = document.querySelector(selector);
    if (!target) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('spy-active');
          } else {
            el.classList.remove('spy-active');
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    observer.observe(target);
  },
};

createApp(App).directive('reveal', revealDirective).directive('spy', spyDirective).mount('#app');
