#!/usr/bin/env bash
# Збирання і тестування для Linux / macOS (локально та в GitHub Actions).
set -euo pipefail
cd "$(dirname "$0")"

echo "== [1/5] Середовище"
command -v node >/dev/null || { echo "ERROR: node not found"; exit 1; }
command -v npm  >/dev/null || { echo "ERROR: npm not found";  exit 1; }
echo "node $(node --version), npm $(npm --version), $(uname -sm)"

echo "== [2/5] Залежності"
if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi

echo "== [3/5] Збирання"
npm run build

echo "== [4/5] Тести (Jest)"
npm test

echo "== [5/5] Smoke-тест"
OUT="$(node build/hello.js)"
echo "$OUT"
grep -q "Hello, World!" <<<"$OUT" || { echo "ERROR: unexpected output"; exit 1; }

echo "CI OK"
