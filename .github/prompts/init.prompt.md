---
agent: build-engineer
description: Оркестратор — послідовно виконує git-init, create-project, create-build, create-actions і check, зупиняючись на першій помилці.
---
# /init
**Перед стартом:** перевірити `git --version`, `node --version` (20+), `npm --version`; якщо чогось бракує — `init: FAILED — missing <tool>`.

| Крок | Команда | Що передається далі |
|---|---|---|
| 1 | [/git-init](git-init.prompt.md) | репозиторій, `.gitignore` |
| 2 | [/create-project](create-project.prompt.md) | `src/main.js` |
| 3 | [/create-build](create-build.prompt.md) | `ci.sh`, `ci.bat`, `build/hello.js`, результат Jest |
| 4 | [/create-actions](create-actions.prompt.md) | `.github/workflows/ci.yml` |
| 5 | [/check](check.prompt.md) | `CHECK PASSED` / `CHECK FAILED` |

**Правила:** наступний крок лише після успіху попереднього; при помилці — `init: STOPPED at step <N> (<команда>)` з причиною; повторний запуск ідемпотентний; успіх — тільки після `CHECK PASSED`.
**Підсумок:** статус кожного кроку, перелік створених/змінених файлів, команди запуску (`./ci.sh` / `ci.bat`, `node build/hello.js`).
