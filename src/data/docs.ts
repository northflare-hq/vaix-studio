import type { Locale } from '../composables/useLocale';
import { parseDocMarkdown, type ParsedDoc } from '../utils/docMarkdown';

import introFr from '../docs/fr/introduction.md?raw';
import ecosystemFr from '../docs/fr/ecosystem.md?raw';
import installFr from '../docs/fr/installation.md?raw';
import interfaceFr from '../docs/fr/interface.md?raw';
import agentsFr from '../docs/fr/agents.md?raw';
import hudCostsFr from '../docs/fr/hud-costs.md?raw';
import trustSecurityFr from '../docs/fr/trust-security.md?raw';
import gitIntegrationsFr from '../docs/fr/git-integrations.md?raw';
import teamModeFr from '../docs/fr/team-mode.md?raw';
import vaixSyncFr from '../docs/fr/vaix-sync.md?raw';
import plansLicensesFr from '../docs/fr/plans-licenses.md?raw';
import settingsFr from '../docs/fr/settings.md?raw';
import faqGlossaryFr from '../docs/fr/faq-glossary.md?raw';

import introEn from '../docs/en/introduction.md?raw';
import ecosystemEn from '../docs/en/ecosystem.md?raw';
import installEn from '../docs/en/installation.md?raw';
import interfaceEn from '../docs/en/interface.md?raw';
import agentsEn from '../docs/en/agents.md?raw';
import hudCostsEn from '../docs/en/hud-costs.md?raw';
import trustSecurityEn from '../docs/en/trust-security.md?raw';
import gitIntegrationsEn from '../docs/en/git-integrations.md?raw';
import teamModeEn from '../docs/en/team-mode.md?raw';
import vaixSyncEn from '../docs/en/vaix-sync.md?raw';
import plansLicensesEn from '../docs/en/plans-licenses.md?raw';
import settingsEn from '../docs/en/settings.md?raw';
import faqGlossaryEn from '../docs/en/faq-glossary.md?raw';

export interface DocPage {
  slug: string;
  sectionId: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  icon: string;
  badge?: string;
  parsed: Record<Locale, ParsedDoc>;
}

export interface DocSection {
  id: string;
  title: Record<Locale, string>;
  icon: string;
  pages: DocPage[];
}

export const DOCS_VERSION_LABEL = 'v0.22.0';

function parseBilingual(frMd: string, enMd: string): Record<Locale, ParsedDoc> {
  return {
    fr: parseDocMarkdown(frMd),
    en: parseDocMarkdown(enMd),
  };
}

