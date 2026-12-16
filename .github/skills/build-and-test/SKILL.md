---
name: build-and-test
description: Налаштовує npm scripts для збирання і тестування, додає функцію add() і Jest-тест BasicAddition, створює ci.sh / ci.bat та scripts/build.js, що формує виконувані файли в build/. Використовується командою create-build.
---

# Skill: build-and-test

## Призначення
Зробити проєкт таким, що збирається та тестується однією командою на будь-якій ОС.

## Вхідні дані
- `projectName` = `hello-js`, `nodeVersion` = `>=20`, `testFramework` = `jest`, `outDir` = `build`.

## Кроки
1. `package.json` (CommonJS): scripts `build` → `node scripts/build.js`,
   `test` → `jest`, `start` → `node build/hello.js`, `check` → `node scripts/check.js`;
   devDependencies: `jest`.
2. `jest.config.js`: `testEnvironment: "node"`, `roots: ["<rootDir>/tests"]`,
   `modulePathIgnorePatterns: ["<rootDir>/build/"]`.
3. `src/math.js`: `add(a, b)` з перевіркою, що аргументи — скінченні числа.
4. `tests/math.test.js`: `describe("MathTests")` → `test("BasicAddition")` (`add(2, 3) === 5`)
   та тести для від'ємних чисел і некоректних аргументів.
5. `scripts/build.js`: очищує `build/`, копіює `src/` і створює `build/hello.js`,
   `build/hello` (sh, chmod 755), `build/hello.cmd`.
6. `ci.sh` і `ci.bat`: перевірка node/npm → `npm ci` (або `npm install`, якщо немає
   lock-файлу) → `npm run build` → `npm test` → smoke-тест `node build/hello.js`.

## Результат
`package.json`, `jest.config.js`, `src/math.js`, `tests/math.test.js`, `scripts/build.js`,
`ci.sh`, `ci.bat`; після запуску — каталог `build/`.

## Перевірка
`./ci.sh` (або `ci.bat`) повертає 0; у виводі `✓ BasicAddition` і `CI OK`.

## Приклад
`/create-build` → `./ci.sh` → `Tests: 3 passed, 3 total` → `CI OK`.

## Типова помилка
Jest знаходить копії модулів у `build/` і пише попередження
`jest-haste-map: duplicate manual mock found` / `Haste module naming collision`.
Виправлення: `modulePathIgnorePatterns: ["<rootDir>/build/"]` у `jest.config.js`.
