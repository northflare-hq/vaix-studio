> [!NOTE] Status: BETA
> Team Mode is in **BETA**: a feature being tested, open to all.

A team is created once, with its members, roles and server, then its projects are attached to it. Each project has its own **Team** tab:

| View | Content |
|---|---|
| **Today** | Summary of the last 24 hours, today's tickets, handovers received. |
| **Channels** | Public channels, **private channels** (by invitation) and **direct messages**; reactions, replies, quotes, Markdown, `@person` and `@all`, alerts with a link, sound and notification settings per channel. |
| **Documents** | Artifacts, approved decisions and discussion summaries shared with the team; a lead can pin them for the AI or lock them. |
| **Projects** | All the team's projects: add a project, open it on this computer, choose who has access to it, remove it. |
| **Members and budget** | Roles (including custom roles), profile card, invitations, each person's computers, token limits per day and budget per month. |
| **Settings** | Governance: relay, Git, ticket workflow, integrations set by the team. |

## Team features

- **Team with several projects**: joining the team once gives access to all its projects, except those limited to certain people (leads always have access to them). Each project keeps its own channels and documents. It follows the team's rules, or its own if a lead chooses to adapt them. A team created before this feature becomes a team with one project, without losing anything.
- **Good to know**: the first project carries the team; it stays open to everyone and cannot be removed from it. Two existing teams cannot be merged. Every computer must have a recent version of the app to open the added projects.
- **Project tools**: a lead chooses the tool, the instance and the target (project, repository, space…) of each capability, and every computer receives them. Each person only connects their own account; the app points out any that is missing. Accounts, keys and webhook addresses are never shared. Every computer must have a recent version of the app.
- **Hand over**: entrust work to a person, or return it to a lead who reassigns it.
- **Joining a team** from a project that is already open (the local folder is attached, without creating a duplicate).
- **AI credit pool**: members can use the keys pooled by the team, within the limits set. Each person has their own access, even if they joined the team before the keys were pooled. Their limit and suspension apply in all projects, and their usage for the day is counted only once, across all projects and computers (the day ends at midnight UTC). An **extension** is requested for 24 hours, 7 days or permanently; a temporary extension ends by itself on the planned date, and a lead can end it earlier. A **monthly budget in dollars** can be added for each person: the app alerts the person and the leads at 80%, then the models paid for by the team stop at 100% and the fallback chosen by the team takes over. Amounts are estimated from the prices known to the app of the lead who shared the keys; a model whose price the server does not have yet is counted as soon as that app syncs. The month starts on the 1st at 0:00 UTC. Access is granted by the app of the lead who shared the keys: a change made by another lead applies as soon as that app syncs.
- **Several computers per person**: a code valid for 15 minutes and only once links another computer, which gets the team, private channels and direct messages back under the same profile. Each computer keeps its own key. The AI pool's keys are managed from the computer that added them.
- **Live presence** of teammates; clicking your own status lets you show yourself as busy or go back to automatic.
- **Shared stack**: suggested agent configurations for the whole team.

## Sync security

- **End-to-end** encryption: the relay only stores encrypted envelopes ("zero knowledge").
- Requests signed by each computer; separate keys for private channels and direct messages (a member removed from a channel can no longer read what follows).
- Reliable sync between computers; only changes are sent, compressed.
- **Removal of a member** by a lead: their computers lose access and a new key is given to the others. What the person has already received stays on their computers.
- **Access to the AI pool**: suspending or removing a person cuts off their access to the team's keys and cancels the pool access of pending invitations; anyone who joins afterwards receives theirs from the lead's app. A self-hosted relay must be updated to benefit from this.
- **Removal of a single computer** (loss, theft): by the person from another of their computers, or by a lead. Access is cut off immediately if a lead does the removal; otherwise, as soon as a lead's app syncs.
- **One key per project**: a limited project is unreadable for the other members, who only see its name and repository. When a person loses access to a project or leaves the team, the key of the projects concerned changes; they keep what they had already received.
- The key of a limited project is given by a lead's app: a person who is added, or a new computer, gets access as soon as that app syncs.
