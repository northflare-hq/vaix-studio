import type { Locale } from '../../composables/useLocale';
import type { Integration } from './types';

/** Intégrations tierces connectables à >AIx STUDIO (unifiées depuis la v0.14.0). */
export const integrations: Record<Locale, Integration[]> = {
  fr: [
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
      icon: 'simple-icons:youtrack',
      name: 'YouTrack',
      description:
        'Ticketing (issues, sprints, branches) et base de connaissances (KB) : vos agents lisent et alimentent la documentation interne, et résolvent les tickets directement.',
      status: 'active',
      accent: 'from-vaix-pink to-vaix-violet',
    },
    {
      icon: 'ri-discord-fill',
      name: 'Discord',
      description:
        'Notifications temps réel, résumés de session et alertes d’équipe envoyés directement sur vos salons Discord via webhooks.',
      status: 'active',
      accent: 'from-vaix-blue to-vaix-violet',
    },
    {
      icon: 'ri-rocket-line',
      name: "D'autres intégrations",
      description:
        'Slack, Notion, Figma… de nouvelles connexions arrivent bientôt pour alimenter encore plus le contexte de vos agents.',
      status: 'soon',
      accent: 'from-vaix-violet to-vaix-pink',
    },
  ],
  en: [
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
      icon: 'simple-icons:youtrack',
      name: 'YouTrack',
      description:
        'Ticketing (issues, sprints, branches) and Knowledge Base (KB): your agents read and update internal documentation, and resolve tickets directly.',
      status: 'active',
      accent: 'from-vaix-pink to-vaix-violet',
    },
    {
      icon: 'ri-discord-fill',
      name: 'Discord',
      description:
        'Real-time notifications, session summaries and team alerts pushed directly to your Discord channels via webhooks.',
      status: 'active',
      accent: 'from-vaix-blue to-vaix-violet',
    },
    {
      icon: 'ri-rocket-line',
      name: 'More integrations',
      description:
        'Slack, Notion, Figma… new connections are coming soon to feed your agents with even more context.',
      status: 'soon',
      accent: 'from-vaix-violet to-vaix-pink',
    },
  ],
};
