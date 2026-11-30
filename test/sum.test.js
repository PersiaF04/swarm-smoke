import test from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../src/sum.js';
import { sumCases } from '../fixtures/numeric.js';

for (const { values, expected } of sumCases) {
  test(`sum(${JSON.stringify(values)})`, () => {
    assert.equal(sum(values), expected);
  });
}

test('sum of mixed-sign fractions is 3.25', () => {
  assert.equal(sum([1.5, -0.25, 2]), 3.25);
});

for (const bad of ['1', null, undefined, NaN, Infinity, -Infinity]) {
  test(`sum rejects ${String(bad)} without coercion`, () => {
    assert.throws(() => sum([1, bad]), TypeError);
  });
}

test('sum rejects non-arrays', () => {
  assert.throws(() => sum('123'), TypeError);
});
