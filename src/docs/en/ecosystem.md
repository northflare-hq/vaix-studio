## Ecosystem building blocks

| Component | Role | Audience |
|---|---|---|
| **>AIx STUDIO** (desktop application) | The IDE: discussion with the agents, code, review, HUD, team. | All users |
| **Native multi-agent engine** (built into the app) | Role orchestration, tools, editing, checks, costs. | Internal to the app |
| **LLM providers** | Cloud: Gemini, OpenAI, Anthropic (Claude), DeepSeek, OpenRouter, Mistral, Groq, Cerebras. Local: any OpenAI-compatible or Ollama server (llama.cpp `llama-server`, Ollama, LM Studio, vLLM…). | Chosen by the user |
| **>AIx-Sync — official relay** | Zero-knowledge encrypted relay: team sync, live presence, shared AI credit pool, licenses. | Teams (Business), licenses |
| **>AIx-Sync — self-hosted server** | The same relay, installed on the customer's side (Docker image), protected by a signed and dated server key. | Enterprise, or Business add-on |
| **Integrations** | Tickets, documentation, forge, incidents, notifications (see [Project, Git & Integrations](#/docs/project/git-integrations)). | Connected projects |
| **MCP servers** | Tools and data exposed to the agents through the Model Context Protocol. | Advanced users |
| **Updates** | Updates built into the app, signed, published on GitHub. | Everyone |

## Overall architecture

```diagram:ecosystem
```
