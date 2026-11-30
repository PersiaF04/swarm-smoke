import test from 'node:test';
import assert from 'node:assert/strict';
import { mean } from '../src/mean.js';
import { meanCases } from '../fixtures/range-mean.js';

for (const { values, expected } of meanCases) {
  test(`mean(${JSON.stringify(values)})`, () => {
    assert.equal(mean(values), expected);
  });
}

test('mean([2, 4, 6]) is 4 and input is unchanged', () => {
  const input = [2, 4, 6];
  assert.equal(mean(input), 4);
  assert.deepEqual(input, [2, 4, 6]);
});

for (const bad of ['1', null, undefined, NaN, Infinity, -Infinity]) {
  test(`mean rejects ${String(bad)} element`, () => {
    assert.throws(() => mean([1, bad]), TypeError);
  });
}

for (const bad of ['123', null, undefined, {}, [], new Array(2)]) {
  test(`mean rejects invalid input ${String(bad)}`, () => {
    assert.throws(() => mean(bad), TypeError);
  });
}
