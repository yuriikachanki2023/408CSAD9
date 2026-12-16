# Архітектура агента build-engineer

## Проблема
Налаштування навіть найпростішого проєкту з тестами й CI для трьох ОС складається з
однотипних кроків, у яких легко помилитися: різні команди на Windows і Unix, забуті
рядки `.gitignore`, зайві кроки у YAML. Агент виконує ці кроки за фіксованими
інструкціями та не вважає роботу завершеною без `/check`.

## Компоненти
| Компонент | Файл | Відповідальність |
|---|---|---|
| Manifest | `.github/agents/build-engineer.agent.md` | роль, межі, заборони, критерії завершення |
| Skill project-scaffold | `.github/skills/project-scaffold/SKILL.md` | каркас, `src/main.js`, README |
| Skill build-and-test | `.github/skills/build-and-test/SKILL.md` | npm scripts, Jest, `scripts/build.js`, ci-скрипти |
| Skill github-actions | `.github/skills/github-actions/SKILL.md` | `ci.yml` з matrix на 3 ОС |
| Commands | `.github/prompts/*.prompt.md` | git-init, create-project, create-build, create-actions, check |
| Orchestrator | `.github/prompts/init.prompt.md` | послідовний запуск і зупинка на помилці |

У варіанті 3 роль `CMakeLists.txt` виконують `package.json` (npm scripts),
`scripts/build.js` (формування `build/`) і `jest.config.js` (тести).

## Потік даних
`/git-init` (репозиторій) → `/create-project` (`src/main.js`) → `/create-build`
(`ci.sh`, `ci.bat`, `build/hello.js`, звіт Jest) → `/create-actions` (`ci.yml`) →
`/check` (`CHECK PASSED` / `CHECK FAILED`). Кожна команда перевіряє файли попередньої;
якщо їх немає — зупиняється й називає команду, яку слід виконати раніше.

## Помилки
Оркестратор перевіряє git, Node.js 20+ і npm до старту, після кожного кроку виводить
OK/FAILED, на першому FAILED зупиняється (`init: STOPPED at step N`). Успіх — лише після
`CHECK PASSED`. Повторний запуск ідемпотентний.
