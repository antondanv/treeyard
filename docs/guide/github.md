# GitHub

Treeyard links the tree to a GitHub Project board: cards become nodes, and statuses travel
both ways. Move a card on GitHub, and the node changes status; start a node or mark it done, and
its card moves to the right column. Without a board it can follow the repository's issues.

## Connect

Until anything is connected, the root of the tree has a **GitHub** node — an offer, not a
file. <kbd>⏎</kbd> on it, or <kbd>G</kbd> anywhere, opens a wizard of three steps:

1. **gh.** Treeyard talks to GitHub through its official CLI. If it is missing, the wizard
   suggests installing it; signing in and access to boards (`gh auth login`,
   `gh auth refresh -s project`) run right in this terminal.
2. **The repository** — taken from `git remote`. If there is none, pick one of your
   repositories or create a new one: yourself, or let an agent do it.
3. **The board.** Connect one of the owner's boards or create a new one — yourself, with the
   default columns, or by an agent, with columns for the tree's statuses. Or press <kbd>i</kbd>
   for no board at all, only the repository's issues.

After that the offer becomes a real “GitHub” node, and the cards and issues go inside it.
<kbd>G</kbd> syncs the tree with GitHub.

## How statuses travel

Treeyard guesses which column each status lives in — Todo is todo, In Progress is active, Review
is in review, Done is done — and writes the guess into `.tree/tree.md`, where it can be fixed.

- A card the tree doesn't have yet becomes a node; finished cards stay on the board.
- A card moved on the board gives its node the new status, and the journal says so.
- A status changed in the tree moves the card at once. If the move fails, it goes into the
  node's journal, and the next sync finishes it.

## Issues without a board

Every open issue becomes an idea node, without duplicates. An issue closed on GitHub makes its
node done — or dropped, if it was closed as not planned — and a reopened one puts it back to
todo. The other way round, done in the tree closes the issue, dropped closes it as not planned.
**In review** doesn't close anything: done is set by a person.

## From the shell

```sh
treeyard github link owner/1                    # a board: its owner and number, or its link
treeyard github link owner/app                  # the repository's issues
treeyard github sync                            # both ways: the board and the issues
treeyard github                                 # what is linked and which columns
```

Don't want the offer in the tree — <kbd>,</kbd> → “GitHub node” → hide.
