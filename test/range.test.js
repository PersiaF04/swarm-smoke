import test from 'node:test';
import assert from 'node:assert/strict';
import { range } from '../src/range.js';
import { rangeCases } from '../fixtures/range-mean.js';

for (const { args, expected } of rangeCases) {
  test(`range(${args.join(', ')})`, () => {
    assert.deepEqual(range(...args), expected);
  });
}

test('primary: range(1, 4) returns [1, 2, 3]', () => {
  assert.deepEqual(range(1, 4), [1, 2, 3]);
});

test('wow: range(5, -1, -2) returns [5, 3, 1]', () => {
  assert.deepEqual(range(5, -1, -2), [5, 3, 1]);
});

test('zero step throws RangeError, even with equal bounds', () => {
  assert.throws(() => range(0, 5, 0), RangeError);
  assert.throws(() => range(3, 3, 0), RangeError);
});
