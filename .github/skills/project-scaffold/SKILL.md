---
name: project-scaffold
description: Створює каркас JavaScript-проєкту Hello World — каталоги, src/main.js, README.md, .gitignore і .gitattributes. Використовується командою create-project.
---

# Skill: project-scaffold

## Призначення
Підготувати мінімальну структуру проєкту, на яку спираються інші skills.

## Вхідні дані
- `language` = `javascript`;
- `projectName` = `hello-js`;
- `author` = `Качан Юрій, КІ-408`.

## Кроки
1. Створити каталоги `src/`, `tests/`, `scripts/`, `docs/`, якщо їх немає.
2. Створити `src/main.js` — виводить `Hello, World!` і результат `add(2, 3)`;
   функція `greeting()` експортується для тестів, вивід виконується лише при прямому
   запуску (`require.main === module`).
3. Доповнити `.gitignore` відсутніми рядками: `node_modules/`, `build/`, `coverage/`,
   `*.log`, `.env`, `.env.*`, `.DS_Store`.
4. Створити `.gitattributes`: `*.sh text eol=lf`, `*.bat text eol=crlf`.
5. Створити `README.md`: ПІП, група, варіант, опис, запуск агента і проєкту.

## Результат
`src/main.js`, `README.md`, `.gitignore`, `.gitattributes`, порожні каталоги.

## Перевірка
- `node src/main.js` друкує `Hello, World!` (після появи `src/math.js`);
- у `.gitignore` кожен рядок зустрічається один раз.

## Приклад
`/create-project` у порожньому репозиторії → 5 нових файлів; повторно → «без змін».

## Типова помилка
`Error: Cannot find module './math'` під час запуску `src/main.js` до виконання
`/create-build`. Це очікувано: `src/math.js` створює skill build-and-test.
