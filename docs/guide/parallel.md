# Multi-agent work

Several agents can work on one tree at once, each on its own node. The tree shows all of them:
who is working, who waits for you, who is done.

![Three agents at once](../screenshot-agents.png "Claude Code writes the checkout in a pane, Codex waits for an answer, another Claude Code works in the background")

## Several sessions side by side

Open a session on each node the usual way — <kbd>c</kbd>. One pane is on the screen, the others
go on working out of sight; the header counts the agents working and the ones waiting for you,
and every node shows its agent. Up to five panes are alive at once; the one idle the longest
falls asleep. The limit is a setting.

Hand out nodes that touch different files: sessions in one folder step on each other's work.

## A folder of its own for each node

So that agents don't get in each other's way, a node can get its own git worktree: a separate
folder next to the project and a branch `treeyard/<id>`. Pick it in the launch window
(<kbd>o</kbd>, the “Worktree” row) or from the command line:

```sh
treeyard open <id> --worktree         # this node's session in its own folder and branch
treeyard worktree                     # every node's worktree and what it holds
treeyard worktree rm <id>             # remove it once nothing would be lost
```

The tree stays one for everyone: what an agent writes from its worktree lands in the main
tree. The commits of the node's branch show in the node by themselves. Files git doesn't track,
such as `.env`, are copied into a new worktree when `.worktreeinclude` names them, and the
project's `setup` command (`npm ci`, say) prepares it before the session starts. Merge the
branch when the work is accepted.

![The card of a node in its worktree](../screenshot-worktree.png "The node's branch, its folder and a session working for 25 minutes")

## A coordinator

When there is a lot to do, one session can hand out the work. Open a session on a branch whose
children are open and tell it: “do this branch”. Treeyard's `treeyard-coordinate` skill
teaches it the job:

1. it picks nodes that touch different files;
2. opens their sessions in panes or in the background, each in a worktree of its own;
3. answers their questions and watches how they go;
4. accepts each one by its diff and its checks, merges the branches and moves the nodes to
   **in review**.

Two things stay yours: answering an agent's question or permission request — another agent's
message never passes for your word — and setting **done**.

On the night before Treeyard's release 0.2.0, a coordinator took the release branch this way.
It handed eleven nodes to other sessions, no more than two at a time, accepted each by its diff
and the tests and merged it. By morning eleven nodes waited in review, all the tests passed, and
what was left were the author's own steps: close the nodes, bump the version, publish.

## Messages between sessions

Sessions talk through the tree: `treeyard send <node> "…"` writes to the node's session, the
same conversation going on. A message is never lost: a busy session gets it at the end of its
turn, a sleeping one wakes with it. Both nodes' journals keep every message, and the node's card
shows the latest ones with their state.

![Letters on the coordinator's card](../screenshot-mail.png "Messages to two sessions and a reply; one waits until its session gets an answer from you")

Two sessions answering each other for ever would burn your subscription's limits, so after six
messages between two nodes with no progress — no journal entry, status change or commit — the
next one stops. The number is a setting, `mail_limit`.

## Two nodes, one file

If two nodes at work change the same file in conflicting ways, Treeyard notices it: the
coordinator sees `⚠ «A» and «B» edit the same file`, and both sessions get a letter to agree on
who changes what. Edits to different places of one file don't count.

## A queue

```sh
treeyard queue <id> --pane --parallel 2
```

The node's open children, in their order, two sessions at a time: the next one starts when a
node leaves **active**. A node that `needs` another waits until that one is in review, and when
the subscription's limit is almost used up, nothing new starts until it resets.
