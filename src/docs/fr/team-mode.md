> [!NOTE] Statut : BETA
> Le Mode Équipe est en **BETA** : fonction en test, ouverte.

Une équipe se crée une seule fois, avec ses membres, ses rôles et son serveur, puis on y rattache ses projets. Chaque projet a son onglet **Équipe** :

| Vue | Contenu |
|---|---|
| **Aujourd'hui** | Résumé des dernières 24 h, tickets du jour, passations reçues. |
| **Canaux** | Canaux publics, **canaux réservés** (sur invitation) et **discussions directes** ; réactions, réponses, citations, Markdown, `@personne` et `@all`, alertes avec lien, son et réglages de notification par canal. |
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
