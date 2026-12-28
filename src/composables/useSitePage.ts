import { nextTick, ref } from 'vue';
import { isLegalSlug, type LegalSlug } from '../data/legal';
import type { RequestKind } from './useBilling';

/** Pages hors accueil et documentation. Leurs adresses figurent dans les CGV : ne pas les changer. */
export type SitePage = { type: 'legal'; slug: LegalSlug } | { type: 'contract'; kind: RequestKind };

export const CONTRACT_HREFS: Record<RequestKind, string> = {
  cancel: '#/contrat/resilier',
  withdraw: '#/contrat/retractation',
};

export function legalHref(slug: LegalSlug): string {
  return `#/legal/${slug}`;
}

function parseHash(hash: string): SitePage | null {
  if (hash === CONTRACT_HREFS.cancel) return { type: 'contract', kind: 'cancel' };
  if (hash === CONTRACT_HREFS.withdraw) return { type: 'contract', kind: 'withdraw' };
  const slug = hash.startsWith('#/legal/') ? hash.slice('#/legal/'.length) : '';
  return isLegalSlug(slug) ? { type: 'legal', slug } : null;
}

const page = ref<SitePage | null>(parseHash(window.location.hash));

window.addEventListener('hashchange', () => {
  const previous = page.value;
  page.value = parseHash(window.location.hash);
  if (!previous && !page.value) return;
  // L'accueil vient d'être remonté : le navigateur n'a pas pu trouver la section visée.
  void nextTick(() => {
    const target = page.value ? null : document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  });
});

export function useSitePage() {
  return { page };
}
