/**
 * Converts text to title case.
 *
 * Contract:
 * 1. A word is a run of non-whitespace characters.
 * 2. Upper-case the first character of each word and lower-case the rest of that word.
 * 3. Keep all whitespace exactly as it was (including leading, trailing and repeated spaces).
 * 4. The empty string returns ''.
 *
 * @param {string} text - The text to convert.
 * @returns {string} The text in title case, with whitespace unchanged.
 */
export function titleCase(text) {
  return text.replace(/\S+/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}
