## Git

- Guided setup of Git (or publishing the project online) if needed.
- Branch picker, **new branch** (optionally linked to a ticket), diff review.
- **One branch per feature**, managed by the app (on by default in projects that have a Git repository). Before changing files, the app chooses the branch:
  - from the main branch, or if the current branch is already merged, it creates an up-to-date branch and tells you, with **Undo**;
  - follow-up work on the same topic stays on its branch, and a discussion finds its own branch again when you come back to it;
  - if you ask for something else while the branch is not finished, it lets you choose: **Derived branch** (starts from the current branch), **Separate** (starts from the main branch, in a new discussion) or **Same branch**. One choice is recommended depending on the files involved. Saying where to work in the message ("in another branch") usually avoids the question.
  - Before leaving a branch, the AI's work is committed to it on your computer (message `wip: …`) and your other changes are set aside. If one of the project's checks refuses this commit, everything is set aside. Nothing is sent online.
  - The model that writes the code recognizes a change of topic through short questions, asked only for a change request. A small local model may miss it: the work then stays on the current branch.
  - A branch you chose yourself, in the app or elsewhere, is respected. Project settings: turn this management off, stay on one branch, choose the main branch and the branch names.
- **Branch conflicts**: the app compares the active branch with the one it started from, without touching the files, and warns you in the discussion as soon as a conflict is expected (Git 2.38 or later). This warning follows the branch management setting; **Later** hides it until the next change to the base branch.
  - **Fix automatically** merges the base branch into yours, without rewriting history, then the AI reconciles each conflicting passage. The app puts it in place itself: the rest of the file does not change. Anything the AI left out is marked "To check", and a conflict with no safe answer is left as is.
  - The merge is committed only with **Finish the update**, on your computer. **Cancel the update** puts the branch back as it was. Your uncommitted changes, set aside at the start, are returned in both cases. During the merge, the app does not change branches.
  - For each file, **Keep both versions** (one after the other), **Keep my version** or **Keep the one from** the base branch settles the conflicts without AI, even after a fix. You can also fix the files yourself. A merge started outside the app is recognized.
  - Without conflicts, **Update** in the branch picker is enough.
  - Quality depends on the model: review the changes and run your tests before finishing. The app does not run the tests at this step.
- **Changes set aside**: left behind when you leave a branch, they are put back when you return to that branch from the app. If files changed in the same place in the meantime, or if you bring other changes along, nothing is touched: they stay listed in the branch picker, with **Put back**. Those from earlier versions of the app are listed there too; stashes you created yourself are neither listed nor modified.
- **Publishing a branch**: after an answer that changed files, a card in the discussion, surrounded by a colored halo that rotates while preparing and sending, shows what is left to commit and push. **Prepare** suggests the commit message, title and description, for you to review and edit. Nothing is committed or sent before you click.
  - In one click, you go as far as you want: **Commit only**, **Commit and push**, or all the way to the merge request (**PR** on GitHub, **MR** on GitLab).
  - Only the files modified by the AI are ticked at first. Yours stay unticked, as do those that may contain a password or a key (`.env`, private keys…); their content is not shown to the model when preparing the text.
  - The message follows the style of the project's history (`feat: …` or free text) and its language; a small local model may get the language wrong. The description uses the project's PR or MR template, and mentions the linked ticket without closing it (a linked GitHub issue is still closed by the merge, as before).
  - The project's checks are run before the push, unless you turn them off. For a `package.json`, the app only runs a declared script (`build`, otherwise a check or the tests), with the project's package manager. A failure stops everything, with **Fix with AI** or **Push anyway**.
  - A derived branch targets the branch it came from if that one is online, otherwise the main branch. If a request is already open, pushing updates it.
  - If the app cannot open the request (an account without access to the repository, for example), the card keeps the reason and a button to submit it on the website.
  - The app never overwrites work that is online: if the branch contains commits you do not have, the push is refused and explained.
