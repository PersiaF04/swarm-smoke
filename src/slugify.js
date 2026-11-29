/**
 * Turns arbitrary text into a URL-friendly slug.
 *
 * Contract:
 * 1. Lower-case the input.
 * 2. Trim leading and trailing whitespace.
 * 3. Replace each run of non-alphanumeric characters with a single '-'.
 * 4. Strip leading and trailing '-' from the result.
 *
 * @param {string} text - The text to slugify.
 * @returns {string} The slug (may be empty).
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
