import{p as W,d as Q,w as z,n as B,o as a,c as Y,T as Z,a as o,b as J,u as t,e,f as m,_ as v,g as ee,v as te,h as k,F as E,r as G,i as _,t as s,j as X,k as S,l as O,m as ne,q as U,s as V,x as K,y as se,z as ae,A as N,B as oe,D as re,C as ie}from"./index-C2Z5zJaq.js";const le=`> [!NOTE] Version documentée
> **v0.26.0** (dernière release) — Dernière mise à jour : **2027-01-02**.

## En une phrase

>AIx STUDIO est un IDE desktop natif (macOS Universal, Windows x64) de pair-programming IA, **multi-agents** et **agnostique** : vous choisissez vos modèles (locaux ou cloud), rôle par rôle, et le moteur Rust intégré lit, planifie, modifie, vérifie et documente votre code — seul ou en équipe, avec une synchronisation chiffrée de bout en bout.

## Promesses clés

1. **100 % agnostique** — n'importe quel fournisseur cloud, n'importe quel serveur d'inférence local, n'importe quel projet ou stack.
2. **Moteur natif Rust** — aucune dépendance Python ni outil externe ; un seul binaire.
3. **Multi-agents routables** — chaque rôle (Architecte, Codeur, Reviewer…) peut tourner sur un modèle différent, local ou cloud.
4. **Pensé pour les modèles locaux** — fonctionne avec des fenêtres de contexte contraintes (8K–16K) grâce à une cartographie du code sans tokens et un éditeur tolérant.
5. **Vous gardez le contrôle** — modes de permission, approbation des outils, isolation des commandes, restauration de n'importe quel tour, coûts estimés avant l'envoi et budgets.
6. **Travail d'équipe chiffré** — canaux, passations, documents et budgets partagés via un relais « zéro connaissance ».
7. **Branché sur vos outils** — tickets, documentation, forge Git, incidents et notifications.

## Parcourir la documentation

| Thème | Pages |
| --- | --- |
| Architecture & Prise en main | [L'écosystème](#/docs/getting-started/ecosystem) · [Installation et premiers pas](#/docs/getting-started/installation) |
| Interface & Agents | [L'interface & Palette ⌘K](#/docs/usage/interface) · [Travailler avec les agents](#/docs/usage/agents) |
| Contrôle & Télémétrie | [HUD, coûts et suivi](#/docs/usage/hud-costs) · [Confiance et sécurité](#/docs/usage/trust-security) |
| Projet & Équipe | [Projet, Git et intégrations](#/docs/project/git-integrations) · [Mode Équipe (BETA)](#/docs/team/team-mode) · [>AIx-Sync — le relais](#/docs/team/vaix-sync) |
| Référence | [Plans et licences](#/docs/reference/plans-licenses) · [Carte des Paramètres](#/docs/reference/settings) · [FAQ & Glossaire](#/docs/reference/faq-glossary) |
`,ce=`## Les briques de l'écosystème

| Brique | Rôle | Pour qui |
|---|---|---|
| **>AIx STUDIO** (application desktop) | L'IDE : discussion avec les agents, code, revue, HUD, équipe. | Tous les utilisateurs |
| **Moteur multi-agents natif** (intégré à l'app) | Orchestration des rôles, outils, édition, vérification, coûts. | Interne à l'app |
| **Fournisseurs LLM** | Cloud : Gemini, OpenAI, Anthropic (Claude), DeepSeek, OpenRouter, Mistral, Groq, Cerebras. Local : tout serveur compatible OpenAI ou Ollama (llama.cpp \`llama-server\`, Ollama, LM Studio, vLLM…). | Choisis par l'utilisateur |
| **>AIx-Sync — relais officiel** | Relais chiffré zéro connaissance : synchronisation d'équipe, présence en direct, pool de crédits IA partagé, licences. | Équipes (Business), licences |
| **>AIx-Sync — serveur auto-hébergé** | Le même relais, installé chez le client (image Docker), protégé par une clé serveur signée et datée. | Enterprise, ou option Business |
| **Intégrations** | Tickets, documentation, forge, incidents, notifications (voir [Projet, Git et intégrations](#/docs/project/git-integrations)). | Projets connectés |
| **Serveurs MCP** | Outils et données exposés aux agents via le Model Context Protocol. | Utilisateurs avancés |
| **Mises à jour** | Mise à jour intégrée à l'app, signée, publiée sur GitHub. | Tous |

## Architecture globale

\`\`\`diagram:ecosystem
\`\`\`
`,ue=`## Plateformes

- **macOS Universal** (Apple Silicon et Intel) — \`.dmg\`
- **Windows x64** — \`.msi\` / \`.exe\`

## Prérequis

- **Git** : recommandé (diffs, annulation, branches, PR). L'app guide son activation si le projet n'est pas un dépôt Git ; elle ne crée jamais de dépôt sans votre accord.
- **Un modèle** : au choix
  - un **serveur LLM local** (llama.cpp \`llama-server\`, Ollama, LM Studio, vLLM… — détection automatique) ;
  - et/ou une **clé API** d'un fournisseur cloud ;
  - et/ou le **pool de crédits IA** de votre équipe.

## Premier lancement

Sur une installation neuve (aucun projet, discussion, clé cloud, serveur local, compte GitHub ou Trello, ni connexion enregistrée), un **assistant de démarrage** s'ouvre. Ses quatre étapes sont toutes passables :
1. **Vous** : langue, thème et niveau d'interface. Un lien permet de rejoindre une équipe sur invitation.
2. **Un modèle** : détection des serveurs LLM locaux (llama.cpp, LM Studio, vLLM, Ollama…) ou clé d'un fournisseur cloud. Un seul suffit.
3. **Un projet** : choix du dossier de code, état de Git, connexion GitHub facultative.
4. **Confiance** : mode de permission (*Validation* proposé), budget par conversation si une clé cloud est ajoutée, récapitulatif.

Il se relance depuis la palette \`⌘K\` / \`Ctrl+K\` ou **Paramètres › À propos**. Dans une conversation vide, trois **demandes guidées** pré-remplissent la zone de saisie : rien n'est envoyé sans votre validation.

## Mises à jour

Mises à jour intégrées : l'app détecte une nouvelle version, la télécharge et propose de relancer (notes de version en Markdown). Version et canal visibles dans **Paramètres › Général › Mise à jour** et **À propos**.

## Langue

Interface en **français** ou **anglais** (par défaut : langue du système). La **langue des réponses de l'IA** est réglable séparément (comme l'interface, français ou anglais).
`,de=`## Organisation générale

- **Le Menu** (gauche) : projets (repliables), conversations par projet (titre automatique, renommage, suppression), dossiers partagés, onglet **Rejoindre un projet**.
- **Barre d'onglets du projet** : Discussion, Intégrations, Équipe…
- **La Discussion** (centre) : fil des échanges avec les agents, en pleine largeur ou en colonne compacte (Paramètres › Apparence & HUD).
- **Le Code** (droite) : tiroir redimensionnable (code, artefacts, revue Git, terminal, page testée) qui passe en partage 50/50 sur grand écran. Un bouton à droite de la barre d'onglets l'affiche ou le masque.
- **HUD** : colonne de télémétrie et de suivi (voir [HUD, coûts et suivi](#/docs/usage/hud-costs)).

## Niveaux d'interface

Trois niveaux, changeables à tout moment (Paramètres ou palette) :
- **Simple** — l'essentiel, réglages réduits.
- **Expert** — télémétrie, détail des agents, réglages avancés.
- **Architecte** — tout, dont l'inspecteur de contexte par agent.

## Palette de commandes

\`⌘K\` (macOS) ou \`Ctrl+K\` (Windows) ouvre une recherche unique : commandes, conversations, projets et **réglages**. Exemples : nouvelle conversation, arrêter le tour en cours, compacter, ouvrir la revue de code, afficher/masquer le HUD, changer de thème, de niveau ou de langue, nouvelle branche Git, préparer une PR, serveurs MCP, bibliothèque, inspecter le contexte, journal d'audit et replay.

## Thèmes

Système, Sombre, Clair. Identité visuelle : dégradés « coucher de soleil » (sunset) et « aurore » (aurora).

## Recherche dans les Paramètres

Champ de recherche en tête des Paramètres (aussi accessible depuis \`⌘K\`).
`,pe=`## La discussion

- Streaming en temps réel, annulation à tout moment.
- **Requête en arrière-plan** : fermer la fenêtre pendant un traitement la masque, et l'IA continue. Une icône (barre des menus sur macOS, zone de notification sur Windows) ou le Dock permet de la rouvrir. Une notification prévient quand la réponse est prête ou quand l'IA attend une validation. **Quitter** depuis le menu de l'app ou l'icône propose de continuer en arrière-plan, de quitter et reprendre plus tard, d'arrêter et quitter, ou d'annuler. Une demande de validation ou de précision attend votre réponse sans limite de durée, fenêtre ouverte ou masquée : sans réponse, rien n'est accepté ni refusé à votre place. L'ordinateur ne se met pas en veille de lui-même pendant que l'IA travaille (il le peut quand elle attend votre réponse), mais fermer le capot peut la suspendre. Sur macOS, « Quitter » depuis le Dock arrête l'app sans demander.
- **Pause et reprise** : le bouton **Pause** (zone de saisie, bloc « Réflexion de l'IA » ou \`⌘K\`) arrête l'IA entre deux étapes. Elle termine d'abord l'appel au modèle ou la commande en cours, pour ne rien perdre, puis ne consomme plus de tokens jusqu'à **Reprendre**. Pendant la pause, vous pouvez ajouter un message à la demande ou modifier des fichiers : à la reprise, l'IA est prévenue des fichiers changés. La pause tient tant que l'app est ouverte, même fenêtre masquée ; quitter l'app arrête la requête. Une pause demandée trop tard, pendant la réponse finale, met seulement les messages en attente en pause.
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
| \`/plan <objectif>\` | Produit un plan d'action structuré sans toucher au code. |
| \`/test [commande]\` | Lance les vérifications du projet (build, tests) et en fait la synthèse. |
| \`/compact\` | Allège le contexte envoyé au modèle sans effacer l'historique affiché. |
| \`/diff\` ou \`/review\` | Ouvre la revue des modifications Git. |
| \`/rules [consigne]\` | Affiche les règles du projet ou en ajoute une (\`AGENTS.md\`, \`.agents/rules/\`). |
| \`/mcp\` | Ouvre la gestion des serveurs MCP. |
| \`/clear\` | Vide l'écran de la discussion active. |
| \`/help\` | Aide des commandes et mentions. |

## Mentions @

- \`@file:<chemin>\` — injecte un fichier du projet.
- \`@tool:<nom>\` — invoque un outil précis.
- \`@mcp:<serveur>\` — interroge un serveur MCP.
- \`@ticket:<outil>:<clé>\` — joint un ticket du projet, avec sa description et ses commentaires.
- \`@doc:<page>\` — joint une page de la documentation connectée au projet.
- \`@source:<outil>\` — demande à l'agent de chercher d'abord dans cet outil connecté.
- \`@rules\` — cible l'ajout ou la modification d'une règle projet.

## Contexte et mémoire

- **Contexte du projet** : consignes permanentes, communes à toutes les conversations.
- **Objectif / mémoire de la conversation** : propre à chaque discussion, modifiable et réinitialisable.
- **Règles projet** : \`AGENTS.md\` et \`.agents/rules/*.md\` sont lus automatiquement.
- Fichiers ignorés : \`.gitignore\`, \`.aiderignore\`, \`.studioignore\`.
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

- **Lecture et navigation** : \`read_file\`, \`list_files\`, \`search_code\`, \`get_file_symbols\`, \`read_symbol\`, \`inspect_shared_directory\`.
- **Écriture** : \`write_file\`, \`edit_file\`, \`delete_file\`.
- **Exécution** : \`run_command\` (sortie en direct dans l'onglet **Terminal**).
- **Web** : \`web_search\`, \`fetch_url\`.
- **Interface** : \`inspect_dom\` (inspecteur DOM pour diagnostiquer une interface, clics et saisies pour tester un parcours).
- **Projet** : \`search_project_sources\`, \`read_project_source\` (tickets et documentation connectés au projet, en lecture seule).
- **Divers** : \`create_artifact\`, \`update_plan_step\`, \`mcp_call\`, lecture des documents de la bibliothèque.

## Terminal en direct

- L'onglet **Terminal** du panneau de droite affiche en direct les commandes lancées par l'IA et les vérifications du projet, avec leur état et leur durée.
- **Répondre à une commande** : quand une commande de l'IA attend une saisie (question, menu, mot de passe), l'app le signale et l'utilisateur répond dans le terminal. Sans réponse sous 2 minutes, la commande est arrêtée. Sous Windows, la saisie est en **BETA**.
- **Terminal libre** : le bouton **+** (ou \`⌘K\` › *Ouvrir un nouveau terminal*) ouvre le shell de l'utilisateur dans le dossier du projet, y compris pour un serveur de développement. Plusieurs terminaux peuvent rester ouverts ; l'IA ne voit pas ce qui s'y passe. Fermer un terminal, ou l'app, arrête les programmes qui y tournent.
- **Contrôles avant push** : ils s'affichent aussi en direct ; un clic sur un contrôle, sous la review, ouvre sa sortie.
- Pour ses propres commandes, l'IA lit ce qui s'affiche dans le terminal, mais pas les saisies masquées comme les mots de passe. Les sorties affichées dans cet onglet restent en mémoire jusqu'à la fermeture de l'app.
- **Aspect** (Paramètres › Apparence & HUD) : console sombre, claire ou accordée à l'interface, et cinq polices au choix (VT323, Geist Pixel, Handjet, Bitcount Prop Single, Ubuntu Sans Mono).
- **Ouvrir dans mon terminal** : un bouton ouvre le dossier du projet dans l'application de terminal de l'utilisateur, à choisir dans les réglages s'il en a plusieurs. macOS : Terminal, iTerm, Warp, Ghostty, kitty, Alacritty, WezTerm ; Windows : Windows Terminal, PowerShell, invite de commandes.
- Les vérifications automatiques restent en lecture seule. Les commandes de l'IA qui ne se terminent pas (serveur de développement, mode \`--watch\`) restent refusées.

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

- Stratégie adaptative : réécriture complète pour les petits fichiers, blocs \`SEARCH/REPLACE\` au-delà.
- Applicateur **tolérant** sur 4 niveaux (exact, espaces de fin, réindentation, ellipses et similarité).
- Protection contre les fichiers tronqués, garde syntaxique, boucle d'auto-réparation.
- **Décodage contraint** pour réparer les appels d'outils mal formés des modèles locaux.

## Revue de branche

Revue multi-thread d'une branche complète, rapport Markdown classé par sévérité.
`,he=`## Télémétrie et serveurs locaux

- **Télémétrie matérielle** (macOS, Windows) : CPU, GPU, RAM, température — affichée quand un serveur local routé tourne sur le poste.
- **Serveurs locaux** : état de chaque serveur, contexte réel, débit mesuré.
- **Jauge de contexte** empilée par agent.

## Tokens, coûts et budgets

- **Consommation de tokens** par fournisseur et par jour, métriques de cache.
- **Estimation du coût avant l'envoi** (pastille dans la zone de saisie), registre de tarifs modifiable, **budgets** par conversation avec **arrêt automatique**.
- **Monnaie affichée** : dollars, euros ou les deux, pour tous les coûts et budgets. Les montants restent enregistrés en dollars, la monnaie des tarifs ; l'euro est calculé au taux de référence de la Banque centrale européenne, mis à jour chaque jour avec les tarifs. Sans taux de moins de 7 jours (poste resté hors ligne, ou mise à jour quotidienne désactivée), tout repasse en dollars, puis l'euro revient dès qu'un taux est téléchargé. Un budget se saisit en euros quand seul l'euro est affiché, en dollars sinon.

## Journal d'audit et Replay

- **Journal d'audit et Replay** : rejouer une conversation étape par étape, durée et métriques de chaque appel LLM, export.
`,me=`## Mécanismes de contrôle et de sécurité

| Fonction | Description |
|---|---|
| **Modes de permission** | *Lecture seule* (aucune écriture ni commande), *Validation* (chaque action à approuver), *Autonome*. Choix dans la zone de saisie. |
| **Approbation des outils** | Bandeau avec aperçu avant/après ; couleur selon l'impact (création, modification, destruction). |
| **Isolation des commandes** | Environnement filtré par défaut (secrets et URL avec identifiants retirés), option *sans réseau* sur macOS (localhost autorisé). Paramètres › Agents › Sécurité. Sur Windows, l'option réseau n'est pas disponible. |
| **Aperçus isolés** | Les SVG produits par l'IA ou partagés par l'équipe s'affichent comme de simples images, sans script. Les pages HTML gardent leurs scripts, mais dans un cadre séparé, sans accès à l'app ni aux fichiers ; leurs dessins SVG sans taille indiquée prennent la largeur disponible. |
| **Restauration par tour** | Revenir à l'état d'avant n'importe quel tour de la discussion ; annulation par fichier ou globale. |
| **Checkpoints** | Points de restauration et retour arrière par vague. |
| **Secrets** | Clés API et secrets rangés dans le **trousseau du système**, jamais en clair dans les fichiers de l'app. |
| **Garde Git** | Avant de changer de branche avec des modifications en cours, l'app propose de les emporter ou de les mettre de côté ; mises de côté, elles reviennent avec leur branche. Aucun changement de branche depuis l'app pendant que l'IA travaille dans le projet. Avertissement sur \`master\`/\`main\`. |
| **Journal technique** | Sur votre ordinateur, l'app n'y écrit que les avertissements et les erreurs, et repart d'un fichier neuf à chaque démarrage. |
| **Chiffrement d'équipe** | Voir [Mode Équipe (BETA)](#/docs/team/team-mode) : le relais ne voit jamais le contenu. |
`,ge=`## Git

- Activation guidée de Git (ou mise en ligne du projet) si nécessaire.
- Sélecteur de branche, **nouvelle branche** (éventuellement liée à un ticket), revue des diffs.
- **Une branche par fonctionnalité**, gérée par l'app (activée par défaut dans les projets qui ont un dépôt Git). Avant de modifier des fichiers, l'app choisit la branche :
  - depuis la branche principale, ou si la branche actuelle est déjà fusionnée, elle crée une branche à jour et l'annonce, avec **Annuler** ;
  - la suite du même travail reste sur sa branche, et une discussion retrouve la sienne quand vous y revenez ;
  - si vous demandez autre chose alors que la branche n'est pas terminée, elle vous laisse choisir : **Branche dérivée** (part de la branche actuelle), **À part** (part de la branche principale, dans une nouvelle discussion) ou **Même branche**. Un choix est conseillé selon les fichiers concernés. Dire où travailler dans le message (« dans une autre branche ») évite en général la question.
  - Avant de quitter une branche, le travail de l'IA y est commité sur votre ordinateur (message \`wip: …\`) et vos autres modifications sont mises de côté. Si un contrôle du projet refuse ce commit, tout est mis de côté. Rien n'est envoyé en ligne.
  - Le modèle qui code reconnaît le changement de sujet par de courtes questions, posées seulement pour une demande de modification. Un petit modèle local peut ne pas le voir : le travail reste alors sur la branche actuelle.
  - Une branche choisie par vous, dans l'app ou ailleurs, est respectée. Réglages du projet : désactiver cette gestion, rester sur une branche, choisir la branche principale et le nom des branches.
- **Conflits de branche** : l'app compare la branche active à celle dont elle part, sans toucher aux fichiers, et prévient dans la discussion dès qu'un conflit est à prévoir (Git 2.38 ou plus récent). Cet avertissement suit le réglage de gestion des branches ; **Plus tard** le masque jusqu'au prochain changement de la branche d'origine.
  - **Corriger automatiquement** fusionne la branche d'origine dans la vôtre, sans réécrire l'historique, puis l'IA réunit chaque passage en conflit. L'app le place elle-même : le reste du fichier ne change pas. Ce que l'IA n'a pas repris est signalé « À vérifier », et un conflit sans réponse sûre reste tel quel.
  - La fusion n'est commitée qu'avec **Terminer la mise à jour**, sur votre ordinateur. **Annuler la mise à jour** remet la branche comme avant. Vos modifications en cours, mises de côté au départ, sont rendues dans les deux cas. Pendant la fusion, l'app ne change pas de branche.
  - Pour chaque fichier, **Garder les deux versions** (à la suite), **Garder ma version** ou **Garder celle de** la branche d'origine règle les conflits sans IA, même après une correction. Vous pouvez aussi corriger les fichiers vous-même. Une fusion commencée hors de l'app est reconnue.
  - Sans conflit, **Mettre à jour** dans le sélecteur de branche suffit.
  - La qualité dépend du modèle : relisez les changements et lancez vos tests avant de terminer. L'app ne lance pas les tests à cette étape.
- **Modifications mises de côté** : laissées au moment de quitter une branche, elles sont remises au retour sur cette branche depuis l'app. Si des fichiers ont changé entre-temps au même endroit, ou si vous emportez d'autres modifications, rien n'est touché : elles restent listées dans le sélecteur de branche, avec **Remettre**. Celles des versions précédentes de l'app y figurent aussi ; les stashs que vous avez créés vous-même ne sont ni listés ni modifiés.
- **Publier une branche** : après une réponse qui a changé des fichiers, une carte de la discussion, entourée d'un halo coloré qui tourne pendant la préparation et l'envoi, indique ce qui reste à committer et à envoyer. **Préparer l'envoi** propose le message de commit, le titre et la description, à relire et à modifier. Rien n'est commité ni envoyé avant votre clic.
  - En un clic, vous allez jusqu'où vous voulez : **Commit seul**, **Commit et envoi**, ou jusqu'à la demande de fusion (**PR** sur GitHub, **MR** sur GitLab).
  - Seuls les fichiers modifiés par l'IA sont cochés au départ. Les vôtres restent décochés, comme ceux qui peuvent contenir un mot de passe ou une clé (\`.env\`, clés privées…) ; leur contenu n'est pas montré au modèle pour préparer le texte.
  - Le message suit la forme de l'historique du projet (\`feat: …\` ou phrase libre) et sa langue ; un petit modèle local peut se tromper de langue. La description reprend le modèle de PR ou de MR du projet, et cite le ticket lié sans le fermer (une issue GitHub liée reste fermée à la fusion, comme avant).
  - Les vérifications du projet sont lancées avant l'envoi, sauf si vous les désactivez. Pour un \`package.json\`, l'app ne lance qu'un script déclaré (\`build\`, sinon un contrôle ou les tests), avec le gestionnaire de paquets du projet. Un échec arrête tout, avec **Corriger avec l'IA** ou **Envoyer quand même**.
  - Une branche dérivée est proposée vers sa branche d'origine si celle-ci est en ligne, sinon vers la branche principale. Si une demande est déjà ouverte, l'envoi la met à jour.
  - Si l'app ne peut pas ouvrir la demande (compte sans accès au dépôt, par exemple), la carte garde la raison et un bouton pour la valider sur le site.
  - L'app n'écrase jamais le travail en ligne : si la branche y contient des commits que vous n'avez pas, l'envoi est refusé et expliqué.
- **Suivre une PR ou une MR jusqu'à la fusion** : une fois la demande ouverte, dans l'app ou sur le site, une carte de la discussion, dont le halo tourne pendant les vérifications, indique où elle en est : vérifications en cours ou en échec, remarques, conflits, mise à jour nécessaire, accord attendu, prête, fusionnée ou fermée. L'état est relu chaque minute pendant les vérifications, sinon toutes les 5 minutes. Si la fenêtre est masquée, une notification prévient d'un changement important. Tant qu'il reste du travail à envoyer, seule la carte « Travail à publier » s'affiche, avec un rappel de l'état de la demande ; le suivi revient après l'envoi.
  - **Corriger avec l'IA** lui transmet la fin des journaux en échec (trois vérifications au plus) ; **Traiter avec l'IA**, les remarques non résolues. Ces textes, écrits par d'autres, sont signalés au modèle comme des données et non des consignes ; ils sont envoyés au fournisseur du modèle choisi. L'IA doit alors vraiment modifier le projet, sans s'arrêter à une analyse ; pour une remarque injustifiée, elle peut répondre par une explication. Sur GitLab, si une vérification s'est arrêtée avant de démarrer, l'app l'indique au lieu de solliciter l'IA : le problème vient du serveur de vérifications, pas du projet. La correction reste sur la branche, et rien n'est envoyé en ligne sans vous.
  - **Remarques résolues** : à l'envoi, l'app marque comme résolues, sur GitHub ou GitLab, les remarques confiées à l'IA dont le fichier a changé. La carte d'envoi les montre cochées ; décochez celles qui attendent encore une réponse, ou cochez-en d'autres. Il faut avoir le droit de les résoudre. Un avis général, sans ligne de code, se traite sur le site.
  - **Fusionner** demande toujours une confirmation, avec les façons de fusionner acceptées par le dépôt. L'app ne fusionne jamais seule, refuse si la demande a changé depuis l'affichage, et attend que votre travail soit envoyé.
  - **Ranger la branche**, après la fusion, revient sur la branche de destination, à jour, et retire la branche de votre ordinateur, ainsi que celle en ligne si vous laissez l'option active. Une branche qui contient du travail non fusionné ou des modifications mises de côté est gardée. Vos modifications pas encore commitées vous suivent.
  - Les branches parties de celle-ci sont rattachées à sa destination, et leur demande ouverte change de cible.
  - Les demandes de vos autres branches qui attendent une action sont listées dans la même carte. Le ticket lié passe à l'étape « PR fusionnée » si votre équipe l'a activée.
  - Il faut un compte GitHub ou GitLab connecté, avec le droit de lire les vérifications. Sur github.com, si cette connexion n'a pas accès au dépôt, l'app utilise le compte \`gh\` (GitHub CLI) de l'ordinateur, s'il est connecté, et l'indique quand elle ouvre une PR avec lui. Sans compte, ou avec un autre hébergeur, l'app reconnaît seulement une branche déjà fusionnée. La carte est masquée si la gestion automatique des branches est désactivée.
  - Hébergeurs : GitHub et GitLab, y compris sur votre propre serveur si son adresse figure dans vos connexions. Sans compte connecté, la page de création s'ouvre déjà remplie dans le navigateur. Pour un autre hébergeur, l'app ouvre le lien qu'il fournit à l'envoi, s'il en donne un.
  - La carte suit le réglage de gestion des branches et passe après les conflits à corriger. **Plus tard** la masque jusqu'au prochain changement.
- **Préparer une PR** (revue de code ou \`⌘K\`) : vérifications automatiques, calcul de la version (SemVer) et description, pour GitHub et GitLab.

## Intégrations — organisées par capacité

Une connexion est créée une fois (Paramètres › Intégrations), puis chaque projet choisit ses sources **capacité par capacité** (onglet Intégrations du projet).

| Capacité | Outils |
|---|---|
| **Tickets** (plusieurs sources possibles) | YouTrack, Jira, Linear, Trello, GitHub Issues, GitLab, Sentry |
| **Documentation** | YouTrack (articles), Notion, Confluence |
| **Forge** | GitHub, GitLab |
| **Incidents / observabilité** | Sentry |
| **Notifications** | Slack, Discord, Microsoft Teams, Matrix |

### Fonctions associées

- **Outils d'équipe** : dans un projet d'équipe, un responsable choisit les outils une seule fois (voir [Mode Équipe (BETA)](#/docs/team/team-mode)).
- **Tableau de tickets unifié** : tickets chargés par source, filtres ; une source en échec reste visible avec un badge explicatif.
- **Tickets et documentation lus par les agents** : quand une demande s'appuie sur un ticket ou une spécification, l'agent cherche et lit lui-même le ticket (description, commentaires, pile d'appels Sentry) ou la page. Il utilise le compte de la personne, en lecture seule, et uniquement dans les sources choisies pour le projet. Le texte lu est envoyé au modèle choisi, comme un fichier du projet. On peut aussi citer un ticket ou une page avec \`@\` : l'onglet **Intégrations** du menu les propose, et leur contenu est joint à la demande (cinq références au plus par message). Quand un ticket est lié à la discussion, l'agent le sait et peut l'ouvrir. Limites : Trello ne couvre que les cartes ouvertes du tableau, et la recherche Notion ne porte que sur les titres.
- **Sélecteur « Ticket »** commun (en-tête de discussion, création de branche) ; démarrer une discussion depuis un ticket ou une user story génère un prompt ciblé.
- **Workflow des tickets** : transitions automatiques (ex. ticket passé en « fait » quand la branche liée est fusionnée).
- **Partager un artefact** vers YouTrack, Notion ou Confluence ; les liens « Prompt N » des documents publiés rouvrent la demande dans >AIx STUDIO (lien profond \`vaix://\`).

## Serveurs MCP

Ajout, test et utilisation de serveurs MCP \`stdio\` (préconfigurations SQLite et PostgreSQL ou serveurs personnalisés). Connexions persistantes, outils appelés directement dans la boucle des agents.

## Bibliothèque de documents

Gestionnaire central des documents d'un projet : pièces jointes, artefacts produits par l'IA (Markdown, HTML, SVG, code, diagrammes), documents d'équipe, décisions validées et résumés de discussion.
- **Modes de contexte** par document : *désactivé*, *à la demande* (l'agent le lit s'il en a besoin), *épinglé* (toujours fourni).
- Les agents voient un index léger et lisent un document à la demande.
- Vue **avant/après** des artefacts avec un repère par ligne modifiée.

## Journal du projet

- **État du projet** : synthèses des avancées significatives, réglable (à chaque tour, en local, désactivé).
- **Journal d'évolution** par sujet, avec liens vers les demandes d'origine ; synthèse reprise, arrêtable, sans notes perdues.
- **Décisions validées** : le bouton **Valider**, à côté de chaque choix du journal d'évolution, garde ce choix dans la bibliothèque. Les agents le reçoivent ensuite dans toutes les discussions du projet. Valider un choix retire celui qu'il remplace.
- **Résumé de discussion** : gardé à la demande, il dit où on en est, ce qui a été décidé et ce qui reste. Les agents le lisent s'il leur est utile.
- Dans un projet d'équipe, décisions et résumés sont partagés avec l'équipe ; sinon, ils restent sur ce poste. Rien n'est gardé ni partagé sans action de la personne, et les messages de la discussion ne le sont jamais. Ils restent dans la bibliothèque après la suppression de la discussion.
`,fe=`> [!NOTE] Statut : BETA
> Le Mode Équipe est en **BETA** : fonction en test, ouverte.

Une équipe se crée une seule fois, avec ses membres, ses rôles et son serveur, puis on y rattache ses projets. Chaque projet a son onglet **Équipe** :

| Vue | Contenu |
|---|---|
| **Aujourd'hui** | Résumé des dernières 24 h, tickets du jour, passations reçues. |
| **Canaux** | Canaux publics, **canaux réservés** (sur invitation) et **discussions directes** ; réactions, réponses, citations, Markdown, \`@personne\` et \`@all\`, alertes avec lien, son et réglages de notification par canal. |
| **Documents** | Artefacts, décisions validées et résumés de discussion partagés avec l'équipe ; un responsable peut les épingler pour l'IA ou les verrouiller. |
| **Projets** | Tous les projets de l'équipe : ajouter un projet, l'ouvrir sur ce poste, choisir qui y a accès, le retirer. |
| **Membres et budget** | Rôles (dont rôles personnalisés), carte de visite, invitations, postes de chaque personne, limites de jetons par jour et budget par mois. |
| **Réglages** | Gouvernance : relais, Git, workflow des tickets, intégrations prescrites par l'équipe. |

## Fonctions d'équipe

- **Équipe à plusieurs projets** : rejoindre l'équipe une fois donne accès à tous ses projets, sauf ceux limités à certaines personnes (les responsables y ont toujours accès). Chaque projet garde ses canaux et ses documents. Il suit les règles de l'équipe, ou les siennes si un responsable choisit de les adapter. Une équipe créée avant cette fonction devient une équipe à un projet, sans rien perdre.
- **À savoir** : le premier projet porte l'équipe ; il reste ouvert à tous et ne peut pas en être retiré. Deux équipes existantes ne peuvent pas être fusionnées. Tous les postes doivent avoir une version récente de l'app pour ouvrir les projets ajoutés.
- **Outils du projet** : un responsable choisit l'outil, l'instance et la cible (projet, dépôt, espace…) de chaque capacité, et tous les postes les reçoivent. Chaque personne connecte seulement son propre compte ; l'app signale celui qui manque. Les comptes, les clés et les adresses de webhook ne sont jamais partagés. Tous les postes doivent avoir une version récente de l'app.
- **Passer la main** : confier un travail à une personne ou le rendre à un responsable qui le réattribue.
- **Rejoindre une équipe** depuis un projet déjà ouvert (rattachement du dossier local, sans créer de doublon).
- **Pool de crédits IA** : les membres peuvent utiliser les clés mises en commun par l'équipe, dans les limites fixées. Chaque personne a son propre accès, y compris si elle a rejoint l'équipe avant la mise en commun. Sa limite et sa suspension valent dans tous les projets, et sa consommation du jour y est comptée une seule fois, tous projets et postes confondus (la journée se termine à minuit UTC). Une **rallonge** se demande pour 24 heures, 7 jours ou de façon permanente ; une rallonge temporaire s'arrête d'elle-même à la date prévue, et un responsable peut l'arrêter avant. Un **budget par mois en dollars** peut s'ajouter pour chaque personne : l'app prévient la personne et les responsables à 80 %, puis les modèles payés par l'équipe s'arrêtent à 100 % et le repli choisi par l'équipe prend le relais. Les montants sont estimés d'après les tarifs connus de l'app du responsable qui a partagé les clés ; un modèle dont le serveur n'a pas encore le tarif est compté dès que cette app se synchronise. Le mois commence le 1er à 0 h UTC. L'accès est remis par l'app du responsable qui a partagé les clés : un changement fait par un autre responsable s'applique dès que cette app se synchronise.
- **Plusieurs postes par personne** : un code valable 15 minutes et une seule fois relie un autre ordinateur, qui retrouve l'équipe, les canaux réservés et les discussions directes sous la même fiche. Chaque poste garde sa propre clé. Les clés du pool IA se gèrent depuis le poste qui les a ajoutées.
- **Présence en direct** des coéquipiers ; un clic sur votre propre statut permet de vous signaler occupé ou de revenir en automatique.
- **Stack partagée** : propositions de configuration d'agents pour toute l'équipe.

## Sécurité de la synchronisation

- Chiffrement **de bout en bout** : le relais ne stocke que des enveloppes chiffrées (« zéro connaissance »).
- Requêtes signées par poste ; clés par canal pour les canaux réservés et discussions directes (un membre retiré d'un canal n'en lit plus la suite).
- Synchronisation fiable entre postes ; seuls les changements sont envoyés, compressés.
- **Retrait d'un membre** par un responsable : ses postes perdent l'accès et une nouvelle clé est remise aux autres. Ce que la personne a déjà reçu reste sur ses postes.
- **Accès au pool IA** : suspendre ou retirer une personne coupe son accès aux clés de l'équipe et annule les accès au pool des invitations en attente ; qui rejoint ensuite reçoit le sien de l'app du responsable. Un relais auto-hébergé doit être mis à jour pour en bénéficier.
- **Retrait d'un seul poste** (perte, vol) : par la personne depuis un autre de ses postes, ou par un responsable. L'accès est coupé tout de suite si un responsable fait le retrait ; sinon, dès que l'app d'un responsable se synchronise.
- **Une clé par projet** : un projet limité est illisible pour les autres membres, qui n'en voient que le nom et le dépôt. Quand une personne perd l'accès à un projet ou quitte l'équipe, la clé des projets concernés change ; elle garde ce qu'elle avait déjà reçu.
- La clé d'un projet limité est remise par l'app d'un responsable : une personne ajoutée ou un nouveau poste y accède dès que cette app se synchronise.
`,ve=`## Architecture du relais

- Service Rust (Axum + SQLite), sans état côté contenu : enveloppes chiffrées, boîtes aux lettres par destinataire, présence WebSocket, pool de clés IA (proxy), contrôle d'accès, licences.

## Déploiement : officiel ou auto-hébergé

- **Relais officiel** : utilisé par défaut, aucune installation. Son adresse est \`vaix-sync.northflare.fr\` ; les espaces et invitations créés avec l'ancienne la reprennent automatiquement. Il peut refuser les requêtes passées par une autre adresse.
- **Serveur auto-hébergé (Enterprise, ou option du plan Business)** : image Docker publique, qui ne démarre qu'avec une **clé serveur signée, datée et liée à l'entreprise** (durée selon l'achat, 1 an par défaut).

## Résilience hors ligne

- **Résilience** : sans relais, chaque poste continue de fonctionner en local (édition, agents, LLM local, clés personnelles) ; seuls les échanges d'équipe et le pool IA sont suspendus. Un bail de licence reste valide hors ligne 7 jours (180 jours en Enterprise).
`,be=`> [!IMPORTANT] Grille prévisionnelle
> Grille **prévisionnelle** : aucune fonction n'est restreinte avant le lancement commercial. Le LLM local et les clés personnelles sont inclus dans **tous** les plans.

## Comparatif des plans

| Plan | Prix prévu | Ajoute |
|---|---|---|
| **Free** | 0 € | L'IDE, le moteur, LLM local et clés personnelles. |
| **Pro** | 12 €/mois (119 €/an) | Agents et modèles avancés (tous les rôles, routage automatique, MCP sans limite) ; outils de travail avancés (toutes les intégrations de tickets, préparation de PR, bibliothèque, audit). |
| **Business** | 25 €/utilisateur/mois (249 €/an), 3 utilisateurs min. | Mode Équipe (passations, canaux, documents, membres et budget). En option : relais >AIx-Sync auto-hébergé, +99 €/mois par équipe. |
| **Enterprise** | 450 €/utilisateur/an, 5 utilisateurs min. | Relais >AIx-Sync auto-hébergé. |

## Licences et badges

- Activation par clé de licence (Paramètres › Compte › Licence), bail signé (Ed25519) renouvelé automatiquement, nombre de postes par licence.
- **Fin de bêta** : une clé bêta est remise pour une durée choisie. À l'échéance, l'app propose un bilan court (fonctions les plus utiles, blocages, avis sur le prix de l'offre Pro), suivi d'une page facultative (un mot sur l'app, prénom, poste) publiée sur le site seulement avec l'accord explicite de la personne. « Plus tard » le repousse au lancement suivant ; les réponses sont envoyées avec l'e-mail de la licence, et transmises par e-mail à l'équipe >AIx Studio.
- Badges dans l'app : **BETA** (fonction en test, ouverte) et le niveau requis, **Pro**, **Business** ou **Entreprise**, visible même pendant la bêta. Un client dont le plan payant contient la fonction ne voit pas le badge.
- Utiliser une fonction d'un plan supérieur ouvre une fenêtre : plan visé, prix, ce qu'il ajoute et lien vers les tarifs du site. Tant que les plans ne sont pas en vente, seules les fonctions **Business** et **Entreprise** sont fermées (les fonctions Pro restent ouvertes).

## Options, paiement et abonnement

- **Option relais auto-hébergé (Business)** : ajoutée aux licences de l'équipe. Chaque poste doit se connecter à Internet au moins une fois par semaine pour renouveler sa licence (jusqu'à 180 jours hors ligne avec Enterprise).
- **Paiement en ligne (en cours)** : achat des plans Pro, Business et Enterprise (à l'année) par carte sur une page Stripe, clé reçue par e-mail, licence prolongée ou arrêtée avec l'abonnement. Résiliation et rétractation par un formulaire du site, sans compte, avec accusé de réception par e-mail. Rappel par e-mail deux mois avant un renouvellement annuel. Pas encore ouvert.
- **Offre de lancement (prévu)** : -30 % sur la première année d'un abonnement annuel, pour les 100 premiers clients Pro, les 10 premières équipes Business et les 3 premières entreprises Enterprise. Le prix normal reprend ensuite ; l'e-mail de rappel l'annonce avant le renouvellement.
- **Gérer mon abonnement (en cours)** : pour une licence achetée en ligne, Paramètres > Licence affiche l'offre, le nombre d'utilisateurs, la date de renouvellement ou de fin, et un paiement refusé. Un bouton ouvre la page de Stripe (factures, carte, résiliation). En Business, un autre demande l'option relais auto-hébergé : le lien de paiement est envoyé à l'acheteur.
- Les dons (Ko-fi) ne donnent droit à aucune licence.
- Documents juridiques : CGU et CGV (projets, en cours de finalisation).
`,ye=`## Carte complète des Paramètres

| Groupe | Section | Contenu |
|---|---|---|
| Général | Apparence | Thème, niveau d'interface, langue de l'interface et des réponses IA. |
| Général | Mise à jour | Version, recherche et installation des mises à jour. |
| Compte | Profil | Nom, avatar, carte de visite d'équipe. |
| Compte | Licence | Clé, plan, postes, fonctionnalités accessibles. |
| Fournisseurs LLM | LLM Local | Serveur principal (détection, modèle, contexte réel, diagnostic) + **serveurs locaux supplémentaires** assignables aux rôles. |
| Fournisseurs LLM | Cloud | Clés et modèles par fournisseur. |
| Fournisseurs LLM | Coûts & budgets | Monnaie affichée, registre de tarifs, budget par défaut des conversations. |
| Agents | Options générales | Comportement du moteur (tours, format d'édition, vérifications…). |
| Agents | Presets | Presets de routage et presets personnels. |
| Agents | Stack agents | Rôle → fournisseur / modèle, couleurs, enregistrement de la stack. |
| Agents | Sécurité | Mode de permission, isolation des commandes. |
| — | Intégrations | Connexions aux outils externes. |
| — | À propos | Version, liens, retour bêta. |
`,xe=`## FAQ

### Faut-il une connexion Internet ?

Non avec un serveur LLM local : tout reste sur le poste. Internet n'est nécessaire que pour les fournisseurs cloud, les intégrations, le mode Équipe et les mises à jour.

### Mon code part-il chez vous ?

Non. Le code est envoyé uniquement aux fournisseurs LLM que vous choisissez. Le relais d'équipe ne reçoit que des données chiffrées qu'il ne peut pas lire.

### Quel modèle local choisir ?

N'importe quel modèle de code servi par un serveur compatible OpenAI ou Ollama. Un modèle de code de ~7B quantifié avec 16K de contexte suffit pour démarrer ; l'app lit la taille de contexte réelle exposée par le serveur.

### Peut-on mélanger local et cloud ?

Oui, rôle par rôle (ex. Cartographe et Codeur en local, Architecte dans le cloud).

### Sur Mac, le trousseau redemande l'accès à chaque démarrage.

C'est lié à la signature actuelle de l'app ; ce sera réglé par la signature Developer ID.

## Glossaire

- **Agent / rôle** : une étape spécialisée du moteur, associée à un modèle.
- **Preset** : configuration de routage des rôles, réutilisable.
- **Stack** : l'ensemble rôle → modèle en vigueur.
- **Artefact** : document produit par l'IA (Markdown, HTML, SVG, code, diagramme).
- **Tour** : une demande et tout le travail des agents qui en découle.
- **Vague / lot** : groupe d'étapes exécutées ensemble dans un plan.
- **Relais / >AIx-Sync** : serveur qui transporte les données chiffrées de l'équipe.
- **Bail** : autorisation de licence signée, renouvelée périodiquement.
- **MCP** : Model Context Protocol, standard pour exposer des outils aux modèles.
`,we=`> [!NOTE] Documented version
> **v0.26.0** (latest release) — Last updated: **2027-01-02**.

## In one sentence

>AIx STUDIO is a native desktop IDE (macOS Universal, Windows x64) for **multi-agent**, **agnostic** AI pair programming: you choose your models (local or cloud), role by role, and the built-in Rust engine reads, plans, edits, checks and documents your code — solo or as a team, with end-to-end encrypted sync.

## Core promises

1. **100% agnostic** — any cloud provider, any local inference server, any project or stack.
2. **Native Rust engine** — no Python dependency or external tool; a single binary.
3. **Routable multi-agents** — each role (Architect, Coder, Reviewer…) can run on a different model, local or cloud.
4. **Built for local models** — works with constrained context windows (8K–16K) thanks to token-free code mapping and a tolerant editor.
5. **You stay in control** — permission modes, tool approval, command isolation, restore of any turn, cost estimates before sending, and budgets.
6. **Encrypted teamwork** — channels, handovers, documents and budgets shared through a "zero-knowledge" relay.
7. **Connected to your tools** — tickets, documentation, Git forge, incidents and notifications.

## Browse the documentation

| Topic | Pages |
| --- | --- |
| Architecture & Getting Started | [Ecosystem](#/docs/getting-started/ecosystem) · [Installation & Quick Start](#/docs/getting-started/installation) |
| Interface & Agents | [Interface & ⌘K Palette](#/docs/usage/interface) · [Working with Agents](#/docs/usage/agents) |
| Control & Telemetry | [HUD, Costs & Tracking](#/docs/usage/hud-costs) · [Trust & Security](#/docs/usage/trust-security) |
| Project & Team | [Project, Git & Integrations](#/docs/project/git-integrations) · [Team Mode (BETA)](#/docs/team/team-mode) · [>AIx-Sync — The Relay](#/docs/team/vaix-sync) |
| Reference | [Plans & Licenses](#/docs/reference/plans-licenses) · [Settings Map](#/docs/reference/settings) · [FAQ & Glossary](#/docs/reference/faq-glossary) |
`,ke=`## Ecosystem building blocks

| Component | Role | Audience |
|---|---|---|
| **>AIx STUDIO** (desktop application) | The IDE: discussion with the agents, code, review, HUD, team. | All users |
| **Native multi-agent engine** (built into the app) | Role orchestration, tools, editing, checks, costs. | Internal to the app |
| **LLM providers** | Cloud: Gemini, OpenAI, Anthropic (Claude), DeepSeek, OpenRouter, Mistral, Groq, Cerebras. Local: any OpenAI-compatible or Ollama server (llama.cpp \`llama-server\`, Ollama, LM Studio, vLLM…). | Chosen by the user |
| **>AIx-Sync — official relay** | Zero-knowledge encrypted relay: team sync, live presence, shared AI credit pool, licenses. | Teams (Business), licenses |
| **>AIx-Sync — self-hosted server** | The same relay, installed on the customer's side (Docker image), protected by a signed and dated server key. | Enterprise, or Business add-on |
| **Integrations** | Tickets, documentation, forge, incidents, notifications (see [Project, Git & Integrations](#/docs/project/git-integrations)). | Connected projects |
| **MCP servers** | Tools and data exposed to the agents through the Model Context Protocol. | Advanced users |
| **Updates** | Updates built into the app, signed, published on GitHub. | Everyone |

## Overall architecture

\`\`\`diagram:ecosystem
\`\`\`
`,qe=`## Platforms

- **macOS Universal** (Apple Silicon and Intel) — \`.dmg\`
- **Windows x64** — \`.msi\` / \`.exe\`

## Prerequisites

- **Git**: recommended (diffs, undo, branches, PRs). The app guides you through enabling it if the project is not a Git repository; it never creates a repository without your consent.
- **A model**: your choice of
  - a **local LLM server** (llama.cpp \`llama-server\`, Ollama, LM Studio, vLLM… — detected automatically);
  - and/or an **API key** from a cloud provider;
  - and/or your team's **AI credit pool**.

## First launch

On a fresh installation (no project, discussion, cloud key, local server, GitHub or Trello account, or saved connection), a **setup assistant** opens. Each of its four steps can be skipped:
1. **You**: language, theme and interface level. A link lets you join a team by invitation.
2. **A model**: detection of local LLM servers (llama.cpp, LM Studio, vLLM, Ollama…) or a key from a cloud provider. One is enough.
3. **A project**: choice of the code folder, Git status, optional GitHub connection.
4. **Trust**: permission mode (*Approve changes* suggested), budget per conversation if a cloud key was added, summary.

You can run it again from the \`⌘K\` / \`Ctrl+K\` palette or **Settings › About**. In an empty conversation, three **guided requests** pre-fill the input box: nothing is sent until you confirm.

## Updates

Updates are built in: the app detects a new version, downloads it and offers to restart (release notes in Markdown). The version and channel are shown in **Settings › General › Updates** and **About**.

## Language

The interface is available in **French** or **English** (default: the system language). The **language of the AI's answers** is set separately (same as the interface, French or English).
`,Ae=`## General layout

- **Menu** (left): projects (collapsible), conversations by project (automatic title, rename, delete), shared folders, **Join a project** tab.
- **Project tab bar**: Discussion, Integrations, Team…
- **Discussion** (center): the exchanges with the agents, at full width or in a compact column (Settings › Appearance & HUD).
- **Code** (right): resizable drawer (code, artifacts, Git review, terminal, tested page) that switches to a 50/50 split on large screens. A button to the right of the tab bar shows or hides it.
- **HUD**: telemetry and tracking column (see [HUD, Costs & Tracking](#/docs/usage/hud-costs)).

## Interface levels

Three levels, which you can change at any time (Settings or palette):
- **Simple** — the essentials, with fewer settings.
- **Expert** — telemetry, agent details, advanced settings.
- **Architect** — everything, including the per-agent context inspector.

## Command palette

\`⌘K\` (macOS) or \`Ctrl+K\` (Windows) opens a single search: commands, conversations, projects and **settings**. Examples: new conversation, stop the current turn, compact, open the code review, show/hide the HUD, change the theme, level or language, new Git branch, prepare a PR, MCP servers, library, inspect the context, audit log and replay.

## Themes

System, Dark, Light. Visual identity: "sunset" and "aurora" gradients.

## Search in Settings

A search field at the top of Settings (also available from \`⌘K\`).
`,je=`## The discussion

- Real-time streaming, which you can cancel at any time.
- **Requests in the background**: closing the window while a request is running hides it, and the AI carries on. An icon (menu bar on macOS, notification area on Windows) or the Dock lets you open it again. A notification tells you when the answer is ready or when the AI is waiting for an approval. **Quit**, from the app menu or the icon, offers to continue in the background, to quit and resume later, to stop and quit, or to cancel. A request for approval or for more details waits for your answer with no time limit, whether the window is open or hidden: without an answer, nothing is accepted or refused on your behalf. The computer does not go to sleep on its own while the AI is working (it can while the AI waits for your answer), but closing the lid may suspend it. On macOS, "Quit" from the Dock stops the app without asking.
- **Pause and resume**: the **Pause** button (input box, "AI reasoning" block or \`⌘K\`) stops the AI between two steps. It first finishes the current model call or command, so that nothing is lost, then uses no more tokens until **Resume**. During the pause, you can add a message to the request or edit files: when it resumes, the AI is told which files changed. The pause holds as long as the app is open, even with the window hidden; quitting the app stops the request. A pause asked for too late, during the final answer, only pauses the waiting messages.
- **Network or provider outage**: if the model stops responding, the AI waits and retries on its own, then continues where it was. The error is shown, with **Retry** and **Stop**. If the outage lasts more than 30 minutes, or if you need to act (key refused, quota used up, model not found), the request is kept as an interrupted request: fix the setting or change the model, then choose **Resume**. Any fallback models you configured are tried first. An answer cut off midway is requested again three times at most, because each attempt may use tokens. During the final review, the wait is limited to 5 minutes, then the answer is given without it.
- **Interrupted request**: if you choose **Quit and resume later**, or if the app closes or crashes before the answer, a card appears in the discussion at the next start, with the steps done and the files modified since the request began. **Resume** continues the same request where the AI had stopped: it keeps the plan and the finished steps, and recovers its exchanges with the model. Files modified in the meantime are pointed out to it. The model call or command in progress at the time of the interruption has to be redone, and the context is sent to the model once more. A branch review starts over from the beginning; after an app update, the AI plans again from the files already done. **Give up** keeps the work done and attaches it to the discussion. In both cases, all the changes made by the request can be restored. If the project has moved to another branch since then, the card offers to go back to it, or to resume on the current branch with a new plan. Nothing restarts without your consent. The record of the request (plan, exchanges with the model, which contain excerpts from your files, and state of the files) stays on your computer, is not shared with the team and is erased as soon as the answer is given.
- **Writing while the AI is working**: the input box stays active. The message waits above it and is sent as a new request after the answer. **Add to the current request** passes it to the AI at its next step, without losing the work done; it then joins your original request in the discussion. If it is too late (checks or writing of the answer), or if the addition asks for a change while the current request is a simple question, it is sent afterwards. A waiting message can be edited or deleted. After a stop, a failure, unfinished work or a restart of the app, the queue is paused and nothing is sent without your consent.
- **Reasoning** of the model (when the provider supplies it): shown in the discussion while the AI is working, it disappears when the final answer arrives and remains available in the "AI reasoning" block.
- Attachments: files and images (multimodal models).
- Markdown rendering, syntax highlighting, **Mermaid** diagrams, language icon for every file mentioned.
- **Action plan** tracked live (boxes ticked as the work progresses).
- **Agent trace**: tree of steps and waves, role and model used, duration.
- **Verification card**: results of the checks run after a change.
- **Modified files**: list with lines added / removed.
- Navigation rail between messages, thumbs up/down on each answer, copy / rerun a request.
- **Input required**: the agent can ask a question and wait for your answer.

## / commands

| Command | Effect |
|---|---|
| \`/plan <goal>\` | Produces a structured action plan without touching the code. |
| \`/test [command]\` | Runs the project's checks (build, tests) and summarizes them. |
| \`/compact\` | Lightens the context sent to the model without erasing the displayed history. |
| \`/diff\` or \`/review\` | Opens the review of Git changes. |
| \`/rules [instruction]\` | Shows the project rules or adds one (\`AGENTS.md\`, \`.agents/rules/\`). |
| \`/mcp\` | Opens MCP server management. |
| \`/clear\` | Clears the screen of the active discussion. |
| \`/help\` | Help on commands and mentions. |

## @ mentions

- \`@file:<path>\` — injects a project file.
- \`@tool:<name>\` — calls a specific tool.
- \`@mcp:<server>\` — queries an MCP server.
- \`@ticket:<tool>:<key>\` — attaches a project ticket, with its description and comments.
- \`@doc:<page>\` — attaches a page from the documentation connected to the project.
- \`@source:<tool>\` — asks the agent to search this connected tool first.
- \`@rules\` — targets adding or changing a project rule.

## Context and memory

- **Project context**: permanent instructions, shared by all conversations.
- **Conversation goal / memory**: specific to each discussion, can be edited and reset.
- **Project rules**: \`AGENTS.md\` and \`.agents/rules/*.md\` are read automatically.
- Ignored files: \`.gitignore\`, \`.aiderignore\`, \`.studioignore\`.
- Automatic or manual **compaction** with alerts (70% / 80% / 95% of the window).
- **Context inspector** (Architect level): what each agent actually receives, by category.

## How the engine handles a request

1. **Need detection** — the configured model decides by itself whether the request calls for a change, a document or an answer (no keyword list).
2. **Cartographer** — map of the repository (signatures, symbol graph) computed locally, **without tokens**.
3. **Architect / Orchestrator** — analysis and plan; splits the work into waves and batches. A simple question goes straight to the agent, which answers without an action plan.
4. **Execution** — Coder, UI/UX Designer, Refactoring, Terminal, Web search… depending on the plan, with tools.
5. **Reviewer & QA** — review and checks (compilation, tests) with self-correction.
6. **Summary** — the Architect sums up what was done.

## Agent roles and routing

- Available roles: Architect & Orchestrator, Cartographer (0 tokens), UI/UX Designer, Coder, Refactoring, Tester / Reviewer, Research & Web, Synthesizer.
- Each role is **routable** to any provider and model (local or cloud), with automatic **fallbacks** in case of an error, a quota limit or a per-model cooldown.
- Customizable **color** for each agent (trace and HUD).
- **Presets**: ready-to-use routing profiles + **personal presets**, with details of what each preset changes. The active preset is chosen in the input box.
- **Agent stack**: save and share your role configuration.

## Agent tools

- **Reading and navigation**: \`read_file\`, \`list_files\`, \`search_code\`, \`get_file_symbols\`, \`read_symbol\`, \`inspect_shared_directory\`.
- **Writing**: \`write_file\`, \`edit_file\`, \`delete_file\`.
- **Execution**: \`run_command\` (live output in the **Terminal** tab).
- **Web**: \`web_search\`, \`fetch_url\`.
- **Interface**: \`inspect_dom\` (DOM inspector to diagnose an interface, clicks and typing to test a user flow).
- **Project**: \`search_project_sources\`, \`read_project_source\` (tickets and documentation connected to the project, read-only).
- **Other**: \`create_artifact\`, \`update_plan_step\`, \`mcp_call\`, reading of library documents.

## Live terminal

- The **Terminal** tab of the right panel shows live the commands run by the AI and the project's checks, with their status and duration.
- **Answering a command**: when a command run by the AI is waiting for input (question, menu, password), the app says so and the user answers in the terminal. Without an answer within 2 minutes, the command is stopped. On Windows, typing is in **BETA**.
- **Your own terminal**: the **+** button (or \`⌘K\` › *Open a new terminal*) opens the user's shell in the project folder, including for a development server. Several terminals can stay open; the AI does not see what happens in them. Closing a terminal, or the app, stops the programs running in it.
- **Checks before a push**: they are also shown live; clicking a check, below the review, opens its output.
- For its own commands, the AI reads what appears in the terminal, but not hidden input such as passwords. The output shown in this tab stays in memory until the app is closed.
- **Look** (Settings › Appearance & HUD): dark console, light console or matched to the interface, and a choice of five fonts (VT323, Geist Pixel, Handjet, Bitcount Prop Single, Ubuntu Sans Mono).
- **Open in your own terminal app**: a button opens the project folder in the user's terminal application, to be chosen in the settings if there are several. macOS: Terminal, iTerm, Warp, Ghostty, kitty, Alacritty, WezTerm; Windows: Windows Terminal, PowerShell, Command Prompt.
- Automatic checks remain read-only. Commands run by the AI that never finish (development server, \`--watch\` mode) are still refused.

## Live page testing

- The **Page** tab of the right panel shows live the page the AI opens to check how it renders: local address or build folder, screen size (desktop or mobile), then the final image.
- A preview of the page also appears in the discussion, during the test and then below the answer; its arrow opens the Page tab. It disappears along with the images when the app is closed.
- The issues found are listed below the page: console or network errors, overflow, low contrast, overlap, broken image.
- **Stop** interrupts the current test, from the preview or the Page tab: the browser and the temporary server close, and the AI continues without this check. A server you started yourself is not stopped.
- **Interactive test**: the AI can click, fill in a field, choose from a list, press a key and check that a text appears, for example to test a menu or a form. A marker shows where it acts, and the list of actions shows which ones succeed or fail (element not found, disabled or covered). A field is identified by its label or its placeholder text; if none matches and there is only one field on screen, the AI uses it and says so. The AI receives the list of visible fields and buttons. The built page is found whatever the name of its folder, without being confused with its sources; if there are several, the AI chooses from the list. Testing the page or running a command no longer counts as a reading loop.
- **Safeguards of the interactive test**: if another project responds at the requested address (same port), the app refuses to open it, unless the user mentioned that port in the discussion (check available on macOS and Linux). The page cannot open an external site or a new tab, downloads are blocked, and the page's confirmation prompts ("Delete?") are refused, unless the AI explicitly asks to accept them. In *Read-only* and *Approve changes* modes, the app asks for the user's consent and lists the actions. In *Autonomous* mode, they run without asking: on an application connected to real data, they may change it.
- The user watches the page without being able to interact with it. The images stay on the computer, in memory, until the app is closed.
- A Chromium browser (Chrome, Edge, Brave or Chromium) must be installed. Only local addresses are opened.

## Code editing

- Adaptive strategy: full rewrite for small files, \`SEARCH/REPLACE\` blocks beyond that.
- **Tolerant** applier with 4 levels (exact, trailing spaces, re-indentation, ellipses and similarity).
- Protection against truncated files, syntax guard, self-repair loop.
- **Constrained decoding** to repair malformed tool calls from local models.

## Branch review

Multi-threaded review of a whole branch, with a Markdown report sorted by severity.
`,Ie=`## Telemetry and local servers

- **Hardware telemetry** (macOS, Windows): CPU, GPU, RAM, temperature — shown when a routed local server runs on the computer.
- **Local servers**: status of each server, actual context, measured throughput.
- **Context gauge** stacked by agent.

## Tokens, costs and budgets

- **Token usage** by provider and by day, cache metrics.
- **Cost estimate before sending** (badge in the input box), editable price list, **budgets** per conversation with **automatic stop**.
- **Displayed currency**: dollars, euros or both, for all costs and budgets. Amounts are still recorded in dollars, the currency of the prices; the euro amount is calculated at the European Central Bank reference rate, updated every day with the prices. Without a rate less than 7 days old (computer left offline, or daily update turned off), everything switches back to dollars, then the euro returns as soon as a rate is downloaded. A budget is entered in euros when only the euro is displayed, in dollars otherwise.

## Audit log and Replay

- **Audit log and Replay**: replay a conversation step by step, duration and metrics of each LLM call, export.
`,Le=`## Control and security mechanisms

| Feature | Description |
|---|---|
| **Permission modes** | *Read-only* (no writes or commands), *Approve changes* (every action needs your approval), *Autonomous*. Chosen in the input box. |
| **Tool approval** | Banner with a before/after preview; color based on the impact (creation, modification, destruction). |
| **Command isolation** | Environment filtered by default (secrets and URLs with credentials removed), *no network* option on macOS (localhost allowed). Settings › Agents › Safety. On Windows, the network option is not available. |
| **Isolated previews** | SVGs produced by the AI or shared by the team are displayed as plain images, without scripts. HTML pages keep their scripts, but in a separate frame, with no access to the app or the files; their SVG drawings with no specified size take up the available width. |
| **Restore by turn** | Go back to the state before any turn of the discussion; undo by file or for everything. |
| **Checkpoints** | Restore points and rollback by wave. |
| **Secrets** | API keys and secrets stored in the **system keychain**, never in plain text in the app's files. |
| **Git guard** | Before changing branches with uncommitted changes, the app offers to take them along or set them aside; once set aside, they come back with their branch. No branch change from the app while the AI is working in the project. Warning on \`master\`/\`main\`. |
| **Technical log** | On your computer, the app writes only warnings and errors to it, and starts a new file at each launch. |
| **Team encryption** | See [Team Mode (BETA)](#/docs/team/team-mode): the relay never sees the content. |
`,Te=`## Git

- Guided setup of Git (or publishing the project online) if needed.
- Branch picker, **new branch** (optionally linked to a ticket), diff review.
- **One branch per feature**, managed by the app (on by default in projects that have a Git repository). Before changing files, the app chooses the branch:
  - from the main branch, or if the current branch is already merged, it creates an up-to-date branch and tells you, with **Undo**;
  - follow-up work on the same topic stays on its branch, and a discussion finds its own branch again when you come back to it;
  - if you ask for something else while the branch is not finished, it lets you choose: **Derived branch** (starts from the current branch), **Separate** (starts from the main branch, in a new discussion) or **Same branch**. One choice is recommended depending on the files involved. Saying where to work in the message ("in another branch") usually avoids the question.
  - Before leaving a branch, the AI's work is committed to it on your computer (message \`wip: …\`) and your other changes are set aside. If one of the project's checks refuses this commit, everything is set aside. Nothing is sent online.
  - The model that writes the code recognizes a change of topic through short questions, asked only for a change request. A small local model may miss it: the work then stays on the current branch.
  - A branch you chose yourself, in the app or elsewhere, is respected. Project settings: turn this management off, stay on one branch, choose the main branch and the branch names.
- **Branch conflicts**: the app compares the active branch with the one it started from, without touching the files, and warns you in the discussion as soon as a conflict is expected (Git 2.38 or later). This warning follows the branch management setting; **Later** hides it until the next change to the base branch.
  - **Fix automatically** merges the base branch into yours, without rewriting history, then the AI reconciles each conflicting passage. The app puts it in place itself: the rest of the file does not change. Anything the AI left out is marked "To check", and a conflict with no safe answer is left as is.
  - The merge is committed only with **Finish the update**, on your computer. **Cancel the update** puts the branch back as it was. Your uncommitted changes, set aside at the start, are returned in both cases. During the merge, the app does not change branches.
  - For each file, **Keep both versions** (one after the other), **Keep my version** or **Keep the one from** the base branch settles the conflicts without AI, even after a fix. You can also fix the files yourself. A merge started outside the app is recognized.
  - Without conflicts, **Update** in the branch picker is enough.
  - Quality depends on the model: review the changes and run your tests before finishing. The app does not run the tests at this step.
- **Changes set aside**: left behind when you leave a branch, they are put back when you return to that branch from the app. If files changed in the same place in the meantime, or if you bring other changes along, nothing is touched: they stay listed in the branch picker, with **Put back**. Those from earlier versions of the app are listed there too; stashes you created yourself are neither listed nor modified.
- **Publishing a branch**: after an answer that changed files, a card in the discussion, surrounded by a colored halo that rotates while preparing and sending, shows what is left to commit and push. **Prepare** suggests the commit message, title and description, for you to review and edit. Nothing is committed or sent before you click.
  - In one click, you go as far as you want: **Commit only**, **Commit and push**, or all the way to the merge request (**PR** on GitHub, **MR** on GitLab).
  - Only the files modified by the AI are ticked at first. Yours stay unticked, as do those that may contain a password or a key (\`.env\`, private keys…); their content is not shown to the model when preparing the text.
  - The message follows the style of the project's history (\`feat: …\` or free text) and its language; a small local model may get the language wrong. The description uses the project's PR or MR template, and mentions the linked ticket without closing it (a linked GitHub issue is still closed by the merge, as before).
  - The project's checks are run before the push, unless you turn them off. For a \`package.json\`, the app only runs a declared script (\`build\`, otherwise a check or the tests), with the project's package manager. A failure stops everything, with **Fix with AI** or **Push anyway**.
  - A derived branch targets the branch it came from if that one is online, otherwise the main branch. If a request is already open, pushing updates it.
  - If the app cannot open the request (an account without access to the repository, for example), the card keeps the reason and a button to submit it on the website.
  - The app never overwrites work that is online: if the branch contains commits you do not have, the push is refused and explained.
- **Following a PR or MR until it is merged**: once the request is open, in the app or on the website, a card in the discussion, whose halo rotates while checks are running, shows where it stands: checks running or failed, comments, conflicts, update needed, approval pending, ready, merged or closed. The status is refreshed every minute while checks are running, otherwise every 5 minutes. If the window is hidden, a notification tells you about important changes. As long as there is work left to push, only the "Work to publish" card is shown, with a reminder of the request's status; tracking comes back after the push.
  - **Fix with AI** passes it the end of the failed logs (three checks at most); **Address with AI** passes it the unresolved comments. These texts, written by others, are flagged to the model as data and not instructions; they are sent to the provider of the chosen model. The AI must then actually change the project, and not stop at an analysis; for an unjustified comment, it can reply with an explanation. On GitLab, if a check stopped before it started, the app says so instead of calling on the AI: the problem comes from the check server, not from the project. The fix stays on the branch, and nothing is sent online without you.
  - **Resolved comments**: when you push, the app marks as resolved, on GitHub or GitLab, the comments handed to the AI whose file has changed. The publishing card shows them ticked; untick those that still need an answer, or tick others. You need permission to resolve them. A general review, with no line of code, is handled on the website.
  - **Merge** always asks for confirmation, with the merge methods accepted by the repository. The app never merges on its own, refuses if the request has changed since it was displayed, and waits until your work has been pushed.
  - **Tidy up the branch**, after the merge, goes back to the target branch, up to date, and removes the branch from your computer, as well as the online one if you leave the option on. A branch that contains unmerged work or changes set aside is kept. Your uncommitted changes come with you.
  - Branches started from this one are attached to its target, and their open requests change target.
  - Requests from your other branches that need action are listed in the same card. The linked ticket moves to the "PR merged" step if your team has enabled it.
  - You need a connected GitHub or GitLab account, with permission to read the checks. On github.com, if this connection does not have access to the repository, the app uses the computer's \`gh\` (GitHub CLI) account, if it is signed in, and says so when it opens a PR with it. Without an account, or with another host, the app only recognizes a branch that is already merged. The card is hidden if automatic branch management is turned off.
  - Hosts: GitHub and GitLab, including on your own server if its address is among your connections. Without a connected account, the creation page opens already filled in, in the browser. For another host, the app opens the link it returns after the push, if it gives one.
  - The card follows the branch management setting and comes after conflicts to fix. **Later** hides it until the next change.
- **Preparing a PR** (code review or \`⌘K\`): automatic checks, version calculation (SemVer) and description, for GitHub and GitLab.

## Integrations — organized by capability

A connection is created once (Settings › Integrations), then each project chooses its sources **capability by capability** (Integrations tab of the project).

| Capability | Tools |
|---|---|
| **Tickets** (several sources possible) | YouTrack, Jira, Linear, Trello, GitHub Issues, GitLab, Sentry |
| **Documentation** | YouTrack (articles), Notion, Confluence |
| **Forge** | GitHub, GitLab |
| **Incidents / observability** | Sentry |
| **Notifications** | Slack, Discord, Microsoft Teams, Matrix |

### Related features

- **Team tools**: in a team project, a lead chooses the tools once (see [Team Mode (BETA)](#/docs/team/team-mode)).
- **Unified ticket board**: tickets loaded by source, filters; a failing source stays visible with an explanatory badge.
- **Tickets and documentation read by the agents**: when a request relies on a ticket or a specification, the agent itself searches for and reads the ticket (description, comments, Sentry stack trace) or the page. It uses the person's account, read-only, and only in the sources chosen for the project. The text it reads is sent to the chosen model, like a project file. You can also mention a ticket or a page with \`@\`: the **Integrations** tab of the menu suggests them, and their content is attached to the request (five references at most per message). When a ticket is linked to the discussion, the agent knows it and can open it. Limits: Trello only covers the open cards of the board, and Notion search only covers titles.
- Shared **"Ticket" picker** (discussion header, branch creation); starting a discussion from a ticket or a user story generates a targeted prompt.
- **Ticket workflow**: automatic transitions (e.g. ticket moved to "done" when the linked branch is merged).
- **Sharing an artifact** to YouTrack, Notion or Confluence; the "Prompt N" links in published documents reopen the request in >AIx STUDIO (\`vaix://\` deep link).

## MCP servers

Add, test and use \`stdio\` MCP servers (SQLite and PostgreSQL presets or custom servers). Persistent connections, tools called directly in the agents' loop.

## Document library

Central manager for a project's documents: attachments, artifacts produced by the AI (Markdown, HTML, SVG, code, diagrams), team documents, approved decisions and discussion summaries.
- **Context modes** for each document: *disabled*, *on demand* (the agent reads it if needed), *pinned* (always provided).
- The agents see a lightweight index and read a document on demand.
- **Before/after** view of artifacts with a marker on each modified line.

## Project log

- **Project status**: summaries of significant progress, adjustable (at every turn, locally, off).
- **Evolution journal** by topic, with links to the original requests; the summary can be resumed and stopped, with no notes lost.
- **Approved decisions**: the **Approve** button, next to each choice in the evolution journal, keeps that choice in the library. The agents then receive it in all the project's discussions. Approving a choice removes the one it replaces.
- **Discussion summary**: kept on request, it says where things stand, what was decided and what is left. The agents read it if it is useful to them.
- In a team project, decisions and summaries are shared with the team; otherwise, they stay on this computer. Nothing is kept or shared without an action from the person, and the messages of the discussion never are. They stay in the library after the discussion is deleted.
`,Pe=`> [!NOTE] Status: BETA
> Team Mode is in **BETA**: a feature being tested, open to all.

A team is created once, with its members, roles and server, then its projects are attached to it. Each project has its own **Team** tab:

| View | Content |
|---|---|
| **Today** | Summary of the last 24 hours, today's tickets, handovers received. |
| **Channels** | Public channels, **private channels** (by invitation) and **direct messages**; reactions, replies, quotes, Markdown, \`@person\` and \`@all\`, alerts with a link, sound and notification settings per channel. |
| **Documents** | Artifacts, approved decisions and discussion summaries shared with the team; a lead can pin them for the AI or lock them. |
| **Projects** | All the team's projects: add a project, open it on this computer, choose who has access to it, remove it. |
| **Members and budget** | Roles (including custom roles), profile card, invitations, each person's computers, token limits per day and budget per month. |
| **Settings** | Governance: relay, Git, ticket workflow, integrations set by the team. |

## Team features

- **Team with several projects**: joining the team once gives access to all its projects, except those limited to certain people (leads always have access to them). Each project keeps its own channels and documents. It follows the team's rules, or its own if a lead chooses to adapt them. A team created before this feature becomes a team with one project, without losing anything.
- **Good to know**: the first project carries the team; it stays open to everyone and cannot be removed from it. Two existing teams cannot be merged. Every computer must have a recent version of the app to open the added projects.
- **Project tools**: a lead chooses the tool, the instance and the target (project, repository, space…) of each capability, and every computer receives them. Each person only connects their own account; the app points out any that is missing. Accounts, keys and webhook addresses are never shared. Every computer must have a recent version of the app.
- **Hand over**: entrust work to a person, or return it to a lead who reassigns it.
- **Joining a team** from a project that is already open (the local folder is attached, without creating a duplicate).
- **AI credit pool**: members can use the keys pooled by the team, within the limits set. Each person has their own access, even if they joined the team before the keys were pooled. Their limit and suspension apply in all projects, and their usage for the day is counted only once, across all projects and computers (the day ends at midnight UTC). An **extension** is requested for 24 hours, 7 days or permanently; a temporary extension ends by itself on the planned date, and a lead can end it earlier. A **monthly budget in dollars** can be added for each person: the app alerts the person and the leads at 80%, then the models paid for by the team stop at 100% and the fallback chosen by the team takes over. Amounts are estimated from the prices known to the app of the lead who shared the keys; a model whose price the server does not have yet is counted as soon as that app syncs. The month starts on the 1st at 0:00 UTC. Access is granted by the app of the lead who shared the keys: a change made by another lead applies as soon as that app syncs.
- **Several computers per person**: a code valid for 15 minutes and only once links another computer, which gets the team, private channels and direct messages back under the same profile. Each computer keeps its own key. The AI pool's keys are managed from the computer that added them.
- **Live presence** of teammates; clicking your own status lets you show yourself as busy or go back to automatic.
- **Shared stack**: suggested agent configurations for the whole team.

## Sync security

- **End-to-end** encryption: the relay only stores encrypted envelopes ("zero knowledge").
- Requests signed by each computer; separate keys for private channels and direct messages (a member removed from a channel can no longer read what follows).
- Reliable sync between computers; only changes are sent, compressed.
- **Removal of a member** by a lead: their computers lose access and a new key is given to the others. What the person has already received stays on their computers.
- **Access to the AI pool**: suspending or removing a person cuts off their access to the team's keys and cancels the pool access of pending invitations; anyone who joins afterwards receives theirs from the lead's app. A self-hosted relay must be updated to benefit from this.
- **Removal of a single computer** (loss, theft): by the person from another of their computers, or by a lead. Access is cut off immediately if a lead does the removal; otherwise, as soon as a lead's app syncs.
- **One key per project**: a limited project is unreadable for the other members, who only see its name and repository. When a person loses access to a project or leaves the team, the key of the projects concerned changes; they keep what they had already received.
- The key of a limited project is given by a lead's app: a person who is added, or a new computer, gets access as soon as that app syncs.
`,Se=`## Relay architecture

- Rust service (Axum + SQLite), with no knowledge of the content: encrypted envelopes, mailboxes per recipient, WebSocket presence, AI key pool (proxy), access control, licenses.

## Deployment: official or self-hosted

- **Official relay**: used by default, nothing to install. Its address is \`vaix-sync.northflare.fr\`; workspaces and invitations created with the old one switch to it automatically. It may refuse requests made through another address.
- **Self-hosted server (Enterprise, or Business plan add-on)**: public Docker image, which only starts with a **signed and dated server key tied to the company** (duration depends on the purchase, 1 year by default).

## Offline resilience

- **Resilience**: without the relay, each computer keeps working locally (editing, agents, local LLM, personal keys); only team exchanges and the AI pool are suspended. A license lease stays valid offline for 7 days (180 days with Enterprise).
`,Ce=`> [!IMPORTANT] Projected pricing
> **Projected** pricing: no feature is restricted before the commercial launch. Local LLMs and personal keys are included in **all** plans.

## Plan comparison

| Plan | Projected price | Adds |
|---|---|---|
| **Free** | €0 | The IDE, the engine, local LLMs and personal keys. |
| **Pro** | €12/month (€119/year) | Advanced agents and models (all roles, automatic routing, unlimited MCP); advanced work tools (all ticket integrations, PR preparation, library, audit). |
| **Business** | €25/user/month (€249/year), 3 users min. | Team Mode (handovers, channels, documents, members and budget). Optional: self-hosted >AIx-Sync relay, +€99/month per team. |
| **Enterprise** | €450/user/year, 5 users min. | Self-hosted >AIx-Sync relay. |

## Licenses and badges

- Activation with a license key (Settings › Account › License), signed lease (Ed25519) renewed automatically, number of devices per license.
- **End of the beta**: a beta key is given for a chosen duration. When it expires, the app offers a short review (most useful features, blockers, opinion on the price of the Pro plan), followed by an optional page (a few words about the app, first name, job title) published on the site only with the person's explicit consent. "Later" postpones it to the next launch; the answers are sent with the license's email address, and forwarded by email to the >AIx Studio team.
- Badges in the app: **BETA** (feature being tested, open to all) and the required level, **Pro**, **Business** or **Enterprise**, visible even during the beta. A customer whose paid plan includes the feature does not see the badge.
- Using a feature from a higher plan opens a window: the plan concerned, its price, what it adds and a link to the pricing on the site. Until the plans are on sale, only the **Business** and **Enterprise** features are closed (Pro features stay open).

## Add-ons, payment and subscription

- **Self-hosted relay add-on (Business)**: added to the team's licenses. Each computer must connect to the Internet at least once a week to renew its license (up to 180 days offline with Enterprise).
- **Online payment (in progress)**: purchase of the Pro, Business and Enterprise (yearly) plans by card on a Stripe page, key received by email, license extended or stopped along with the subscription. Cancellation and withdrawal through a form on the site, without an account, with an acknowledgment by email. Email reminder two months before a yearly renewal. Not open yet.
- **Launch offer (planned)**: -30% on the first year of a yearly subscription, for the first 100 Pro customers, the first 10 Business teams and the first 3 Enterprise companies. The normal price then applies; the reminder email announces it before the renewal.
- **Manage my subscription (in progress)**: for a license bought online, Settings > License shows the plan, the number of users, the renewal or end date, and any declined payment. A button opens the Stripe page (invoices, card, cancellation). With Business, another one requests the self-hosted relay add-on: the payment link is sent to the buyer.
- Donations (Ko-fi) do not entitle you to a license.
- Legal documents: Terms of Use and Terms of Sale (drafts, being finalized).
`,_e=`## Complete map of the Settings

| Group | Section | Content |
|---|---|---|
| General | Appearance | Theme, interface level, language of the interface and of the AI's answers. |
| General | Updates | Version, search for and installation of updates. |
| Account | Profile | Name, avatar, team profile card. |
| Account | License | Key, plan, devices, available features. |
| LLM providers | Local LLM | Main server (detection, model, actual context, diagnostics) + **additional local servers** that can be assigned to roles. |
| LLM providers | Cloud | Keys and models by provider. |
| LLM providers | Costs & budgets | Displayed currency, price list, default conversation budget. |
| Agents | General options | Engine behavior (turns, edit format, checks…). |
| Agents | Presets | Routing presets and personal presets. |
| Agents | Agent stack | Role → provider / model, colors, saving the stack. |
| Agents | Safety | Permission mode, command isolation. |
| — | Integrations | Connections to external tools. |
| — | About | Version, links, beta feedback. |
`,Me=`## FAQ

### Do I need an Internet connection?

Not with a local LLM server: everything stays on your computer. The Internet is only needed for cloud providers, integrations, Team Mode and updates.

### Is my code sent to you?

No. The code is only sent to the LLM providers you choose. The team relay only receives encrypted data that it cannot read.

### Which local model should I choose?

Any coding model served by an OpenAI-compatible or Ollama server. A quantized coding model of ~7B with 16K of context is enough to get started; the app reads the actual context size exposed by the server.

### Can I mix local and cloud?

Yes, role by role (e.g. Cartographer and Coder locally, Architect in the cloud).

### On Mac, the keychain asks for access again at every launch.

This is due to the app's current signature; it will be solved by Developer ID signing.

## Glossary

- **Agent / role**: a specialized step of the engine, tied to a model.
- **Preset**: a reusable configuration of role routing.
- **Stack**: the full role → model mapping in use.
- **Artifact**: a document produced by the AI (Markdown, HTML, SVG, code, diagram).
- **Turn**: a request and all the agents' work that results from it.
- **Wave / batch**: a group of steps run together in a plan.
- **Relay / >AIx-Sync**: the server that carries the team's encrypted data.
- **Lease**: a signed license authorization, renewed periodically.
- **MCP**: Model Context Protocol, a standard for exposing tools to models.
`,$="v0.26.0";function j(h,n){return{fr:W(h),en:W(n)}}const M=[{id:"getting-started",title:{fr:"Prise en main",en:"Getting Started"},icon:"ri-rocket-line",pages:[{slug:"getting-started/introduction",sectionId:"getting-started",title:{fr:"Introduction",en:"Introduction"},description:{fr:"Présentation de >AIx STUDIO et des 7 promesses clés du moteur multi-agents agnostique.",en:"Overview of >AIx STUDIO and the 7 core promises of the agnostic multi-agent engine."},icon:"ri-book-open-line",parsed:j(le,we)},{slug:"getting-started/ecosystem",sectionId:"getting-started",title:{fr:"L'écosystème",en:"Ecosystem"},description:{fr:"Les briques de >AIx STUDIO, fournisseurs locaux/cloud, relais >AIx-Sync et schéma global.",en:">AIx STUDIO building blocks, local/cloud providers, >AIx-Sync relay, and architecture diagram."},icon:"ri-node-tree",parsed:j(ce,ke)},{slug:"getting-started/installation",sectionId:"getting-started",title:{fr:"Installation et premiers pas",en:"Installation & Quick Start"},description:{fr:"Plateformes macOS Universal et Windows x64, prérequis, premier lancement, mises à jour et langues.",en:"macOS Universal and Windows x64 platforms, prerequisites, first launch, updates, and languages."},icon:"ri-download-cloud-2-line",parsed:j(ue,qe)}]},{id:"usage",title:{fr:"Interface & Agents",en:"Interface & Agents"},icon:"ri-terminal-box-line",pages:[{slug:"usage/interface",sectionId:"usage",title:{fr:"L'interface & Palette ⌘K",en:"Interface & ⌘K Palette"},description:{fr:"Organisation des panneaux, 3 niveaux (Simple, Expert, Architecte), palette ⌘K/Ctrl+K et thèmes.",en:"Panel layout, 3 interface levels (Simple, Expert, Architect), ⌘K/Ctrl+K palette, and themes."},icon:"ri-layout-masonry-line",badge:"⌘K",parsed:j(de,Ae)},{slug:"usage/agents",sectionId:"usage",title:{fr:"Travailler avec les agents",en:"Working with Agents"},description:{fr:"Discussion, commandes /, mentions @, contexte, rôles, outils, terminal et page testée en direct, édition.",en:"Discussion, / commands, @ mentions, context, roles, tools, live terminal and page testing, code editing."},icon:"ri-team-line",parsed:j(pe,je)},{slug:"usage/hud-costs",sectionId:"usage",title:{fr:"HUD, coûts et suivi",en:"HUD, Costs & Tracking"},description:{fr:"Télémétrie matérielle, serveurs locaux, jauge de contexte, estimation des coûts, budgets et Replay.",en:"Hardware telemetry, local servers, context gauge, cost estimation, budgets, and Audit Replay."},icon:"ri-dashboard-3-line",parsed:j(he,Ie)},{slug:"usage/trust-security",sectionId:"usage",title:{fr:"Confiance et sécurité",en:"Trust & Security"},description:{fr:"Modes de permission, approbation des outils, isolation des commandes, restauration par tour et secrets.",en:"Permission modes, tool approval, command isolation, per-turn rewind, checkpoints, and secrets."},icon:"ri-shield-check-line",parsed:j(me,Le)}]},{id:"project",title:{fr:"Projet & Intégrations",en:"Project & Integrations"},icon:"ri-git-branch-line",pages:[{slug:"project/git-integrations",sectionId:"project",title:{fr:"Projet, Git et intégrations",en:"Project, Git & Integrations"},description:{fr:"Branches gérées par l’app, conflits, suivi des PR et MR, intégrations par capacité, serveurs MCP stdio, bibliothèque et journal du projet.",en:"App-managed branches, conflicts, PR and MR tracking, capability-based integrations, stdio MCP servers, document library, and log."},icon:"ri-plug-line",parsed:j(ge,Te)}]},{id:"team",title:{fr:"Équipe & >AIx-Sync",en:"Team & >AIx-Sync"},icon:"ri-group-line",pages:[{slug:"team/team-mode",sectionId:"team",title:{fr:"Mode Équipe",en:"Team Mode"},description:{fr:"Vues Équipe, canaux chiffrés, passations, pool de crédits IA, présence en direct et sécurité E2E.",en:"Team views, encrypted channels, handoffs, shared AI credit pool, live presence, and E2E security."},icon:"ri-chat-private-line",badge:"BETA",parsed:j(fe,Pe)},{slug:"team/vaix-sync",sectionId:"team",title:{fr:">AIx-Sync — le relais",en:">AIx-Sync — The Relay"},description:{fr:"Service Rust Axum + SQLite, relais officiel, serveur auto-hébergé Docker (Enterprise ou option Business) et résilience hors ligne.",en:"Rust Axum + SQLite service, official relay, self-hosted Docker server (Enterprise or Business add-on), and offline resilience."},icon:"ri-refresh-line",parsed:j(ve,Se)}]},{id:"reference",title:{fr:"Référence",en:"Reference"},icon:"ri-book-2-line",pages:[{slug:"reference/plans-licenses",sectionId:"reference",title:{fr:"Plans et licences",en:"Plans & Licenses"},description:{fr:"Grille prévisionnelle (Free, Pro, Business, Enterprise), licences Ed25519, badges, options et abonnement.",en:"Projected pricing (Free, Pro, Business, Enterprise), Ed25519 licenses, badges, add-ons, and subscription."},icon:"ri-vip-crown-line",parsed:j(be,Ce)},{slug:"reference/settings",sectionId:"reference",title:{fr:"Carte des Paramètres",en:"Settings Map"},description:{fr:"Référence complète de toutes les sections des Paramètres (Général, Compte, LLM, Agents, Intégrations).",en:"Complete reference of all Settings sections (General, Account, LLM Providers, Agents, Integrations)."},icon:"ri-settings-3-line",parsed:j(ye,_e)},{slug:"reference/faq-glossary",sectionId:"reference",title:{fr:"FAQ & Glossaire",en:"FAQ & Glossary"},description:{fr:"Questions fréquentes et définitions des termes clés.",en:"Frequently asked questions and key term definitions."},icon:"ri-question-answer-line",parsed:j(xe,Me)}]}],D=M.flatMap(h=>h.pages);function Re(h){return D.find(n=>n.slug===h)??D[0]}function Ee(h){return M.find(n=>n.id===h.sectionId)}function Ge(h){const n=D.findIndex(r=>r.slug===h);return n===-1?{prev:null,next:D[1]??null}:{prev:n>0?D[n-1]:null,next:n<D.length-1?D[n+1]:null}}function De(h,n){const r=h.indexOf(n);if(r===-1)return"";const A=Math.max(0,r-36),g=Math.min(h.length,r+n.length+74),x=A>0?"…":"",p=g<h.length?"…":"";return`${x}${h.slice(A,g).trim()}${p}`}function Oe(h,n){const r=h.trim().toLowerCase();if(!r)return M.flatMap(p=>p.pages.map(i=>({slug:i.slug,sectionTitle:p.title[n],title:i.title[n],subtitle:i.description[n],icon:i.icon,isHeading:!1})));const A=[],g=[],x=[];for(const p of M){const i=p.title[n];for(const b of p.pages){const P=b.title[n],u=b.description[n],I=b.parsed[n],C=P.toLowerCase().includes(r)||u.toLowerCase().includes(r)||i.toLowerCase().includes(r);C&&A.push({slug:b.slug,sectionTitle:i,title:P,subtitle:u,icon:b.icon,isHeading:!1});for(const y of I.headings)y.text.toLowerCase().includes(r)&&g.push({slug:b.slug,anchor:y.id,sectionTitle:`${i} › ${P}`,title:y.text,subtitle:u,icon:"ri-hashtag",isHeading:!0});if(!C&&I.plainText.includes(r)){const y=De(I.plainText,r);x.push({slug:b.slug,sectionTitle:i,title:P,subtitle:y||u,icon:b.icon,isHeading:!1})}}}return[...A,...g,...x].slice(0,16)}const Ue=["aria-label"],Be={class:"w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-ink-900/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl"},He={class:"flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5"},ze=["placeholder"],Fe=["aria-label"],We={key:0,class:"docs-scrollbar max-h-[52vh] overflow-y-auto p-2",role:"listbox"},Ve=["onMouseenter","onClick"],Ke={class:"min-w-0 flex-1"},Ne={class:"flex items-center justify-between gap-2"},$e={class:"truncate text-sm font-semibold"},Qe={class:"shrink-0 rounded-md bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400"},Ye={class:"mt-0.5 truncate text-xs text-slate-400"},Je={key:1,class:"px-4 py-10 text-center text-sm text-slate-500"},Xe={class:"flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-ink-950/60 px-4 py-2 text-[11px] text-slate-400"},Ze={class:"flex items-center gap-3"},et={class:"inline-flex items-center gap-1"},tt={class:"inline-flex items-center gap-1"},nt={class:"inline-flex items-center gap-1"},st=Q({__name:"DocsSearchPalette",props:{open:{type:Boolean}},emits:["close"],setup(h,{emit:n}){const r=h,A=n,{t:g,locale:x}=X(),p=S(""),i=S(0),b=S(null),P=S([]),u=O(()=>Oe(p.value,x.value));z(()=>r.open,d=>{d?(i.value=0,B(()=>{b.value?.focus()})):p.value=""}),z(p,()=>{i.value=0});function I(){B(()=>{P.value[i.value]?.scrollIntoView({block:"nearest"})})}function C(d){ne(U(d.slug,d.anchor)),A("close")}function y(d){if(d.key==="Escape"){d.preventDefault(),A("close");return}if(u.value.length!==0){if(d.key==="ArrowDown")d.preventDefault(),i.value=(i.value+1)%u.value.length,I();else if(d.key==="ArrowUp")d.preventDefault(),i.value=(i.value-1+u.value.length)%u.value.length,I();else if(d.key==="Enter"){d.preventDefault();const l=u.value[i.value];l&&C(l)}}}return(d,l)=>(a(),Y(Z,{to:"body"},[h.open?(a(),o("div",{key:0,class:"fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm",role:"dialog","aria-modal":"true","aria-label":t(g)("docs.searchPlaceholder"),onClick:l[3]||(l[3]=J(w=>A("close"),["self"])),onKeydown:y},[e("div",Be,[e("div",He,[m(v,{icon:"ri-search-line",class:"shrink-0 text-base text-vaix-cyan"}),ee(e("input",{ref_key:"inputRef",ref:b,"onUpdate:modelValue":l[0]||(l[0]=w=>p.value=w),type:"text",placeholder:t(g)("docs.searchPlaceholder"),class:"min-w-0 flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"},null,8,ze),[[te,p.value]]),p.value?(a(),o("button",{key:0,type:"button",class:"shrink-0 rounded-md p-1 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white","aria-label":t(g)("docs.paletteClear"),onClick:l[1]||(l[1]=w=>{p.value="",b.value?.focus()})},[m(v,{icon:"ri-close-circle-line",class:"text-base"})],8,Fe)):k("",!0),e("button",{type:"button",class:"hidden shrink-0 rounded-md border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-400 transition-colors hover:text-white sm:inline-flex",onClick:l[2]||(l[2]=w=>A("close"))}," Esc ")]),u.value.length>0?(a(),o("ul",We,[(a(!0),o(E,null,G(u.value,(w,L)=>(a(),o("li",{key:`${w.slug}-${w.anchor??"page"}-${L}`,ref_for:!0,ref:R=>{R&&(P.value[L]=R)}},[e("button",{type:"button",class:_(["flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",L===i.value?"bg-gradient-to-r from-vaix-cyan/15 to-vaix-blue/10 text-white ring-1 ring-vaix-cyan/35":"text-slate-300 hover:bg-white/[0.04]"]),onMouseenter:R=>i.value=L,onClick:R=>C(w)},[m(v,{icon:w.icon,class:_(["mt-0.5 shrink-0 text-base",L===i.value?"text-vaix-cyan":"text-slate-500"])},null,8,["icon","class"]),e("div",Ke,[e("div",Ne,[e("span",$e,s(w.title),1),e("span",Qe,s(w.sectionTitle),1)]),e("p",Ye,s(w.subtitle),1)])],42,Ve)]))),128))])):(a(),o("div",Je,s(t(g)("docs.noResults")),1)),e("div",Xe,[e("div",Ze,[e("span",et,[l[4]||(l[4]=e("kbd",{class:"rounded border border-white/15 bg-ink-800 px-1 font-mono text-[10px] text-slate-200"},"↑",-1)),l[5]||(l[5]=e("kbd",{class:"rounded border border-white/15 bg-ink-800 px-1 font-mono text-[10px] text-slate-200"},"↓",-1)),e("span",null,s(t(g)("docs.paletteHintNav")),1)]),e("span",tt,[l[6]||(l[6]=e("kbd",{class:"rounded border border-white/15 bg-ink-800 px-1 font-mono text-[10px] text-slate-200"},"↵",-1)),e("span",null,s(t(g)("docs.paletteHintOpen")),1)])]),e("span",nt,[l[7]||(l[7]=e("kbd",{class:"rounded border border-white/15 bg-ink-800 px-1 font-mono text-[10px] text-slate-200"},"Esc",-1)),e("span",null,s(t(g)("docs.paletteHintClose")),1)])])])],40,Ue)):k("",!0)]))}}),at={class:"relative z-10 min-h-[calc(100vh-72px)]"},ot={class:"sticky top-[72px] z-30 border-b border-white/[0.07] bg-ink-950/90 backdrop-blur-xl lg:hidden"},rt={class:"mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-2.5 sm:px-6"},it={class:"flex items-center gap-2"},lt=["aria-label"],ct={key:0,class:"border-t border-white/[0.06] bg-ink-900/95 px-4 py-3 sm:px-6"},ut={class:"space-y-1.5"},dt=["href","onClick"],pt={class:"docs-scrollbar h-full w-80 max-w-[85vw] overflow-y-auto border-r border-white/10 bg-ink-950 p-5 pb-12"},ht={class:"mb-4 flex items-center justify-between px-1"},mt={class:"font-display text-xs font-bold uppercase tracking-wider text-slate-400"},gt={class:"rounded-full border border-vaix-cyan/25 bg-vaix-cyan/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-vaix-cyan"},ft={class:"flex min-w-0 items-center gap-2"},vt={class:"truncate"},bt={class:"shrink-0 rounded-md border border-white/15 bg-ink-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-300"},yt=["aria-label"],xt={class:"mb-2 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400"},wt={class:"space-y-1"},kt=["href"],qt={class:"flex min-w-0 items-center gap-2"},At={class:"truncate"},jt={key:0,class:"shrink-0 rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300"},It={key:0,class:"px-2 text-xs text-slate-500"},Lt={class:"mt-8 border-t border-white/[0.07] pt-4"},Tt=["href"],Pt={class:"mx-auto flex max-w-[1440px] items-start gap-8 px-4 sm:px-6 lg:px-8"},St={class:"docs-scrollbar hidden w-[272px] shrink-0 lg:sticky lg:top-[72px] lg:block lg:h-[calc(100vh-72px)] lg:self-start lg:overflow-y-auto lg:py-6 lg:pb-12 lg:pr-3"},Ct={class:"mb-4 flex items-center justify-between px-1"},_t={class:"font-display text-xs font-bold uppercase tracking-wider text-slate-400"},Mt={class:"rounded-full border border-vaix-cyan/25 bg-vaix-cyan/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-vaix-cyan"},Rt={class:"flex min-w-0 items-center gap-2"},Et={class:"truncate"},Gt={class:"shrink-0 rounded-md border border-white/15 bg-ink-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-300"},Dt=["aria-label"],Ot={class:"mb-2 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400"},Ut={class:"space-y-1"},Bt=["href"],Ht={class:"flex min-w-0 items-center gap-2"},zt={class:"truncate"},Ft={key:0,class:"shrink-0 rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300"},Wt={key:0,class:"px-2 text-xs text-slate-500"},Vt={class:"mt-8 border-t border-white/[0.07] pt-4"},Kt=["href"],Nt={class:"min-w-0 flex-1 py-8 lg:py-10"},$t={class:"mx-auto max-w-3xl"},Qt={"aria-label":"Breadcrumb",class:"mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"},Yt=["href"],Jt={key:0,class:"text-slate-400"},Xt={class:"font-medium text-vaix-cyan"},Zt={class:"mb-8 border-b border-white/[0.08] pb-7"},en={key:0,class:"mb-3 inline-flex items-center gap-2 rounded-full border border-vaix-cyan/25 bg-vaix-cyan/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-vaix-cyan"},tn={class:"font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"},nn={class:"mt-3 text-base leading-relaxed text-inkText-300"},sn={key:0,class:"mt-14 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2","aria-label":"Pagination"},an=["href"],on={class:"flex items-center gap-1.5 text-xs font-medium text-slate-400 group-hover:text-vaix-cyan"},rn={class:"mt-1.5 font-display text-base font-semibold text-white"},ln={key:1,class:"hidden sm:block"},cn=["href"],un={class:"flex items-center gap-1.5 text-xs font-medium text-slate-400 group-hover:text-vaix-cyan"},dn={class:"mt-1.5 font-display text-base font-semibold text-white"},pn={class:"docs-scrollbar hidden w-[224px] shrink-0 xl:sticky xl:top-[72px] xl:block xl:max-h-[calc(100vh-72px)] xl:self-start xl:overflow-y-auto xl:py-8"},hn={key:0},mn={class:"mb-3 text-xs font-bold uppercase tracking-wider text-slate-400"},gn={class:"space-y-1.5 border-l border-white/[0.08]"},fn=["href","onClick"],bn=Q({__name:"DocsPage",setup(h){const{t:n,locale:r}=X(),{route:A}=ie(),g=S(!1),x=S(!1),p=S(!1),i=S(""),b=S("Ctrl K"),P=S(!1),u=O(()=>Re(A.value.view==="docs"?A.value.slug:re)),I=O(()=>Ee(u.value)),C=O(()=>u.value.parsed[r.value]),y=O(()=>Ge(u.value.slug)),d=O(()=>C.value.headings);let l=null;function w(){if(l&&(l.disconnect(),l=null),typeof window>"u"||d.value.length===0){i.value="";return}i.value=d.value[0]?.id??"",l=new IntersectionObserver(T=>{for(const q of T)if(q.isIntersecting){i.value=q.target.id;break}},{rootMargin:"-96px 0px -65% 0px",threshold:0});for(const T of d.value){const q=document.getElementById(T.id);q&&l.observe(q)}}function L(){x.value=!1,p.value=!1}function R(T){p.value=!1,i.value=T}z([()=>u.value.slug,r],()=>{V(K(u.value,r.value)),B(()=>{w()})});function F(T){(T.metaKey||T.ctrlKey)&&T.key.toLowerCase()==="k"&&(T.preventDefault(),x.value=!1,g.value=!g.value)}function H(){x.value=!1,g.value=!0}return se(()=>{P.value=!0,/mac/i.test(navigator.platform||navigator.userAgent)&&(b.value="⌘K"),V(K(u.value,r.value)),window.addEventListener("keydown",F),B(()=>{w()})}),ae(()=>{window.removeEventListener("keydown",F),l&&(l.disconnect(),l=null)}),(T,q)=>(a(),o("div",at,[e("div",ot,[e("div",rt,[e("div",it,[e("button",{type:"button",class:"inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-vaix-cyan/40 hover:text-white",onClick:q[0]||(q[0]=c=>x.value=!x.value)},[m(v,{icon:x.value?"ri-close-line":"ri-menu-2-line",class:"text-sm text-vaix-cyan"},null,8,["icon"]),e("span",null,s(t(n)("docs.menu")),1)]),e("button",{type:"button",class:"inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-vaix-cyan/40 hover:text-white","aria-label":t(n)("docs.searchPlaceholder"),onClick:H},[m(v,{icon:"ri-search-line",class:"text-sm text-vaix-cyan"})],8,lt)]),d.value.length>0?(a(),o("button",{key:0,type:"button",class:"inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/25 hover:text-white",onClick:q[1]||(q[1]=c=>p.value=!p.value)},[e("span",null,s(t(n)("docs.onThisPage")),1),m(v,{icon:p.value?"ri-arrow-up-s-line":"ri-arrow-down-s-line",class:"text-sm"},null,8,["icon"])])):k("",!0)]),p.value&&d.value.length>0?(a(),o("div",ct,[e("ul",ut,[(a(!0),o(E,null,G(d.value,c=>(a(),o("li",{key:c.id},[e("a",{href:`#${c.id}`,class:_(["block rounded-lg py-1 text-xs transition-colors",[c.level===3?"pl-4":"pl-1",i.value===c.id?"font-semibold text-vaix-cyan":"text-slate-400 hover:text-white"]]),onClick:f=>R(c.id)},s(c.text),11,dt)]))),128))])])):k("",!0)]),x.value?(a(),o("div",{key:0,class:"fixed inset-0 top-[72px] z-40 bg-black/70 backdrop-blur-sm lg:hidden",onClick:q[2]||(q[2]=J(c=>x.value=!1,["self"]))},[e("aside",pt,[e("div",ht,[e("span",mt,s(t(n)("docs.title")),1),e("span",gt,s(t($)),1)]),e("button",{type:"button",class:"mb-5 flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-400 transition-colors hover:border-vaix-cyan/40 hover:bg-white/[0.06] hover:text-slate-200",onClick:H},[e("span",ft,[m(v,{icon:"ri-search-line",class:"shrink-0 text-sm text-slate-400"}),e("span",vt,s(t(n)("docs.searchPlaceholder")),1)]),e("kbd",bt,s(b.value),1)]),e("nav",{class:"space-y-6","aria-label":t(n)("docs.title")},[(a(!0),o(E,null,G(t(M),c=>(a(),o("div",{key:c.id},[e("div",xt,[m(v,{icon:c.icon,class:"text-sm text-vaix-cyan"},null,8,["icon"]),e("span",null,s(c.title[t(r)]),1)]),e("ul",wt,[(a(!0),o(E,null,G(c.pages,f=>(a(),o("li",{key:f.slug},[e("a",{href:t(U)(f.slug),class:_(["flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[13px] transition-all",f.slug===u.value.slug?"border-vaix-cyan/30 bg-gradient-to-r from-vaix-cyan/15 to-vaix-blue/10 font-semibold text-white":"border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"]),onClick:L},[e("span",qt,[m(v,{icon:f.icon,class:_(["shrink-0 text-sm",f.slug===u.value.slug?"text-vaix-cyan":"text-slate-500"])},null,8,["icon","class"]),e("span",At,s(f.title[t(r)]),1)]),f.badge?(a(),o("span",jt,s(f.badge),1)):k("",!0)],10,kt)]))),128))])]))),128)),t(M).length===0?(a(),o("p",It,s(t(n)("docs.noResults")),1)):k("",!0)],8,yt),e("div",Lt,[e("a",{href:t(N)(),class:"inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-vaix-cyan",onClick:L},[m(v,{icon:"ri-arrow-left-line",class:"text-sm"}),e("span",null,s(t(n)("docs.backHome")),1)],8,Tt)])])])):k("",!0),e("div",Pt,[e("aside",St,[e("div",Ct,[e("span",_t,s(t(n)("docs.title")),1),e("span",Mt,s(t($)),1)]),e("button",{type:"button",class:"mb-6 flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-400 transition-colors hover:border-vaix-cyan/40 hover:bg-white/[0.06] hover:text-slate-200",onClick:H},[e("span",Rt,[m(v,{icon:"ri-search-line",class:"shrink-0 text-sm text-slate-400"}),e("span",Et,s(t(n)("docs.searchPlaceholder")),1)]),e("kbd",Gt,s(b.value),1)]),e("nav",{class:"space-y-6","aria-label":t(n)("docs.title")},[(a(!0),o(E,null,G(t(M),c=>(a(),o("div",{key:c.id},[e("div",Ot,[m(v,{icon:c.icon,class:"text-sm text-vaix-cyan"},null,8,["icon"]),e("span",null,s(c.title[t(r)]),1)]),e("ul",Ut,[(a(!0),o(E,null,G(c.pages,f=>(a(),o("li",{key:f.slug},[e("a",{href:t(U)(f.slug),class:_(["flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[13px] transition-all",f.slug===u.value.slug?"border-vaix-cyan/30 bg-gradient-to-r from-vaix-cyan/15 to-vaix-blue/10 font-semibold text-white shadow-[0_0_20px_rgba(110,231,255,0.08)]":"border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"]),onClick:L},[e("span",Ht,[m(v,{icon:f.icon,class:_(["shrink-0 text-sm",f.slug===u.value.slug?"text-vaix-cyan":"text-slate-500"])},null,8,["icon","class"]),e("span",zt,s(f.title[t(r)]),1)]),f.badge?(a(),o("span",Ft,s(f.badge),1)):k("",!0)],10,Bt)]))),128))])]))),128)),t(M).length===0?(a(),o("p",Wt,s(t(n)("docs.noResults")),1)):k("",!0)],8,Dt),e("div",Vt,[e("a",{href:t(N)(),class:"inline-flex items-center gap-2 px-2 text-xs font-medium text-slate-400 transition-colors hover:text-vaix-cyan"},[m(v,{icon:"ri-arrow-left-line",class:"text-sm"}),e("span",null,s(t(n)("docs.backHome")),1)],8,Kt)])]),e("article",Nt,[e("div",$t,[e("nav",Qt,[e("a",{href:t(U)(),class:"transition-colors hover:text-vaix-cyan",onClick:L},s(t(n)("docs.title")),9,Yt),m(v,{icon:"ri-arrow-right-s-line",class:"text-slate-600"}),I.value?(a(),o("span",Jt,s(I.value.title[t(r)]),1)):k("",!0),m(v,{icon:"ri-arrow-right-s-line",class:"text-slate-600"}),e("span",Xt,s(u.value.title[t(r)]),1)]),e("header",Zt,[I.value?(a(),o("div",en,[m(v,{icon:I.value.icon,class:"text-xs"},null,8,["icon"]),e("span",null,s(I.value.title[t(r)]),1)])):k("",!0),e("h1",tn,s(u.value.title[t(r)]),1),e("p",nn,s(u.value.description[t(r)]),1)]),m(oe,{blocks:C.value.blocks},null,8,["blocks"]),y.value.prev||y.value.next?(a(),o("nav",sn,[y.value.prev?(a(),o("a",{key:0,href:t(U)(y.value.prev.slug),class:"group flex flex-col items-start rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all hover:border-vaix-cyan/35 hover:bg-white/[0.04]",onClick:L},[e("span",on,[m(v,{icon:"ri-arrow-left-line"}),e("span",null,s(t(n)("docs.prev")),1)]),e("span",rn,s(y.value.prev.title[t(r)]),1)],8,an)):(a(),o("div",ln)),y.value.next?(a(),o("a",{key:2,href:t(U)(y.value.next.slug),class:"group flex flex-col items-end rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-right transition-all hover:border-vaix-cyan/35 hover:bg-white/[0.04]",onClick:L},[e("span",un,[e("span",null,s(t(n)("docs.next")),1),m(v,{icon:"ri-arrow-right-line"})]),e("span",dn,s(y.value.next.title[t(r)]),1)],8,cn)):k("",!0)])):k("",!0)])]),e("aside",pn,[d.value.length>0?(a(),o("div",hn,[e("p",mn,s(t(n)("docs.onThisPage")),1),e("ul",gn,[(a(!0),o(E,null,G(d.value,c=>(a(),o("li",{key:c.id},[e("a",{href:`#${c.id}`,class:_(["-ml-px block border-l-2 py-1 text-[13px] leading-snug transition-colors",[c.level===3?"pl-6":"pl-3.5",i.value===c.id?"border-vaix-cyan font-medium text-vaix-cyan":"border-transparent text-slate-400 hover:border-slate-500 hover:text-slate-200"]]),onClick:f=>R(c.id)},s(c.text),11,fn)]))),128))])])):k("",!0)])]),P.value?(a(),Y(st,{key:1,open:g.value,onClose:q[3]||(q[3]=c=>g.value=!1)},null,8,["open"])):k("",!0)]))}});export{bn as default};
