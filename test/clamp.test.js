import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/clamp.js';
import { clampCases } from '../fixtures/numeric.js';

for (const { args, expected } of clampCases) {
  test(`clamp(${args.join(', ')}) returns ${expected}`, () => {
    assert.equal(clamp(...args), expected);
  });
}

test('clamp returns both boundaries unchanged', () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test('clamp throws RangeError when lo > hi', () => {
  assert.throws(() => clamp(5, 10, 0), RangeError);
});

test('clamp throws TypeError for non-numbers', () => {
  assert.throws(() => clamp('5', 0, 10), TypeError);
});
