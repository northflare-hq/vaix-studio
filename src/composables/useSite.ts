import { computed, type ComputedRef } from 'vue';
import { siteData, type SiteData } from '../data/site';
import { locale } from './useLocale';

/**
 * Composable d'accès aux données éditoriales du site pour la langue active.
 * Retourne un computed : tout changement de langue re-rend les sections automatiquement.
 */
export function useSite(): ComputedRef<SiteData> {
  return computed(() => siteData[locale.value]);
}