export const docSections: DocSection[] = [
  {
    id: 'getting-started',
    title: { fr: 'Prise en main', en: 'Getting Started' },
    icon: 'ri-rocket-line',
    pages: [
      {
        slug: 'getting-started/introduction',
        sectionId: 'getting-started',
        title: { fr: 'Introduction', en: 'Introduction' },
        description: {
          fr: 'Présentation de >AIx STUDIO et des 7 promesses clés du moteur multi-agents agnostique.',
          en: 'Overview of >AIx STUDIO and the 7 core promises of the agnostic multi-agent engine.',
        },
        icon: 'ri-book-open-line',
        parsed: parseBilingual(introFr, introEn),
      },
      {
        slug: 'getting-started/ecosystem',
        sectionId: 'getting-started',
        title: { fr: "L'écosystème", en: 'Ecosystem' },
        description: {
          fr: 'Les briques de >AIx STUDIO, fournisseurs locaux/cloud, relais >AIx-Sync et schéma global.',
          en: '>AIx STUDIO building blocks, local/cloud providers, >AIx-Sync relay, and architecture diagram.',
        },
        icon: 'ri-node-tree',
        parsed: parseBilingual(ecosystemFr, ecosystemEn),
      },
      {
        slug: 'getting-started/installation',
        sectionId: 'getting-started',
        title: { fr: 'Installation et premiers pas', en: 'Installation & Quick Start' },
        description: {
          fr: 'Plateformes macOS Universal et Windows x64, prérequis, premier lancement, mises à jour et langues.',
          en: 'macOS Universal and Windows x64 platforms, prerequisites, first launch, updates, and languages.',
        },
        icon: 'ri-download-cloud-2-line',
        parsed: parseBilingual(installFr, installEn),
      },
    ],
  },
  {
    id: 'usage',
    title: { fr: 'Interface & Agents', en: 'Interface & Agents' },
    icon: 'ri-terminal-box-line',
    pages: [
      {
        slug: 'usage/interface',
        sectionId: 'usage',
        title: { fr: "L'interface & Palette ⌘K", en: 'Interface & ⌘K Palette' },
        description: {
          fr: 'Organisation des panneaux, 3 niveaux (Simple, Expert, Architecte), palette ⌘K/Ctrl+K et thèmes.',
          en: 'Panel layout, 3 interface levels (Simple, Expert, Architect), ⌘K/Ctrl+K palette, and themes.',
        },
        icon: 'ri-layout-masonry-line',
        badge: '⌘K',
        parsed: parseBilingual(interfaceFr, interfaceEn),
      },
      {
        slug: 'usage/agents',
        sectionId: 'usage',
        title: { fr: 'Travailler avec les agents', en: 'Working with Agents' },
        description: {
          fr: 'Discussion, commandes /, mentions @, contexte, rôles, outils, terminal et page testée en direct, édition.',
          en: 'Discussion, / commands, @ mentions, context, roles, tools, live terminal and page testing, code editing.',
        },
        icon: 'ri-team-line',
        parsed: parseBilingual(agentsFr, agentsEn),
      },
      {
        slug: 'usage/hud-costs',
        sectionId: 'usage',
        title: { fr: 'HUD, coûts et suivi', en: 'HUD, Costs & Tracking' },
        description: {
          fr: 'Télémétrie matérielle, serveurs locaux, jauge de contexte, estimation des coûts, budgets et Replay.',
          en: 'Hardware telemetry, local servers, context gauge, cost estimation, budgets, and Audit Replay.',
        },
        icon: 'ri-dashboard-3-line',
        parsed: parseBilingual(hudCostsFr, hudCostsEn),
      },
      {
        slug: 'usage/trust-security',
        sectionId: 'usage',
        title: { fr: 'Confiance et sécurité', en: 'Trust & Security' },
        description: {
          fr: 'Modes de permission, approbation des outils, isolation des commandes, restauration par tour et secrets.',
          en: 'Permission modes, tool approval, command isolation, per-turn rewind, checkpoints, and secrets.',
        },
        icon: 'ri-shield-check-line',
        parsed: parseBilingual(trustSecurityFr, trustSecurityEn),
      },
    ],
  },
  {
    id: 'project',
    title: { fr: 'Projet & Intégrations', en: 'Project & Integrations' },
    icon: 'ri-git-branch-line',
    pages: [
      {
        slug: 'project/git-integrations',
        sectionId: 'project',
        title: { fr: 'Projet, Git et intégrations', en: 'Project, Git & Integrations' },
        description: {
          fr: 'Branches gérées par l’app, conflits, suivi des PR et MR, intégrations par capacité, serveurs MCP stdio, bibliothèque et journal du projet.',
          en: 'App-managed branches, conflicts, PR and MR tracking, capability-based integrations, stdio MCP servers, document library, and log.',
        },
        icon: 'ri-plug-line',
        parsed: parseBilingual(gitIntegrationsFr, gitIntegrationsEn),
      },
    ],
  },
  {
    id: 'team',
    title: { fr: 'Équipe & >AIx-Sync', en: 'Team & >AIx-Sync' },
    icon: 'ri-group-line',
    pages: [
      {
        slug: 'team/team-mode',
        sectionId: 'team',
        title: { fr: 'Mode Équipe', en: 'Team Mode' },
        description: {
          fr: 'Vues Équipe, canaux chiffrés, passations, pool de crédits IA, présence en direct et sécurité E2E.',
          en: 'Team views, encrypted channels, handoffs, shared AI credit pool, live presence, and E2E security.',
        },
        icon: 'ri-chat-private-line',
        badge: 'BETA',
        parsed: parseBilingual(teamModeFr, teamModeEn),
      },
      {
        slug: 'team/vaix-sync',
        sectionId: 'team',
        title: { fr: '>AIx-Sync — le relais', en: '>AIx-Sync — The Relay' },
        description: {
          fr: 'Service Rust Axum + SQLite, relais officiel, serveur auto-hébergé Docker (Enterprise ou option Business) et résilience hors ligne.',
          en: 'Rust Axum + SQLite service, official relay, self-hosted Docker server (Enterprise or Business add-on), and offline resilience.',
        },
        icon: 'ri-refresh-line',
        parsed: parseBilingual(vaixSyncFr, vaixSyncEn),
      },
    ],
  },
  {
    id: 'reference',
    title: { fr: 'Référence', en: 'Reference' },
    icon: 'ri-book-2-line',
    pages: [
      {
        slug: 'reference/plans-licenses',
        sectionId: 'reference',
        title: { fr: 'Plans et licences', en: 'Plans & Licenses' },
        description: {
          fr: 'Grille prévisionnelle (Free, Pro, Business, Enterprise), licences Ed25519, badges, options et abonnement.',
          en: 'Projected pricing (Free, Pro, Business, Enterprise), Ed25519 licenses, badges, add-ons, and subscription.',
        },
        icon: 'ri-vip-crown-line',
        parsed: parseBilingual(plansLicensesFr, plansLicensesEn),
      },
      {
        slug: 'reference/settings',
        sectionId: 'reference',
        title: { fr: 'Carte des Paramètres', en: 'Settings Map' },
        description: {
          fr: 'Référence complète de toutes les sections des Paramètres (Général, Compte, LLM, Agents, Intégrations).',
          en: 'Complete reference of all Settings sections (General, Account, LLM Providers, Agents, Integrations).',
        },
        icon: 'ri-settings-3-line',
        parsed: parseBilingual(settingsFr, settingsEn),
      },
      {
        slug: 'reference/faq-glossary',
        sectionId: 'reference',
        title: { fr: 'FAQ & Glossaire', en: 'FAQ & Glossary' },
        description: {
          fr: 'Questions fréquentes et définitions des termes clés.',
          en: 'Frequently asked questions and key term definitions.',
        },
        icon: 'ri-question-answer-line',
        parsed: parseBilingual(faqGlossaryFr, faqGlossaryEn),
      },
    ],
  },
];

