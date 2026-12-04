# A session with an agent

A node is one session of work. You open an agent on it, the agent gets everything the task
needs, and what it did stays in the node's journal.

## Pick a node

**Now** (<kbd>2</kbd>) lists everything that can be taken right now, across all branches.
Or just select a node in the tree.

## Start the agent

<kbd>c</kbd> opens the agent menu. On top is the CLI you launched last, with exactly how it
started: plan or do, the model, the effort, a pane or this terminal. Below are the other CLIs,
each with the settings of its own last launch. <kbd>c</kbd> <kbd>⏎</kbd> repeats the last
launch; <kbd>c</kbd> <kbd>x</kbd> <kbd>g</kbd> <kbd>O</kbd> start Claude Code, Codex,
Antigravity and OpenCode; <kbd>o</kbd> sets up the launch by hand.

![The agent menu](../screenshot-agent.png "c on a node: the last launch on top, the other CLIs below")

<kbd>⏎</kbd> on a node shows everything about it: resume a session, start a new one, give the
agent a task without a session, run the check.

## The confirmation

Before every session Treeyard shows what is going to happen: which node, which agent, where
it opens, how it starts, the model, what the agent is allowed to do, and the first message it
gets. <kbd>⏎</kbd> starts, <kbd>o</kbd> changes the parameters, <kbd>esc</kbd> cancels, and
<kbd>!</kbd> stops asking from now on.

| How it starts | What the agent does |
| --- | --- |
| plan | studies the task and proposes a plan, changing nothing until you agree |
| do | does the node right away and checks the criterion; the default |
| until done | works on its own until the criterion is met (`/goal` in Claude Code) |
| just open | a session with the node's context; the first message is yours |

**Where:** in a pane next to the tree, full screen in this terminal, or — Claude Code only —
in the background.

## What the agent knows

The session gets a short context: the path from the root — why this task exists at all — the
node's criterion, its open neighbours and children, the latest journal entries, the project's
rules and the node's pictures. The agent doesn't have to dig for any of it. Exactly what it
gets is shown by `treeyard context <id>`.

How to keep the tree it learns from Treeyard's skills: write the result into the journal,
finish with **in review** and proof, never set **done** by itself, call nodes by their titles.

## The pane next to the tree

With tmux the session opens on the right, and you can talk to it without leaving the tree.
Closing Treeyard doesn't stop it: next time it is back in its node.

| Key | What it does |
| --- | --- |
| <kbd>f</kbd> or a click on the pane | type into the session: everything goes to the agent |
| <kbd>⌃Q</kbd> or a click on the tree | back to the tree |
| <kbd>F</kbd> | the session full screen |
| <kbd>p</kbd> | hide or show the pane |
| <kbd>⇧←</kbd> <kbd>⇧→</kbd> or <kbd>&lt;</kbd> <kbd>&gt;</kbd> | the pane wider or narrower |
| wheel · <kbd>PgUp</kbd> <kbd>PgDn</kbd> · <kbd>End</kbd> | the session's history · page by page · back to the live screen |
| drag the mouse | select text in the pane and copy it |
| <kbd>x</kbd> | put the session to sleep |

## Sleep

A sleeping session frees its memory, and its conversation stays. <kbd>f</kbd> on its node
wakes it: the same conversation in a new pane. Quiet sessions fall asleep by themselves after
30 idle minutes, and when more than five panes are alive, the one idle the longest goes to
sleep. A session that is working, waiting for you or on the screen never falls asleep.
OpenCode doesn't fall asleep by itself yet — <kbd>x</kbd> puts it to sleep.

**Sessions** (<kbd>5</kbd>) list the folder's sessions in every CLI: <kbd>⏎</kbd> resumes
one, <kbd>x</kbd> puts it to sleep. A session opened past the tree is marked “no node”, and
<kbd>l</kbd> attaches it to a node.

Without tmux a session opens full screen in this terminal, and the tree comes back when you
leave it.

## Jobs without a session

Two small jobs an agent does without opening a session, reading only and without the network:

- <kbd>S</kbd> — **break the node into steps**: the agent proposes three to seven, and you
  tick the ones to add;
- **write a “done when”** in the <kbd>⏎</kbd> menu — the agent words the node's criterion.

Before the start you pick the agent, the model and the effort; a cheaper model is fine here.
<kbd>esc</kbd> cancels a job that is running.
