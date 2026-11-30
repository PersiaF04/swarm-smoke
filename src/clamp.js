/**
 * Limits n to the inclusive range [lo, hi].
 * Throws TypeError for non-numbers and RangeError when lo > hi.
 */
export function clamp(n, lo, hi) {
  for (const v of [n, lo, hi]) {
    if (typeof v !== 'number') throw new TypeError('clamp expects numbers');
  }
  if (lo > hi) throw new RangeError('lo must not exceed hi');
  return Math.min(Math.max(n, lo), hi);
}
