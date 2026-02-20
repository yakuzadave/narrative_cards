---
description: "Use when creating or editing screen components, card UI components, or any game interface. Covers phase-screen patterns, shadcn/ui usage, design system tokens, CSS classes, and animation conventions."
applyTo: "src/components/**"
---

# UI Component Guidelines

## Genre-Dynamic Text — Hard Rule
**Never hardcode genre names, flavor text, or pack-specific strings in component files.**

All pack-specific text (title, tagline, description copy) must be derived from the active genre pack:

```typescript
import { getGenrePack } from '@/data/gameContent';

// In your component:
const genrePack = getGenrePack(gameState.genrePackId);
const genreName = genrePack?.name ?? 'Narrative Game';
```

❌ These are always wrong:
```tsx
<h1>Noir Narratives</h1>
<DialogTitle>Noir Narratives — Quick Rules</DialogTitle>
```

✅ Correct pattern:
```tsx
<h1>{genreName}</h1>
<RulesModal genreName={genreName} />
```

Pass `genreName` as a prop to any child that needs it. Components in `src/components/game/` should accept a `genreName?: string` prop with a safe fallback default.

## Screen Component Pattern
Each game phase maps to one screen component in `src/components/screens/`. `Index.tsx` passes `gameState` and action callbacks as props — screen components are purely presentational with respect to game logic.

```typescript
// src/components/screens/SetupScreen.tsx
interface SetupScreenProps {
  gameState: GameState;
  onStartDraft: () => void;
  onAddPlayer: (name: string) => void;
  // one prop per action needed
}

export function SetupScreen({ gameState, onStartDraft, onAddPlayer }: SetupScreenProps) {
  // ...
}
```

**Rules:**
- Props interface directly above the component, named `<Component>Props`
- No game logic inside screen components — call action callbacks instead
- Register each screen component in the `switch` in `src/pages/Index.tsx`

## Card UI Components
Game widgets live in `src/components/game/`.

Rules:
- Keep card rendering in `GameCard.tsx`
- Keep play interactions in `PlayCardModal.tsx`
- Keep meters/facts/log in their dedicated widgets (`Meter`, `FactsList`, `SceneLog`)

## Design System — CSS Classes
Use the classes from `src/index.css`. Do **not** rebuild these with arbitrary Tailwind values:

| Class | Use |
|---|---|
| `noir-card` | Outer panel — dark noir surface with border |
| `game-card` | Individual playable card container |
| `game-card-move` | Accent/border for move-type cards |
| `game-card-element` | Accent/border for element-type cards |
| `game-card-event` | Accent/border for event-type cards |
| `game-card-secret` | Secret element card (obscured styling) |
| `meter-tension` | Tension meter fill bar |
| `meter-coherence` | Coherence meter fill bar |
| `fact-open` | Badge/chip for open facts |
| `fact-resolved` | Badge/chip for resolved facts |

## Design System — Color Tokens
Use Tailwind game tokens (not raw hex or arbitrary values):

| Token | Usage |
|---|---|
| `gold` / `text-gold` / `bg-gold` | Headers, highlights, call-to-action |
| `cream` / `text-cream` | Body text, secondary content |
| `tension` / `bg-tension` | Tension meter and related UI |
| `coherence` / `bg-coherence` | Coherence meter and related UI |

## Typography
- `font-cinzel` — scene titles, card names, headings
- `font-crimson` — body text, card descriptions, narration

## Turn-Aware UX Patterns

### Auto-open current player's hand
When it becomes a player's turn, their hand should open automatically. Use a `useEffect` that triggers whenever `isCurrentPlayer` becomes true:

```typescript
const [showHand, setShowHand] = useState(isCurrentPlayer);
useEffect(() => {
  if (isCurrentPlayer) setShowHand(true);
}, [isCurrentPlayer]);
```

This removes friction for the active player and keeps hands collapsed for non-active players by default.

## shadcn/ui Primitives
Always prefer an existing shadcn component before building custom. Import from `@/components/ui/`:

```typescript
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
```

### Keep UI exports accurate (hard rule)
Files under `src/components/ui/` are treated as shadcn/Radix primitives. When updating them:
- Ensure the file exports exactly what the app imports (names + behavior)
- Avoid “placeholder swaps” that change exports (e.g., a `tooltip.tsx` that exports unrelated components)
- If a component uses Radix, keep the Radix types/props intact (this prevents subtle runtime issues)

Example: `tooltip.tsx` should export `TooltipProvider`, `Tooltip`, `TooltipTrigger`, and `TooltipContent`.

## Animations
Apply existing keyframe animations via Tailwind utility classes:

| Class | Effect |
|---|---|
| `animate-card-draw` | Card entrance (slide + fade) |
| `animate-meter-pulse` | Meter value change flash |
| `animate-fade-in` | Generic fade-in entrance |

Use `animate-card-draw` when rendering a newly drawn card into the player's hand.

## Path Alias
Import project code with `@/` — resolves to `src/`:

```typescript
import { GameState } from "@/types/gameTypes";
import { Button } from "@/components/ui/button";
```
