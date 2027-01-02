import { ref } from 'vue';
import { messages } from '../i18n/messages';

/** Langues supportées par le site vitrine. */
export type Locale = 'fr' | 'en';

export const LOCALES: Locale[] = ['fr', 'en'];

/** Langue active : celle de l'adresse (`/fr/…` ou `/en/…`), posée par `useRoute`. */
export const locale = ref<Locale>('fr');

/**
 * Composable i18n minimal : expose la langue active et `t(key)`.
 * `t` lit `locale.value` à l'appel : réactif dans les templates Vue.
 */
export function useI18n(): {
  locale: typeof locale;
  t: (key: string) => string;
} {
  /** Traduit une clé du dictionnaire pour la langue active (fallback FR, puis clé brute). */
  function t(key: string): string {
    return messages[locale.value][key] ?? messages.fr[key] ?? key;
  }
  return { locale, t };
}
