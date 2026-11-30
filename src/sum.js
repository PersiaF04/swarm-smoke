/**
 * Sums an array of finite numbers.
 *
 * @param {number[]} values - The numbers to add.
 * @returns {number} The total; 0 for an empty array.
 * @throws {TypeError} If values is not an array or an element is not a finite number.
 */
export function sum(values) {
  if (!Array.isArray(values)) throw new TypeError('values must be an array');
  let total = 0;
  for (const v of values) {
    if (typeof v !== 'number' || !Number.isFinite(v)) {
      throw new TypeError('every element must be a finite number');
    }
    total += v;
  }
  return total;
}
