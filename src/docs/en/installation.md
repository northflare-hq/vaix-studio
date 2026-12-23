## Platforms

- **macOS Universal** (Apple Silicon and Intel) — `.dmg`
- **Windows x64** — `.msi` / `.exe`

## Prerequisites

- **Git**: recommended (diffs, undo, branches, PRs). The app guides you through enabling it if the project is not a Git repository; it never initializes a repository without your consent.
- **A model**: your choice of
  - a **local LLM server** (llama.cpp `llama-server`, Ollama, LM Studio, vLLM… — automatic detection);
  - and/or an **API key** from a cloud provider;
  - and/or your team's **AI credit pool**.

## First launch

1. Open **Settings › LLM Providers**: configure the local server (address, model — actual context size is read from the server) and/or cloud API keys (validation and automatic model discovery).
2. **New project**: pick a code folder.
3. Choose an agent **preset** (or keep the default) and type a request in the chat.

## Updates

Built-in updates: the app detects a new release, downloads it, and offers to restart (release notes in Markdown). Version and channel are visible in **Settings › General › Update** and **About**.

## Language

Interface in **French** or **English** (default: system language). The **AI response language** can be configured separately (same as interface, French or English).
