import { computed, nextTick, ref } from 'vue';

export const DEFAULT_DOC_SLUG = 'getting-started/introduction';

interface ParsedHash {
  isDocs: boolean;
  slug: string;
  anchor: string | null;
}

/**
 * Analyse `window.location.hash` pour déterminer si la vue Docs est active,
 * le slug de page ciblé et l'ancre éventuelle (`#/docs/<slug>#<anchor>`).
 */
function parseDocsHash(rawHash: string): ParsedHash {
  const hash = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  if (hash === '/docs' || hash === '/docs/') {
    return { isDocs: true, slug: DEFAULT_DOC_SLUG, anchor: null };
  }
  if (!hash.startsWith('/docs/')) {
    return { isDocs: false, slug: DEFAULT_DOC_SLUG, anchor: null };
  }
  const rest = hash.slice('/docs/'.length);
  const hashIdx = rest.indexOf('#');
  const rawSlug = hashIdx === -1 ? rest : rest.slice(0, hashIdx);
  const rawAnchor = hashIdx === -1 ? null : rest.slice(hashIdx + 1);
  const slug = rawSlug.replace(/\/+$/, '') || DEFAULT_DOC_SLUG;
  const anchor = rawAnchor && rawAnchor.length > 0 ? decodeURIComponent(rawAnchor) : null;
  return { isDocs: true, slug, anchor };
}

const initial =
  typeof window !== 'undefined'
    ? parseDocsHash(window.location.hash)
    : { isDocs: false, slug: DEFAULT_DOC_SLUG, anchor: null };

const activeDocs = ref<boolean>(initial.isDocs);
const currentDocSlug = ref<string>(initial.slug);
const currentDocAnchor = ref<string | null>(initial.anchor);

let listenerAttached = false;

function syncFromHash(): void {
  if (typeof window === 'undefined') return;
  const parsed = parseDocsHash(window.location.hash);
  activeDocs.value = parsed.isDocs;
  currentDocSlug.value = parsed.slug;
  currentDocAnchor.value = parsed.anchor;
}

if (typeof window !== 'undefined' && !listenerAttached) {
  window.addEventListener('hashchange', syncFromHash);
  listenerAttached = true;
}

function scrollToTarget(anchor: string | null): void {
  if (typeof window === 'undefined') return;
  if (anchor) {
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Navigue vers une page de documentation (`#/docs/<slug>` ou `#/docs/<slug>#<anchor>`).
 */
export function navigateToDoc(slug: string, anchor?: string): void {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '') || DEFAULT_DOC_SLUG;
  const targetHash = anchor ? `#/docs/${cleanSlug}#${encodeURIComponent(anchor)}` : `#/docs/${cleanSlug}`;

  activeDocs.value = true;
  currentDocSlug.value = cleanSlug;
  currentDocAnchor.value = anchor ?? null;

  if (typeof window !== 'undefined') {
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    void nextTick(() => {
      scrollToTarget(anchor ?? null);
    });
  }
}

/**
 * Quitte la documentation et revient sur la landing page,
 * optionnellement vers une ancre de section (`#fonctionnalites`, `#tarifs`, etc.).
 */
export function navigateToHome(sectionHash?: string): void {
  activeDocs.value = false;
  currentDocAnchor.value = null;

  if (typeof window !== 'undefined') {
    const targetHash = sectionHash && sectionHash.startsWith('#') ? sectionHash : '#top';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    void nextTick(() => {
      if (targetHash === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    });
  }
}

/**
 * Composable de routage hash pour la section Documentation.
 */
export function useDocsRouter() {
  const isDocsView = computed(() => activeDocs.value);
  return {
    isDocsView,
    currentDocSlug,
    currentDocAnchor,
    navigateToDoc,
    navigateToHome,
  };
}
