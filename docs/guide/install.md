# Install Treeyard

Treeyard runs in your terminal on top of the agent CLIs you already use. You need Node.js,
one agent CLI and tmux — then one command installs Treeyard itself.

> [!NOTE]
> Treeyard speaks English by default; Russian is one command away. Switch right after
> installing with `treeyard config lang ru` — then the wizard and the templates are in
> Russian too — or later, once the tree is planted: <kbd>,</kbd> opens the settings.

## What you need

- **Node.js 22 or newer.** `node --version` tells which one you have.
- **At least one agent CLI**, installed and signed in: Claude Code, Codex, Antigravity or
  OpenCode. Treeyard starts them for you; it doesn't replace them.
- **tmux.** Agents work in a pane right next to the tree.

> [!IMPORTANT]
> Don't skip tmux. With it the tree stays in sight while the agents work. Treeyard runs
> without it as well, but then a session opens full screen in this terminal, and the tree
> comes back only when you leave the session.

## Install

```sh
sudo apt install tmux                      # macOS: brew install tmux
npm install -g @antondanv/treeyard
```

The [tmux wiki](https://github.com/tmux/tmux/wiki/Installing) has the install command for
every other system.

## First launch

Go to your project's folder, or to an empty one for a new idea, and start Treeyard:

```sh
cd my-project
treeyard
```

There is no tree there yet, so a wizard asks how to plant one — with an agent or from a
template. It's the next page: [Your first tree](first-tree.md).

On its first run Treeyard also puts its three skills into Claude Code, Codex and
Antigravity. That is why even a plain `claude` or `codex` started in the project knows how
to keep the tree, not only a session opened from a node.

## Check the setup

```sh
treeyard status
```

One screen shows the whole setup: the versions, the tree, the skills in every CLI, Codex's
access, the hooks and the live sessions. Each problem comes with the command that fixes it.

## Updates

When a newer version is out, Treeyard says so when the tree opens, and in `treeyard status`,
with the command to run:

```sh
npm install -g @antondanv/treeyard@latest
```

npm is asked at most once a day, in the background, so a start never waits for it.
`treeyard config updates off` stops the reminders.
