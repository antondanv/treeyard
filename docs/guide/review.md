# Reviewing the work

An agent never closes a node by itself. When the work is finished, it sets **in review** and
leaves the proof in the journal. **Done** is set by you.

## What “in review” means

The node's “done when” is met, and the journal says how: what was done, the evidence — a
command and its output, a screenshot — its commits and what is left. If an agent tries to set
**done**, the node goes to **in review** anyway: that is by design. Nodes in review stay in
sight in the tree.

## Where to look

| Key | What you see |
| --- | --- |
| <kbd>i</kbd> | the node's card: the criterion, the journal, sessions, pictures, letters |
| <kbd>I</kbd> | the pictures the agent attached as proof; <kbd>o</kbd> shows one full size |
| <kbd>V</kbd> | the node's commits: commit → files → a coloured diff |
| <kbd>t</kbd> | runs the node's check, the command in its “Check” field, and says whether it passed |
| <kbd>f</kbd> | the session itself: ask the agent anything |

## Accept or send back

- **Accept** — <kbd>d</kbd>: the node is done. <kbd>u</kbd> undoes it.
- **Something is wrong** — say so in the session: <kbd>f</kbd>, then write what to fix. The
  agent goes on in the same conversation and comes back with **in review**. Or <kbd>s</kbd>
  puts the node back into any status — **todo**, for one.
- **It needs something from outside** — <kbd>w</kbd>: **waiting**, with the reason and when to
  come back.

## Commits in the node

For <kbd>V</kbd> to show the agent's commits, they have to be attached to the node. An agent
does it when it finishes the work. To have it done by itself, put Treeyard's hook into the
repository once:

```sh
treeyard hook install    # a commit made in a node's session attaches to that node
```

A node that worked in its own git worktree shows the commits of its branch without the hook.

## Nodes in other projects

When a task needed a change in another project, the agent didn't edit it quietly but opened
a node in that project's tree. You don't need to close it: when you mark your own node done,
the shared node closes by itself, unless something else still needs it.

## A good review starts with the criterion

“Done when” should be something you can see or run: “the order reaches the payment page”, not
“the checkout works well”. Then the proof is easy to check. More in
[How to run a project with agents](../practice.md).
