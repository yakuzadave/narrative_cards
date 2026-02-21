---
description: "Use when adding new hook actions, game widgets, or modal dialogs. Enforces the full wiring chain: useGameState → Index.tsx → screen props → UI trigger. Prevents dead hook actions, unimported widgets, and unreachable state fields."
applyTo: "src/hooks/**, src/pages/Index.tsx, src/components/screens/**"
---

# Feature Wiring Guidelines

Every feature in this project consists of three parts that must all exist and be connected:

1. A **hook action** in `useGameState.ts`
2. A **prop thread** through `Index.tsx` → screen component
3. A **UI trigger** (button, modal, etc.) inside the screen or a game widget

If any of these three parts is missing, the feature is **dead code** and should not be committed.

---

## Wiring Checklist

When you add or modify a hook action, verify all three layers:

### Layer 1 — Hook (`useGameState.ts`)

- [ ] Action is a `useCallback` closure
- [ ] Action is included in the `return {}` object at the bottom of the hook
- [ ] Action mutates state immutably: `setGameState(prev => ({ ...prev, ... }))`

### Layer 2 — Router (`Index.tsx`)

- [ ] Action is destructured from `useGameState()`
- [ ] Action is passed as a prop to the relevant screen component
- [ ] Both `'play'` **and** `'scene-end'` cases pass all gameplay props (they share `GameplayScreen`)

### Layer 3 — UI

- [ ] The screen or game widget accepts the action prop
- [ ] There is a visible trigger (button, menu item, modal confirm) that calls the action
- [ ] Any related modal/dialog is imported and rendered in JSX (not just defined in `src/components/game/`)

---

## Complete Wiring Example

```typescript
// 1 — Hook action (useGameState.ts)
const retconFact = useCallback(() => {
  setGameState(prev => ({
    ...prev,
    coherence: Math.max(0, prev.coherence - 1)
  }));
}, []);

// return { ..., retconFact }    ← must be in the return

// 2 — Index.tsx
const { ..., retconFact } = useGameState();
// ...
case 'play':
case 'scene-end':
  return <GameplayScreen ... onRetcon={retconFact} />;

// 3 — GameplayScreen: prop in interface + button + modal
interface GameplayScreenProps {
  ...
  onRetcon: () => void;
}
// Button renders <ContradictionModal open={show} onRetcon={onRetcon} ... />
```

---

## Key Wiring Anti-patterns

### Dead hook action

❌ Action exists in `useGameState` but is not in the return object or not passed via `Index.tsx`.

### Unimported widget

❌ A component exists in `src/components/game/` but is never imported in any screen.
✅ If a modal is built, it must be imported and conditionally rendered in its host screen.

### Prop bottleneck

❌ An action is wired to `GameplayScreen` for `'play'` but forgotten in `'scene-end'` (both render the same component from `Index.tsx`).

```typescript
// Both branches must receive the same set of props:
case 'play':
case 'scene-end':
  return <GameplayScreen gameState={gameState} onPlayCard={playCard} onRetcon={retconFact} ... />;
```

### State recomputed in UI

❌ The UI derives values already stored in `gameState` (e.g. independently re-filtering the log to check for a Resolve).
✅ Read from `gameState` directly; let the hook compute and store derived booleans like `needsResolution`.

### Scene data not populated

❌ A field on `Scene` (e.g. `cardsPlayed: []`) is never written to by the hook.
✅ Every `playCard` call must update both the top-level state **and** the nested `currentScene` object.

---

## Current Action × UI Map

Keep this table up to date as features are added:

| Hook Action               | Index.tsx prop    | Screen                        | UI Trigger                                    |
| ------------------------- | ----------------- | ----------------------------- | --------------------------------------------- |
| `playCard`                | `onPlayCard`      | `GameplayScreen`              | Card click → `PlayCardModal` confirm          |
| `adjustMeter`             | `onAdjustMeter`   | `GameplayScreen`              | Meter ±1 buttons                              |
| `nextScene`               | `onNextScene`     | `GameplayScreen`              | "Next Scene" button (scene-end banner)        |
| `retconFact`              | `onRetcon`        | `GameplayScreen`              | "Contradiction" button → `ContradictionModal` |
| `addFact`                 | `onAddFact`       | _(Layer 2–3 not yet wired)_   | Needed: destructure in Index.tsx, pass to GameplayScreen, add "Add Fact" button/input |
| `resetGame`               | `onReset`         | `GameplayScreen`, `EndScreen` | Reset button, "Play Again" button             |
| `setupPlayers`            | `onStart`         | `SetupScreen`                 | "Start Game" button                           |
| `rerollCharacterOrAgenda` | `onReroll`        | `DraftScreen`                 | Re-roll buttons                               |
| `startGame`               | `onStartGame`     | `DraftScreen`                 | "Begin the Story" button                      |
| `markThemeMatch`          | `onMarkTheme`     | `ScoringScreen`               | Theme-match checkboxes                        |
| `finishScoring`           | `onFinishScoring` | `ScoringScreen`               | "See Results" button                          |
