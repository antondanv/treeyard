---
id: b9ke
title: Проверка пакета перед публикацией
parent: 9xem
order: 110
status: review
who: agent
done_when: "Дочерние узлы готовы; пакет из npm pack ставится в чистом окружении на Node 22 и 24, macOS и Linux: --version печатает 0.2.0, init в пустой папке и treeyard skills install работают; дерево, созданное в 0.1.1, открывается в TUI и в treeyard show без ошибок; CI на main зелёный"
commits:
  - 0a126ced344d87907cbd1c73892fb61ef3a03124
created: 2026-11-16
updated: 2026-11-26T20:35:05+03:00
---

Человек 16.11.2026 — в релиз 0.2.0, последний шаг перед публикацией. Внутри — сломанный exports в package.json и нестабильный тест мыши.

## Журнал

- 2026-11-16 00:42 · агент · завёл узел
- 2026-11-26 01:09 · агент · картинка добавлена: 001.png — TUI 100×30 из текущего main: дерево, созданное treeyard 0.1.1 (npx @antondanv/treeyard@0.1.1 init), открывается без ошибок
- 2026-11-26 01:09 · агент · Локальная проверка 26.11 (координатор, macOS, Node 25.9 — 22 и 24 локально нет): пакет из npm pack текущего main ставится в чистую папку с чистыми HOME и TREEYARD_HOME; --version → 0.1.1 (версия ещё не поднята); init --template в пустой папке — дерево создано; skills install в чистом HOME без CLI честно пишет «не нашёл ни Claude Code, ни Codex, ни Antigravity», с ~/.claude ставит treeyard, treeyard-coordinate, treeyard-init; дерево, созданное npx @antondanv/treeyard@0.1.1 init, открывается в treeyard show и в TUI (картинка) без ошибок. Дочерние: «Сломанный exports» и «Нестабильный тест мыши» — на проверке. Осталось за человеком: поднять версию до 0.2.0, push и зелёный CI на ubuntu/macos × Node 22/24 (он же проверит Linux и мышиный тест).
- 2026-11-26 19:51 · агент · к работе → в работе
- 2026-11-26 20:35 · агент · привязан коммит 0a126ced344d87907cbd1c73892fb61ef3a03124
- 2026-11-26 20:35 · агент · CI на main зелёный: Node 22/24 × Ubuntu/macOS, 4/4. На каждом раннере npm pack установлен в чистую папку: --version → 0.2.0, init, три SKILL.md и show для дерева из 0.1.1 прошли. На macOS/Node 22 дерево из 0.1.1 также открылось в реальном TUI 100×30. https://github.com/antondanv/treeyard/actions/runs/45867065924
- 2026-11-26 20:35 · агент · в работе → на проверке
