'use strict';

/**
 * Додає два числа. Кидає TypeError, якщо аргумент не є скінченним числом.
 */
function add(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new TypeError('add() expects two finite numbers');
  }
  return a + b;
}

module.exports = { add };
