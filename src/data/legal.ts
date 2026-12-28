import { parseDocMarkdown, type ParsedDoc } from '../utils/docMarkdown';

export type LegalSlug =
  | 'mentions-legales'
  | 'cgu'
  | 'cgv'
  | 'confidentialite'
  | 'sous-traitance';

/** Ordre d'affichage dans le pied de page. */
const SLUGS: LegalSlug[] = ['mentions-legales', 'cgu', 'cgv', 'confidentialite', 'sous-traitance'];

/**
 * Textes de `src/legal/<slug>.md`. Un texte absent n'a ni page ni lien : il suffit d'ajouter le
 * fichier pour le publier. Le build refuse un texte qui contient encore « [À COMPLÉTER ».
 */
const files = import.meta.glob<string>('../legal/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const legalSlugs: LegalSlug[] = SLUGS.filter((slug) => hasLegalDoc(slug));

export function hasLegalDoc(slug: LegalSlug): boolean {
  return `../legal/${slug}.md` in files;
}

export function isLegalSlug(value: string): value is LegalSlug {
  return SLUGS.some((slug) => slug === value);
}

export function legalDoc(slug: LegalSlug): ParsedDoc | null {
  const raw = files[`../legal/${slug}.md`];
  return raw === undefined ? null : parseDocMarkdown(raw);
}
