import test from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/index.js';

const cases = [
  ['Hello World', 'hello-world'],
  ['  Trim Me  ', 'trim-me'],
  ['a  --  b!!c', 'a-b-c'],
  ['--Leading and trailing--', 'leading-and-trailing'],
  ['Already-slug', 'already-slug'],
  ['', ''],
  ['!!!', ''],
];

for (const [input, expected] of cases) {
  test(`slugify(${JSON.stringify(input)})`, () => {
    assert.equal(slugify(input), expected);
  });
}
