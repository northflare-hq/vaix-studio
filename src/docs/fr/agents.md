## La discussion

- Streaming en temps réel, affichage de la **réflexion** du modèle (quand le fournisseur la fournit), annulation à tout moment.
- Pièces jointes : fichiers et images (modèles multimodaux).
- Rendu Markdown, coloration syntaxique, diagrammes **Mermaid**, icône de langage pour chaque fichier cité.
- **Plan d'action** suivi en direct (cases cochées au fil de l'exécution).
- **Trace des agents** : arbre des étapes et vagues, rôle et modèle utilisés, durée.
- **Carte de vérification** : résultat des contrôles lancés après modification.
- **Fichiers modifiés** : liste avec lignes ajoutées / supprimées.
- Rail de navigation entre les messages, pouces haut/bas sur chaque réponse, copier / relancer une demande.
- **Saisie requise** : l'agent peut poser une question et attendre votre réponse.

## Commandes `/`

| Commande | Effet |
| --- | --- |
| `/plan <objectif>` | Produit un plan d'action structuré sans toucher au code. |
| `/test [commande]` | Lance les vérifications du projet (build, tests) et en fait la synthèse. |
| `/compact` | Allège le contexte envoyé au modèle sans effacer l'historique affiché. |
| `/diff` ou `/review` | Ouvre la revue des modifications Git. |
| `/rules [consigne]` | Affiche les règles du projet ou en ajoute une (`AGENTS.md`, `.agents/rules/`). |
| `/mcp` | Ouvre la gestion des serveurs MCP. |
| `/clear` | Vide l'écran de la discussion active. |
| `/help` | Aide des commandes et mentions. |

## Mentions `@`

- `@file:<chemin>` — injecte un fichier du projet.
- `@tool:<nom>` — invoque un outil précis.
- `@mcp:<serveur>` — interroge un serveur MCP.
- `@rules` — cible l'ajout ou la modification d'une règle projet.

## Contexte et mémoire

- **Contexte du projet** : consignes permanentes, communes à toutes les conversations.
- **Objectif / mémoire de la conversation** : propre à chaque discussion, modifiable et réinitialisable.
- **Règles projet** : `AGENTS.md` et `.agents/rules/*.md` sont lus automatiquement.
- Fichiers ignorés : `.gitignore`, `.aiderignore`, `.studioignore`.
- **Compactage** automatique ou manuel avec alertes (70 % / 80 % / 95 % de la fenêtre).
- **Inspecteur de contexte** (niveau Architecte) : ce que chaque agent reçoit réellement, par catégorie.

## Comment le moteur traite une demande

1. **Détection du besoin** — le modèle configuré décide lui-même si la demande attend une modification, un document ou une réponse (aucune liste de mots-clés).
2. **Cartographe** — carte du dépôt (signatures, graphe de symboles) calculée localement, **sans tokens**.
3. **Architecte / Orchestrateur** — analyse et plan ; répartit le travail en vagues et lots.
4. **Exécution** — Codeur, Designer UI/UX, Refactoring, Terminal, Recherche web… selon le plan, avec outils.
5. **Reviewer & QA** — relecture et vérifications (compilation, tests) avec auto-correction.
6. **Synthèse** — l'Architecte résume ce qui a été fait.

## Rôles d'agents et routage

- Rôles disponibles : Architecte & Orchestrateur, Cartographe (0 token), Designer UI/UX, Codeur, Refactoring, Testeur / Reviewer, Recherche & Web, Synthétiseur.
- Chaque rôle est **routable** vers n'importe quel fournisseur et modèle (local ou cloud), avec **replis** automatiques en cas d'erreur, de quota ou de délai de récupération par modèle.
- **Couleur** personnalisable par agent (trace et HUD).
- **Presets** : profils de routage prêts à l'emploi + **presets personnels**, avec le détail de ce que chaque preset change. Le preset actif se choisit dans la zone de saisie.
- **Stack agents** : enregistrer et partager sa configuration de rôles.

## Outils des agents

- **Lecture et navigation** : `read_file`, `list_files`, `search_code`, `get_file_symbols`, `read_symbol`, `inspect_shared_directory`.
- **Écriture** : `write_file`, `edit_file`, `delete_file`.
- **Exécution** : `run_command` (sortie en direct).
- **Web** : `web_search`, `fetch_url`.
- **Interface** : `inspect_dom` (inspecteur DOM pour diagnostiquer une interface).
- **Divers** : `create_artifact`, `update_plan_step`, `mcp_call`, lecture des documents de la bibliothèque.

## Édition du code

- Stratégie adaptative : réécriture complète pour les petits fichiers, blocs `SEARCH/REPLACE` au-delà.
- Applicateur **tolérant** sur 4 niveaux (exact, espaces de fin, réindentation, ellipses et similarité).
- Protection contre les fichiers tronqués, garde syntaxique, boucle d'auto-réparation.
- **Décodage contraint** pour réparer les appels d'outils mal formés des modèles locaux.

## Revue de branche

Revue multi-thread d'une branche complète, rapport Markdown classé par sévérité.
