/**
 * Shared range/mean fixtures.
 *
 * Public interfaces these cases are written against (named ESM exports, not yet implemented here):
 * - src/range.js: range(start, end, step = 1)
 *   Returns the numbers from start (inclusive) up to end (exclusive), advancing by step.
 *   Negative steps count down. Returns [] when start === end or when step's direction
 *   does not match the direction from start to end. Throws RangeError when step is 0.
 * - src/mean.js: mean(values)
 *   Returns the arithmetic mean of a non-empty array of finite numbers.
 *   Throws TypeError when values is not a non-empty array or an element is not a finite number.
 */

/** @type {{args: [number, number, number], expected: number[]}[]} */
export const rangeCases = [
  // ascending with default-like unit step
  { args: [0, 5, 1], expected: [0, 1, 2, 3, 4] },
  // ascending with step 2; end is excluded even when it lies on the stride
  { args: [1, 6, 2], expected: [1, 3, 5] },
  // descending with negative step
  { args: [5, 0, -2], expected: [5, 3, 1] },
  // equal bounds produce an empty range
  { args: [3, 3, 1], expected: [] },
  // direction mismatch produces an empty range
  { args: [0, 5, -1], expected: [] },
];

/** @type {{values: number[], expected: number}[]} */
export const meanCases = [
  // singleton: the mean of one value is that value
  { values: [4], expected: 4 },
  // positive integers
  { values: [1, 2, 3, 4], expected: 2.5 },
  // mixed-sign fractions
  { values: [1.5, -0.5, 2], expected: 1 },
];
