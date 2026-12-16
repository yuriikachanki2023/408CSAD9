---
agent: build-engineer
description: Створює workflow GitHub Actions для трьох ОС за допомогою skill github-actions.
---
# /create-actions
**Передумови:** `ci.sh` і `ci.bat` проходять локально.
**Дії:** застосувати [github-actions](../skills/github-actions/SKILL.md). Якщо `ci.yml` уже є — змінити лише відмінності, другий workflow не створювати.
**Очікувані файли:** `.github/workflows/ci.yml`.
**Перевірка:** YAML коректний, є три ОС, `ci.sh`, `ci.bat`, немає `secrets.`.
**Помилка:** `create-actions: FAILED — <причина>`.
