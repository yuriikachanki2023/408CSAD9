---
agent: build-engineer
description: Ініціалізує або перевіряє Git-репозиторій, доповнює .gitignore та показує стан гілок.
---
# /git-init
**Передумови:** встановлено `git`.
**Дії:**
1. Якщо `git rev-parse --is-inside-work-tree` повертає помилку — `git init -b master`; інакше нічого не ініціалізувати.
2. Доповнити `.gitignore` відсутніми рядками: `node_modules/`, `build/`, `coverage/`, `*.log`, `.env`, `.env.*`, `.DS_Store`.
3. Створити `.gitattributes`, якщо його немає (`*.sh` → LF, `*.bat` → CRLF).
4. Показати `git status --short --branch` і `git branch --list`.
**Очікувані файли:** `.gitignore`, `.gitattributes`.
**Перевірка:** `git check-ignore build/x node_modules/x coverage/x` повертає всі три шляхи.
**Помилка:** `git-init: FAILED — <причина>`.
