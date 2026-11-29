# swarm-smoke

Throwaway repo for smoke-testing the harmony swarm orchestrator. Run `npm test`.

## Utilities

Import the helpers from `./src/index.js`:

```js
import { capitalize, countVowels, reverseWords, slugify, truncate } from './src/index.js';
```

- `capitalize(text)`: upper-cases the first letter. `capitalize("swarm") // "Swarm"`
- `slugify(text)`: turns text into a URL-friendly slug. `slugify("  Hello, World!  ") // "hello-world"`
- `truncate(text, max)`: shortens text to `max` characters, ending in `…`. `truncate("Hello world", 8) // "Hello w…"`
- `reverseWords(text)`: reverses the order of the words, collapsing extra spaces. `reverseWords("  hello   world ") // "world hello"`
- `countVowels(text)`: counts the vowels (a, e, i, o, u) in text, ignoring case. `countVowels("Hello World") // 3`
