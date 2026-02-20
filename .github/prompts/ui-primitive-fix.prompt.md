---
description: "Fix a shadcn/Radix primitive under src/components/ui (missing exports, type mismatches, runtime warnings)."
name: "Fix UI Primitive"
argument-hint: "Primitive name (e.g., tooltip, dialog) + error/warning + importing file"
agent: "agent"
---

Fix a UI primitive in `src/components/ui/<name>.tsx`.

### Inputs
- which primitive file
- where it is imported
- the runtime error/warning or TypeScript error

### Rules
- **Exports must match imports** across the app.
- Prefer the canonical shadcn/Radix implementation.
- Avoid placeholder swaps unless explicitly requested.

### Workflow
1) Find all imports of the module (search `from '@/components/ui/<name>'`).
2) Ensure the module exports all required symbols.
3) Fix the implementation (minimal change).
4) Verify:
   - `node .github/skills/ui-import-audit/scripts/check-ui-imports.cjs`
   - `npm run build`

### Output
- Root cause
- Files changed
- Verification results
