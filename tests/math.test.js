'use strict';

const { add } = require('../src/math');
const { greeting } = require('../src/main');

describe('MathTests', () => {
  test('BasicAddition', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('NegativeNumbers', () => {
    expect(add(-7, 4)).toBe(-3);
  });

  test('RejectsNonNumbers', () => {
    expect(() => add('2', 3)).toThrow(TypeError);
  });
});

describe('Greeting', () => {
  test('returns Hello, World!', () => {
    expect(greeting()).toBe('Hello, World!');
  });
});
