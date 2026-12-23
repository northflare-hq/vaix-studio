## Git

- Activation guidée de Git (ou mise en ligne du projet) si nécessaire.
- Sélecteur de branche, **nouvelle branche** (éventuellement liée à un ticket), revue des diffs.
- **Préparer une PR** : vérifications automatiques, calcul de la version (SemVer) et description.

## Intégrations — organisées par capacité

Une connexion est créée une fois (Paramètres › Intégrations), puis chaque projet choisit ses sources **capacité par capacité** (onglet Intégrations du projet).

| Capacité | Outils |
| --- | --- |
| **Tickets** (plusieurs sources possibles) | YouTrack, Jira, Linear, Trello, GitHub Issues, GitLab, Sentry |
| **Documentation** | YouTrack (articles), Notion, Confluence |
| **Forge** | GitHub, GitLab |
| **Incidents / observabilité** | Sentry |
| **Notifications** | Slack, Discord, Microsoft Teams, Matrix |

### Fonctions associées

- **Tableau de tickets unifié** : tickets chargés par source, filtres ; une source en échec reste visible avec un badge explicatif.
- **Sélecteur « Ticket »** commun (en-tête de discussion, création de branche) ; démarrer une discussion depuis un ticket ou une user story génère un prompt ciblé.
- **Workflow des tickets** : transitions automatiques (ex. ticket passé en « fait » quand la branche liée est fusionnée).
- **Partager un artefact** vers YouTrack, Notion ou Confluence ; les liens « Prompt N » des documents publiés rouvrent la demande dans >AIx STUDIO (lien profond `vaix://`).

## Serveurs MCP

Ajout, test et utilisation de serveurs MCP `stdio` (préconfigurations SQLite et PostgreSQL ou serveurs personnalisés). Connexions persistantes, outils appelés directement dans la boucle des agents.

## Bibliothèque de documents

Gestionnaire central des documents d'un projet : pièces jointes, artefacts produits par l'IA (Markdown, HTML, SVG, code, diagrammes), documents d'équipe.

- **Modes de contexte** par document : *désactivé*, *à la demande* (l'agent le lit s'il en a besoin), *épinglé* (toujours fourni).
- Les agents voient un index léger et lisent un document à la demande.
- Vue **avant/après** des artefacts avec un repère par ligne modifiée.

## Journal du projet

- **État du projet** : synthèses des avancées significatives, réglable (à chaque tour, en local, désactivé).
- **Journal d'évolution** par sujet, avec liens vers les demandes d'origine ; synthèse reprise, arrêtable, sans notes perdues.