export const allDocPages: DocPage[] = docSections.flatMap((section) => section.pages);

export function getDocBySlug(slug: string): DocPage {
  return allDocPages.find((p) => p.slug === slug) ?? allDocPages[0];
}

export function getSectionForPage(page: DocPage): DocSection | undefined {
  return docSections.find((s) => s.id === page.sectionId);
}

export function getAdjacentDocs(slug: string): { prev: DocPage | null; next: DocPage | null } {
  const idx = allDocPages.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    return { prev: null, next: allDocPages[1] ?? null };
  }
  return {
    prev: idx > 0 ? allDocPages[idx - 1] : null,
    next: idx < allDocPages.length - 1 ? allDocPages[idx + 1] : null,
  };
}

export interface DocSearchHit {
  slug: string;
  anchor?: string;
  sectionTitle: string;
  title: string;
  subtitle: string;
  icon: string;
  isHeading: boolean;
}

function buildExcerpt(text: string, query: string): string {
  const idx = text.indexOf(query);
  if (idx === -1) return '';
  const start = Math.max(0, idx - 36);
  const end = Math.min(text.length, idx + query.length + 74);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  return `${prefix}${text.slice(start, end).trim()}${suffix}`;
}

export function searchDocEntries(query: string, locale: Locale): DocSearchHit[] {
  const q = query.trim().toLowerCase();

  if (!q) {
    return docSections.flatMap((section) =>
      section.pages.map((page) => ({
        slug: page.slug,
        sectionTitle: section.title[locale],
        title: page.title[locale],
        subtitle: page.description[locale],
        icon: page.icon,
        isHeading: false,
      })),
    );
  }

  const pageHits: DocSearchHit[] = [];
  const headingHits: DocSearchHit[] = [];
  const contentHits: DocSearchHit[] = [];

  for (const section of docSections) {
    const sectionTitle = section.title[locale];
    for (const page of section.pages) {
      const pageTitle = page.title[locale];
      const pageDesc = page.description[locale];
      const localizedParsed = page.parsed[locale];
      const titleOrDescMatch =
        pageTitle.toLowerCase().includes(q) ||
        pageDesc.toLowerCase().includes(q) ||
        sectionTitle.toLowerCase().includes(q);

      if (titleOrDescMatch) {
        pageHits.push({
          slug: page.slug,
          sectionTitle,
          title: pageTitle,
          subtitle: pageDesc,
          icon: page.icon,
          isHeading: false,
        });
      }

      for (const h of localizedParsed.headings) {
        if (h.text.toLowerCase().includes(q)) {
          headingHits.push({
            slug: page.slug,
            anchor: h.id,
            sectionTitle: `${sectionTitle} › ${pageTitle}`,
            title: h.text,
            subtitle: pageDesc,
            icon: 'ri-hashtag',
            isHeading: true,
          });
        }
      }

      if (!titleOrDescMatch && localizedParsed.plainText.includes(q)) {
        const excerpt = buildExcerpt(localizedParsed.plainText, q);
        contentHits.push({
          slug: page.slug,
          sectionTitle,
          title: pageTitle,
          subtitle: excerpt || pageDesc,
          icon: page.icon,
          isHeading: false,
        });
      }
    }
  }

  return [...pageHits, ...headingHits, ...contentHits].slice(0, 16);
}

export function searchDocs(query: string, locale: Locale): DocSection[] {
  const q = query.trim().toLowerCase();
  if (!q) return docSections;

  return docSections
    .map((section) => {
      const sectionTitleMatch =
        section.title[locale].toLowerCase().includes(q) ||
        section.title.fr.toLowerCase().includes(q);
      const matchingPages = section.pages.filter((page) => {
        if (sectionTitleMatch) return true;
        return (
          page.title[locale].toLowerCase().includes(q) ||
          page.title.fr.toLowerCase().includes(q) ||
          page.description[locale].toLowerCase().includes(q) ||
          page.parsed[locale].plainText.includes(q)
        );
      });
      return { ...section, pages: matchingPages };
    })
    .filter((section) => section.pages.length > 0);
}
