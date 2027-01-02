import { computed, nextTick, shallowRef } from 'vue';
import { isLegalSlug, type LegalSlug } from '../data/legal';
import type { RequestKind } from './useBilling';
import { LOCALES, locale, type Locale } from './useLocale';

export const DEFAULT_DOC_SLUG = 'getting-started/introduction';

export type SiteRoute =
  | { view: 'home' }
  | { view: 'docs'; slug: string }
  | { view: 'legal'; slug: LegalSlug }
  | { view: 'contract'; kind: RequestKind };

/** Adresses citées dans les CGV et les e-mails (`#/contrat/…`, redirigées) : ne pas les changer. */
const CONTRACT_SLUGS: Record<RequestKind, string> = {
  cancel: 'resilier',
  withdraw: 'retractation',
};

const BASE = import.meta.env.BASE_URL;

/** Langue choisie, relue par la page racine pour orienter le visiteur. */
const STORAGE_KEY = 'vaix-locale';

/** Chemin d'une page sous la base du site, toujours terminé par « / ». */
export function routePath(target: SiteRoute, lang: Locale): string {
  switch (target.view) {
    case 'home':
      return `${lang}/`;
    case 'docs':
      return `${lang}/docs/${target.slug}/`;
    case 'legal':
      return `${lang}/legal/${target.slug}/`;
    case 'contract':
      return `${lang}/contrat/${CONTRACT_SLUGS[target.kind]}/`;
  }
}

function parsePath(pathname: string): { route: SiteRoute; locale: Locale } | null {
  if (!pathname.startsWith(BASE)) return null;
  const [lang, view, ...rest] = pathname.slice(BASE.length).replace(/\/+$/, '').split('/');
  const found = LOCALES.find((l) => l === lang);
  if (!found) return null;
  if (!view) return { route: { view: 'home' }, locale: found };
  const slug = rest.join('/');
  if (view === 'docs' && slug) return { route: { view: 'docs', slug }, locale: found };
  if (view === 'legal' && isLegalSlug(slug)) return { route: { view: 'legal', slug }, locale: found };
  if (view === 'contrat') {
    if (slug === CONTRACT_SLUGS.cancel) return { route: { view: 'contract', kind: 'cancel' }, locale: found };
    if (slug === CONTRACT_SLUGS.withdraw) return { route: { view: 'contract', kind: 'withdraw' }, locale: found };
  }
  return null;
}

const route = shallowRef<SiteRoute>({ view: 'home' });

/** Pose la page et la langue depuis un chemin ; faux si l'adresse n'est pas une page du site. */
export function applyPath(pathname: string): boolean {
  const parsed = parsePath(pathname);
  if (!parsed) return false;
  if (routePath(route.value, parsed.locale) !== routePath(parsed.route, parsed.locale)) {
    route.value = parsed.route;
  }
  locale.value = parsed.locale;
  return true;
}

/** Va à une page du site sans recharger ; faux si l'adresse n'en est pas une. */
export function navigate(href: string): boolean {
  const url = new URL(href, window.location.href);
  const previousRoute = route.value;
  const previousLocale = locale.value;
  if (url.origin !== window.location.origin || !applyPath(url.pathname)) return false;
  window.history.pushState(null, '', url);
  if (locale.value !== previousLocale) {
    try {
      localStorage.setItem(STORAGE_KEY, locale.value);
    } catch {
      /* localStorage indisponible : la langue reste dans l'adresse. */
    }
  }
  const sameRoute = route.value === previousRoute;
  void nextTick(() => {
    const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
    if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    else if (!sameRoute) window.scrollTo({ top: 0, behavior: 'instant' });
  });
  return true;
}

/** Liens internes sans rechargement ; les ancres de la page courante restent au navigateur. */
function onLinkClick(event: MouseEvent): void {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (!link || link.target || link.hasAttribute('download')) return;
  const url = new URL(link.href, window.location.href);
  if (url.origin === window.location.origin && url.pathname === window.location.pathname) {
    if (url.hash) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (navigate(link.href)) event.preventDefault();
}

/** Branche le routeur sur le navigateur ; faux si l'adresse courante n'est pas une page du site. */
export function startRouter(): boolean {
  if (!applyPath(window.location.pathname)) return false;
  document.addEventListener('click', onLinkClick);
  window.addEventListener('popstate', () => applyPath(window.location.pathname));
  return true;
}

function href(target: SiteRoute, hash = '', lang: Locale = locale.value): string {
  return `${BASE}${routePath(target, lang)}${hash}`;
}

/** Accueil, ou l'une de ses sections (`#tarifs`…). */
export function homeHref(hash = ''): string {
  return href({ view: 'home' }, hash);
}

export function docHref(slug: string = DEFAULT_DOC_SLUG, anchor?: string): string {
  return href({ view: 'docs', slug }, anchor ? `#${encodeURIComponent(anchor)}` : '');
}

export function legalHref(slug: LegalSlug): string {
  return href({ view: 'legal', slug });
}

export function contractHref(kind: RequestKind): string {
  return href({ view: 'contract', kind });
}

export function useRoute() {
  return {
    route,
    isDocsView: computed(() => route.value.view === 'docs'),
    /** La même page dans l'autre langue. */
    otherLocaleHref: computed(() => href(route.value, '', locale.value === 'fr' ? 'en' : 'fr')),
  };
}
