'use strict';
// Статична перевірка для команди /check. Нічого не змінює у файлах.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.join(__dirname, '..');
const exists = (p) => fs.existsSync(path.join(root, p));
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const results = [];

function check(name, fn) {
  let ok = false;
  let note = '';
  try {
    const r = fn();
    ok = Array.isArray(r) ? r[0] : r === true;
    note = Array.isArray(r) ? r[1] || '' : '';
  } catch (e) {
    note = e.message;
  }
  results.push({ name, ok, note });
}
const hasAll = (text, words) => {
  const missing = words.filter((w) => !text.includes(w));
  return [missing.length === 0, missing.length ? 'missing: ' + missing.join(', ') : ''];
};

// агент
const manifest = '.github/agents/build-engineer.agent.md';
check('manifest exists', () => exists(manifest));
check('manifest sections', () => hasAll(read(manifest), ['## 1. Роль', '## 6. Заборонені дії', '## 8. Критерії успішного завершення']));
for (const s of ['project-scaffold', 'build-and-test', 'github-actions']) {
  const f = `.github/skills/${s}/SKILL.md`;
  check(`skill ${s}`, () => (exists(f) ? hasAll(read(f), [`name: ${s}`, '## Вхідні дані', '## Результат', '## Перевірка', '## Типова помилка']) : [false, 'no file']));
}
for (const c of ['git-init', 'create-project', 'create-build', 'create-actions', 'check', 'init']) {
  check(`command ${c}`, () => exists(`.github/prompts/${c}.prompt.md`));
}
check('init order', () => {
  const t = read('.github/prompts/init.prompt.md');
  const pos = ['/git-init', '/create-project', '/create-build', '/create-actions', '/check'].map((c) => t.indexOf(c));
  return [pos.every((p, i) => p >= 0 && (i === 0 || p > pos[i - 1])), pos.join(',')];
});

// проєкт
for (const f of ['src/main.js', 'src/math.js', 'tests/math.test.js', 'package.json', 'jest.config.js', 'scripts/build.js', 'ci.sh', 'ci.bat', 'README.md', 'docs/architecture.md', 'docs/usage.md', 'docs/ai-log.md']) {
  check(`file ${f}`, () => exists(f));
}
check('test BasicAddition', () => read('tests/math.test.js').includes("test('BasicAddition'"));
check('npm scripts build/test', () => {
  const s = JSON.parse(read('package.json')).scripts || {};
  return [Boolean(s.build && s.test && s.test.includes('jest')), JSON.stringify(s)];
});

// CI
const wf = '.github/workflows/ci.yml';
check('workflow exists', () => exists(wf));
check('workflow: 3 OS + scripts', () => hasAll(read(wf), ['ubuntu-', 'windows-', 'macos-', 'ci.sh', 'ci.bat', 'push:', 'pull_request:']));
check('workflow: YAML basics', () => {
  const t = read(wf);
  return [!t.includes('\t') && /^on:/m.test(t) && /^jobs:/m.test(t), 'tabs or missing keys'];
});
check('workflow: no secrets', () => !read(wf).includes('secrets.'));
check('workflow: only ci scripts', () => !/run:\s*(npm|npx|jest|node)\b/.test(read(wf)));

// Git
check('.gitignore', () => hasAll(read('.gitignore'), ['node_modules/', 'build/', 'coverage/', '.env']));
check('generated dirs not tracked', () => {
  try {
    const out = execSync('git ls-files build node_modules coverage', { cwd: root, encoding: 'utf8' }).trim();
    return [out === '', out];
  } catch {
    return [true, 'not a git repo'];
  }
});

let failed = 0;
for (const r of results) {
  if (!r.ok) failed += 1;
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${!r.ok && r.note ? '  -> ' + r.note : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed`);
console.log(failed ? 'CHECK FAILED' : 'CHECK PASSED');
process.exit(failed ? 1 : 0);
