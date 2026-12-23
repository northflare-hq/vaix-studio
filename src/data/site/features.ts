import type { Locale } from '../../composables/useLocale';
import type { FeatureGroup, PaletteCommand } from './types';

/** 5 groupes thématiques affichés dans la section Fonctionnalités (puces scannables + détails repliés). */
export const featureGroups: Record<Locale, FeatureGroup[]> = {
  fr: [
    {
      icon: 'ri-cpu-line',
      title: 'Moteur natif Rust',
      accent: 'ai',
      bullets: [
        '100 % Rust autonome, zéro dépendance Python',
        'Édition chirurgicale fuzzy SEARCH/REPLACE (4 niveaux de tolérance)',
        'Boucle d’auto-réparation multi-tours avant chaque build',
      ],
      details:
        "Streaming SSE/NDJSON unifié sur 7 fournisseurs, raisonnement natif des 4 familles de modèles (o1, DeepSeek reasoning_content, Claude thinking, Gemini thought), prompt caching, retry exponentiel et support multimodal (images). L’applicateur SEARCH/REPLACE tolérant (exact, espaces, réindentation, similarité Levenshtein) applique les patchs avec une stratégie adaptative whole/diff.",
    },
    {
      icon: 'ri-team-line',
      title: 'Multi-agents orchestrés',
      accent: 'ai',
      bullets: [
        '3 rôles spécialisés routables local ou cloud',
        'Cartographe 0-tok embarqué dans le moteur',
        'Auto-correction de compilation + trace par étape',
      ],
      details:
        "Architecte/orchestrateur, designer UX/UI · codeur · refactoring et reviewer : chaque rôle est routable indépendamment vers un LLM local ou un fournisseur cloud. L’orchestrateur enchaîne les étapes, auto-corrige la compilation et trace chaque décision.",
    },
    {
      icon: 'ri-command-line',
      title: 'Palette ⌘K & raccourcis',
      accent: 'x',
      bullets: [
        'Recherche dans les Paramètres depuis la palette ⌘K',
        'Presets multi-agents personnels, couleurs d’agents réglables',
        'Revenir à avant n’importe quel tour de la discussion',
      ],
      details:
        "Palette de commandes native filtrable en direct (⌘K / Ctrl+K) : navigation clavier complète, recherche globale des paramètres, presets multi-agents avec détail de ce que change chaque preset, modes de permission de l’agent (lecture seule, validation, autonome) et rewind de la discussion. Estimation du coût en tokens dans la zone de saisie, budgets avec arrêt automatique et registre de tarifs.",
    },
    {
      icon: 'ri-layout-3-line',
      title: 'Espace de travail 3 panneaux',
      accent: 'neutral',
      bullets: [
        'Projets, discussion temps réel et revue de code côte à côte',
        'Mentions @file / @tool / @mcp et pièces jointes',
        'Git diff ligne par ligne, undo granulaire, artefacts HUD',
      ],
      details:
        "Menu multi-projets avec conversations auto-titrées, tiroir de code review redimensionnable, annulation ciblée par fichier, restauration par checkpoint, et prévisualisation intégrée du code, HTML, Markdown et SVG générés.",
    },
    {
      icon: 'ri-dashboard-3-line',
      title: 'HUD temps réel & écosystème',
      accent: 'x',
      bullets: [
        'Télémétrie matérielle native (CPU, GPU, RAM, température)',
        'Serveurs MCP + mémoire projet permanente',
        'Git & PR pilotés par l’IA, connexion GitHub en un clic',
      ],
      details:
        "Barre de contexte stackée par sous-agent avec compactage /compact, suivi des quotas de tokens API et export complet de la trace (audit). Branches, commits, PR et issues GitHub en un clic (OAuth Device Flow), titres et bump semver proposés, validation projet auto-détectée.",
    },
  ],
  en: [
    {
      icon: 'ri-cpu-line',
      title: 'Native Rust engine',
      accent: 'ai',
      bullets: [
        '100% autonomous Rust, zero Python dependency',
        'Fuzzy surgical SEARCH/REPLACE editing (4 tolerance levels)',
        'Multi-turn self-repair loop before every build',
      ],
      details:
        'Unified SSE/NDJSON streaming across 7 providers, native reasoning for 4 model families (o1, DeepSeek reasoning_content, Claude thinking, Gemini thought), prompt caching, exponential retry and multimodal (images) support. The tolerant SEARCH/REPLACE applier (exact, whitespace, re-indentation, Levenshtein similarity) applies patches with an adaptive whole/diff strategy.',
    },
    {
      icon: 'ri-team-line',
      title: 'Orchestrated multi-agents',
      accent: 'ai',
      bullets: [
        '3 specialized roles, routable to local or cloud',
        '0-tok Cartographer embedded in the engine',
        'Compilation self-correction + step-by-step trace',
      ],
      details:
        'Architect/orchestrator, UX/UI designer · coder · refactoring and reviewer: each role can be routed independently to a local LLM or a cloud provider. The orchestrator chains the steps, self-corrects compilation and traces every decision.',
    },
    {
      icon: 'ri-command-line',
      title: '⌘K palette & shortcuts',
      accent: 'x',
      bullets: [
        'Search Settings right from the ⌘K palette',
        'Personal multi-agent presets, custom agent colors',
        'Rewind to before any chat turn',
      ],
      details:
        'Native live-filtered command palette (⌘K / Ctrl+K): full keyboard navigation, global settings search, multi-agent presets with a detail of what each preset changes, agent permission modes (read-only, approval, autonomous) and chat rewind. Token cost estimate in the input area, budgets with automatic stop and pricing registry.',
    },
    {
      icon: 'ri-layout-3-line',
      title: '3-panel workspace',
      accent: 'neutral',
      bullets: [
        'Projects, real-time chat and code review side by side',
        '@file / @tool / @mcp mentions and attachments',
        'Line-by-line git diff, granular undo, HUD artifacts',
      ],
      details:
        'Multi-project menu with auto-titled conversations, resizable code review drawer, per-file targeted undo, checkpoint restore, and built-in preview of generated code, HTML, Markdown and SVG.',
    },
    {
      icon: 'ri-dashboard-3-line',
      title: 'Real-time HUD & ecosystem',
      accent: 'x',
      bullets: [
        'Native hardware telemetry (CPU, GPU, RAM, temperature)',
        'MCP servers + persistent project memory',
        'AI-driven Git & PRs, one-click GitHub connection',
      ],
      details:
        'Context bar stacked per sub-agent with /compact compaction, API token quota tracking and full trace export (audit). Branches, commits, PRs and GitHub issues in one click (OAuth Device Flow), suggested titles and semver bumps, auto-detected project validation.',
    },
  ],
};

