'use strict';
// Збирання: копіює src/ у build/ і створює виконувані файли hello, hello.cmd, hello.js.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'src');
const out = path.join(root, 'build');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const f of fs.readdirSync(src)) {
  fs.copyFileSync(path.join(src, f), path.join(out, f));
}

// Лаунчер явно викликає run(): при запуску через hello.js require.main !== main.js
fs.writeFileSync(path.join(out, 'hello.js'), "#!/usr/bin/env node\n'use strict';\nrequire('./main.js').run();\n");
fs.writeFileSync(path.join(out, 'hello'), '#!/usr/bin/env sh\nexec node "$(dirname "$0")/hello.js" "$@"\n', { mode: 0o755 });
fs.writeFileSync(path.join(out, 'hello.cmd'), '@echo off\r\nnode "%~dp0hello.js" %*\r\n');

console.log('build/: ' + fs.readdirSync(out).sort().join(', '));
