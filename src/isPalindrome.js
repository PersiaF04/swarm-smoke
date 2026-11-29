/**
 * Checks whether a string is a palindrome, ignoring case and punctuation.
 *
 * Contract:
 * 1. Lower-case the input.
 * 2. Drop every character that is not a-z or 0-9.
 * 3. Return true if what remains reads the same forwards and backwards, otherwise false.
 * 4. The empty string, or a string with no alphanumeric characters, returns true.
 *
 * @param {string} text - The text to check.
 * @returns {boolean} True if the normalised text is a palindrome.
 */
export function isPalindrome(text) {
  const normalised = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  return normalised === [...normalised].reverse().join('');
}
