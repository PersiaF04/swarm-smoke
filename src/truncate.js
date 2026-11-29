/**
 * Shortens text to at most `max` characters, marking truncation with an ellipsis.
 *
 * Contract:
 * - If text.length <= max, return text unchanged.
 * - Otherwise return text.slice(0, max - 1) + '…' (a single ellipsis character,
 *   so the result is exactly `max` characters long).
 *
 * @param {string} text - The text to truncate.
 * @param {number} max - The maximum length of the returned string.
 * @returns {string} The original or truncated text.
 */
export function truncate(text, max) {
  if (text.length <= max) return text;
  return text.slice(0, max - 1) + "…";
}
