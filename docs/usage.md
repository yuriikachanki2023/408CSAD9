# Використання

Потрібно: Git, Node.js 20+, VS Code з GitHub Copilot.

| Дія | Команда |
|---|---|
| Повна генерація і перевірка | `/init` у Copilot Chat (агент build-engineer) |
| Локальне збирання + тести | `./ci.sh` або `ci.bat` |
| Запуск програми | `node build/hello.js`, `./build/hello`, `build\hello.cmd` |
| Статична перевірка | `npm run check` |

## Зламана перевірка (демонстрація)
У `tests/math.test.js` замінити `toBe(5)` на `toBe(6)` і запустити `./ci.sh`:
Jest покаже `✕ BasicAddition`, скрипт завершиться з кодом 1, `CI OK` не з'явиться.
Повернути файл: `git checkout tests/math.test.js`.
