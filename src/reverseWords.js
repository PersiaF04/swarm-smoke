/**
 * Reverses the order of the words in a string.
 *
 * Contract:
 * 1. Split the input on runs of whitespace.
 * 2. Ignore leading and trailing whitespace.
 * 3. Reverse the order of the words.
 * 4. Join the words with a single space.
 * 5. The empty or all-whitespace string returns ''.
 *
 * @param {string} text - The text whose words should be reversed.
 * @returns {string} The words in reverse order, separated by single spaces.
 */
export function reverseWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).reverse().join(' ');
}
