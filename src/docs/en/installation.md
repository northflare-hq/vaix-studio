## Platforms

- **macOS Universal** (Apple Silicon and Intel) — `.dmg`
- **Windows x64** — `.msi` / `.exe`

## Prerequisites

- **Git**: recommended (diffs, undo, branches, PRs). The app guides you through enabling it if the project is not a Git repository; it never creates a repository without your consent.
- **A model**: your choice of
  - a **local LLM server** (llama.cpp `llama-server`, Ollama, LM Studio, vLLM… — detected automatically);
  - and/or an **API key** from a cloud provider;
  - and/or your team's **AI credit pool**.

## First launch

On a fresh installation (no project, discussion, cloud key, local server, GitHub or Trello account, or saved connection), a **setup assistant** opens. Each of its four steps can be skipped:
1. **You**: language, theme and interface level. A link lets you join a team by invitation.
2. **A model**: detection of local LLM servers (llama.cpp, LM Studio, vLLM, Ollama…) or a key from a cloud provider. One is enough.
3. **A project**: choice of the code folder, Git status, optional GitHub connection.
4. **Trust**: permission mode (*Approve changes* suggested), budget per conversation if a cloud key was added, summary.

You can run it again from the `⌘K` / `Ctrl+K` palette or **Settings › About**. In an empty conversation, three **guided requests** pre-fill the input box: nothing is sent until you confirm.

## Updates

Updates are built in: the app detects a new version, downloads it and offers to restart (release notes in Markdown). The version and channel are shown in **Settings › General › Updates** and **About**.

## Language

The interface is available in **French** or **English** (default: the system language). The **language of the AI's answers** is set separately (same as the interface, French or English).