- **Following a PR or MR until it is merged**: once the request is open, in the app or on the website, a card in the discussion, whose halo rotates while checks are running, shows where it stands: checks running or failed, comments, conflicts, update needed, approval pending, ready, merged or closed. The status is refreshed every minute while checks are running, otherwise every 5 minutes. If the window is hidden, a notification tells you about important changes. As long as there is work left to push, only the "Work to publish" card is shown, with a reminder of the request's status; tracking comes back after the push.
  - **Fix with AI** passes it the end of the failed logs (three checks at most); **Address with AI** passes it the unresolved comments. These texts, written by others, are flagged to the model as data and not instructions; they are sent to the provider of the chosen model. The AI must then actually change the project, and not stop at an analysis; for an unjustified comment, it can reply with an explanation. On GitLab, if a check stopped before it started, the app says so instead of calling on the AI: the problem comes from the check server, not from the project. The fix stays on the branch, and nothing is sent online without you.
  - **Resolved comments**: when you push, the app marks as resolved, on GitHub or GitLab, the comments handed to the AI whose file has changed. The publishing card shows them ticked; untick those that still need an answer, or tick others. You need permission to resolve them. A general review, with no line of code, is handled on the website.
  - **Merge** always asks for confirmation, with the merge methods accepted by the repository. The app never merges on its own, refuses if the request has changed since it was displayed, and waits until your work has been pushed.
  - **Tidy up the branch**, after the merge, goes back to the target branch, up to date, and removes the branch from your computer, as well as the online one if you leave the option on. A branch that contains unmerged work or changes set aside is kept. Your uncommitted changes come with you.
  - Branches started from this one are attached to its target, and their open requests change target.
  - Requests from your other branches that need action are listed in the same card. The linked ticket moves to the "PR merged" step if your team has enabled it.
  - You need a connected GitHub or GitLab account, with permission to read the checks. On github.com, if this connection does not have access to the repository, the app uses the computer's `gh` (GitHub CLI) account, if it is signed in, and says so when it opens a PR with it. Without an account, or with another host, the app only recognizes a branch that is already merged. The card is hidden if automatic branch management is turned off.
  - Hosts: GitHub and GitLab, including on your own server if its address is among your connections. Without a connected account, the creation page opens already filled in, in the browser. For another host, the app opens the link it returns after the push, if it gives one.
  - The card follows the branch management setting and comes after conflicts to fix. **Later** hides it until the next change.
- **Preparing a PR** (code review or `⌘K`): automatic checks, version calculation (SemVer) and description, for GitHub and GitLab.

## Integrations — organized by capability

A connection is created once (Settings › Integrations), then each project chooses its sources **capability by capability** (Integrations tab of the project).

| Capability | Tools |
|---|---|
| **Tickets** (several sources possible) | YouTrack, Jira, Linear, Trello, GitHub Issues, GitLab, Sentry |
| **Documentation** | YouTrack (articles), Notion, Confluence |
| **Forge** | GitHub, GitLab |
| **Incidents / observability** | Sentry |
| **Notifications** | Slack, Discord, Microsoft Teams, Matrix |

### Related features

- **Team tools**: in a team project, a lead chooses the tools once (see [Team Mode (BETA)](#/docs/team/team-mode)).
- **Unified ticket board**: tickets loaded by source, filters; a failing source stays visible with an explanatory badge.
- **Tickets and documentation read by the agents**: when a request relies on a ticket or a specification, the agent itself searches for and reads the ticket (description, comments, Sentry stack trace) or the page. It uses the person's account, read-only, and only in the sources chosen for the project. The text it reads is sent to the chosen model, like a project file. You can also mention a ticket or a page with `@`: the **Integrations** tab of the menu suggests them, and their content is attached to the request (five references at most per message). When a ticket is linked to the discussion, the agent knows it and can open it. Limits: Trello only covers the open cards of the board, and Notion search only covers titles.
- Shared **"Ticket" picker** (discussion header, branch creation); starting a discussion from a ticket or a user story generates a targeted prompt.
- **Ticket workflow**: automatic transitions (e.g. ticket moved to "done" when the linked branch is merged).
- **Sharing an artifact** to YouTrack, Notion or Confluence; the "Prompt N" links in published documents reopen the request in >AIx STUDIO (`vaix://` deep link).

## MCP servers

Add, test and use `stdio` MCP servers (SQLite and PostgreSQL presets or custom servers). Persistent connections, tools called directly in the agents' loop.

## Document library

Central manager for a project's documents: attachments, artifacts produced by the AI (Markdown, HTML, SVG, code, diagrams), team documents, approved decisions and discussion summaries.
- **Context modes** for each document: *disabled*, *on demand* (the agent reads it if needed), *pinned* (always provided).
- The agents see a lightweight index and read a document on demand.
- **Before/after** view of artifacts with a marker on each modified line.

## Project log

- **Project status**: summaries of significant progress, adjustable (at every turn, locally, off).
- **Evolution journal** by topic, with links to the original requests; the summary can be resumed and stopped, with no notes lost.
- **Approved decisions**: the **Approve** button, next to each choice in the evolution journal, keeps that choice in the library. The agents then receive it in all the project's discussions. Approving a choice removes the one it replaces.
- **Discussion summary**: kept on request, it says where things stand, what was decided and what is left. The agents read it if it is useful to them.
- In a team project, decisions and summaries are shared with the team; otherwise, they stay on this computer. Nothing is kept or shared without an action from the person, and the messages of the discussion never are. They stay in the library after the discussion is deleted.
