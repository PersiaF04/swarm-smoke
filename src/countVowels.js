/**
 * Counts the vowels in a string.
 *
 * Contract:
 * 1. Count each character that is a, e, i, o or u (either case).
 * 2. Other characters, including 'y', are not counted.
 * 3. The empty string returns 0.
 *
 * @param {string} text - The text to inspect.
 * @returns {number} The number of vowels in the text.
 */
export function countVowels(text) {
  return (text.match(/[aeiou]/gi) || []).length;
}
