// The README's «In numbers» picture, in English and Russian: docs/numbers.png and docs/numbers.ru.png.
// The numbers are measurements, not live data, so they are written here once; the README text
// says the same. `--count` recounts the review numbers from this repository's .tree/ and prints
// them, so the picture and the README can be brought up to date together.
//
//   node scripts/readme-numbers.mjs            # both pictures (needs Chrome)
//   node scripts/readme-numbers.mjs --count    # the review numbers from .tree/ now
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Tokens at the start of a session, 2026-10-06, on this repository's tree of 105 nodes:
// `treeyard context <id>` into a file, then `claude -p "/context" --system-prompt-file <file>`.
const TOKENS = { node: 3.0, nodeMin: 2.6, nodeMax: 4.0, nodes: 7, show: 5.5, plan: 65, docs: 84, treeNodes: 105 };
// Reviews, 2026-12-04: nodes now done whose journal has a move to «in review»; «sent back» —
// a move from «in review» to «to do» or «in progress» before they were closed.
const REVIEWS = { closed: 171, first: 164, back: 7 };

const TEXT = {
  en: {
    file: 'numbers.png',
    tokensBig: '−95%',
    tokensHead: 'tokens to get an agent going',
    tokensSub: `Context at the start of a session · this repository's tree, ${TOKENS.treeNodes} nodes`,
    bars: [
      [
        "One node's context",
        TOKENS.node,
        `${TOKENS.node.toFixed(1)}k`,
        `median of ${TOKENS.nodes}: ${TOKENS.nodeMin}k–${TOKENS.nodeMax.toFixed(1)}k`,
      ],
      ['Overview, treeyard show', TOKENS.show, `${TOKENS.show}k`, ''],
      ['The whole plan', TOKENS.plan, `${TOKENS.plan}k`, ''],
      ['Plan + docs/ + README', TOKENS.docs, `${TOKENS.docs}k`, ''],
    ],
    tokensFoot:
      "On a fresh 12-node tree the whole plan (1.0k) is still smaller than a node's context (1.7k): the saving grows with the tree.",
    reviewsBig: `${Math.round((REVIEWS.first / REVIEWS.closed) * 100)}%`,
    reviewsHead: 'accepted on the first review',
    reviewsSub: `${REVIEWS.closed} nodes closed after review · one square, one node`,
    first: 'accepted the first time',
    back: 'sent back for rework first',
    reviewsFoot: 'Fixes asked for inside a session, before review, are not counted.',
    source: "Treeyard's own tree · tokens counted with Claude's tokenizer on 2026-10-06 · reviews on 2026-12-04",
  },
  ru: {
    file: 'numbers.ru.png',
    tokensBig: '−95%',
    tokensHead: 'токенов, чтобы агент взялся за работу',
    tokensSub: `Контекст на старте сессии · дерево этого репозитория, ${TOKENS.treeNodes} узлов`,
    bars: [
      ['Контекст одного узла', TOKENS.node, '3,0k', `медиана по ${TOKENS.nodes}: 2,6k–4,0k`],
      ['Обзор, treeyard show', TOKENS.show, '5,5k', ''],
      ['Весь план', TOKENS.plan, `${TOKENS.plan}k`, ''],
      ['План + docs/ + README', TOKENS.docs, `${TOKENS.docs}k`, ''],
    ],
    tokensFoot:
      'На свежем дереве из 12 узлов весь план (1,0k) ещё меньше контекста узла (1,7k): экономия растёт вместе с деревом.',
    reviewsBig: `${Math.round((REVIEWS.first / REVIEWS.closed) * 100)}%`,
    reviewsHead: 'узлов приняты с первой проверки',
    reviewsSub: `${REVIEWS.closed} узел закрыт после проверки · квадрат — один узел`,
    first: 'приняты сразу',
    back: 'сначала вернулись на доработку',
    reviewsFoot: 'Правки, о которых просили внутри сессии до проверки, не считаются.',
    source: 'Дерево самого Treeyard · токены — токенизатором Claude, 6.10.2026 · проверки — на 4.12.2026',
  },
};

