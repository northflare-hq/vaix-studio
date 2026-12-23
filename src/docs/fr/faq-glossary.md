## FAQ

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

## Historique des mises à jour de ce document

| Date | Version app | Changement |
| --- | --- | --- |
| 2026-12-21 | 0.22.0 | Création du document (état complet du produit). |
