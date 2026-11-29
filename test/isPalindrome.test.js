import test from 'node:test';
import assert from 'node:assert/strict';
import { isPalindrome } from '../src/index.js';

const cases = [
  ['racecar', true],
  ['RaceCar', true],
  ['A man, a plan, a canal: Panama', true],
  ['No lemon, no melon', true],
  ['12321', true],
  ['hello', false],
  ['123ab', false],
  ['', true],
  ['!!!', true],
];

for (const [input, expected] of cases) {
  test(`isPalindrome(${JSON.stringify(input)})`, () => {
    assert.equal(isPalindrome(input), expected);
  });
}
