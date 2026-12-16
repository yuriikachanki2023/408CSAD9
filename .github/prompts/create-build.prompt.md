---
agent: build-engineer
description: Налаштовує npm scripts, Jest-тест BasicAddition, scripts/build.js та ci.sh / ci.bat за допомогою skill build-and-test, після чого один раз запускає збирання.
---
# /create-build
**Передумови:** є `src/main.js`; встановлено Node.js 20+ і npm.
**Дії:** застосувати [build-and-test](../skills/build-and-test/SKILL.md), потім запустити `./ci.sh` (Linux/macOS) або `ci.bat` (Windows). Створений `package-lock.json` залишити для коміту.
**Очікувані файли:** `package.json`, `jest.config.js`, `src/math.js`, `tests/math.test.js`, `scripts/build.js`, `ci.sh`, `ci.bat`, після запуску — `build/hello.js`.
**Перевірка:** код виходу 0, у виводі `BasicAddition` і `CI OK`.
**Помилка:** `create-build: FAILED at <крок> (exit <код>)` + останні 20 рядків виводу.
