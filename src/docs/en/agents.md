## The discussion

- Real-time streaming, which you can cancel at any time.
- **Requests in the background**: closing the window while a request is running hides it, and the AI carries on. An icon (menu bar on macOS, notification area on Windows) or the Dock lets you open it again. A notification tells you when the answer is ready or when the AI is waiting for an approval. **Quit**, from the app menu or the icon, offers to continue in the background, to quit and resume later, to stop and quit, or to cancel. A request for approval or for more details waits for your answer with no time limit, whether the window is open or hidden: without an answer, nothing is accepted or refused on your behalf. The computer does not go to sleep on its own while the AI is working (it can while the AI waits for your answer), but closing the lid may suspend it. On macOS, "Quit" from the Dock stops the app without asking.
- **Pause and resume**: the **Pause** button (input box, "AI reasoning" block or `⌘K`) stops the AI between two steps. It first finishes the current model call or command, so that nothing is lost, then uses no more tokens until **Resume**. During the pause, you can add a message to the request or edit files: when it resumes, the AI is told which files changed. The pause holds as long as the app is open, even with the window hidden; quitting the app stops the request. A pause asked for too late, during the final answer, only pauses the waiting messages.
- **Network or provider outage**: if the model stops responding, the AI waits and retries on its own, then continues where it was. The error is shown, with **Retry** and **Stop**. If the outage lasts more than 30 minutes, or if you need to act (key refused, quota used up, model not found), the request is kept as an interrupted request: fix the setting or change the model, then choose **Resume**. Any fallback models you configured are tried first. An answer cut off midway is requested again three times at most, because each attempt may use tokens. During the final review, the wait is limited to 5 minutes, then the answer is given without it.
- **Interrupted request**: if you choose **Quit and resume later**, or if the app closes or crashes before the answer, a card appears in the discussion at the next start, with the steps done and the files modified since the request began. **Resume** continues the same request where the AI had stopped: it keeps the plan and the finished steps, and recovers its exchanges with the model. Files modified in the meantime are pointed out to it. The model call or command in progress at the time of the interruption has to be redone, and the context is sent to the model once more. A branch review starts over from the beginning; after an app update, the AI plans again from the files already done. **Give up** keeps the work done and attaches it to the discussion. In both cases, all the changes made by the request can be restored. If the project has moved to another branch since then, the card offers to go back to it, or to resume on the current branch with a new plan. Nothing restarts without your consent. The record of the request (plan, exchanges with the model, which contain excerpts from your files, and state of the files) stays on your computer, is not shared with the team and is erased as soon as the answer is given.
- **Writing while the AI is working**: the input box stays active. The message waits above it and is sent as a new request after the answer. **Add to the current request** passes it to the AI at its next step, without losing the work done; it then joins your original request in the discussion. If it is too late (checks or writing of the answer), or if the addition asks for a change while the current request is a simple question, it is sent afterwards. A waiting message can be edited or deleted. After a stop, a failure, unfinished work or a restart of the app, the queue is paused and nothing is sent without your consent.
- **Reasoning** of the model (when the provider supplies it): shown in the discussion while the AI is working, it disappears when the final answer arrives and remains available in the "AI reasoning" block.
- Attachments: files and images (multimodal models).
- Markdown rendering, syntax highlighting, **Mermaid** diagrams, language icon for every file mentioned.
- **Action plan** tracked live (boxes ticked as the work progresses).
- **Agent trace**: tree of steps and waves, role and model used, duration.
- **Verification card**: results of the checks run after a change.
- **Modified files**: list with lines added / removed.
- Navigation rail between messages, thumbs up/down on each answer, copy / rerun a request.
- **Input required**: the agent can ask a question and wait for your answer.

## / commands

| Command | Effect |
|---|---|
| `/plan <goal>` | Produces a structured action plan without touching the code. |
| `/test [command]` | Runs the project's checks (build, tests) and summarizes them. |
| `/compact` | Lightens the context sent to the model without erasing the displayed history. |
| `/diff` or `/review` | Opens the review of Git changes. |
| `/rules [instruction]` | Shows the project rules or adds one (`AGENTS.md`, `.agents/rules/`). |
| `/mcp` | Opens MCP server management. |
| `/clear` | Clears the screen of the active discussion. |
| `/help` | Help on commands and mentions. |

## @ mentions

- `@file:<path>` — injects a project file.
- `@tool:<name>` — calls a specific tool.
- `@mcp:<server>` — queries an MCP server.
- `@ticket:<tool>:<key>` — attaches a project ticket, with its description and comments.
- `@doc:<page>` — attaches a page from the documentation connected to the project.
- `@source:<tool>` — asks the agent to search this connected tool first.
- `@rules` — targets adding or changing a project rule.

## Context and memory

- **Project context**: permanent instructions, shared by all conversations.
- **Conversation goal / memory**: specific to each discussion, can be edited and reset.
- **Project rules**: `AGENTS.md` and `.agents/rules/*.md` are read automatically.
- Ignored files: `.gitignore`, `.aiderignore`, `.studioignore`.
- Automatic or manual **compaction** with alerts (70% / 80% / 95% of the window).
- **Context inspector** (Architect level): what each agent actually receives, by category.

## How the engine handles a request

