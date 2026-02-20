---
description: "Use when editing project config files (tsconfig, eslint, vite, tailwind, package.json) or adding helper scripts. Keeps tooling stable across editors and validators (TS, ESLint, Edge Tools/webhint)."
applyTo: "package.json, eslint.config.js, vite.config.ts, tailwind.config.ts, tsconfig*.json, .github/skills/**/scripts/**/*"
---

# Config & Tooling Guidelines

## TypeScript config

### Consistent casing
Always enable:
- `forceConsistentCasingInFileNames: true`

### `lib` values
Some validators (Edge Tools/webhint) are strict about allowed `compilerOptions.lib` strings.
Prefer widely-supported values such as:
- `ES2020`, `ES2022`, or `ESNext`
- plus `DOM` / `DOM.Iterable` where appropriate

Avoid `ES2023` in tsconfig files if validator tooling flags it.

### Strictness policy
The app is intended to be **rapid-iteration friendly**.
If a validator insists on `strict: true`, it is acceptable to set `strict: true` while explicitly disabling strict sub-options that would slow iteration (e.g. `strictNullChecks: false`, `strictFunctionTypes: false`).

## ESLint config
- shadcn/ui primitives often export constants (variants) alongside components.
- It is acceptable to disable `react-refresh/only-export-components` for `src/components/ui/**`.

## Vite/Tailwind
- Keep alias `@/` pointing to `src/` (Vite + tsconfig paths)
- In `src/index.css`, place any `@import` (fonts) **before** `@tailwind` directives.

## Helper scripts
This repo is ESM (`package.json` has `"type": "module"`).
- Use `.cjs` for Node scripts that use `require(...)`
- Use `.mjs` (or `.js` with ESM `import`) for ESM scripts

Document how to run scripts in the corresponding skill/README.
