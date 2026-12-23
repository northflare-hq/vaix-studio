## The chat

- Real-time streaming, display of model **thinking** (when provided by the supplier), cancel at any time.
- Attachments: files and images (multimodal models).
- Markdown rendering, syntax highlighting, **Mermaid** diagrams, language icon for every referenced file.
- **Action plan** tracked live (checkboxes ticked as execution progresses).
- **Agent trace**: tree of steps and waves, role and model used, duration.
- **Verification card**: results of checks run after edits.
- **Modified files**: list with added / removed lines.
- Message navigation rail, thumbs up/down on each response, copy / retry a prompt.
- **Input required**: an agent can ask a question and wait for your answer.

## `/` commands

| Command | Effect |
| --- | --- |
| `/plan <goal>` | Produces a structured action plan without touching the code. |
| `/test [command]` | Runs project checks (build, tests) and summarizes the results. |
| `/compact` | Trims the context sent to the model without clearing the displayed history. |
| `/diff` or `/review` | Opens the Git changes review. |
| `/rules [instruction]` | Displays project rules or adds one (`AGENTS.md`, `.agents/rules/`). |
| `/mcp` | Opens MCP server management. |
| `/clear` | Clears the active chat screen. |
| `/help` | Help for commands and mentions. |

## `@` mentions

- `@file:<path>` — injects a project file.
- `@tool:<name>` — invokes a specific tool.
- `@mcp:<server>` — queries an MCP server.
- `@rules` — targets adding or editing a project rule.

## Context and memory

- **Project context**: permanent instructions shared across all conversations.
- **Conversation goal / memory**: specific to each chat, editable and resettable.
- **Project rules**: `AGENTS.md` and `.agents/rules/*.md` are read automatically.
- Ignored files: `.gitignore`, `.aiderignore`, `.studioignore`.
- **Compaction**: automatic or manual with alerts (70% / 80% / 95% of the window).
- **Context inspector** (Architect level): what each agent actually receives, broken down by category.

## How the engine processes a request

1. **Need detection** — the configured model decides on its own whether the request calls for an edit, a document, or an answer (no keyword list).
2. **Cartographer** — repository map (signatures, symbol graph) computed locally, **without tokens**.
3. **Architect / Orchestrator** — analysis and plan; splits work into waves and batches.
4. **Execution** — Coder, UI/UX Designer, Refactoring, Terminal, Web Search… according to the plan, with tools.
5. **Reviewer & QA** — review and checks (compilation, tests) with self-correction.
6. **Summary** — the Architect summarizes what was done.

## Agent roles and routing

- Available roles: Architect & Orchestrator, Cartographer (0 token), UI/UX Designer, Coder, Refactoring, Tester / Reviewer, Research & Web, Synthesizer.
- Every role is **routable** to any provider and model (local or cloud), with automatic **fallbacks** on error, quota limit, or per-model cooldown.
- Customizable **color** per agent (trace and HUD).
- **Presets**: ready-to-use routing profiles + **personal presets**, showing exactly what each preset changes. The active preset is selected in the input box.
- **Agent stack**: save and share your role configuration.

## Agent tools

- **Reading & navigation**: `read_file`, `list_files`, `search_code`, `get_file_symbols`, `read_symbol`, `inspect_shared_directory`.
- **Writing**: `write_file`, `edit_file`, `delete_file`.
- **Execution**: `run_command` (live output).
- **Web**: `web_search`, `fetch_url`.
- **UI**: `inspect_dom` (DOM inspector to diagnose an interface).
- **Other**: `create_artifact`, `update_plan_step`, `mcp_call`, reading library documents.

## Code editing

- Adaptive strategy: full rewrite for small files, `SEARCH/REPLACE` blocks beyond that.
- **Tolerant** 4-level applicator (exact, trailing whitespace, re-indentation, ellipses and similarity).
- Truncated-file protection, syntax guard, self-repair loop.
- **Constrained decoding** to repair malformed tool calls from local models.

## Branch review

Multi-threaded review of an entire branch, Markdown report sorted by severity.
