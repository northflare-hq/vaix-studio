## Control and security mechanisms

| Feature | Description |
| --- | --- |
| **Permission modes** | *Read-only* (no writes or commands), *Validation* (each action requires approval), *Autonomous*. Selected in the input box. |
| **Tool approval** | Banner with before/after preview; color-coded by impact (create, modify, destroy). |
| **Command isolation** | Filtered environment by default (secrets and URLs with credentials stripped), *no-network* option on macOS (localhost allowed). Settings › Agents › Security. On Windows, the network option is not available. |
| **Per-turn restore** | Revert to the state before any turn in the conversation; per-file or global undo. |
| **Checkpoints** | Restore points and per-wave rollback. |
| **Secrets** | API keys and secrets stored in the **system keychain**, never in plaintext in app files. |
| **Git guard** | Warns before switching branches with uncommitted changes; `master`/`main` can be protected. |
| **Team encryption** | See [Team Mode (BETA)](#/docs/team/team-mode): the relay never sees the content. |
