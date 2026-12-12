import type { Locale } from '../composables/useLocale';

export interface FeatureGroup {
  icon: string;
  title: string;
  accent: 'ai' | 'x' | 'neutral';
  bullets: string[];
  details: string;
}

export interface KeyMetric {
  value: string;
  label: string;
}

export interface AgentRole {
  icon: string;
  name: string;
  mission: string;
  target: string;
}

export interface StackItem {
  icon: string;
  name: string;
  detail: string;
}

export interface TeamFeature {
  icon: string;
  title: string;
  description: string;
}

export interface BetaCta {
  label: string;
  href: string;
  note: string;
}

export interface Integration {
  name: string;
  description: string;
  icon: string;
  status: 'active' | 'soon';
  accent: string;
}

/** Commande affichée dans la maquette dynamique de la palette ⌘K. */
export interface PaletteCommand {
  icon: string;
  label: string;
  hint: string;
  group: string;
}

/** Données éditoriales complètes du site pour une langue donnée. */
export interface SiteData {
  featureGroups: FeatureGroup[];
  keyMetrics: KeyMetric[];
  agents: AgentRole[];
  stack: StackItem[];
  providers: string[];
  downloads: { os: string; detail: string; icon: string; href: string; label: string }[];
  teamFeatures: TeamFeature[];
  betaCta: BetaCta;
  integrations: Integration[];
  paletteCommands: PaletteCommand[];
}