/** Commandes affichées dans la maquette dynamique de la palette ⌘K. */
export const paletteCommands: Record<Locale, PaletteCommand[]> = {
  fr: [
    { icon: 'ri-search-line', label: 'Rechercher dans les Paramètres…', hint: '⌘K', group: 'Navigation' },
    { icon: 'ri-team-line', label: 'Preset multi-agents : Équipe produit', hint: '⌘⇧P', group: 'Agents' },
    { icon: 'ri-palette-line', label: 'Changer la couleur de l’agent Codeur', hint: '', group: 'Agents' },
    { icon: 'ri-arrow-go-back-line', label: 'Revenir à avant le tour #12', hint: '⌘Z', group: 'Discussion' },
    { icon: 'ri-shield-check-line', label: 'Mode permission : validation requise', hint: '⌘⇧M', group: 'Agents' },
    { icon: 'ri-money-dollar-circle-line', label: 'Estimer le coût de la requête', hint: '⌘⇧C', group: 'Budgets' },
    { icon: 'ri-settings-3-line', label: 'Ouvrir les Paramètres', hint: '⌘,', group: 'Navigation' },
  ],
  en: [
    { icon: 'ri-search-line', label: 'Search Settings…', hint: '⌘K', group: 'Navigation' },
    { icon: 'ri-team-line', label: 'Multi-agent preset: Product team', hint: '⌘⇧P', group: 'Agents' },
    { icon: 'ri-palette-line', label: 'Change Coder agent color', hint: '', group: 'Agents' },
    { icon: 'ri-arrow-go-back-line', label: 'Rewind to before turn #12', hint: '⌘Z', group: 'Chat' },
    { icon: 'ri-shield-check-line', label: 'Permission mode: approval required', hint: '⌘⇧M', group: 'Agents' },
    { icon: 'ri-money-dollar-circle-line', label: 'Estimate request cost', hint: '⌘⇧C', group: 'Budgets' },
    { icon: 'ri-settings-3-line', label: 'Open Settings', hint: '⌘,', group: 'Navigation' },
  ],
};
