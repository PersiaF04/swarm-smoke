/**
 * Shared numeric fixtures.
 *
 * Public interfaces these cases are written against (named ESM exports, not yet implemented here):
 * - src/clamp.js: clamp(n, lo, hi)
 *   Returns n limited to the inclusive range [lo, hi]. Throws RangeError when lo > hi.
 *   Throws TypeError when n, lo or hi is not a number.
 * - src/sum.js: sum(values)
 *   Returns the sum of an array of numbers; sum([]) is 0.
 *   Throws TypeError when values is not an array or an element is not a finite number.
 */

/** @type {{args: [number, number, number], expected: number}[]} */
export const clampCases = [
  // interior: n already inside the bounds is returned unchanged
  { args: [5, 0, 10], expected: 5 },
  // below lower bound
  { args: [-3, 0, 10], expected: 0 },
  // above upper bound
  { args: [42, 0, 10], expected: 10 },
  // equal bounds: every n maps to that single value
  { args: [7, 7, 7], expected: 7 },
];

/** @type {{values: number[], expected: number}[]} */
export const sumCases = [
  // empty array
  { values: [], expected: 0 },
  // positive integers
  { values: [1, 2, 3], expected: 6 },
  // mixed-sign fractions
  { values: [1.5, -0.25, 2], expected: 3.25 },
];
