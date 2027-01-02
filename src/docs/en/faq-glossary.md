## FAQ

### Do I need an Internet connection?

Not with a local LLM server: everything stays on your computer. The Internet is only needed for cloud providers, integrations, Team Mode and updates.

### Is my code sent to you?

No. The code is only sent to the LLM providers you choose. The team relay only receives encrypted data that it cannot read.

### Which local model should I choose?

Any coding model served by an OpenAI-compatible or Ollama server. A quantized coding model of ~7B with 16K of context is enough to get started; the app reads the actual context size exposed by the server.

### Can I mix local and cloud?

Yes, role by role (e.g. Cartographer and Coder locally, Architect in the cloud).

### On Mac, the keychain asks for access again at every launch.

This is due to the app's current signature; it will be solved by Developer ID signing.

## Glossary

- **Agent / role**: a specialized step of the engine, tied to a model.
- **Preset**: a reusable configuration of role routing.
- **Stack**: the full role → model mapping in use.
- **Artifact**: a document produced by the AI (Markdown, HTML, SVG, code, diagram).
- **Turn**: a request and all the agents' work that results from it.
- **Wave / batch**: a group of steps run together in a plan.
- **Relay / >AIx-Sync**: the server that carries the team's encrypted data.
- **Lease**: a signed license authorization, renewed periodically.
- **MCP**: Model Context Protocol, a standard for exposing tools to models.
