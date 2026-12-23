> [!NOTE] Statut : BETA
> Le Mode Équipe est actuellement en **BETA** (fonction en test, ouverte).

Un seul onglet **Équipe** par projet :

| Vue | Contenu |
| --- | --- |
| **Aujourd'hui** | Résumé des dernières 24 h, tickets du jour, passations reçues. |
| **Canaux** | Canaux publics, **canaux réservés** (sur invitation) et **discussions directes** ; réactions, réponses, citations, Markdown, `@personne` et `@all`, alertes avec lien, son et réglages de notification par canal. |
| **Documents** | Artefacts partagés avec l'équipe ; un responsable peut les épingler pour l'IA ou les verrouiller. |
| **Membres et budget** | Rôles (dont rôles personnalisés), carte de visite, invitations, limites de jetons par jour. |
| **Réglages** | Gouvernance : relais, Git, workflow des tickets, intégrations prescrites par l'équipe. |

## Fonctions d'équipe

- **Passer la main** : confier un travail à une personne ou le rendre à un responsable qui le réattribue.
- **Rejoindre une équipe** depuis un projet déjà ouvert (rattachement du dossier local, sans créer de doublon).
- **Pool de crédits IA** : les membres peuvent utiliser les clés mises en commun par l'équipe, dans les limites fixées.
- **Présence en direct** des coéquipiers.
- **Stack partagée** : propositions de configuration d'agents pour toute l'équipe.

## Sécurité de la synchronisation

- Chiffrement **de bout en bout** : le relais ne stocke que des enveloppes chiffrées (« zéro connaissance »).
- Requêtes signées par poste ; clés par canal pour les canaux réservés et discussions directes (un membre retiré d'un canal n'en lit plus la suite).
- Synchronisation fiable entre postes ; seuls les changements sont envoyés, compressés.
- **En cours** : retrait d'un membre de l'équipe avec rotation de la clé de l'espace.
- **Prévu** : plusieurs postes par personne ; équipe globale à laquelle on rattache plusieurs projets.
