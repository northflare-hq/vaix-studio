> [!NOTE] Status: BETA
> Team Mode is currently in **BETA** (feature in open testing).

A single **Team** tab per project:

| View | Content |
| --- | --- |
| **Today** | Summary of the last 24h, today's issues, received handoffs. |
| **Channels** | Public channels, **private channels** (invite-only), and **direct messages**; reactions, replies, quotes, Markdown, `@person` and `@all`, alerts with links, sound, and per-channel notification settings. |
| **Documents** | Artifacts shared with the team; a lead can pin them for the AI or lock them. |
| **Members & budget** | Roles (including custom roles), profile card, invitations, daily token limits. |
| **Settings** | Governance: relay, Git, issue workflow, team-prescribed integrations. |

## Team features

- **Handoff**: pass work to a teammate or return it to a lead for reassignment.
- **Join a team** from an already open project (attaches the local folder without creating duplicates).
- **AI credit pool**: members can use pooled team keys within configured limits.
- **Live presence** of teammates.
- **Shared stack**: agent configuration proposals for the entire team.

## Sync security

- **End-to-end encryption**: the relay only stores encrypted envelopes ("zero knowledge").
- Per-machine signed requests; per-channel keys for private channels and direct messages (a member removed from a channel can no longer read subsequent messages).
- Reliable sync across machines; only changes are sent, compressed.
- **In progress**: removing a team member with workspace key rotation.
- **Planned**: multiple machines per person; global team to which multiple projects can be attached.
