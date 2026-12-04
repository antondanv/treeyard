# Treeyard

Дерево целей проекта в терминале (TUI + CLI): узлы с критерием «готово, когда», из узлов
открываются сессии Claude Code, Codex и Antigravity — в этом терминале, в фоне или в
панели tmux рядом с деревом. Зачем и куда идём — [docs/vision.md](docs/vision.md),
как устроено — [docs/architecture.md](docs/architecture.md).

## Стек

TypeScript (ESM, strict), Node.js 22+, Ink 7 + React 19, `yaml`. Тесты — Vitest
(+ ink-testing-library), lint и формат — Biome. Сессии и tmux — через
`@antondanv/brainyard` из npm (`^0.3`); его исходники — в `../Brainyard`.

## Команды

```sh
npm install                        # при NODE_ENV=production: npm install --include=dev
npm run dev -- <args>              # treeyard из исходников (tsx)
npm run typecheck && npm test && npm run lint && npm run build   # перед «на проверке»
npm run format                     # biome check --write
npm link                           # команда treeyard из dist/
FORCE_COLOR=2 npx tsx scripts/screenshot.ts <папка-с-деревом> shot.png 130x36   # PNG интерфейса
npm run screenshots                # заново снять картинки README (docs/, EN и RU; нужен Chrome)
node scripts/readme-numbers.mjs    # картинка «В цифрах» (docs/numbers*.png); --count — пересчитать проверки по .tree/
node scripts/usage-audit.mjs       # раз в 2–3 недели: как агенты зовут treeyard — пайпы, циклы, ошибки, правки .tree/ руками (стенограммы Claude Code живут ~30 дней)
node scripts/skill-evals.mjs run haiku@low gpt-6-luna@low   # после правки скилла: сценарии test/skill-evals на моделях, таблица нарушений (нужен npm run build; тратит лимиты — моделей называй сам); report <папка> — разбор готового прогона
```

## Правила

- Запуск CLI, панели, сессии, модели — это Brainyard. Нужна правка там — правь в
  `../Brainyard` (с его тестами) и скажи об этом; не обходи его из treeyard.
- Живые проверки сессий и панелей — только на временной копии дерева, никогда на
  настоящем рабочем проекте. Тестовые панели закрывай за собой.
- tmux в тестах — только на отдельном сокете; тесты не трогают `~/.treeyard`
  (`TREEYARD_HOME` задан в `vitest.config.ts`).
- Тексты интерфейса — через `t('Русский текст')`, русский — ключ. Новая строка —
  перевод в `src/i18n/en.ts`; без него падает `test/i18n.test.ts`. По умолчанию
  язык английский, а тесты закреплены на русском (`test/setup.ts`, `TREEYARD_LANG=ru`
  в `vitest.config.ts`); CLI в тестах запускай без `TREEYARD_LANG: ''`.
- Новый шаблон или правка шаблона — в обоих языках: `templates/*.yaml` и `templates/en/`.
- Комментарии в коде — по-английски, коротко и про «зачем»; стиль — как в соседнем коде.
- Всё, что видит человек, проверяй в TUI (`npm run dev` в копии дерева или
  `scripts/screenshot.ts`), а не только тестами; на узком экране (≈100×30) тоже.
- README.md и README.ru.md — коротко о сути; клавиши, настройки и команды — в
  `docs/reference.md` и `docs/reference.ru.md`. Изменилось поведение или клавиши — поправь
  справочник на обоих языках; изменился вид — `npm run screenshots`. Руководство пользователя
  для treeyard.ru/docs — в `docs/guide/` (`<страница>.md` и `<страница>.ru.md`, порядок —
  `guide.json`): это инструкция для человека, а не справочник; изменилось то, что в нём
  описано, — поправь и его на обоих языках. Сайт собирает его сам (`npm run docs` в
  `../Treeyard-site`). В npm уходит только
  README.md: на время упаковки README.ru.md отходит в сторону (`scripts/npm-readme.mjs`,
  prepack/postpack).
- Промо-ролик и другие ролики — в отдельном проекте `../Motionlab` (`videos/treeyard/`), не здесь.
- Git: коммиты по смыслу (Conventional Commits), только своё; push и PR — по просьбе.
  Без строк `Co-Authored-By` и подписей агента в коммитах и PR.

<!-- treeyard -->
## Дерево задач

Проект ведётся деревом целей в `.tree/` (treeyard). Перед любой задачей — скилл `treeyard` (нет его — `treeyard skills install`).
- Найди узел задачи (`treeyard show`) и держись его; `.tree/` руками не правь.
- Итог — в журнал: `treeyard log <id> "что сделано; что осталось"`; критерий выполнен — `treeyard set <id> status=review`. «Готово» — только по прямой просьбе человека.
- Всплывшая идея — новый узел с коротким названием (2–6 слов): `treeyard add "…" --parent <id> --status idea`.
- Человеку узлы называй по названию, не по id; id — только в командах.
- Дерево длинное — `treeyard show <id> --brief` или `treeyard find "…"`, а не `head` и `grep`.
<!-- /treeyard -->
