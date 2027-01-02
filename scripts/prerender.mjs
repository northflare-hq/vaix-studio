/**
 * Dernière étape de `npm run build` : écrit une page HTML complète par adresse et par langue, pour
 * qu'elles se lisent sans JavaScript (moteurs de recherche, assistants, aperçus de partage).
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const { renderPages, SITE_URL } = await import(pathToFileURL(join('.ssr', 'entry-server.js')).href);
const site = new URL(SITE_URL);
const base = site.pathname;
const template = readFileSync('dist/index.html', 'utf8');
for (const slot of ['<!--head-->', '<!--app-->', '<html lang="fr"']) {
  if (!template.includes(slot)) throw new Error(`Repère absent de index.html : ${slot}`);
}

function write(path, content) {
  const target = join('dist', path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

const pages = await renderPages();
for (const page of pages) {
  if (!/<h1[\s>]/.test(page.html) && !page.path.includes('/legal/')) {
    throw new Error(`Page rendue sans titre : ${page.path}`);
  }
  write(
    `${page.path}index.html`,
    template
      .replace('<html lang="fr"', () => `<html lang="${page.locale}"`)
      .replace('<!--head-->', () => page.head)
      .replace('<!--app-->', () => page.html),
  );
}

// Un lien interne vers une page absente ne doit pas partir en ligne.
const known = new Set(pages.map((page) => base + page.path));
for (const page of pages) {
  for (const [, href] of page.html.matchAll(/<a\s[^>]*?href="([^"#?]*)/g)) {
    if (href.startsWith('/') && !known.has(href)) throw new Error(`Lien mort dans ${page.path} : ${href}`);
  }
}

/** Oriente l'adresse racine vers une langue, et les anciens liens en `#/…` vers leur page. */
function redirectFromRoot(base) {
  var params = new URLSearchParams(location.search);
  var lang = (params.get('lang') || '').toLowerCase();
  params.delete('lang');
  function known(value) {
    return value === 'fr' || value === 'en';
  }
  try {
    if (!known(lang)) lang = localStorage.getItem('vaix-locale');
    if (document.referrer) sessionStorage.setItem('vaix-referrer', document.referrer);
  } catch (e) {
    /* Stockage indisponible : la langue du navigateur suffit. */
  }
  if (!known(lang)) lang = /^fr/i.test(navigator.language || '') ? 'fr' : 'en';
  var hash = location.hash;
  var path = '';
  var old = /^#\/(docs|legal|contrat)([^#]*)(#.*)?$/.exec(hash);
  if (old) {
    var slug = old[2].replace(/^\/+|\/+$/g, '');
    if (old[1] === 'docs' && !slug) slug = 'getting-started/introduction';
    path = old[1] + '/' + slug + '/';
    hash = old[3] || '';
  }
  var query = params.toString();
  location.replace(base + lang + '/' + path + (query ? '?' + query : '') + hash);
}

function plainPage({ head, body }) {
  return `<!doctype html>
<html lang="fr">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="${base}assets/logo-vaix.svg" />
  ${head}
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-content: center; gap: 1rem; text-align: center; background: #070b14; color: #cbd5e1; font-family: system-ui, sans-serif; }
    a { color: #6ee7ff; }
  </style>
</head>

<body>
  ${body}
</body>

</html>
`;
}

const languageLinks = `<p><a href="${base}fr/">Français</a> · <a href="${base}en/">English</a></p>`;

write(
  'index.html',
  plainPage({
    head: `<title>&gt;AIx STUDIO</title>
  <link rel="canonical" href="${SITE_URL}en/" />
  <link rel="alternate" hreflang="fr" href="${SITE_URL}fr/" />
  <link rel="alternate" hreflang="en" href="${SITE_URL}en/" />
  <link rel="alternate" hreflang="x-default" href="${SITE_URL}en/" />
  <meta property="og:title" content="&gt;AIx STUDIO" />
  <meta property="og:image" content="${SITE_URL}assets/og-fr.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <script>(${redirectFromRoot.toString()})(${JSON.stringify(base)});</script>`,
    body: `<h1>&gt;AIx STUDIO</h1>\n  ${languageLinks}`,
  }),
);

write(
  '404.html',
  plainPage({
    head: '<title>404 — &gt;AIx STUDIO</title>\n  <meta name="robots" content="noindex" />',
    body: `<h1>Page introuvable · Page not found</h1>\n  ${languageLinks}`,
  }),
);

const entries = pages
  .filter((page) => page.alternates)
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
${page.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.url}" />`).join('\n')}
  </url>`,
  );
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`,
);
// Lu par les robots seulement à la racine d'un domaine : sans effet sous northflare.fr/vaix-studio/.
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
if (base === '/') write('CNAME', `${site.hostname}\n`);

rmSync('.ssr', { recursive: true });
console.log(`${pages.length} pages HTML écrites pour ${SITE_URL}, dont ${entries.length} dans le sitemap.`);
