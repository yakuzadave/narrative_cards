---
description: "Wire a new or existing hook action end-to-end: useGameState → Index.tsx → screen props → UI trigger. Includes unit test stub. Use when adding a new game mechanic, button, or modal."
name: "Wire Feature"
argument-hint: "Hook action name (e.g., addFact) and what it should do"
agent: "agent"
---

Wire a feature in Narrative Cards following the three-layer rule from [feature-wiring.instructions.md](../instructions/feature-wiring.instructions.md).

## Input

Identify from the user's request (or ask):

- **Action name** — the hook function name (e.g., `addFact`, `resolveScene`)
- **What it does** — game rule / mechanic the action implements
- **Which screen(s)** — which phase/screen exposes the UI trigger

## Layer 1 — Hook (`src/hooks/useGameState.ts`)

1. Read the hook's current return object to confirm the action exists (or plan to add it).
2. If adding: implement as a `useCallback`, use immutable spread updates, cap meters at 0–10.
3. Confirm the action is included in the `return {}` at the bottom of the hook.

```typescript
// Template
const myAction = useCallback((params) => {
  setGameState((prev) => ({
    ...prev,
    // ... immutable update
  }));
}, []);
// return { ..., myAction }
```

## Layer 2 — Router (`src/pages/Index.tsx`)

1. Destructure the action from `useGameState()`.
2. Pass it as a prop to all relevant phase `case` blocks.
3. **Important**: if the screen is `GameplayScreen`, add to **both** `'play'` and `'scene-end'` cases.

## Layer 3 — UI

1. Add the prop to the screen's `<Component>Props` interface.
2. Implement a visible trigger (button, menu item, or model confirm button).
3. If a new modal is needed: create it in `src/components/game/`, import it in the screen, render it conditionally.

## Update the Action × UI Map

After wiring, update the **Current Action × UI Map** table in [feature-wiring.instructions.md](../instructions/feature-wiring.instructions.md).

## Write the Unit Test

Add a test in `src/hooks/useGameState.test.ts`:

```typescript
describe("myAction", () => {
  it("does the expected thing", () => {
    const result = startPlay();
    act(() => result.current.myAction(/* args */));
    expect(result.current.gameState.someField).toBe(expectedValue);
  });
});
```

Follow [testing.instructions.md](../instructions/testing.instructions.md) — use `renderHook + act`, assert on `gameState` fields.

## Verify

Run in order:

```bash
npm run lint
npm run build
npm test
```

All three must pass with zero new errors before this is considered done.

## Output

Report:

- Files changed (layer by layer)
- Props added to interface
- Test added (describe + it names)
- Verification results
