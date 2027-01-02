import { createApp, createSSRApp, type App as VueApp } from 'vue';
import App from './App.vue';

/** Vrai pendant la reprise du HTML publié par Vue. */
let hydrating = false;

/** Directive d'apparition au scroll via IntersectionObserver. */
const revealDirective = {
  mounted(el: HTMLElement, binding: { value?: number }) {
    // Déjà lisible dans le HTML publié : ne pas le faire disparaître puis réapparaître.
    if (hydrating && el.getBoundingClientRect().top < window.innerHeight) return;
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

/**
 * Directive spotlight : suit le curseur sur une carte `.spotlight-card`
 * en mettant à jour les variables CSS `--mx` et `--my`.
 */
const spotlightHandlers = new WeakMap<HTMLElement, (e: PointerEvent) => void>();

const spotlightDirective = {
  mounted(el: HTMLElement) {
    const handler = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    spotlightHandlers.set(el, handler);
    el.addEventListener('pointermove', handler, { passive: true });
  },
  unmounted(el: HTMLElement) {
    const handler = spotlightHandlers.get(el);
    if (handler) {
      el.removeEventListener('pointermove', handler);
      spotlightHandlers.delete(el);
    }
  },
};

/** Le site, à rendre en HTML au build ou à reprendre dans le navigateur. */
export function createSite(prerendered = true): VueApp {
  return (prerendered ? createSSRApp(App) : createApp(App))
    .directive('reveal', revealDirective)
    .directive('spy', spyDirective)
    .directive('spotlight', spotlightDirective);
}

export function mountSite(root: HTMLElement): void {
  const prerendered = root.childElementCount > 0;
  hydrating = prerendered;
  createSite(prerendered).mount(root);
  hydrating = false;
}
