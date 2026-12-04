# Settings

The settings open with <kbd>,</kbd> — the key is always in the top right corner. The same
settings are changed from the shell with `treeyard config`:

```sh
treeyard config                 # everything that is set
treeyard config lang ru         # the interface in Russian
treeyard config confirm off     # start sessions without the confirmation
```

## For all your projects

Kept in `~/.treeyard/settings.json`.

| Setting | What it changes |
| --- | --- |
| `lang` | the language: `en` (the default) or `ru` — the interface, the templates and what agents get |
| `theme` | `dark` or `light`, to match your terminal |
| `confirm` | ask before starting sessions and agent jobs |
| `open` | where sessions open: in a pane (`pane`, the default) or in this terminal (`terminal`) |
| `sleep_after` | put quiet sessions to sleep after 15, 30 or 60 minutes (30 by default); `0` — never |
| `max_panes` | how many of the project's panes may be alive at once: 3, 5 or 8 (5 by default); `0` — no limit |
| `status_order` | the order of statuses under a parent: `active-first` (the default), `done-first`, `active-last` or your own |
| `live` | show live statuses of sessions: who is working, who waits for you |
| `stale_after` | after how many hours a node «in progress» with no session gets the mark «no session» (2 by default); `0` — never |
| `animation` | spinners and the blinking leaf |
| `marquee` | a long title of the selected node scrolls so you can read it whole |
| `launch_memory` | whether the last launches are remembered per project (the default) or one for all projects |
| `notes` | where `treeyard note` writes notes about Treeyard itself: a folder with a tree |
| `antigravity_access` · `codex_access` | what Antigravity and Codex may do — see [What agents may do](permissions.md) |
| `skills` | keep Treeyard's skills installed in the agents and up to date (on by default) |
| `updates` | say when a newer Treeyard is out (on by default) |

## For this project

Kept in the tree, in `.tree/tree.md`, and committed with it.

| Setting | What it changes |
| --- | --- |
| `brain` | the agent that works in sessions by default: claude, codex, antigravity or opencode |
| `start` | how a session starts: plan, do, goal or chat (do by default) |
| `model`, `effort` | the sessions' model and effort |
| `assist_model` | the model for breaking into steps and writing a criterion — a cheaper one works |
| `setup` | a command that prepares a node's new worktree: `treeyard config setup "npm ci"` |
| `mail_limit` | how many messages two nodes may exchange with no progress before the next one stops (6 by default) |

Models don't need typing in: Treeyard asks each agent's CLI for its list and offers only the
efforts the chosen model understands.

## Updates

When a newer version is out, Treeyard says so when the tree opens, with the command to
install it. It asks npm at most once a day, in the background, so a start never waits.

```sh
npm install -g @antondanv/treeyard@latest    # update
treeyard config updates off                  # never tell me
```
