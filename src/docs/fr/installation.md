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

Sur une installation neuve (aucun projet, discussion, clé cloud, serveur local, compte GitHub ou Trello, ni connexion enregistrée), un **assistant de démarrage** s'ouvre. Ses quatre étapes sont toutes passables :
1. **Vous** : langue, thème et niveau d'interface. Un lien permet de rejoindre une équipe sur invitation.
2. **Un modèle** : détection des serveurs LLM locaux (llama.cpp, LM Studio, vLLM, Ollama…) ou clé d'un fournisseur cloud. Un seul suffit.
3. **Un projet** : choix du dossier de code, état de Git, connexion GitHub facultative.
4. **Confiance** : mode de permission (*Validation* proposé), budget par conversation si une clé cloud est ajoutée, récapitulatif.

Il se relance depuis la palette `⌘K` / `Ctrl+K` ou **Paramètres › À propos**. Dans une conversation vide, trois **demandes guidées** pré-remplissent la zone de saisie : rien n'est envoyé sans votre validation.

## Mises à jour

Mises à jour intégrées : l'app détecte une nouvelle version, la télécharge et propose de relancer (notes de version en Markdown). Version et canal visibles dans **Paramètres › Général › Mise à jour** et **À propos**.

## Langue

Interface en **français** ou **anglais** (par défaut : langue du système). La **langue des réponses de l'IA** est réglable séparément (comme l'interface, français ou anglais).
