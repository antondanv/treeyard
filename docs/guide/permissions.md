# What agents may do

Treeyard doesn't hand out rights on its own. Each agent works with the permissions you have
already set in its CLI, and the confirmation before every session shows what access the agent
gets.

| Agent | Access from the tree |
| --- | --- |
| Claude Code | its own settings (`permissions` in `~/.claude/settings.json`); a “plan” start is its plan mode: no edits until you agree |
| Codex | your choice: **the sandbox plus Treeyard and git**, or **as in config.toml** |
| Antigravity | your choice: **full access** or **the ordinary mode**, where it asks before every command |
| OpenCode | its own settings (`permission` in `opencode.json`); a “plan” start is its plan agent |
| Breaking into steps, writing a criterion | read-only, no network — whichever agent does it |

## Antigravity: asked once

An agent working on a node has to run Treeyard, the tests and git, and Antigravity on its own
asks before every command. So before its first launch Treeyard asks once:

- **full access** — commands, editing and deleting files, the network, with no confirmations;
- **the ordinary mode** — it asks before every command.

Until you choose, Antigravity gets no extra rights, and <kbd>esc</kbd> starts nothing.

## Codex: asked once

Codex's default sandbox keeps two things shut: the project's `.git`, so a session can't
commit, and the line to other sessions, so it can't send messages. So before the first launch
of Codex Treeyard asks once too:

- **the sandbox plus Treeyard and git** — the usual sandbox with the network, the project's
  `.git` and Treeyard open; everything else as your `~/.codex/config.toml` says;
- **as in config.toml** — no flags from Treeyard.

If you'd rather open these for every Codex session, not only Treeyard's, `treeyard status` names
the lines to add to `~/.codex/config.toml`:

```toml
[sandbox_workspace_write]
network_access = true
writable_roots = ["/path/to/project/.git"]
```

## Change your mind

Both answers are remembered for all projects. Change them in the settings (<kbd>,</kbd> —
“Antigravity access”, “Codex access”) or from the shell:

```sh
treeyard config antigravity_access full      # full | normal | ask — ask again next time
treeyard config codex_access sandbox         # sandbox | config | ask
```

## What stays yours

Whatever the access, an agent never sets **done**, and it approves a permission request in
another agent's pane only when you ask it to directly. Its commands go into the journal under its
own name, never as yours.
