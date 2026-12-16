---
agent: build-engineer
description: Створює каркас Hello World на JavaScript за допомогою skill project-scaffold.
---
# /create-project
**Передумови:** виконано `/git-init`.
**Дії:** застосувати [project-scaffold](../skills/project-scaffold/SKILL.md) з параметрами `language=javascript`, `projectName=hello-js`, `author="Качан Юрій, КІ-408"`. Наявні файли без підтвердження не перезаписувати.
**Очікувані файли:** `src/main.js`, `README.md`, `.gitignore`, `.gitattributes`.
**Перевірка:** `grep -q "Hello, World!" src/main.js`.
**Помилка:** `create-project: FAILED — <файл>: <причина>`.
