import test from 'node:test';
import assert from 'node:assert/strict';
import { reverseWords } from '../src/index.js';

const cases = [
  ['hello world', 'world hello'],
  ['  a   b\tc\n', 'c b a'],
  ['single', 'single'],
  ['', ''],
  ['   ', ''],
  ['Hello, world!', 'world! Hello,'],
];

for (const [input, expected] of cases) {
  test(`reverseWords(${JSON.stringify(input)})`, () => {
    assert.equal(reverseWords(input), expected);
  });
}
