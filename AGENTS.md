# AGENTS.md

## Cursor Cloud specific instructions

This is a minimal Node.js HTTP server project (`cursor-test`). No external services or databases are required.

### Available npm scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the server on port 3000 (or `PORT` env var) |
| `npm run lint` | Run ESLint on `src/` |
| `npm test` | Run tests using Node.js built-in test runner |

### Notes

- The server listens on port 3000 by default. Override with the `PORT` environment variable.
- Tests use Node.js built-in test runner (`node --test`), no external test framework needed.
- ESLint v9 flat config is used (`eslint.config.js`).
