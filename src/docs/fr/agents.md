## La discussion

- Streaming en temps réel, annulation à tout moment.
- **Requête en arrière-plan** : fermer la fenêtre pendant un traitement la masque, et l'IA continue. Une icône (barre des menus sur macOS, zone de notification sur Windows) ou le Dock permet de la rouvrir. Une notification prévient quand la réponse est prête ou quand l'IA attend une validation. **Quitter** depuis le menu de l'app ou l'icône propose de continuer en arrière-plan, de quitter et reprendre plus tard, d'arrêter et quitter, ou d'annuler. Une demande de validation ou de précision attend votre réponse sans limite de durée, fenêtre ouverte ou masquée : sans réponse, rien n'est accepté ni refusé à votre place. L'ordinateur ne se met pas en veille de lui-même pendant que l'IA travaille (il le peut quand elle attend votre réponse), mais fermer le capot peut la suspendre. Sur macOS, « Quitter » depuis le Dock arrête l'app sans demander.
- **Pause et reprise** : le bouton **Pause** (zone de saisie, bloc « Réflexion de l'IA » ou `⌘K`) arrête l'IA entre deux étapes. Elle termine d'abord l'appel au modèle ou la commande en cours, pour ne rien perdre, puis ne consomme plus de tokens jusqu'à **Reprendre**. Pendant la pause, vous pouvez ajouter un message à la demande ou modifier des fichiers : à la reprise, l'IA est prévenue des fichiers changés. La pause tient tant que l'app est ouverte, même fenêtre masquée ; quitter l'app arrête la requête. Une pause demandée trop tard, pendant la réponse finale, met seulement les messages en attente en pause.
- **Panne du réseau ou du fournisseur** : si le modèle ne répond plus, l'IA attend et réessaie seule, puis continue là où elle en est. L'erreur est affichée, avec **Réessayer** et **Arrêter**. Si la panne dure plus de 30 minutes, ou s'il faut agir (clé refusée, quota épuisé, modèle introuvable), la requête est gardée sous forme de requête interrompue : corrigez le réglage ou changez de modèle, puis choisissez **Reprendre**. Les modèles de secours configurés sont essayés d'abord. Une réponse coupée en cours de route est redemandée trois fois au plus, car chaque essai peut consommer des tokens. Pendant la relecture finale, l'attente est limitée à 5 minutes, puis la réponse est rendue sans elle.
- **Requête interrompue** : si vous choisissez **Quitter et reprendre plus tard**, ou si l'app se ferme ou plante avant la réponse, une carte apparaît dans la discussion au redémarrage, avec les étapes faites et les fichiers modifiés depuis le début de la requête. **Reprendre** continue la même demande là où l'IA s'était arrêtée : elle garde le plan et les étapes terminées, et retrouve ses échanges avec le modèle. Les fichiers modifiés entre-temps lui sont signalés. L'appel au modèle ou la commande en cours au moment de la coupure est à refaire, et le contexte est renvoyé une fois au modèle. Une revue de branche repart du début ; après une mise à jour de l'app, l'IA refait son plan à partir des fichiers déjà faits. **Abandonner** garde le travail fait et le rattache à la discussion. Dans les deux cas, toutes les modifications de la requête peuvent être restaurées. Si le projet est passé sur une autre branche depuis, la carte propose d'y revenir, ou de reprendre sur la branche actuelle avec un nouveau plan. Rien ne repart sans votre accord. La trace de la requête (plan, échanges avec le modèle, qui contiennent des extraits de vos fichiers, et état des fichiers) reste sur votre ordinateur, n'est pas partagée avec l'équipe et est effacée dès la réponse.
- **Écrire pendant que l'IA travaille** : la zone de saisie reste active. Le message se met en attente au-dessus et part comme une nouvelle demande après la réponse. **Ajouter à la demande en cours** le transmet à l'IA à sa prochaine étape, sans perdre le travail fait ; il rejoint alors votre demande d'origine dans la discussion. Trop tard (vérification ou rédaction de la réponse), ou si l'ajout demande une modification alors que la demande en cours est une simple question, il part après. Un message en attente se modifie ou se supprime. Après un arrêt, un échec, un travail inachevé ou un redémarrage de l'app, la file est en pause et rien ne part sans votre accord.
- **Réflexion** du modèle (quand le fournisseur la fournit) : affichée dans la discussion pendant tout le travail de l'IA, elle s'efface quand la réponse finale arrive et reste consultable dans le bloc « Réflexion de l'IA ».
- Pièces jointes : fichiers et images (modèles multimodaux).
- Rendu Markdown, coloration syntaxique, diagrammes **Mermaid**, icône de langage pour chaque fichier cité.
- **Plan d'action** suivi en direct (cases cochées au fil de l'exécution).
- **Trace des agents** : arbre des étapes et vagues, rôle et modèle utilisés, durée.
- **Carte de vérification** : résultat des contrôles lancés après modification.
- **Fichiers modifiés** : liste avec lignes ajoutées / supprimées.
- Rail de navigation entre les messages, pouces haut/bas sur chaque réponse, copier / relancer une demande.
- **Saisie requise** : l'agent peut poser une question et attendre votre réponse.

