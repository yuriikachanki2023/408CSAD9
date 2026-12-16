'use strict';

const { add } = require('./math');

function greeting() {
  return 'Hello, World!';
}

function run() {
  console.log(greeting());
  console.log(`2 + 3 = ${add(2, 3)}`);
}

// Прямий запуск: node src/main.js
if (require.main === module) {
  run();
}

module.exports = { greeting, run };
