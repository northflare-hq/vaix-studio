import { ref, watch } from 'vue';
import { messages } from '../i18n/messages';

/** Langues supportées par le site vitrine. */
export type Locale = 'fr' | 'en';

/** Clé de persistance de la langue choisie dans localStorage. */
const STORAGE_KEY = 'vaix-locale';

/** Lit la langue initiale : localStorage > attribut <html lang> > 'fr'. */
function readInitialLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'fr') return stored;
  } catch {
    /* localStorage indisponible : fallback FR. */
  }
  if (typeof document !== 'undefined' && document.documentElement.lang === 'en') return 'en';
  return 'fr';
}

/** Langue active du site (persistée, appliquée à <html lang>). */
export const locale = ref<Locale>(readInitialLocale());

/** Persiste la langue et synchronise l'attribut <html lang>. */
watch(
  locale,
  (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = value;
      const dict = messages[value];
      if (dict['meta.title']) document.title = dict['meta.title'];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict['meta.description']) {
        metaDesc.setAttribute('content', dict['meta.description']);
      }
    }
  },
  { immediate: true },
);

/** Change la langue active du site (FR ↔ EN). */
export function setLocale(value: Locale): void {
  locale.value = value;
}

/**
 * Composable i18n minimal : expose la langue active, `setLocale` et `t(key)`.
 * `t` lit `locale.value` à l'appel : réactif dans les templates Vue.
 */
export function useI18n(): {
  locale: typeof locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
} {
  /** Traduit une clé du dictionnaire pour la langue active (fallback FR, puis clé brute). */
  function t(key: string): string {
    return messages[locale.value][key] ?? messages.fr[key] ?? key;
  }
  return { locale, setLocale, t };
}
