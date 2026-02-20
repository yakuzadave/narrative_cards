---
description: "Use when editing shadcn/ui (Radix) primitive files under src/components/ui. Ensures exports match app imports, keeps accessibility expectations, and avoids placeholder stubs that break runtime."
applyTo: "src/components/ui/**"
---

# UI Primitives (shadcn/ui) Guidelines

## Core rule: match imports exactly
Files under `src/components/ui/` are treated as **shared primitives**. When editing one:
- Keep exported symbol names stable (e.g., `TooltipContent`, `DialogDescription`, `TabsTrigger`)
- Keep the expected props compatible with Radix/shadcn patterns

If an app file imports a symbol from `@/components/ui/<name>`, that symbol must exist and behave as expected.

## Avoid placeholders unless explicitly requested
Do not replace a primitive with an unrelated placeholder implementation (this can cause subtle runtime bugs).
If a stub is necessary for bootstrapping:
- Provide the right exports
- Keep the stub minimal
- Add a comment that it’s temporary and link to the intended shadcn component

## Accessibility expectations
Radix components often require:
- `DialogTitle` + `DialogDescription` (or equivalent)
- proper focus handling and overlays

If console warnings appear during smoke tests, prefer updating the primitive to the canonical shadcn implementation rather than suppressing warnings.

## Fast Refresh warnings
shadcn patterns frequently export `variants` constants alongside components.
This repo disables `react-refresh/only-export-components` warnings for `src/components/ui/**` via ESLint overrides.

## Avoid inline styles
Some validators (e.g., Edge Tools/webhint) flag inline styles.
Prefer Tailwind utilities and Tailwind arbitrary properties instead of `style={{ ... }}`.

Example:
- Prefer `className="[--sidebar-width:16rem]"`
- Avoid `style={{ "--sidebar-width": "16rem" }}`

## When in doubt
Prefer generating the file from shadcn/ui templates (or copying from the canonical shadcn source) and then applying project styling tokens.
