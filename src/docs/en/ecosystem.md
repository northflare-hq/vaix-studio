## Ecosystem building blocks

| Component | Role | Audience |
| --- | --- | --- |
| **>AIx STUDIO** (desktop application) | The IDE: agent chat, code, review, HUD, team. | All users |
| **Native multi-agent engine** (built into the app) | Role orchestration, tools, editing, verification, costs. | Internal to the app |
| **LLM Providers** | Cloud: Gemini, OpenAI, Anthropic (Claude), DeepSeek, OpenRouter, Mistral, Groq, Cerebras. Local: any OpenAI-compatible or Ollama server (llama.cpp `llama-server`, Ollama, LM Studio, vLLM…). | Chosen by the user |
| **>AIx-Sync — official relay** | Zero-knowledge encrypted relay: team sync, live presence, shared AI credit pool, licenses. | Teams (Business), licenses |
| **>AIx-Sync — self-hosted server** | The same relay, hosted by the customer (Docker image), protected by a signed, dated server key. | Enterprise |
| **Integrations** | Issue trackers, documentation, forge, incidents, notifications (see [Project, Git & Integrations](#/docs/project/git-integrations)). | Connected projects |
| **MCP Servers** | Tools and data exposed to agents via the Model Context Protocol. | Advanced users |
| **Updates** | Built-in app updater, signed, published on GitHub. | Everyone |

## Overall architecture

```diagram:ecosystem
```
