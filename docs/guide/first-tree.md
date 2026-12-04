# Your first tree

Treeyard works on the project in the folder where you start it: the tree lives right there,
in `.tree/`. So first go to the project's folder — the one with its code, or a new empty one
if the project is so far only in your head.

```sh
cd ~/projects/coffee-shop
```

Start in the project's root folder. In any of its subfolders `treeyard` finds an existing
tree up the folders and opens it, but a new tree is planted exactly where you are — check the
folder before planting.

## Just `treeyard`

```sh
treeyard
```

This is the one command you'll use every day: in a folder with a tree it opens the tree, in a
folder without one it opens the planting wizard.

![The wizard's first screen in a folder with code](img/wizard-start.png "The first screen: an agent at the top, the templates at the bottom")

At the top of the screen is what the wizard found in the folder: git, files, documents.
Below is the choice, in two parts:

- **With an agent** — Claude Code, Codex, Antigravity or OpenCode plant the tree with you.
  An agent that isn't installed is greyed out and can't be picked.
- **By yourself, from a template** — a couple of questions, and the tree is ready.

<kbd>↑</kbd> <kbd>↓</kbd> move through the list, <kbd>⏎</kbd> picks, <kbd>esc</kbd> leaves
the wizard. The line at the bottom of the screen always shows the keys that work right now.

## With an agent

Pick an agent and press <kbd>⏎</kbd>. The wizard shows what is going to happen: where the
session opens, what the agent does first and what after, and what it writes. <kbd>⏎</kbd>
starts it, <kbd>esc</kbd> takes you back to the choice.

![What the agent is going to do](img/wizard-agent.png "Before the start: where the session opens and what the agent writes")

Codex and Antigravity ask once, before their first launch, how much they are allowed to do;
the answer is remembered. Then the agent plants the tree with you, step by step:

1. **It looks at where you are.** In an empty folder it asks you to tell everything you
   think about the project, as plain text, in any order. In a folder with code it first
   studies the code, the documents and the history, then tells you what really works, what
   was promised and never done, and where the loose ends are.
2. **It asks questions** — one to three at a time, each with its own suggested answer, so
   “yes” is often enough. No more than about twelve, and only what shapes the tree.
3. **It agrees on the goal and the first milestone with you.** The goal is why the project
   exists at all: “ten strangers order our coffee online and come back for a second bag”,
   not “build an MVP”. The first milestone is the nearest check in real life: “a stranger
   orders a bag from the site”. And it asks how much time you're ready to give it.
4. **It asks about steps in the world, not in the code**: a server, a domain, payments, a
   contract, a live user. They go into the tree at once as your own steps, instead of piling
   up at the end, where projects stall.
5. **It shows the draft tree as text** — a “done when” on every node, blockers as
   “waiting”, ideas in a branch of their own — and plants it only after your “yes”.
6. **It writes short documents**: `docs/vision.md`, `AGENTS.md` with the project's rules
   and a one-line `CLAUDE.md`. The plan and the tasks live in the tree.

> [!TIP]
> Don't polish what you tell it. Say it the way it comes; the agent sorts it out and asks
> about what is missing.

With tmux the conversation opens on the right, and the tree grows on the left as it is
planted. What you type goes to the agent: <kbd>⌃Q</kbd> gives the keys back to the tree,
<kbd>f</kbd> returns to the conversation, <kbd>F</kbd> shows it full screen. Without tmux
the agent works full screen in this terminal, and the tree opens when you leave the session.

## From a template

There are five templates: Stages, Directions, Mikado, Finding improvements and Client work.
Which one fits what — in [How to run a project with agents](../practice.md#templates).

Pick one with <kbd>↑</kbd> <kbd>↓</kbd> and press <kbd>⏎</kbd>. The wizard asks a few
questions, one per screen: first the project's name — the folder's name is already filled
in — then the template's own, such as the goal. <kbd>⏎</kbd> goes to the next question,
<kbd>↑</kbd> back to the previous one, <kbd>esc</kbd> back to the choice.

Then come two choices, made with <kbd>←</kbd> <kbd>→</kbd>:

- **Who works in sessions by default.** Any node can still get any agent; this is only the
  one that <kbd>c</kbd> and <kbd>⏎</kbd> start.
- **Whether to tell agents about the tree** — asked only when the project already has
  `AGENTS.md` or `CLAUDE.md`. Treeyard adds a short block to them: where the tree is and how
  to write results into it. Then an agent started the ordinary way in the project knows
  about the tree too.

<kbd>⏎</kbd> plants the tree, and it opens.

## Or `treeyard init`

```sh
treeyard init                                    # the same wizard
treeyard init --agent --brain codex              # straight to the agent, past the first screen
treeyard init --template stages --goal "…"       # from a template, with no questions at all
treeyard import                                  # the agent reads the project's plan and builds the tree from it
```

`treeyard init` opens the same wizard. The difference is in a folder that already has a
tree: plain `treeyard` opens it, while `treeyard init` stops and says the tree is already
there. Flags take you past the wizard: `--agent` goes straight to the agent (it asks you to
confirm in the terminal), `--template` with `--goal` plants a tree without a single question
— handy in a script. `treeyard templates` lists the templates with their ids: `stages`,
`directions`, `mikado`, `discovery`, `client`.

## What you get

The tree is plain Markdown files in `.tree/`: `tree.md` holds the goal and the project's
rules, and every node is a file of its own in `nodes/`. Commit them along with the code.
Your view and the selected node are kept in `.tree/.local/`, which stays out of git.
