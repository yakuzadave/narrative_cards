# Narrative Cards — Project Guidelines

## Project Overview

**Narrative Cards** is a browser-based, pass-and-play collaborative storytelling card game. Players build a shared narrative across **9 scenes (3 Acts)** using a hand of typed cards. Multiple genre packs are supported via `src/data/gameContent.ts`.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18.3 + TypeScript 5.8 |
| Build | Vite 5 (`@vitejs/plugin-react-swc`) |
| Styling | Tailwind CSS 3.4 + CSS custom properties |
| Components | shadcn/ui (Radix UI primitives) |
| Routing | React Router DOM v6 |
| Async data | TanStack React Query v5 |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |

TypeScript is configured in **lenient mode** (`strict: false`, `noImplicitAny: false`) — intentional for rapid iteration.

Note: Some tooling expects `strict` to be enabled. In this repo we may set `strict: true` while explicitly disabling specific strict sub-flags (e.g. `strictNullChecks: false`) to preserve the rapid-iteration feel.

## Architecture

### Phase-Switched Rendering
`src/pages/Index.tsx` is a `switch` on `gameState.phase` that mounts the correct screen component:
```
setup → draft → play ↔ scene-end → scoring → end
```
Each phase is a screen component in `src/components/screens/`.

### State Management
All game logic lives in `src/hooks/useGameState.ts`. There is **one central hook** — no Redux, Zustand, or Context. Rules:
- All mutations use immutable `setGameState(prev => ({ ...prev, ... }))` — never direct mutation
- State persists to `localStorage` under key `'noir-narrative-game'`
- Actions are `useCallback` closures returned from the hook and passed as props
- **Every hook action must be wired end-to-end**: returned from hook → destructured in `Index.tsx` → passed as prop → UI trigger. See `feature-wiring.instructions.md`.

### Key Files
| File | Status | Purpose |
|---|---|---|
| `src/types/gameTypes.ts` | ✅ exists | All TypeScript types |
| `src/hooks/useGameState.ts` | ✅ exists | All game logic and state mutations |
| `src/data/gameContent.ts` | ✅ exists | Genre packs: characters, cards, theme agendas, scene prompts |
| `src/pages/Index.tsx` | ✅ exists | Phase router |
| `src/index.css` | ✅ exists | Custom game CSS (tokens, classes, animations) |
| `src/components/screens/` | ✅ exists | Phase screens (setup/draft/play/scoring/end) |
| `src/components/game/` | ✅ exists | Game widgets (hand, card, meters, modals, facts, log) |
| `src/components/ui/` | ✅ exists | shadcn/ui (Radix primitives) components |

## Conventions

### TypeScript
- All game types go in `src/types/gameTypes.ts` — don't define types elsewhere
- Prefer `interface` for object shapes, `type` for unions and derived types
- Import path alias `@/` resolves to `src/` (configured in Vite and tsconfig)

### Components
- Screen components: `src/components/screens/<PhaseName>Screen.tsx`
- Game widgets: `src/components/game/`
- Shared UI primitives: import from `@/components/ui/` (shadcn/ui)
- Props interface defined inline above the component, named `<Component>Props`
- Screen components receive `gameState` and action callbacks as props from `Index.tsx`

### Styling
- Game color tokens (Tailwind): `tension`, `coherence`, `gold`, `cream`
- Game CSS classes (defined in `src/index.css`): `noir-card`, `game-card`, `game-card-move`, `game-card-element`, `game-card-event`, `game-card-secret`, `meter-tension`, `meter-coherence`, `fact-open`, `fact-resolved`
- Fonts: `font-cinzel` (headers, Cinzel) and `font-crimson` (body, Crimson Pro)
- Prefer Tailwind utilities; custom CSS only for complex animated game-specific styles

Avoid inline styles in React components when possible (some validators flag `style={{ ... }}`); prefer Tailwind utilities and Tailwind arbitrary properties (e.g. `[--sidebar-width:16rem]`).

### No Hardcoded Genre Text
Never hardcode pack names ("Noir Narratives", "Gothic Horror", etc.) in component files. Always derive from `getGenrePack(gameState.genrePackId)?.name`. This applies to titles, modal headings, rules copy, and any other display text.

### Game Content
- All content is genre-scoped — retrieved via `getGenrePack(genre)` from `src/data/gameContent.ts`
- Genre packs include: characters, theme agendas, card definitions (×2 for deck), scene prompts

## Build & Dev

```bash
npm install
npm run dev        # Vite dev server (http://localhost:8080)
npm run build      # tsc + vite build
npm run lint       # ESLint
```

## Practical Setup Rules (Hard)

### Unique card instance IDs
The deck is doubled during setup. **Card definition IDs are reused**, so when constructing the doubled deck, each *instance* must get a unique `id` (to avoid React key collisions and to make in-hand lookups deterministic).

### CSS import ordering
In `src/index.css`, any `@import` (e.g., Google Fonts) must appear **before** the `@tailwind` directives.

## Tooling Notes
- Canonical Tailwind config is `tailwind.config.ts`.
- Canonical root TypeScript config is `tsconfig.json` (project refs to `tsconfig.app.json` and `tsconfig.node.json`).

## Tooling Conventions

### ESM repo scripts
`package.json` sets `"type": "module"`. For Node helper scripts:
- Prefer ESM `import` syntax, or
- Use `.cjs` when you need `require(...)`.
