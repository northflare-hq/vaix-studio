## Relay architecture

- Rust service (Axum + SQLite), with no knowledge of the content: encrypted envelopes, mailboxes per recipient, WebSocket presence, AI key pool (proxy), access control, licenses.

## Deployment: official or self-hosted

- **Official relay**: used by default, nothing to install. Its address is `vaix-sync.northflare.fr`; workspaces and invitations created with the old one switch to it automatically. It may refuse requests made through another address.
- **Self-hosted server (Enterprise, or Business plan add-on)**: public Docker image, which only starts with a **signed and dated server key tied to the company** (duration depends on the purchase, 1 year by default).

## Offline resilience

- **Resilience**: without the relay, each computer keeps working locally (editing, agents, local LLM, personal keys); only team exchanges and the AI pool are suspended. A license lease stays valid offline for 7 days (180 days with Enterprise).
