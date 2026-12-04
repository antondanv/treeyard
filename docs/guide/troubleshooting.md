# Common problems

Start with one command. It shows how the project is set up — the tree, the agents' skills,
the git hook, live sessions, GitHub — and ends with a list of problems, each with the command
that fixes it. It only reads and changes nothing.

```sh
treeyard status
```

## The tree and the folder

### A tree appeared in the wrong folder

A new tree is planted where `treeyard` was started. A tree is just the `.tree/` folder there:
if you don't need it, delete that folder, go to the project's root and start again.

### `treeyard init` says there is a tree here already

So there is: plain `treeyard` opens it.

## Agents

### Agents don't know about the tree

An agent started the ordinary way, not from a node, learns about the tree from `AGENTS.md` or
`CLAUDE.md`. When they have no block about it, the tree shows «agents do not know about the
tree» next to the project's name: <kbd>!</kbd> or a click writes the block. From the shell:

```sh
treeyard pointer
```

### A skill is missing or outdated

Treeyard puts its skills into every agent by itself. If `treeyard status` says one is missing:

```sh
treeyard skills install
```

### Codex can't commit or send messages

Its default sandbox keeps the project's `.git` and the other sessions shut. Let it through:

```sh
treeyard config codex_access sandbox
```

More in [What agents may do](permissions.md).

### A node says «in progress · no session»

Nobody has worked on it for a while, and no session is alive. Open a session on it again
(<kbd>c</kbd>) — the card shows the last journal entry to go on from — or put it back to
**todo** with <kbd>s</kbd>.

## Sessions and the screen

### A session opens full screen instead of next to the tree

tmux is missing. Install it — see [Install Treeyard](install.md) — and start Treeyard again.

### Commits don't show in the node

The agent didn't attach them. Have it done by itself from now on:

```sh
treeyard hook install
```

### Pictures look like a mosaic

Drawing pictures in the terminal needs a terminal with full colour; Apple Terminal can't do it.
There <kbd>⏎</kbd> opens the picture in Preview instead.

### Keys type Russian letters

They don't need to: letter keys work in the Russian layout too, from the same keys.

## When Treeyard crashes

The terminal is given back in order first. The error is saved with Treeyard's version and the
details to `~/.treeyard/crashes/`, and the screen says where the file is. Please report it at
[github.com/antondanv/treeyard/issues](https://github.com/antondanv/treeyard/issues) with that
file.

## Removing Treeyard

`treeyard uninstall` removes everything Treeyard put outside `.tree/`: its skills in the agents,
its git hook, its mail hooks. The tree itself and its block in `AGENTS.md` stay — they are part
of the project.

```sh
treeyard uninstall --dry-run    # only show what would be removed
treeyard uninstall              # remove the skills and the hooks
treeyard uninstall --settings   # and Treeyard's settings too
npm uninstall -g @antondanv/treeyard
```

Remove the package right after: while Treeyard is installed, the next command in a folder with a
tree puts the skills back.