## Commandes /

| Commande | Effet |
|---|---|
| `/plan <objectif>` | Produit un plan d'action structuré sans toucher au code. |
| `/test [commande]` | Lance les vérifications du projet (build, tests) et en fait la synthèse. |
| `/compact` | Allège le contexte envoyé au modèle sans effacer l'historique affiché. |
| `/diff` ou `/review` | Ouvre la revue des modifications Git. |
| `/rules [consigne]` | Affiche les règles du projet ou en ajoute une (`AGENTS.md`, `.agents/rules/`). |
| `/mcp` | Ouvre la gestion des serveurs MCP. |
| `/clear` | Vide l'écran de la discussion active. |
| `/help` | Aide des commandes et mentions. |

## Mentions @

- `@file:<chemin>` — injecte un fichier du projet.
- `@tool:<nom>` — invoque un outil précis.
- `@mcp:<serveur>` — interroge un serveur MCP.
- `@ticket:<outil>:<clé>` — joint un ticket du projet, avec sa description et ses commentaires.
- `@doc:<page>` — joint une page de la documentation connectée au projet.
- `@source:<outil>` — demande à l'agent de chercher d'abord dans cet outil connecté.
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
3. **Architecte / Orchestrateur** — analyse et plan ; répartit le travail en vagues et lots. Une question simple passe directement à l'agent, qui répond sans plan d'action.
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
- **Exécution** : `run_command` (sortie en direct dans l'onglet **Terminal**).
- **Web** : `web_search`, `fetch_url`.
- **Interface** : `inspect_dom` (inspecteur DOM pour diagnostiquer une interface, clics et saisies pour tester un parcours).
- **Projet** : `search_project_sources`, `read_project_source` (tickets et documentation connectés au projet, en lecture seule).
- **Divers** : `create_artifact`, `update_plan_step`, `mcp_call`, lecture des documents de la bibliothèque.

## Terminal en direct

- L'onglet **Terminal** du panneau de droite affiche en direct les commandes lancées par l'IA et les vérifications du projet, avec leur état et leur durée.
- **Répondre à une commande** : quand une commande de l'IA attend une saisie (question, menu, mot de passe), l'app le signale et l'utilisateur répond dans le terminal. Sans réponse sous 2 minutes, la commande est arrêtée. Sous Windows, la saisie est en **BETA**.
- **Terminal libre** : le bouton **+** (ou `⌘K` › *Ouvrir un nouveau terminal*) ouvre le shell de l'utilisateur dans le dossier du projet, y compris pour un serveur de développement. Plusieurs terminaux peuvent rester ouverts ; l'IA ne voit pas ce qui s'y passe. Fermer un terminal, ou l'app, arrête les programmes qui y tournent.
- **Contrôles avant push** : ils s'affichent aussi en direct ; un clic sur un contrôle, sous la review, ouvre sa sortie.
- Pour ses propres commandes, l'IA lit ce qui s'affiche dans le terminal, mais pas les saisies masquées comme les mots de passe. Les sorties affichées dans cet onglet restent en mémoire jusqu'à la fermeture de l'app.
- **Aspect** (Paramètres › Apparence & HUD) : console sombre, claire ou accordée à l'interface, et cinq polices au choix (VT323, Geist Pixel, Handjet, Bitcount Prop Single, Ubuntu Sans Mono).
- **Ouvrir dans mon terminal** : un bouton ouvre le dossier du projet dans l'application de terminal de l'utilisateur, à choisir dans les réglages s'il en a plusieurs. macOS : Terminal, iTerm, Warp, Ghostty, kitty, Alacritty, WezTerm ; Windows : Windows Terminal, PowerShell, invite de commandes.
- Les vérifications automatiques restent en lecture seule. Les commandes de l'IA qui ne se terminent pas (serveur de développement, mode `--watch`) restent refusées.

## Page testée en direct

- L'onglet **Page** du panneau de droite montre en direct la page que l'IA ouvre pour vérifier un rendu : adresse locale ou dossier de build, taille d'écran (ordinateur ou mobile), puis image finale.
- Un aperçu de la page s'affiche aussi dans la discussion, pendant le test puis sous la réponse ; sa flèche ouvre l'onglet Page. Il disparaît avec les images, à la fermeture de l'app.
- Les problèmes relevés sont listés sous la page : erreurs de console ou de réseau, débordement, contraste faible, chevauchement, image cassée.
- **Arrêter** interrompt le test en cours, depuis l'aperçu ou l'onglet Page : le navigateur et le serveur temporaire se ferment, et l'IA continue sans ce contrôle. Un serveur que vous avez lancé vous-même n'est pas arrêté.
- **Test interactif** : l'IA peut cliquer, remplir un champ, choisir dans une liste, appuyer sur une touche et vérifier qu'un texte apparaît, par exemple pour tester un menu ou un formulaire. Un repère montre où elle agit, et la liste des actions indique celles qui réussissent ou échouent (élément introuvable, désactivé ou recouvert). Un champ se désigne par son libellé ou son texte d'aide ; si aucun ne correspond et qu'un seul champ est à l'écran, l'IA l'utilise et le signale. L'IA reçoit la liste des champs et des boutons visibles. La page construite est trouvée quel que soit le nom de son dossier, sans la confondre avec ses sources ; s'il y en a plusieurs, l'IA choisit dans la liste. Tester la page ou lancer une commande n'est plus compté comme une boucle de lecture.
- **Garde-fous du test interactif** : si un autre projet répond à l'adresse demandée (même port), l'app refuse de l'ouvrir, sauf si l'utilisateur a cité ce port dans la discussion (vérification disponible sur macOS et Linux). La page ne peut pas ouvrir de site externe ni de nouvel onglet, les téléchargements sont bloqués, et les demandes de confirmation de la page (« Supprimer ? ») sont refusées, sauf si l'IA demande explicitement à les accepter. En modes *Lecture seule* et *Validation des écritures*, l'app demande l'accord de l'utilisateur en listant les actions. En mode *Autonome*, elles s'exécutent sans demander : sur une application reliée à de vraies données, elles peuvent les modifier.
- L'utilisateur suit la page sans pouvoir y intervenir. Les images restent sur le poste, en mémoire, jusqu'à la fermeture de l'app.
- Un navigateur Chromium (Chrome, Edge, Brave ou Chromium) doit être installé. Seules les adresses locales sont ouvertes.

## Édition du code

- Stratégie adaptative : réécriture complète pour les petits fichiers, blocs `SEARCH/REPLACE` au-delà.
- Applicateur **tolérant** sur 4 niveaux (exact, espaces de fin, réindentation, ellipses et similarité).
- Protection contre les fichiers tronqués, garde syntaxique, boucle d'auto-réparation.
- **Décodage contraint** pour réparer les appels d'outils mal formés des modèles locaux.

## Revue de branche

Revue multi-thread d'une branche complète, rapport Markdown classé par sévérité.
