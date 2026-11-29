# swarm-smoke

Throwaway repo for smoke-testing the harmony swarm orchestrator. Run `npm test`.

## Utilities

Import the helpers from `./src/index.js`:

```js
import { capitalize, countVowels, isPalindrome, reverseWords, slugify, titleCase, truncate } from './src/index.js';
```

- `capitalize(text)`: upper-cases the first letter. `capitalize("swarm") // "Swarm"`
- `slugify(text)`: turns text into a URL-friendly slug. `slugify("  Hello, World!  ") // "hello-world"`
- `truncate(text, max)`: shortens text to `max` characters, ending in `…`. `truncate("Hello world", 8) // "Hello w…"`
- `reverseWords(text)`: reverses the order of the words, collapsing extra spaces. `reverseWords("  hello   world ") // "world hello"`
- `countVowels(text)`: counts the vowels (a, e, i, o, u) in text, ignoring case. `countVowels("Hello World") // 3`
- `isPalindrome(text)`: checks whether text reads the same backwards, ignoring case and non-alphanumeric characters. `isPalindrome("A man, a plan, a canal: Panama") // true`
- `titleCase(text)`: capitalises the first letter of each word and lower-cases the rest. `titleCase("hello wORLD") // "Hello World"`
