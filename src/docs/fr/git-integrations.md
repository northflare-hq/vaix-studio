## Git

- Activation guidée de Git (ou mise en ligne du projet) si nécessaire.
- Sélecteur de branche, **nouvelle branche** (éventuellement liée à un ticket), revue des diffs.
- **Une branche par fonctionnalité**, gérée par l'app (activée par défaut dans les projets qui ont un dépôt Git). Avant de modifier des fichiers, l'app choisit la branche :
  - depuis la branche principale, ou si la branche actuelle est déjà fusionnée, elle crée une branche à jour et l'annonce, avec **Annuler** ;
  - la suite du même travail reste sur sa branche, et une discussion retrouve la sienne quand vous y revenez ;
  - si vous demandez autre chose alors que la branche n'est pas terminée, elle vous laisse choisir : **Branche dérivée** (part de la branche actuelle), **À part** (part de la branche principale, dans une nouvelle discussion) ou **Même branche**. Un choix est conseillé selon les fichiers concernés. Dire où travailler dans le message (« dans une autre branche ») évite en général la question.
  - Avant de quitter une branche, le travail de l'IA y est commité sur votre ordinateur (message `wip: …`) et vos autres modifications sont mises de côté. Si un contrôle du projet refuse ce commit, tout est mis de côté. Rien n'est envoyé en ligne.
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
  - Seuls les fichiers modifiés par l'IA sont cochés au départ. Les vôtres restent décochés, comme ceux qui peuvent contenir un mot de passe ou une clé (`.env`, clés privées…) ; leur contenu n'est pas montré au modèle pour préparer le texte.
  - Le message suit la forme de l'historique du projet (`feat: …` ou phrase libre) et sa langue ; un petit modèle local peut se tromper de langue. La description reprend le modèle de PR ou de MR du projet, et cite le ticket lié sans le fermer (une issue GitHub liée reste fermée à la fusion, comme avant).
  - Les vérifications du projet sont lancées avant l'envoi, sauf si vous les désactivez. Pour un `package.json`, l'app ne lance qu'un script déclaré (`build`, sinon un contrôle ou les tests), avec le gestionnaire de paquets du projet. Un échec arrête tout, avec **Corriger avec l'IA** ou **Envoyer quand même**.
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
  - Il faut un compte GitHub ou GitLab connecté, avec le droit de lire les vérifications. Sur github.com, si cette connexion n'a pas accès au dépôt, l'app utilise le compte `gh` (GitHub CLI) de l'ordinateur, s'il est connecté, et l'indique quand elle ouvre une PR avec lui. Sans compte, ou avec un autre hébergeur, l'app reconnaît seulement une branche déjà fusionnée. La carte est masquée si la gestion automatique des branches est désactivée.
  - Hébergeurs : GitHub et GitLab, y compris sur votre propre serveur si son adresse figure dans vos connexions. Sans compte connecté, la page de création s'ouvre déjà remplie dans le navigateur. Pour un autre hébergeur, l'app ouvre le lien qu'il fournit à l'envoi, s'il en donne un.
  - La carte suit le réglage de gestion des branches et passe après les conflits à corriger. **Plus tard** la masque jusqu'au prochain changement.
- **Préparer une PR** (revue de code ou `⌘K`) : vérifications automatiques, calcul de la version (SemVer) et description, pour GitHub et GitLab.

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
- **Tickets et documentation lus par les agents** : quand une demande s'appuie sur un ticket ou une spécification, l'agent cherche et lit lui-même le ticket (description, commentaires, pile d'appels Sentry) ou la page. Il utilise le compte de la personne, en lecture seule, et uniquement dans les sources choisies pour le projet. Le texte lu est envoyé au modèle choisi, comme un fichier du projet. On peut aussi citer un ticket ou une page avec `@` : l'onglet **Intégrations** du menu les propose, et leur contenu est joint à la demande (cinq références au plus par message). Quand un ticket est lié à la discussion, l'agent le sait et peut l'ouvrir. Limites : Trello ne couvre que les cartes ouvertes du tableau, et la recherche Notion ne porte que sur les titres.
- **Sélecteur « Ticket »** commun (en-tête de discussion, création de branche) ; démarrer une discussion depuis un ticket ou une user story génère un prompt ciblé.
- **Workflow des tickets** : transitions automatiques (ex. ticket passé en « fait » quand la branche liée est fusionnée).
- **Partager un artefact** vers YouTrack, Notion ou Confluence ; les liens « Prompt N » des documents publiés rouvrent la demande dans >AIx STUDIO (lien profond `vaix://`).

## Serveurs MCP

Ajout, test et utilisation de serveurs MCP `stdio` (préconfigurations SQLite et PostgreSQL ou serveurs personnalisés). Connexions persistantes, outils appelés directement dans la boucle des agents.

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
