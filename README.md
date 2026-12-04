<div align="center">

<img src="docs/logo.png" width="420" alt="treeyard">

**Plan a project as a tree of tasks and hand each task to an AI coding agent — Claude Code,
Codex, Antigravity or OpenCode — from one terminal.**

Every agent gets the context of its own task only and shows proof when it is done; the tree
shows who is working and who is waiting for you. This is Agent-Driven Development (ADD):
agents write the code, and you plan, hand out the tasks and accept the work.

A goal graph with dependencies · several agents at once · mail between agents · a git
worktree per node

[![CI](https://github.com/antondanv/treeyard/actions/workflows/ci.yml/badge.svg)](https://github.com/antondanv/treeyard/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@antondanv/treeyard?color=6d7dfc)](https://www.npmjs.com/package/@antondanv/treeyard)
![node](https://img.shields.io/badge/node-%E2%89%A522-3c873a)
[![license](https://img.shields.io/badge/license-Apache_2.0-blue)](LICENSE)

**English** · [Русский](README.ru.md) · [treeyard.ru](https://treeyard.ru) · [Guide](https://treeyard.ru/docs/)

https://github.com/user-attachments/assets/e2f796e4-2617-4ba7-97e9-ef8ba56e2ed3

</div>

## Quick start

You need Node.js 22+ and at least one agent CLI: Claude Code, Codex, Antigravity or
OpenCode.

**Install [tmux](https://github.com/tmux/tmux/wiki/Installing) too — don't skip it.** With
tmux an agent works in a pane right next to the tree, and the tree stays in sight while the
agents work. Treeyard runs without it as well, but then a session opens full screen in this
terminal, and the tree comes back only when you leave the session. The link has the commands
for every system.

```sh
sudo apt install tmux                      # macOS: brew install tmux
npm install -g @antondanv/treeyard
cd my-project && treeyard                  # no tree yet: the planting wizard
```

On the first run there is no tree yet, and the wizard asks how to plant it. With an agent:
in an empty folder it asks you to tell everything you think about the project, in a
folder with code it reads the code, the documents and the history first; then it asks
questions and writes the tree only after your “yes”. Or on your own, from a template: a
couple of questions, and the tree is ready.

Once the tree is open, `c` opens the agent menu: the one you launched last on top, with the
same settings, the other CLIs below; `c` `⏎` repeats the last launch. `?` shows all the
keys, `,` opens the settings (the language, the theme and the rest). Other ways in:

```sh
treeyard init                              # a new tree: with an agent or from a template
treeyard init --agent --brain codex        # straight to the agent, no wizard
treeyard import                            # the agent quietly reads the project's plan and builds the tree
```

**Contents**

- [What it is and why you'd want it](#what-it-is-and-why-youd-want-it)
- [Treeyard or a PLAN.md](#treeyard-or-a-planmd)
- [What it looks like](#what-it-looks-like)
- [How you work with it](#how-you-work-with-it)
- [Several agents at once](#several-agents-at-once)
- [What agents are allowed to do](#what-agents-are-allowed-to-do)
- [The vibe-coding practices built in](#the-vibe-coding-practices-built-in)
- [When to use it and when not](#when-to-use-it-and-when-not)
- [In numbers](#in-numbers)
- [Why I built it](#why-i-built-it)
- [Documentation](#documentation)
- [Contributing](#contributing)

## What it is and why you'd want it

You already work with Claude Code or Codex, and the project's rules are in `AGENTS.md` or
`CLAUDE.md`. And still you know how it goes. The code is written in an evening, and the
project has been “almost ready” for a month. The plan has grown into a file thousands of
lines long, and the agent rereads it in every session. You ask for one thing and get
three more “while I was at it”. The agent says “done”, and it doesn't work. A week later
you can't tell where you stopped.

Treeyard puts the whole project into one tree on your screen: the goal at the top,
milestones under it, tasks under them. All of them are nodes of the tree. You plan in the
tree, start agents from its nodes, and see in it what is done, what is in progress and
where things are stuck.

<img src="docs/screenshot.png" width="860" alt="treeyard in a terminal: a coffee shop's goal tree — the goal at the top, two milestones with their tasks, a node waiting for the bank, two ideas; one task is selected, and the bar at the bottom says what “done” means for it">

### You have an idea and don't know where to start

Open an empty folder and run `treeyard`. Say it the way it comes: plain text, in any
order. The agent asks questions and offers its own answer to each one; you correct it and
tell it more. The idea in your head becomes a plan on the screen: the goal, the first
result you can check in real life, and the tasks on the way to it — including the ones no
agent will do for you: a server, a domain, payments.

### You already have a project, and it is big

Run `treeyard` in the project's folder. The agent reads the code, the documents and the
history on its own and tells you what it found: what really works, what was promised and
never done, where the loose ends are. Then it asks a few questions and builds a tree of
the project. On it you see what is done, what is in progress and where you have hit a
wall — with the reason and with what has to happen before you can move on. At any moment
an agent can review the whole tree and show what has stalled, what has grown too big and
what it is time to pick up.

## Treeyard or a PLAN.md

Keep `AGENTS.md` and `CLAUDE.md`: they hold the rules — the stack, the commands, the style.
But the rules are the same for every task and say nothing about where the project stands,
so a `PLAN.md` or a `ROADMAP.md` usually appears next to them. Here is how the two compare.

| | A `PLAN.md` next to `AGENTS.md` | Treeyard |
| --- | --- | --- |
| What an agent reads at the start | The whole file, in every session, and it grows to thousands of lines | Its own task: the path from the goal, the “done when”, the neighbours — about 3k tokens |
| Who says “done” | Whoever edits the file, usually the agent itself | The agent moves the task to review with proof — a command and its output, a screenshot, the commits — and you close it |
| Several agents at once | They edit the same file and know nothing about each other | The tree shows who is on what, sessions write to each other, a node can get its own git worktree |
| Your own steps and waits | A server or a payment provider gets lost among the items | Your steps are nodes of their own; a waiting node keeps its reason and when to come back |
| History and decisions | Appended to the plan, or lost | A journal in every task; decisions with their reasons in one place |
| Where it lives | A Markdown file in the repository | Markdown files in `.tree/`, committed along with the code |

A team tracker such as Linear or GitHub Projects is made for people working together.
Treeyard is made for one person with agents, and it can sync with a GitHub Project board.

## What it looks like

Scroll sideways.

<!-- The non-breaking spaces under each caption keep the columns wide: GitHub squeezes images in a table to the page's width, and this way the row scrolls sideways instead. -->
<table>
<tr>
<td><img src="docs/screenshot-agents.png" width="800" alt="Three agents at once: Claude Code writes the checkout in a pane to the right of the tree, Codex waits for an answer on the subscription node, Claude Code works in the background on the emails node; the header says “agents working: 2, waiting for you: 1”"></td>
<td><img src="docs/screenshot-mail.png" width="800" alt="The coordinator node's card: messages to the sessions of “Subscription” and “Order emails” and a reply from one of them; one message was typed into its pane, another waits until Codex gets an answer from the person"></td>
<td><img src="docs/screenshot-worktree.png" width="800" alt="The card of “Checkout with Stripe”: a worktree on the branch treeyard/&lt;id&gt; in ~/Projects/larchwood-roasters.worktrees, a Claude Code session working for 25 minutes"></td>
<td><img src="docs/screenshot-agent.png" width="800" alt="The agent menu on c: Claude Code on top with the last launch's settings — plan, opus, high, in a pane; below it Codex, Antigravity, OpenCode and “Set up the launch…”"></td>
<td><img src="docs/screenshot-menu.png" width="800" alt="The node's menu on Enter: a new session of any CLI, agent tasks without a session — break into steps, write a “done when”, run the check, node diffs"></td>
</tr>
<tr>
<td>Three agents at once: one in a pane, one waiting for you, one in the background<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
<td>Messages between sessions: which one arrived and which one waits<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
<td>A node gets its own git worktree and branch; the tree stays one<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
<td><code>c</code> — the agent menu, the last launch on top with all its settings<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
<td><code>⏎</code> — everything about the node: sessions, agent tasks, the check, diffs<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
</tr>
</table>

## How you work with it

1. **Now** (`2`) lists everything you can do right now, across all branches. Pick a node.
2. `c` opens the agent menu: the one you launched last on top, with its settings, the other
   CLIs below. Pick one, and its session for the node opens in a pane next to the tree;
   `c` `⏎` repeats the last launch.
3. The agent gets the node's context, studies the code and proposes a plan. You agree; it
   works.
4. When the task is finished, the agent sets **in review** and shows proof: a command and
   its output, a screenshot, its commits (`V`). You look and press `d` — **done**.
5. Hit something outside — `w`: **waiting**, with a reason and when to come back. Go to
   another branch.
6. A new idea on the way — `a`, as an idea. Once a week, look through **Waiting** (`3`):
   has the condition come?

Back after a week? Every task keeps its journal, and **Now** shows where to pick up.

## Several agents at once

When there is a lot to do, one session can become the coordinator. Tell it “do the
subscription branch”, and it hands the nodes to other sessions, watches them, answers their
questions and accepts the work. You see all of it in the tree: who is working, who is
waiting for you, who is done.

- **The coordinator.** The `treeyard-coordinate` skill teaches an agent this job: it picks
  nodes that touch different files, opens their sessions in panes or in the background,
  accepts each one by its diff and its checks and merges the branches. `treeyard queue` runs
  a branch's nodes in turn and starts a node only once the nodes it `needs` are in review.
- **Messages between sessions.** `treeyard send <node> "…"` writes to the node's open
  session, and every message stays in both nodes' journals. Answering an agent's question or
  permission request is yours alone: another agent's message doesn't pass for your word.
- **A git worktree per node.** `treeyard open <id> --worktree` gives a session its own folder
  on the branch `treeyard/<id>`, and the tree stays one for everyone.
- **Agents know the tree on their own.** The skills are installed into Claude Code, Codex
  and Antigravity; `treeyard status` shows the whole setup with a fix for every problem.

Commands and details — [Agents and the tree](docs/reference.md#agents-and-the-tree).

### How it went on Treeyard's own release

On the night of 25–26 November 2026, before release 0.2.0, a coordinator session took the
release branch. It handed eleven nodes to other sessions, no more than two at a time — the
code to Sonnet, the documents to Opus — accepted each one by its diff and the tests, and
merged it into main. By the end, eleven nodes waited in review, all 1,135 tests passed on
main, and what was left for me were my own steps: close the nodes, bump the version,
publish.

## What agents are allowed to do

Treeyard gives Claude Code and OpenCode no access of its own: they do what their settings
allow, and a “plan” start makes no edits until you agree. Codex's default sandbox shuts out
`treeyard send` and `git commit`, and Antigravity asks before every command, so before the
first launch of each one treeyard asks you once what access to give; you can change it
later in `,`. The confirmation before every launch shows what access the agent gets.
Details — [What agents may do](docs/reference.md#what-agents-may-do).

## The vibe-coding practices built in

Treeyard doesn't just show tasks. It has rules built in that save tokens and time and
raise the quality of what you ship. You don't have to police them yourself: the tool
works that way.

| What Treeyard does | What you get |
| --- | --- |
| An agent gets the context of its own task only | A session starts with about 3k tokens instead of 65k for the whole plan, and short instructions don't get lost |
| One task — one session | The agent finishes the task while its context is fresh; no endless “just a bit more” |
| A plan first, then code | A mistake is caught in the plan, not in code already written |
| An agent can't mark its own work done; it shows proof | Fewer “done, but it doesn't work”: there is a command with its output, a screenshot, the commits |
| A new idea is a separate task, not “while I'm at it” | Tokens and time go into what you asked for, and ideas aren't lost |
| History lives in the task's journal, decisions in one place with their reasons | A new session doesn't reread a log thousands of lines long; what was decided, and why, is written down once |
| A goal from real life, your own steps in the plan, a “waiting” status | The project doesn't stall on a server, a domain or payments: they are visible from day one, and work goes on in other branches |

The rules come from my own projects and from practices other people have tested for
years: Mikado, Shape Up, GTD, Anthropic's recommendations for Claude Code. All twelve are
on one page — [docs/practice.md](docs/practice.md).

## When to use it and when not

**Use it when**

- the project lives longer than one session — days, weeks, months;
- there are several directions at once, and some of them wait for the outside world;
- part of the work is yours alone: a server, a domain, payments, a contract, showing it to
  people;
- you run several agents or several CLIs in parallel and want to see who is doing what;
- you keep several projects and come back to one after a break: the tree and the journals
  say where you stopped.

**Don't, when**

- it's one small task: write a script, fix a bug, answer a question. Open plain `claude`
  or `codex` — planting a tree, criteria and statuses won't pay off;
- it's a throwaway prototype for one evening;
- a team already lives in its own tracker: Treeyard is made for one person with agents (it
  does sync with a GitHub Project board, though).

Treeyard doesn't write code itself — your agents do. It keeps the plan, gives each agent
its task and shows where the project stands.

## In numbers

<img src="docs/numbers.png" width="860" alt="Two measurements on Treeyard's own tree. 95% fewer tokens to get an agent going: a node's context is 3.0k tokens, the overview 5.5k, the whole plan 65k, with docs and README 84k. 96% accepted on the first review: of 171 nodes closed after review, 164 were accepted the first time and 7 went back for rework first">

- **About 95% fewer tokens to get an agent going.** A session opened from a node starts with
  2.6k–4.0k tokens of context, median 3.0k over seven nodes of this repository's tree of 105
  nodes. The whole plan — every node with its description and journal — is 65k on the same
  tree, so the node's context is 95–96% smaller. This is the start of a session, not all of
  it: most of a session's tokens go into the code itself. And the saving grows with the
  tree: on a fresh tree of 12 nodes the whole plan (1.0k) is still smaller than a node's
  context (1.7k).
- **96% accepted on the first review.** Of the 171 nodes closed after review, 164 were
  accepted the first time, and 7 went back for rework first. Fixes asked for inside a
  session, before review, are not counted.
- **Built with itself.** Treeyard has been run by its own tree since its first commit on
  2 October 2026. By 4 December: more than 420 commits, 279 nodes, 192 of them done, and
  153 agent sessions opened from nodes — Claude Code 103, Antigravity 27, Codex 18,
  OpenCode 5.

<sub>How the tokens were counted (2026-10-06): `treeyard context <id>` into a file, then
`claude -p "/context" --system-prompt-file <file>` — Claude's own tokenizer, checked
against a real request (3,387 tokens against “3.4k”). Codex and Gemini count with their
own tokenizers. How the reviews were counted (2026-12-04): a node counts when it is done and
its journal has a move to “in review”; “went back” is a move from “in review” to “todo” or
“active”. `node scripts/readme-numbers.mjs --count` recounts them.</sub>

## Why I built it

I built Treeyard out of my own vibe coding. With agents, code gets written fast — and then
the project stalls. It stalls on the steps only a person can take: a server, a domain,
payments, showing it to a real person. Meanwhile the agents get side features, the plan
grows into a log thousands of lines long, and every new session starts by rereading it.
Code: done. Project: stuck.

Treeyard is the practices that got my projects past that point, put into one tool. I run
my own projects this way, Treeyard itself included.

## Documentation

- [The Treeyard guide](https://treeyard.ru/docs/) — from installing to running several
  agents at once: your first tree, the screen, sessions with agents, review, settings and
  what to do when something goes wrong.
- [docs/reference.md](docs/reference.md) — everything in detail: planting a tree, the
  interface, keys and mouse, settings, sessions in panes, the CLI commands for you and
  for agents, node diffs, pictures, shared nodes, GitHub issues and a Project board.
- [docs/practice.md](docs/practice.md) — how to run a project as a tree: twelve rules and
  the templates (Stages, Directions, Mikado, Finding improvements, Client work).
- [docs/architecture.md](docs/architecture.md) — how Treeyard is built.

In the terminal: `?` shows all the keys, `treeyard help` all the commands.

## Contributing

Treeyard is made by one person, and help is welcome. Issues and pull requests are fine in
English or in Russian.

- Found a bug — open an [issue](https://github.com/antondanv/treeyard/issues/new?template=bug_report.yml):
  the form asks for the versions and the setup; you tell what you did, what you expected and
  what happened.
- A typo, an obvious bug or a missing test can come straight as a pull request.
- A new feature or different behaviour — talk it over in an
  [issue](https://github.com/antondanv/treeyard/issues/new?template=feature_request.yml)
  first. The project has a direction ([docs/vision.md](docs/vision.md)), and a short talk
  saves a pull request that won't be merged.
- Leave `.tree/` out of pull requests: it is the maintainer's working plan and gets updated
  separately.

How to build and check the project, name branches and commits, write a pull request and
check what a person sees — in the [contributing guide](CONTRIBUTING.md).

## License

[Apache 2.0](LICENSE)
