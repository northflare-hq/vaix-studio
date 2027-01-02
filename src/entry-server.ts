import { renderToString } from 'vue/server-renderer';
import { SITE_URL } from '../site.config';
import { LOCALES, type Locale } from './composables/useLocale';
import { applyPath, routePath, type SiteRoute } from './composables/useRoute';
import { createSite } from './createSite';
import { allDocPages, getDocBySlug, getSectionForPage } from './data/docs';
import { legalSlugs } from './data/legal';
import { docMeta, pageMeta, type PageMeta } from './data/meta';

/** Utilisé au build seulement, par `scripts/prerender.mjs`. */
export { SITE_URL };

const routes: SiteRoute[] = [
  { view: 'home' },
  ...allDocPages.map((page): SiteRoute => ({ view: 'docs', slug: page.slug })),
  ...legalSlugs.map((slug): SiteRoute => ({ view: 'legal', slug })),
  { view: 'contract', kind: 'cancel' },
  { view: 'contract', kind: 'withdraw' },
];

export interface RenderedPage {
  /** Chemin sous la base du site, terminé par « / ». */
  path: string;
  locale: Locale;
  head: string;
  html: string;
  /** Versions par langue, si la page doit figurer dans le sitemap. */
  alternates: { lang: string; url: string }[] | null;
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pageUrl(route: SiteRoute, locale: Locale): string {
  return SITE_URL + routePath(route, locale);
}

/** Données structurées schema.org : rien qui ne soit aussi lisible sur la page. */
function structuredData(route: SiteRoute, locale: Locale, meta: PageMeta): unknown {
  const publisher = { '@type': 'Organization', name: 'Northflare', url: 'https://northflare.fr/' };
  const url = pageUrl(route, locale);
  if (route.view === 'home') {
    return [
      {
        '@type': 'WebSite',
        name: '>AIx STUDIO',
        alternateName: ['vAIx Studio', 'AIx Studio'],
        url: SITE_URL,
        inLanguage: LOCALES,
        publisher,
      },
      {
        '@type': 'SoftwareApplication',
        name: '>AIx STUDIO',
        alternateName: 'vAIx Studio',
        description: meta.description,
        url,
        image: `${SITE_URL}assets/og-${locale}.png`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'macOS, Windows',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        publisher,
      },
    ];
  }
  if (route.view === 'docs') {
    const page = getDocBySlug(route.slug);
    const section = getSectionForPage(page);
    const crumbs = [
      { name: '>AIx STUDIO', item: pageUrl({ view: 'home' }, locale) },
      ...(section ? [{ name: section.title[locale], item: pageUrl({ view: 'docs', slug: section.pages[0].slug }, locale) }] : []),
      { name: page.title[locale], item: url },
    ];
    return [
      {
        '@type': 'TechArticle',
        headline: page.title[locale],
        description: meta.description,
        url,
        inLanguage: locale,
        publisher,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
      },
    ];
  }
  return null;
}

function buildHead(route: SiteRoute, locale: Locale): { head: string; alternates: RenderedPage['alternates'] } {
  const meta = route.view === 'docs' ? docMeta(getDocBySlug(route.slug), locale) : pageMeta(route, locale);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const image = `${SITE_URL}assets/og-${locale}.png`;
  // Les textes légaux n'existent qu'en français : la version /en/ renvoie à l'originale.
  const canonical = pageUrl(route, route.view === 'legal' ? 'fr' : locale);
  const translated = route.view === 'home' || route.view === 'docs';
  const alternates = [
    ...LOCALES.map((lang) => ({ lang: lang as string, url: pageUrl(route, lang) })),
    { lang: 'x-default', url: pageUrl(route, 'en') },
  ];
  const data = structuredData(route, locale, meta);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    ...(route.view === 'contract' ? ['<meta name="robots" content="noindex" />'] : []),
    ...(translated ? alternates.map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.url}" />`) : []),
    `<meta property="og:type" content="${route.view === 'docs' ? 'article' : 'website'}" />`,
    '<meta property="og:site_name" content="&gt;AIx STUDIO" />',
    `<meta property="og:locale" content="${locale === 'fr' ? 'fr_FR' : 'en_US'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    ...(data
      ? [
          `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c')}</script>`,
        ]
      : []),
  ];
  return { head: tags.join('\n  '), alternates: translated ? alternates : null };
}

/** Rend toutes les pages, l'une après l'autre : la page et la langue courantes sont partagées. */
export async function renderPages(): Promise<RenderedPage[]> {
  const pages: RenderedPage[] = [];
  for (const route of routes) {
    for (const locale of LOCALES) {
      const path = routePath(route, locale);
      if (!applyPath(import.meta.env.BASE_URL + path)) throw new Error(`Adresse non reconnue : ${path}`);
      pages.push({ path, locale, html: await renderToString(createSite()), ...buildHead(route, locale) });
    }
  }
  return pages;
}
