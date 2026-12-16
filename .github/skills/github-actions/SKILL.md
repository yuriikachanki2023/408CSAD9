---
name: github-actions
description: Створює .github/workflows/ci.yml — одна job з matrix для Linux, Windows і macOS, яка лише налаштовує Node.js, запускає ci.sh або ci.bat і зберігає build/ як artifact. Використовується командою create-actions.
---

# Skill: github-actions

## Призначення
Перевіряти збирання і тести на трьох ОС при кожному push і pull request.

## Вхідні дані
- `branches` = `develop`, `master`, `main`; `nodeVersion` = `20`;
- `os` = `ubuntu-latest`, `windows-latest`, `macos-15-intel`.

## Кроки
1. Тригери: `push` у `develop`, `master`, `main`, `feature/**`; `pull_request` у `develop`,
   `master`, `main`; `workflow_dispatch`.
2. `permissions: contents: read`, без секретів.
3. Одна job `build-and-test`, `strategy.fail-fast: false`, `matrix.os` — три ОС.
4. Кроки: `actions/checkout@v4` → `actions/setup-node@v4` → `bash ./ci.sh` (не Windows)
   або `ci.bat` (Windows) → `actions/upload-artifact@v4` з `build/` (`hello-<os>`).
5. Ніяких `npm`/`jest` безпосередньо у YAML — лише виклик скриптів.

## Результат
`.github/workflows/ci.yml`.

## Перевірка
YAML без табуляцій, є ключі `on:` і `jobs:`, три ОС, `ci.sh`, `ci.bat`, немає `secrets.`.

## Приклад
Після push у вкладці Actions — workflow `CI` з трьома job `build-and-test (<os>)`.

## Типова помилка
macOS-job довго стоїть у черзі й скасовується з повідомленням про брак arm64-машин
(«capacity constraints»). Тому для macOS обрано стандартну мітку `macos-15-intel`;
якщо черга з'явиться і там — перезапустити job (Re-run failed jobs).
