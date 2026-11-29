# swarm-smoke

Throwaway repo for smoke-testing the harmony swarm orchestrator. Run `npm test`.

## Utilities

Import the helpers from `./src/index.js`:

```js
import { capitalize, slugify, truncate } from './src/index.js';
```

- `capitalize(text)`: upper-cases the first letter. `capitalize("swarm") // "Swarm"`
- `slugify(text)`: turns text into a URL-friendly slug. `slugify("  Hello, World!  ") // "hello-world"`
- `truncate(text, max)`: shortens text to `max` characters, ending in `…`. `truncate("Hello world", 8) // "Hello w…"`
