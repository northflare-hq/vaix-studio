## FAQ

### Do I need an Internet connection?

No with a local LLM server: everything stays on your machine. Internet is only required for cloud providers, integrations, Team Mode, and updates.

### Does my code leave my machine to your servers?

No. Code is only sent to the LLM providers you choose. The team relay only receives encrypted data it cannot read.

### Which local model should I pick?

Any coding model served by an OpenAI-compatible or Ollama server. A ~7B quantized coding model with 16K context is enough to get started; the app reads the actual context size exposed by the server.

### Can I mix local and cloud models?

Yes, role by role (e.g. Cartographer and Coder running locally, Architect in the cloud).

### On Mac, the keychain asks for access on every launch.

This is tied to the current app signing; it will be resolved by Developer ID signing.

## Glossary

- **Agent / role**: a specialized step of the engine, bound to a model.
- **Preset**: reusable role-routing configuration.
- **Stack**: the active role → model mapping.
- **Artifact**: document produced by the AI (Markdown, HTML, SVG, code, diagram).
- **Turn**: a prompt and all agent work triggered by it.
- **Wave / batch**: group of steps executed together in a plan.
- **Relay / >AIx-Sync**: server that transports encrypted team data.
- **Lease**: signed license authorization, renewed periodically.
- **MCP**: Model Context Protocol, standard for exposing tools to models.

## Document update history

| Date | App version | Change |
| --- | --- | --- |
| 2026-12-21 | 0.22.0 | Initial document creation (full product state). |
