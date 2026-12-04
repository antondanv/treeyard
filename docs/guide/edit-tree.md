# Editing the tree

A tree is not drawn once and for all: tasks get split, ideas come up, branches move. All of it
is a few keys, and <kbd>u</kbd> undoes the last change.

## Add a node

<kbd>a</kbd> adds a node inside the selected one, <kbd>A</kbd> next to it. Type the title on
the line at the bottom; <kbd>tab</kbd> adds a criterion too. A title is the gist in two to six
words — the details go into the description.

An idea that comes up on the way is a node too: add it and give it the status **idea** with
<kbd>s</kbd>. **Ideas** (<kbd>4</kbd>) keep them all in one list.

## Change a node

<kbd>r</kbd> renames it. <kbd>e</kbd> opens all its fields:

| Field | What it holds |
| --- | --- |
| Title | the gist in a few words |
| Done when | what you can see or run once it is done |
| Check | a command that proves it, run with <kbd>t</kbd> |
| Done by | either, an agent, or you |
| Description | the details: what, where, why |

<kbd>tab</kbd> and <kbd>⇧tab</kbd> move between the fields, <kbd>⌃S</kbd> saves the whole
window, <kbd>esc</kbd> drops the edits. In the description <kbd>⏎</kbd> starts a new line.
<kbd>E</kbd> opens the node's whole file, journal included, in your own editor.

## Statuses

| Key | What it does |
| --- | --- |
| <kbd>d</kbd> | done; on a done node — back to todo |
| <kbd>w</kbd> | waiting: the reason and when to come back |
| <kbd>s</kbd> | any status |

## Move and order

| Key | What it does |
| --- | --- |
| <kbd>tab</kbd> <kbd>⇧tab</kbd> | nest under the node above · lift a level up |
| <kbd>K</kbd> <kbd>J</kbd> or <kbd>⇧↑</kbd> <kbd>⇧↓</kbd> | raise · lower among siblings of the same status |
| <kbd>D</kbd> | delete the node |
| <kbd>y</kbd> | copy its id |
| <kbd>u</kbd> | undo the last change |

<kbd>u</kbd> brings back only your own changes: if an agent has edited the same node since, its
edit stays.

## Break a node into steps

A node too big for one session — <kbd>S</kbd>: an agent proposes three to seven steps, and you
tick the ones to add. See [A session with an agent](agent-session.md#jobs-without-a-session).

## Your own steps

Some steps only you can take: rent a server, sign a contract, show the product to a live
person. Set “Done by” to **you** — the node is marked as yours, and agents leave it alone. It
is better to see these steps in the tree from the start than to find them at the end.

## A node that waits for another

When a task can't start before another is done — the page before its API — link them from the
command line:

```sh
treeyard set <id> needs=<other id>    # the card shows “waits for” and “needed for”
```

## Pictures

A screenshot of a bug or a mockup is attached to the node instead of described in words: copy
it, press <kbd>I</kbd> on the node and <kbd>v</kbd>. A picture file can simply be dragged into
the terminal window. An agent working on the node sees the pictures too.

## The goal, the rules and the documents

<kbd>⏎</kbd> on the root opens “Goal, rules and decisions” — the project's goal, the rules for
everyone working on it and the decisions taken. <kbd>P</kbd> opens every document of the
project; <kbd>e</kbd> edits one in the built-in editor, <kbd>⌃S</kbd> saves.

## The tree is files

The tree lives in `.tree/` as plain Markdown, one file per node, so two git branches that touch
different nodes merge without conflicts. Commit the tree along with the code. A file changed
outside Treeyard shows up in the tree by itself; <kbd>⌃R</kbd> rereads everything from disk.