1. **Need detection** — the configured model decides by itself whether the request calls for a change, a document or an answer (no keyword list).
2. **Cartographer** — map of the repository (signatures, symbol graph) computed locally, **without tokens**.
3. **Architect / Orchestrator** — analysis and plan; splits the work into waves and batches. A simple question goes straight to the agent, which answers without an action plan.
4. **Execution** — Coder, UI/UX Designer, Refactoring, Terminal, Web search… depending on the plan, with tools.
5. **Reviewer & QA** — review and checks (compilation, tests) with self-correction.
6. **Summary** — the Architect sums up what was done.

## Agent roles and routing

- Available roles: Architect & Orchestrator, Cartographer (0 tokens), UI/UX Designer, Coder, Refactoring, Tester / Reviewer, Research & Web, Synthesizer.
- Each role is **routable** to any provider and model (local or cloud), with automatic **fallbacks** in case of an error, a quota limit or a per-model cooldown.
- Customizable **color** for each agent (trace and HUD).
- **Presets**: ready-to-use routing profiles + **personal presets**, with details of what each preset changes. The active preset is chosen in the input box.
- **Agent stack**: save and share your role configuration.

## Agent tools

- **Reading and navigation**: `read_file`, `list_files`, `search_code`, `get_file_symbols`, `read_symbol`, `inspect_shared_directory`.
- **Writing**: `write_file`, `edit_file`, `delete_file`.
- **Execution**: `run_command` (live output in the **Terminal** tab).
- **Web**: `web_search`, `fetch_url`.
- **Interface**: `inspect_dom` (DOM inspector to diagnose an interface, clicks and typing to test a user flow).
- **Project**: `search_project_sources`, `read_project_source` (tickets and documentation connected to the project, read-only).
- **Other**: `create_artifact`, `update_plan_step`, `mcp_call`, reading of library documents.

## Live terminal

- The **Terminal** tab of the right panel shows live the commands run by the AI and the project's checks, with their status and duration.
- **Answering a command**: when a command run by the AI is waiting for input (question, menu, password), the app says so and the user answers in the terminal. Without an answer within 2 minutes, the command is stopped. On Windows, typing is in **BETA**.
- **Your own terminal**: the **+** button (or `⌘K` › *Open a new terminal*) opens the user's shell in the project folder, including for a development server. Several terminals can stay open; the AI does not see what happens in them. Closing a terminal, or the app, stops the programs running in it.
- **Checks before a push**: they are also shown live; clicking a check, below the review, opens its output.
- For its own commands, the AI reads what appears in the terminal, but not hidden input such as passwords. The output shown in this tab stays in memory until the app is closed.
- **Look** (Settings › Appearance & HUD): dark console, light console or matched to the interface, and a choice of five fonts (VT323, Geist Pixel, Handjet, Bitcount Prop Single, Ubuntu Sans Mono).
- **Open in your own terminal app**: a button opens the project folder in the user's terminal application, to be chosen in the settings if there are several. macOS: Terminal, iTerm, Warp, Ghostty, kitty, Alacritty, WezTerm; Windows: Windows Terminal, PowerShell, Command Prompt.
- Automatic checks remain read-only. Commands run by the AI that never finish (development server, `--watch` mode) are still refused.

## Live page testing

- The **Page** tab of the right panel shows live the page the AI opens to check how it renders: local address or build folder, screen size (desktop or mobile), then the final image.
- A preview of the page also appears in the discussion, during the test and then below the answer; its arrow opens the Page tab. It disappears along with the images when the app is closed.
- The issues found are listed below the page: console or network errors, overflow, low contrast, overlap, broken image.
- **Stop** interrupts the current test, from the preview or the Page tab: the browser and the temporary server close, and the AI continues without this check. A server you started yourself is not stopped.
- **Interactive test**: the AI can click, fill in a field, choose from a list, press a key and check that a text appears, for example to test a menu or a form. A marker shows where it acts, and the list of actions shows which ones succeed or fail (element not found, disabled or covered). A field is identified by its label or its placeholder text; if none matches and there is only one field on screen, the AI uses it and says so. The AI receives the list of visible fields and buttons. The built page is found whatever the name of its folder, without being confused with its sources; if there are several, the AI chooses from the list. Testing the page or running a command no longer counts as a reading loop.
- **Safeguards of the interactive test**: if another project responds at the requested address (same port), the app refuses to open it, unless the user mentioned that port in the discussion (check available on macOS and Linux). The page cannot open an external site or a new tab, downloads are blocked, and the page's confirmation prompts ("Delete?") are refused, unless the AI explicitly asks to accept them. In *Read-only* and *Approve changes* modes, the app asks for the user's consent and lists the actions. In *Autonomous* mode, they run without asking: on an application connected to real data, they may change it.
- The user watches the page without being able to interact with it. The images stay on the computer, in memory, until the app is closed.
- A Chromium browser (Chrome, Edge, Brave or Chromium) must be installed. Only local addresses are opened.

## Code editing

- Adaptive strategy: full rewrite for small files, `SEARCH/REPLACE` blocks beyond that.
- **Tolerant** applier with 4 levels (exact, trailing spaces, re-indentation, ellipses and similarity).
- Protection against truncated files, syntax guard, self-repair loop.
- **Constrained decoding** to repair malformed tool calls from local models.

## Branch review

Multi-threaded review of a whole branch, with a Markdown report sorted by severity.
