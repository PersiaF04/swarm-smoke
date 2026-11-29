import test from 'node:test';
import assert from 'node:assert/strict';
import { countVowels } from '../src/index.js';

const cases = [
  ['hello', 2],
  ['AEIOU', 5],
  ['aEiOu', 5],
  ['rhythm', 0],
  ['', 0],
  ['Hello, World!', 3],
];

for (const [input, expected] of cases) {
  test(`countVowels(${JSON.stringify(input)})`, () => {
    assert.equal(countVowels(input), expected);
  });
}
