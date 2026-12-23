## Git

- Guided Git initialization (or publishing the project online) when needed.
- Branch selector, **new branch** (optionally linked to an issue), diff review.
- **Prepare a PR**: automated checks, version calculation (SemVer), and description.

## Integrations — organized by capability

A connection is created once (Settings › Integrations), then each project selects its sources **capability by capability** (project Integrations tab).

| Capability | Tools |
| --- | --- |
| **Issues** (multiple sources supported) | YouTrack, Jira, Linear, Trello, GitHub Issues, GitLab, Sentry |
| **Documentation** | YouTrack (articles), Notion, Confluence |
| **Forge** | GitHub, GitLab |
| **Incidents / observability** | Sentry |
| **Notifications** | Slack, Discord, Microsoft Teams, Matrix |

### Related features

- **Unified issue board**: issues loaded per source, filters; a failing source remains visible with an explanatory badge.
- **Shared "Issue" selector** (chat header, branch creation); starting a chat from an issue or user story generates a targeted prompt.
- **Issue workflow**: automatic transitions (e.g. issue moved to "done" when the linked branch is merged).
- **Share an artifact** to YouTrack, Notion, or Confluence; "Prompt N" links in published documents reopen the prompt in >AIx STUDIO (`vaix://` deep link).

## MCP Servers

Add, test, and use `stdio` MCP servers (SQLite and PostgreSQL presets or custom servers). Persistent connections, tools called directly inside the agent loop.

## Document Library

Central manager for project documents: attachments, AI-generated artifacts (Markdown, HTML, SVG, code, diagrams), team documents.

- **Context modes** per document: *disabled*, *on demand* (the agent reads it when needed), *pinned* (always provided).
- Agents see a lightweight index and read a document on demand.
- **Before/after** view of artifacts with markers on modified lines.

## Project Log

- **Project status**: summaries of significant progress, configurable (every turn, local only, disabled).
- **Evolution log** by topic, with links to the original prompts; resumable, stoppable synthesis with no lost notes.
