## Architecture du relais

- Service Rust (Axum + SQLite), sans état côté contenu : enveloppes chiffrées, boîtes aux lettres par destinataire, présence WebSocket, pool de clés IA (proxy), contrôle d'accès, licences.

## Déploiement : officiel ou auto-hébergé

- **Relais officiel** : utilisé par défaut, aucune installation.
- **Serveur auto-hébergé (Enterprise)** : image Docker publique, qui ne démarre qu'avec une **clé serveur signée, datée et liée à l'entreprise** (durée selon l'achat, 1 an par défaut).

## Résilience hors ligne

Sans relais, chaque poste continue de fonctionner en local (édition, agents, LLM local, clés personnelles) ; seuls les échanges d'équipe et le pool IA sont suspendus. Un bail de licence reste valide hors ligne **7 jours** (**180 jours** en Enterprise).
