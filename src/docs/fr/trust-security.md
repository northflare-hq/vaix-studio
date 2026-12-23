## Mécanismes de contrôle et de sécurité

| Fonction | Description |
| --- | --- |
| **Modes de permission** | *Lecture seule* (aucune écriture ni commande), *Validation* (chaque action à approuver), *Autonome*. Choix dans la zone de saisie. |
| **Approbation des outils** | Bandeau avec aperçu avant/après ; couleur selon l'impact (création, modification, destruction). |
| **Isolation des commandes** | Environnement filtré par défaut (secrets et URL avec identifiants retirés), option *sans réseau* sur macOS (localhost autorisé). Paramètres › Agents › Sécurité. Sur Windows, l'option réseau n'est pas disponible. |
| **Restauration par tour** | Revenir à l'état d'avant n'importe quel tour de la discussion ; annulation par fichier ou globale. |
| **Checkpoints** | Points de restauration et retour arrière par vague. |
| **Secrets** | Clés API et secrets rangés dans le **trousseau du système**, jamais en clair dans les fichiers de l'app. |
| **Garde Git** | Avertit avant de changer de branche avec des modifications en cours ; `master`/`main` protégeables. |
| **Chiffrement d'équipe** | Voir [Mode Équipe (BETA)](#/docs/team/team-mode) : le relais ne voit jamais le contenu. |