/** Données du site indexées par langue (FR par défaut, EN complet). */
export const siteData: Record<Locale, SiteData> = {
  fr: {
    /** 5 groupes thématiques affichés dans la section Fonctionnalités (puces scannables + détails repliés). */
    featureGroups: [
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

    /** Bandeau de chiffres-clés affiché sous le hero. */
    keyMetrics: [
      { value: '100 %', label: 'Rust natif' },
      { value: '0', label: 'dépendance Python' },
      { value: '3+1', label: 'agents + Cartographe 0-tok' },
      { value: '7+1', label: 'fournisseurs cloud + local' },
      { value: 'v0.19.0', label: 'dernière release' },
      { value: '⌘K', label: 'palette de commandes' },
    ],

    agents: [
      {
        icon: 'ri-radar-line',
        name: 'Cartographe 0-tok',
        mission: 'Construit la repo-map légère sans brûler de tokens — embarqué dans le moteur de >AIx STUDIO.',
        target: 'Moteur natif',
      },
      {
        icon: 'ri-compasses-2-line',
        name: 'Architecte & Orchestrateur',
        mission: "Conçoit l'architecture et pilote le pipeline complet jusqu'à la synthèse.",
        target: 'Cloud / local',
      },
      {
        icon: 'ri-palette-line',
        name: 'Designer UX/UI · Codeur · Refactoring',
        mission: "Définit l'expérience utilisateur, écrit le code, le restructure et le nettoie.",
        target: 'Cloud / local',
      },
      {
        icon: 'ri-flask-line',
        name: 'Reviewer',
        mission: 'Valide la qualité du code et la bonne exécution des tests automatiques.',
        target: 'Local',
      },
    ],

    stack: [
      { icon: 'ri-vuejs-line', name: 'Vue 3.5', detail: 'Interface réactive en TypeScript strict' },
      { icon: 'ri-brush-line', name: 'Tailwind CSS', detail: 'Design system utilitaire sur mesure' },
      { icon: 'ri-smartphone-line', name: 'Tauri v2', detail: 'Binaire desktop natif ultra-léger' },
      { icon: 'ri-braces-line', name: 'Rust 2021', detail: 'Moteur IA, patcher et repo-map natifs' },
      { icon: 'ri-brain-line', name: 'Ollama, Llama.cpp, LM Studio,...', detail: 'LLM locaux 8K–16K optimisés GPU' },
      { icon: 'ri-cloud-line', name: '7 fournisseurs cloud', detail: 'Gemini, OpenAI, Anthropic, DeepSeek…' },
    ],

    providers: [
      'Gemini', 'OpenAI', 'Anthropic', 'DeepSeek', 'OpenRouter', 'Groq', 'Cerebras', 'Mistral', 'LLM local',
    ],

    downloads: [
      {
        os: 'macOS',
        detail: 'Universal (Apple Silicon & Intel) — .dmg',
        icon: 'ri-apple-fill',
        href: 'https://github.com/vAIx-Studio/get-vAIx-Studio/releases',
        label: 'Télécharger pour macOS',
      },
      {
        os: 'Windows',
        detail: 'x64 — .msi / .exe',
        icon: 'ri-windows-fill',
        href: 'https://github.com/vAIx-Studio/get-vAIx-Studio/releases',
        label: 'Télécharger pour Windows',
      },
    ],

    teamFeatures: [
      {
        icon: 'ri-group-line',
        title: 'Espaces partagés',
        description:
          "Invitez votre équipe dans un espace commun : projets, conversations et artefacts HUD visibles par tous les membres.",
      },
      {
        icon: 'ri-shield-user-line',
        title: 'Rôles & permissions',
        description:
          "Lead ou développeur par projet : contrôlez, partagez et harmonisez les agents de votre équipe, consultez la télémétrie.",
      },
      {
        icon: 'ri-refresh-line',
        title: 'Synchro temps réel',
        description:
          "Conversations, traces d'exécution et quotas de tokens synchronisés en direct entre les postes macOS et Windows de l'équipe.",
      },
    ],

    betaCta: {
      label: "S'inscrire à la beta",
      href: 'mailto:beta@vaix.studio?subject=Inscription%20beta%20%C3%A9quipes',
      note: "Accès progressif — liste d'attente par ordre d'inscription.",
    },

    /** Intégrations tierces connectables à >AIx STUDIO (unifiées depuis la v0.14.0). */
    integrations: [
      {
        icon: 'ri-github-fill',
        name: 'GitHub',
        description:
          "OAuth Device Flow en un clic : branches, commits, pull requests et issues pilotés par l'IA, directement depuis la conversation.",
        status: 'active',
        accent: 'from-vaix-cyan to-vaix-blue',
      },
      {
        icon: 'ri-gitlab-fill',
        name: 'GitLab',
        description:
          'Merge requests, issues et pipelines GitLab alimentent le contexte des agents, comme GitHub.',
        status: 'active',
        accent: 'from-vaix-orange to-vaix-red',
      },
      {
        icon: 'ri-trello-fill',
        name: 'Trello',
        description:
          'Vos tableaux et cartes deviennent des tâches actionnables : les agents lisent le board, créent des branches et mettent à jour les cartes.',
        status: 'active',
        accent: 'from-vaix-blue to-vaix-violet',
      },
      {
        icon: 'simple-icons:jira',
        name: 'Jira',
        description:
          'Tickets Jira transformés en tâches d’agent : lecture du sprint, création de branches et commentaires automatiques.',
        status: 'active',
        accent: 'from-vaix-blue to-vaix-cyan',
      },
      {
        icon: 'simple-icons:linear',
        name: 'Linear',
        description:
          'Issues Linear actionnables depuis la palette ⌘K et la discussion : assignation, branches et mises à jour en un geste.',
        status: 'active',
        accent: 'from-vaix-violet to-vaix-pink',
      },
      {
        icon: 'ri-chat-3-line',
        name: 'Matrix',
        description:
          'Notifications et résumés de session envoyés sur vos rooms Matrix, pour suivre l’activité des agents hors de l’app.',
        status: 'active',
        accent: 'from-emerald-400 to-teal-500',
      },
      {
        icon: 'ri-rocket-line',
        name: "D'autres intégrations",
        description:
          'Slack, Notion, Figma, YouTrack… de nouvelles connexions arrivent bientôt pour alimenter encore plus le contexte de vos agents.',
        status: 'soon',
        accent: 'from-vaix-violet to-vaix-pink',
      },
    ],

    /** Commandes affichées dans la maquette dynamique de la section palette ⌘K. */
    paletteCommands: [
      { icon: 'ri-search-line', label: 'Rechercher dans les Paramètres…', hint: '⌘K', group: 'Navigation' },
      { icon: 'ri-team-line', label: 'Preset multi-agents : Équipe produit', hint: '⌘⇧P', group: 'Agents' },
      { icon: 'ri-palette-line', label: 'Changer la couleur de l’agent Codeur', hint: '', group: 'Agents' },
      { icon: 'ri-arrow-go-back-line', label: 'Revenir à avant le tour #12', hint: '⌘Z', group: 'Discussion' },
      { icon: 'ri-shield-check-line', label: 'Mode permission : validation requise', hint: '⌘⇧M', group: 'Agents' },
      { icon: 'ri-money-dollar-circle-line', label: 'Estimer le coût de la requête', hint: '⌘⇧C', group: 'Budgets' },
      { icon: 'ri-settings-3-line', label: 'Ouvrir les Paramètres', hint: '⌘,', group: 'Navigation' },
    ],
  },

  en: {
    featureGroups: [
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

    keyMetrics: [
      { value: '100 %', label: 'native Rust' },
      { value: '0', label: 'Python dependency' },
      { value: '3+1', label: 'agents + 0-tok Cartographer' },
      { value: '7+1', label: 'cloud providers + local' },
      { value: 'v0.19.0', label: 'latest release' },
      { value: '⌘K', label: 'command palette' },
    ],

    agents: [
      {
        icon: 'ri-radar-line',
        name: '0-tok Cartographer',
        mission: 'Builds the lightweight repo-map without burning tokens — embedded in the >AIx STUDIO engine.',
        target: 'Native engine',
      },
      {
        icon: 'ri-compasses-2-line',
        name: 'Architect & Orchestrator',
        mission: 'Designs the architecture and drives the full pipeline through to the final synthesis.',
        target: 'Cloud / local',
      },
      {
        icon: 'ri-palette-line',
        name: 'UX/UI Designer · Coder · Refactoring',
        mission: 'Defines the user experience, writes the code, restructures and cleans it up.',
        target: 'Cloud / local',
      },
      {
        icon: 'ri-flask-line',
        name: 'Reviewer',
        mission: 'Validates code quality and the successful run of automated tests.',
        target: 'Local',
      },
    ],

    stack: [
      { icon: 'ri-vuejs-line', name: 'Vue 3.5', detail: 'Reactive UI in strict TypeScript' },
      { icon: 'ri-brush-line', name: 'Tailwind CSS', detail: 'Custom utility design system' },
      { icon: 'ri-smartphone-line', name: 'Tauri v2', detail: 'Ultra-light native desktop binary' },
      { icon: 'ri-braces-line', name: 'Rust 2021', detail: 'Native AI engine, patcher and repo-map' },
      { icon: 'ri-brain-line', name: 'Ollama, Llama.cpp, LM Studio,...', detail: 'Local LLMs 8K–16K, GPU-optimized' },
      { icon: 'ri-cloud-line', name: '7 cloud providers', detail: 'Gemini, OpenAI, Anthropic, DeepSeek…' },
    ],

    providers: [
      'Gemini', 'OpenAI', 'Anthropic', 'DeepSeek', 'OpenRouter', 'Groq', 'Cerebras', 'Mistral', 'Local LLM',
    ],

    downloads: [
      {
        os: 'macOS',
        detail: 'Universal (Apple Silicon & Intel) — .dmg',
        icon: 'ri-apple-fill',
        href: 'https://github.com/vAIx-Studio/get-vAIx-Studio/releases',
        label: 'Download for macOS',
      },
      {
        os: 'Windows',
        detail: 'x64 — .msi / .exe',
        icon: 'ri-windows-fill',
        href: 'https://github.com/vAIx-Studio/get-vAIx-Studio/releases',
        label: 'Download for Windows',
      },
    ],

    teamFeatures: [
      {
        icon: 'ri-group-line',
        title: 'Shared spaces',
        description:
          'Invite your team into a shared space: projects, conversations and HUD artifacts visible to every member.',
      },
      {
        icon: 'ri-shield-user-line',
        title: 'Roles & permissions',
        description:
          'Lead or developer per project: control, share and harmonize your team’s agents, and check telemetry.',
      },
      {
        icon: 'ri-refresh-line',
        title: 'Real-time sync',
        description:
          'Conversations, execution traces and token quotas synced live across your team’s macOS and Windows machines.',
      },
    ],

    betaCta: {
      label: 'Join the beta',
      href: 'mailto:beta@vaix.studio?subject=Beta%20registration%20teams',
      note: 'Progressive access — waitlist by registration order.',
    },

    integrations: [
      {
        icon: 'ri-github-fill',
        name: 'GitHub',
        description:
          'One-click OAuth Device Flow: branches, commits, pull requests and issues driven by the AI, straight from the chat.',
        status: 'active',
        accent: 'from-vaix-cyan to-vaix-blue',
      },
      {
        icon: 'ri-gitlab-fill',
        name: 'GitLab',
        description:
          'GitLab merge requests, issues and pipelines feed the agents’ context, just like GitHub.',
        status: 'active',
        accent: 'from-vaix-orange to-vaix-red',
      },
      {
        icon: 'ri-trello-fill',
        name: 'Trello',
        description:
          'Your boards and cards become actionable tasks: agents read the board, create branches and update cards.',
        status: 'active',
        accent: 'from-vaix-blue to-vaix-violet',
      },
      {
        icon: 'simple-icons:jira',
        name: 'Jira',
        description:
          'Jira tickets turned into agent tasks: sprint reading, branch creation and automatic comments.',
        status: 'active',
        accent: 'from-vaix-blue to-vaix-cyan',
      },
      {
        icon: 'simple-icons:linear',
        name: 'Linear',
        description:
          'Linear issues actionable from the ⌘K palette and the chat: assignment, branches and updates in one gesture.',
        status: 'active',
        accent: 'from-vaix-violet to-vaix-pink',
      },
      {
        icon: 'ri-chat-3-line',
        name: 'Matrix',
        description:
          'Notifications and session summaries pushed to your Matrix rooms, to follow agent activity outside the app.',
        status: 'active',
        accent: 'from-emerald-400 to-teal-500',
      },
      {
        icon: 'ri-rocket-line',
        name: 'More integrations',
        description:
          'Slack, Notion, Figma, YouTrack… new connections are coming soon to feed your agents with even more context.',
        status: 'soon',
        accent: 'from-vaix-violet to-vaix-pink',
      },
    ],

    paletteCommands: [
      { icon: 'ri-search-line', label: 'Search Settings…', hint: '⌘K', group: 'Navigation' },
      { icon: 'ri-team-line', label: 'Multi-agent preset: Product team', hint: '⌘⇧P', group: 'Agents' },
      { icon: 'ri-palette-line', label: 'Change Coder agent color', hint: '', group: 'Agents' },
      { icon: 'ri-arrow-go-back-line', label: 'Rewind to before turn #12', hint: '⌘Z', group: 'Chat' },
      { icon: 'ri-shield-check-line', label: 'Permission mode: approval required', hint: '⌘⇧M', group: 'Agents' },
      { icon: 'ri-money-dollar-circle-line', label: 'Estimate request cost', hint: '⌘⇧C', group: 'Budgets' },
      { icon: 'ri-settings-3-line', label: 'Open Settings', hint: '⌘,', group: 'Navigation' },
    ],
  },
};
