---
agent: build-engineer
description: Перевіряє агента, проєкт і CI без внесення змін у файли.
---
# /check
**Режим:** лише читання; дозволено створення `build/`, `coverage/`, `node_modules/` під час запуску.
**Дії:**
1. `node scripts/check.js` — статична перевірка manifest, skills, commands, порядку команд у `/init`, структури проєкту, npm scripts, workflow і `.gitignore`.
2. `./ci.sh` або `ci.bat` — збирання, Jest, smoke-тест.
3. `git ls-files build node_modules coverage` — має бути порожньо.
**Результат:** таблиця PASS/FAIL і рядок `CHECK PASSED` або `CHECK FAILED`.
**Помилка:** список пунктів FAIL і команда, яку треба перезапустити. Автоматично нічого не виправляти.
