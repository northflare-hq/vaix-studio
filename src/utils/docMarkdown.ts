export type InlineToken =
  | { type: 'text'; text: string }
  | { type: 'code'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'italic'; text: string }
  | { type: 'kbd'; text: string }
  | { type: 'link'; text: string; href: string; external: boolean };

export interface DocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export type CalloutVariant = 'note' | 'tip' | 'warning' | 'important';

/** Élément de liste, avec ses éventuelles sous-puces (un seul niveau). */
export interface DocListItem {
  tokens: InlineToken[];
  children: InlineToken[][];
}

export type DocBlock =
  | { type: 'heading'; level: 2 | 3; id: string; text: string }
  | { type: 'paragraph'; tokens: InlineToken[] }
  | { type: 'code'; lang: string; title?: string; code: string }
  | { type: 'callout'; variant: CalloutVariant; title?: string; tokens: InlineToken[] }
  | { type: 'list'; ordered: boolean; items: DocListItem[] }
  | { type: 'table'; headers: InlineToken[][]; rows: InlineToken[][][] }
  | { type: 'diagram'; name: 'ecosystem' }
  | { type: 'hr' };

export interface ParsedDoc {
  blocks: DocBlock[];
  headings: DocHeading[];
  plainText: string;
}

/**
 * Génère un identifiant d'ancre URL-safe à partir d'un titre.
 */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';
}

/**
 * Découpe une ligne ou un paragraphe Markdown en jetons inline typés
 * (`code`, `<kbd>`, `**gras**`, `*italique*`, `[lien](url)`).
 */
