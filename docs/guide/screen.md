# The tree screen

In a folder with a tree, `treeyard` opens it. Everything is on one screen: the tree, what
the selected node needs, and the agents working on it.

![The tree of a coffee shop: the goal, two milestones with their tasks, a node waiting for the bank, two ideas](../screenshot.png "The goal on the left, branches grow to the right; the selected task is the green pill")

## The tree

The goal of the project sits on the left, its branches grow to the right, and every node is
one line — so the whole working tree fits on the screen. The selected node is a green pill,
and the path to it from the root is lit. A title too long to fit slowly scrolls to its end
and back.

<kbd>↑</kbd> <kbd>↓</kbd> move along a column, <kbd>←</kbd> <kbd>→</kbd> go to the parent
and to the children; from the top level <kbd>←</kbd> goes to the root <kbd>◆</kbd>.
<kbd>/</kbd> filters the tree by title, and <kbd>:</kbd> opens the palette: any node or
action, found by words. A click selects a node, a double click is the same as <kbd>⏎</kbd>.

Agents show next to their nodes: `⠋ claude` is working, `? claude` waits for you,
`▣ codex` has an open pane.

## The bar at the bottom

It says where you are, what “done” means for the selected node — or what it waits for — and
how its sessions are doing. Under it is a line of hints: the keys that work right now. A
click on a hint presses its key.

## Statuses

| Status | What it means |
| --- | --- |
| idea | a thought for later; not planned yet |
| todo | ready to be taken |
| active | someone is working on it |
| waiting | stuck on something outside, with the reason and when to come back |
| in review | the work is finished and its proof is in the journal; waits for you |
| done | you accepted it |
| dropped | decided not to do it |

Under each parent the nodes go by status: active, in review, todo, waiting, idea, done,
dropped. Accepted nodes fold into one line, “Done · N”, at the end of their branch:
<kbd>space</kbd> unfolds it, <kbd>.</kbd> shows or hides finished work everywhere. The order
of statuses is a setting — see [Settings](settings.md).

## Tabs

| Key | Tab |
| --- | --- |
| <kbd>1</kbd> | Tree — the whole tree |
| <kbd>2</kbd> | Now — everything you can do right now, across all branches |
| <kbd>3</kbd> | Waiting — blocked branches with the reason and the condition to come back |
| <kbd>4</kbd> | Ideas |
| <kbd>5</kbd> | Sessions — this folder's sessions in every CLI |
| <kbd>6</kbd> | Journal — what happened in the tree |

## Other views

<kbd>v</kbd> switches between the graph and an indented list, <kbd>z</kbd> shows the nodes as
cards, <kbd>i</kbd> opens the details panel: the node's criterion, journal, sessions, pictures
and letters. <kbd>⌥</kbd> with the arrows moves the graph, and <kbd>f</kbd> brings it back to
the selected node.

## The root

The root <kbd>◆</kbd> is the project itself. <kbd>i</kbd> on it shows its card: the goal,
progress and the project's documents. <kbd>⏎</kbd> opens the project's menu: documents, “Goal,
rules and decisions”, settings, a new branch — and two agent jobs: a review of the whole tree
and a conversation about the project. A review lists what it found and the commands to fix it,
and changes nothing until you agree.

<kbd>P</kbd> opens the project's documents from anywhere: every Markdown file of the project,
drawn for reading, and <kbd>e</kbd> edits one in the built-in editor.

The top right corner shows how many sessions are alive and how much memory they take, and the
two keys always at hand: <kbd>,</kbd> — settings, <kbd>?</kbd> — every key.
