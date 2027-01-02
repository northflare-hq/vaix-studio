import type { Locale } from '../composables/useLocale';
import type { SiteRoute } from '../composables/useRoute';
import { messages } from '../i18n/messages';
import type { DocPage } from './docs';

/** Titre et description d'une page, pour les moteurs de recherche et les partages. */
export interface PageMeta {
  title: string;
  description: string;
}

const BRAND = '>AIx STUDIO';

/** Métadonnées d'une page hors documentation. */
export function pageMeta(route: SiteRoute, locale: Locale): PageMeta {
  const dict = messages[locale];
  const description = dict['meta.description'];
  if (route.view === 'legal') return { title: `${dict[`legal.${route.slug}`]} — ${BRAND}`, description };
  if (route.view === 'contract') {
    return { title: `${dict[`contract.${route.kind}.link`]} — ${BRAND}`, description };
  }
  return { title: dict['meta.title'], description };
}

export function docMeta(page: DocPage, locale: Locale): PageMeta {
  const title = page.title[locale];
  return {
    title: `${title}${title.includes(BRAND) ? '' : ` — ${BRAND}`} | Documentation`,
    description: page.description[locale],
  };
}

/** Met à jour l'onglet lors d'un changement de page sans rechargement. */
export function applyMeta(meta: PageMeta): void {
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
}
