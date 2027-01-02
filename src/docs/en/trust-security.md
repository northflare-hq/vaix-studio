## Control and security mechanisms

| Feature | Description |
|---|---|
| **Permission modes** | *Read-only* (no writes or commands), *Approve changes* (every action needs your approval), *Autonomous*. Chosen in the input box. |
| **Tool approval** | Banner with a before/after preview; color based on the impact (creation, modification, destruction). |
| **Command isolation** | Environment filtered by default (secrets and URLs with credentials removed), *no network* option on macOS (localhost allowed). Settings › Agents › Safety. On Windows, the network option is not available. |
| **Isolated previews** | SVGs produced by the AI or shared by the team are displayed as plain images, without scripts. HTML pages keep their scripts, but in a separate frame, with no access to the app or the files; their SVG drawings with no specified size take up the available width. |
| **Restore by turn** | Go back to the state before any turn of the discussion; undo by file or for everything. |
| **Checkpoints** | Restore points and rollback by wave. |
| **Secrets** | API keys and secrets stored in the **system keychain**, never in plain text in the app's files. |
| **Git guard** | Before changing branches with uncommitted changes, the app offers to take them along or set them aside; once set aside, they come back with their branch. No branch change from the app while the AI is working in the project. Warning on `master`/`main`. |
| **Technical log** | On your computer, the app writes only warnings and errors to it, and starts a new file at each launch. |
| **Team encryption** | See [Team Mode (BETA)](#/docs/team/team-mode): the relay never sees the content. |
