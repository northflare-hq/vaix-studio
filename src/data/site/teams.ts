import type { Locale } from '../../composables/useLocale';
import type { BetaCta, TeamFeature } from './types';

export const teamFeatures: Record<Locale, TeamFeature[]> = {
  fr: [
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
  en: [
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
};

export const betaCta: Record<Locale, BetaCta> = {
  fr: {
    label: "S'inscrire à la beta",
    href: 'mailto:beta@vaix-studio.fr?subject=Inscription%20beta%20%C3%A9quipes',
    note: "Accès progressif — liste d'attente par ordre d'inscription.",
  },
  en: {
    label: 'Join the beta',
    href: 'mailto:beta@vaix-studio.fr?subject=Beta%20registration%20teams',
    note: 'Progressive access — waitlist by registration order.',
  },
};
