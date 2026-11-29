// Small string utilities.
export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export { slugify } from './slugify.js';
export { truncate } from './truncate.js';