// The terminal's colours (src/tui/theme.ts) and the logo's three leaves.
const C = {
  bg: '#16181c',
  fg: '#e6e6e6',
  dim: '#a3a9b1',
  rule: '#2c3036',
  green: '#7ee2a8',
  blue: '#8ab4ff',
  amber: '#ffcf70',
};
const BAR_COLORS = [C.green, C.blue, C.amber, C.amber];
// The bars share one scale: the longest fills the track, leaving room for its number.
const TRACK = 590;
const WIDTH = 1000;
const HEIGHT = 900;
const COLS = 19; // 19 × 9 = 171 squares

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function page(t) {
  const max = Math.max(...t.bars.map((b) => b[1]));
  const px = (value) => Math.round((value / max) * TRACK);
  const bars = t.bars
    .map(([label, value, shown, note], i) => {
      // The last bar is the whole plan plus docs/ and README: the plan solid, what is added outlined.
      const bar =
        i === t.bars.length - 1
          ? `<div class="bar" style="width:${px(TOKENS.plan)}px;background:${BAR_COLORS[i]};border-radius:4px 0 0 4px"></div><div class="bar extra" style="width:${px(value - TOKENS.plan)}px;border-color:${BAR_COLORS[i]}"></div>`
          : `<div class="bar" style="width:${px(value)}px;background:${BAR_COLORS[i]}"></div>`;
      return `<div class="row"><div class="label">${esc(label)}</div><div class="track"><div class="bars">${bar}</div><span class="value">${esc(shown)}</span>${note ? `<span class="note">${esc(note)}</span>` : ''}</div></div>`;
    })
    .join('');
  const squares = Array.from(
    { length: REVIEWS.closed },
    (_, i) => `<i style="background:${i < REVIEWS.first ? C.green : C.amber}"></i>`,
  ).join('');
  return `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;background:${C.bg};color:${C.fg};font:18px/1.35 -apple-system,'SF Pro Text','Helvetica Neue',sans-serif}
.card{box-sizing:border-box;width:${WIDTH}px;height:${HEIGHT}px;padding:44px 52px 36px;display:flex;flex-direction:column}
.panel{display:flex;flex-direction:column}
.panel+.panel{margin-top:40px;padding-top:36px;border-top:1px solid ${C.rule}}
.head{display:flex;align-items:baseline;gap:18px}
.big{font:700 60px/1 'SF Mono',Menlo,monospace;color:${C.green};letter-spacing:-1px}
.title{font-size:28px;font-weight:600}
.sub{color:${C.dim};margin-top:8px}
.rows{margin-top:28px;display:flex;flex-direction:column;gap:16px}
.row{display:grid;grid-template-columns:230px 1fr;align-items:center}
.label{color:${C.fg}}
.track{display:flex;align-items:center;gap:12px;min-width:0}
.bars{display:flex;flex:none}
.bar{box-sizing:border-box;height:30px;border-radius:4px;flex:none}
.bar.extra{border:2px solid;border-left:none;border-radius:0 4px 4px 0}
.value{font:600 18px 'SF Mono',Menlo,monospace;white-space:nowrap}
.note{color:${C.dim};white-space:nowrap}
.foot{color:${C.dim};margin-top:22px;font-size:17px;text-wrap:pretty}
.waffle-wrap{margin-top:26px;display:flex;gap:40px;align-items:flex-start}
.waffle{display:grid;grid-template-columns:repeat(${COLS},20px);gap:6px}
.waffle i{display:block;width:20px;height:20px;border-radius:4px}
.legend{display:flex;flex-direction:column;gap:14px;padding-top:4px}
.key{display:flex;align-items:center;gap:12px}
.key i{display:block;width:20px;height:20px;border-radius:4px;flex:none}
.key b{font:600 18px 'SF Mono',Menlo,monospace;min-width:40px}
.source{margin-top:auto;color:${C.dim};font-size:15px}
</style><div class="card">
<section class="panel"><div class="head"><span class="big">${esc(t.tokensBig)}</span><span class="title">${esc(t.tokensHead)}</span></div>
<div class="sub">${esc(t.tokensSub)}</div><div class="rows">${bars}</div><div class="foot">${esc(t.tokensFoot)}</div></section>
<section class="panel"><div class="head"><span class="big">${esc(t.reviewsBig)}</span><span class="title">${esc(t.reviewsHead)}</span></div>
<div class="sub">${esc(t.reviewsSub)}</div>
<div class="waffle-wrap"><div class="waffle">${squares}</div><div class="legend">
<div class="key"><i style="background:${C.green}"></i><b>${REVIEWS.first}</b><span>${esc(t.first)}</span></div>
<div class="key"><i style="background:${C.amber}"></i><b>${REVIEWS.back}</b><span>${esc(t.back)}</span></div>
<div class="foot" style="margin-top:6px">${esc(t.reviewsFoot)}</div></div></div></section>
<div class="source">${esc(t.source)}</div>
</div>`;
}

function render(t) {
  const dir = mkdtempSync(join(tmpdir(), 'treeyard-numbers-'));
  const html = join(dir, 'numbers.html');
  writeFileSync(html, page(t));
  const out = join(repo, 'docs', t.file);
  const got = spawnSync(
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=2',
      `--window-size=${WIDTH},${HEIGHT}`,
      `--screenshot=${out}`,
      `file://${html}`,
    ],
    { encoding: 'utf8' },
  );
  rmSync(dir, { recursive: true, force: true });
  if (got.status !== 0) throw new Error(`Chrome could not take the picture: ${got.stderr}`);
  return out;
}

// Recount the reviews from .tree/nodes: the journal lines «date · who · from → to».
function count() {
  const dir = join(repo, '.tree', 'nodes');
  const move = /^- \S+ \S+ · [^·]+ · (.+?) → (.+)$/;
  const result = { closed: 0, first: 0, back: 0 };
  for (const name of readdirSync(dir)) {
    const text = readFileSync(join(dir, name), 'utf8');
    if (!/^status: done$/m.test(text)) continue;
    const moves = text
      .split('\n')
      .map((line) => move.exec(line))
      .filter(Boolean);
    if (!moves.some((m) => m[2] === 'на проверке')) continue;
    result.closed++;
    if (moves.some((m) => m[1] === 'на проверке' && /^(к работе|в работе)$/.test(m[2]))) result.back++;
    else result.first++;
  }
  return result;
}

if (process.argv.includes('--count')) console.log(count());
else for (const t of Object.values(TEXT)) console.log(render(t));
