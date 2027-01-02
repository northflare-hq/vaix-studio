## Mécanismes de contrôle et de sécurité

| Fonction | Description |
|---|---|
| **Modes de permission** | *Lecture seule* (aucune écriture ni commande), *Validation* (chaque action à approuver), *Autonome*. Choix dans la zone de saisie. |
| **Approbation des outils** | Bandeau avec aperçu avant/après ; couleur selon l'impact (création, modification, destruction). |
| **Isolation des commandes** | Environnement filtré par défaut (secrets et URL avec identifiants retirés), option *sans réseau* sur macOS (localhost autorisé). Paramètres › Agents › Sécurité. Sur Windows, l'option réseau n'est pas disponible. |
| **Aperçus isolés** | Les SVG produits par l'IA ou partagés par l'équipe s'affichent comme de simples images, sans script. Les pages HTML gardent leurs scripts, mais dans un cadre séparé, sans accès à l'app ni aux fichiers ; leurs dessins SVG sans taille indiquée prennent la largeur disponible. |
| **Restauration par tour** | Revenir à l'état d'avant n'importe quel tour de la discussion ; annulation par fichier ou globale. |
| **Checkpoints** | Points de restauration et retour arrière par vague. |
| **Secrets** | Clés API et secrets rangés dans le **trousseau du système**, jamais en clair dans les fichiers de l'app. |
| **Garde Git** | Avant de changer de branche avec des modifications en cours, l'app propose de les emporter ou de les mettre de côté ; mises de côté, elles reviennent avec leur branche. Aucun changement de branche depuis l'app pendant que l'IA travaille dans le projet. Avertissement sur `master`/`main`. |
| **Journal technique** | Sur votre ordinateur, l'app n'y écrit que les avertissements et les erreurs, et repart d'un fichier neuf à chaque démarrage. |
| **Chiffrement d'équipe** | Voir [Mode Équipe (BETA)](#/docs/team/team-mode) : le relais ne voit jamais le contenu. |
