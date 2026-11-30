/**
 * Arithmetic mean of a non-empty array of finite numbers.
 *
 * @param {number[]} values - The numbers to average.
 * @returns {number} The mean.
 * @throws {TypeError} If values is not a non-empty dense array of finite numbers.
 */
export function mean(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new TypeError('values must be a non-empty array');
  }
  let total = 0;
  for (let i = 0; i < values.length; i++) {
    const v = values[i];
    if (!(i in values) || typeof v !== 'number' || !Number.isFinite(v)) {
      throw new TypeError('every element must be a finite number');
    }
    total += v;
  }
  return total / values.length;
}
