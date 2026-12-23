## Relay architecture

- Rust service (Axum + SQLite), stateless on content: encrypted envelopes, per-recipient mailboxes, WebSocket presence, AI key pool (proxy), access control, licenses.

## Deployment: official or self-hosted

- **Official relay**: used by default, zero setup.
- **Self-hosted server (Enterprise)**: public Docker image that only starts with a **signed, dated server key bound to the organization** (duration per purchase, 1 year by default).

## Offline resilience

Without a relay, each machine keeps working locally (editing, agents, local LLM, personal keys); only team exchanges and the AI pool are paused. A license lease remains valid offline for **7 days** (**180 days** on Enterprise).
