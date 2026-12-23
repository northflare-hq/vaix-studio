## Plateformes

- **macOS Universal** (Apple Silicon et Intel) — `.dmg`
- **Windows x64** — `.msi` / `.exe`

## Prérequis

- **Git** : recommandé (diffs, annulation, branches, PR). L'app guide son activation si le projet n'est pas un dépôt Git ; elle ne crée jamais de dépôt sans votre accord.
- **Un modèle** : au choix
  - un **serveur LLM local** (llama.cpp `llama-server`, Ollama, LM Studio, vLLM… — détection automatique) ;
  - et/ou une **clé API** d'un fournisseur cloud ;
  - et/ou le **pool de crédits IA** de votre équipe.

## Premier lancement

1. Ouvrir **Paramètres › Fournisseurs LLM** : configurer le serveur local (adresse, modèle — la taille de contexte réelle est lue sur le serveur) et/ou les clés cloud (validation et découverte automatique des modèles).
2. **Nouveau projet** : choisir un dossier de code.
3. Choisir un **preset** d'agents (ou garder celui par défaut) et écrire une demande dans la discussion.

## Mises à jour

Mises à jour intégrées : l'app détecte une nouvelle version, la télécharge et propose de relancer (notes de version en Markdown). Version et canal visibles dans **Paramètres › Général › Mise à jour** et **À propos**.

## Langue

Interface en **français** ou **anglais** (par défaut : langue du système). La **langue des réponses de l'IA** est réglable séparément (comme l'interface, français ou anglais).
