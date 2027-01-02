## Les briques de l'écosystème

| Brique | Rôle | Pour qui |
|---|---|---|
| **>AIx STUDIO** (application desktop) | L'IDE : discussion avec les agents, code, revue, HUD, équipe. | Tous les utilisateurs |
| **Moteur multi-agents natif** (intégré à l'app) | Orchestration des rôles, outils, édition, vérification, coûts. | Interne à l'app |
| **Fournisseurs LLM** | Cloud : Gemini, OpenAI, Anthropic (Claude), DeepSeek, OpenRouter, Mistral, Groq, Cerebras. Local : tout serveur compatible OpenAI ou Ollama (llama.cpp `llama-server`, Ollama, LM Studio, vLLM…). | Choisis par l'utilisateur |
| **>AIx-Sync — relais officiel** | Relais chiffré zéro connaissance : synchronisation d'équipe, présence en direct, pool de crédits IA partagé, licences. | Équipes (Business), licences |
| **>AIx-Sync — serveur auto-hébergé** | Le même relais, installé chez le client (image Docker), protégé par une clé serveur signée et datée. | Enterprise, ou option Business |
| **Intégrations** | Tickets, documentation, forge, incidents, notifications (voir [Projet, Git et intégrations](#/docs/project/git-integrations)). | Projets connectés |
| **Serveurs MCP** | Outils et données exposés aux agents via le Model Context Protocol. | Utilisateurs avancés |
| **Mises à jour** | Mise à jour intégrée à l'app, signée, publiée sur GitHub. | Tous |

## Architecture globale

```diagram:ecosystem
```