export function parseInlineTokens(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const pattern =
    /(`[^`]+`|<kbd>[^<]+<\/kbd>|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', text: input.slice(lastIndex, match.index) });
    }

    const raw = match[0];
    if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push({ type: 'code', text: raw.slice(1, -1) });
    } else if (raw.startsWith('<kbd>') && raw.endsWith('</kbd>')) {
      tokens.push({ type: 'kbd', text: raw.slice(5, -6).trim() });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'bold', text: raw.slice(2, -2) });
    } else if (raw.startsWith('*') && raw.endsWith('*')) {
      tokens.push({ type: 'italic', text: raw.slice(1, -1) });
    } else if (raw.startsWith('[')) {
      const sep = raw.indexOf('](');
      if (sep !== -1) {
        const text = raw.slice(1, sep);
        const href = raw.slice(sep + 2, -1).trim();
        const external = href.startsWith('http://') || href.startsWith('https://');
        tokens.push({ type: 'link', text, href, external });
      } else {
        tokens.push({ type: 'text', text: raw });
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }

  return tokens;
}

function tokensToPlainText(tokens: InlineToken[]): string {
  return tokens.map((t) => t.text).join('');
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|') && !trimmed.includes('-')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function parseCodeFenceHeader(rawHeader: string): { lang: string; title?: string } {
  const trimmed = rawHeader.trim();
  if (!trimmed) return { lang: 'text' };
  const titleMatch = trimmed.match(/title=(?:"([^"]+)"|'([^']+)')/);
  const title = titleMatch ? (titleMatch[1] ?? titleMatch[2]) : undefined;
  const lang = trimmed.split(/\s+/)[0] || 'text';
  return { lang, title };
}

/** Indentation, marqueur et texte d'un élément de liste. */
const LIST_ITEM = /^(\s*)([-*]|\d+\.)\s+(.*)$/;

function isBlockquoteLine(trimmed: string): boolean {
  return trimmed === '>' || trimmed.startsWith('> ');
}

/**
 * Parse un document Markdown en blocs structurés, liste de titres (TOC) et texte brut.
 */
export function parseDocMarkdown(markdown: string): ParsedDoc {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: DocBlock[] = [];
  const headings: DocHeading[] = [];
  const plainParts: string[] = [];
  const usedSlugs = new Map<string, number>();

  function uniqueSlug(baseText: string): string {
    const base = slugify(baseText);
    const count = usedSlugs.get(base) ?? 0;
    usedSlugs.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Bloc de code ```lang title="..." ou diagramme spécial
    if (trimmed.startsWith('```')) {
      const fenceHeader = trimmed.slice(3).trim();
      const { lang, title } = parseCodeFenceHeader(fenceHeader);
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // saute la clôture ```
      if (fenceHeader === 'diagram:ecosystem') {
        blocks.push({ type: 'diagram', name: 'ecosystem' });
        plainParts.push('diagramme ecosysteme poste developpeur moteur rust serveur llm local fournisseurs cloud integrations vaix-sync');
        continue;
      }
      const code = codeLines.join('\n');
      blocks.push({ type: 'code', lang, title, code });
      plainParts.push(code);
      continue;
    }

    // Séparateur horizontal
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Titres ## et ### (un # isolé est également normalisé en niveau 2)
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      const level: 2 | 3 = headingMatch[1].length >= 3 ? 3 : 2;
      const text = headingMatch[2].trim();
      const id = uniqueSlug(text);
      blocks.push({ type: 'heading', level, id, text });
      headings.push({ id, text, level });
      plainParts.push(text);
      i++;
      continue;
    }

    // Callout GitHub (> [!TIP], > [!NOTE], > [!WARNING], > [!IMPORTANT]) ou citation
    if (isBlockquoteLine(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && isBlockquoteLine(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      let variant: CalloutVariant = 'note';
      let title: string | undefined;
      if (quoteLines.length > 0) {
        const markerMatch = quoteLines[0].match(
          /^\[!(NOTE|TIP|WARNING|IMPORTANT)\](?:\s+(.*))?$/i,
        );
        if (markerMatch) {
          variant = markerMatch[1].toLowerCase() as CalloutVariant;
          if (markerMatch[2] && markerMatch[2].trim()) {
            title = markerMatch[2].trim();
          }
          quoteLines.shift();
        }
      }
      const body = quoteLines.join(' ').trim();
      const tokens = parseInlineTokens(body);
      blocks.push({ type: 'callout', variant, title, tokens });
      plainParts.push(tokensToPlainText(tokens));
      continue;
    }

    // Tableau Markdown
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(line).map((cell) => parseInlineTokens(cell));
      i += 2; // saute l'en-tête et le séparateur
      const rows: InlineToken[][][] = [];
      while (i < lines.length && lines[i].trim().includes('|')) {
        const rowCells = splitTableRow(lines[i]).map((cell) => parseInlineTokens(cell));
        rows.push(rowCells);
        plainParts.push(rowCells.map(tokensToPlainText).join(' '));
        i++;
      }
      plainParts.push(headers.map(tokensToPlainText).join(' '));
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Liste à puces (- ou *) ou numérotée (1. 2. ...), avec sous-puces indentées
    if (LIST_ITEM.test(line)) {
      const ordered = /^\d/.test(trimmed);
      const baseIndent = line.length - line.trimStart().length;
      const items: DocListItem[] = [];
      while (i < lines.length) {
        const item = lines[i].match(LIST_ITEM);
        if (!item) break;
        const nested = item[1].length > baseIndent && items.length > 0;
        if (!nested && /^\d/.test(item[2]) !== ordered) break;
        const tokens = parseInlineTokens(item[3].trim());
        if (nested) items[items.length - 1].children.push(tokens);
        else items.push({ tokens, children: [] });
        plainParts.push(tokensToPlainText(tokens));
        i++;
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    // Paragraphe standard
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith('```') ||
        cur.startsWith('#') ||
        isBlockquoteLine(cur) ||
        /^[-*]\s+/.test(cur) ||
        /^\d+\.\s+/.test(cur) ||
        /^(-{3,}|\*{3,})$/.test(cur) ||
        (cur.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(cur);
      i++;
    }
    const tokens = parseInlineTokens(paraLines.join(' '));
    blocks.push({ type: 'paragraph', tokens });
    plainParts.push(tokensToPlainText(tokens));
  }

  return {
    blocks,
    headings,
    plainText: plainParts.join(' ').toLowerCase(),
  };
}
