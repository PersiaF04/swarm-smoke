import test from 'node:test';
import assert from 'node:assert/strict';
import { titleCase } from '../src/index.js';

const cases = [
  ['hello world', 'Hello World'],
  ['HELLO wORLD', 'Hello World'],
  ['swarm', 'Swarm'],
  ['  two  spaces ', '  Two  Spaces '],
  ["it's 3pm", "It's 3pm"],
  ['', ''],
];

for (const [input, expected] of cases) {
  test(`titleCase(${JSON.stringify(input)})`, () => {
    assert.equal(titleCase(input), expected);
  });
}
