# ЛР1 — AI-агент build-engineer (варіант 3)

| | |
|---|---|
| Студент | **Качан Юрій** |
| Група | **КІ-408** |
| Номер у списку / варіант | **9 / 3** — JavaScript, npm scripts, Jest |

AI-агент `build-engineer` (GitHub Copilot, VS Code) зі skills, commands і оркестратором
`/init` створює, збирає, тестує та перевіряє кросплатформний Hello World на Node.js і
налаштовує GitHub Actions для Windows, Linux і macOS.

## Як запустити агента
VS Code → Copilot Chat → режим **Agent** → агент `build-engineer` → `/init`
(або окремо `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`).

## Як запустити проєкт
```bash
./ci.sh            # Linux / macOS
ci.bat             # Windows
node build/hello.js
npm run check
```
Документація: [architecture](docs/architecture.md), [usage](docs/usage.md), [AI log](docs/ai-log.md).
