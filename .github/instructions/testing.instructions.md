---
description: "Use when writing, debugging, or expanding tests. Covers Vitest + Testing Library setup, hook testing with renderHook/act, component smoke tests, wrapper helpers, aria-label query patterns, and localStorage mocking for game state."
applyTo: "src/**/*.test.ts, src/**/*.test.tsx, src/test/**"
---

# Testing Guidelines

## Test Locations

| File type               | Location                                  |
| ----------------------- | ----------------------------------------- |
| Hook logic              | `src/hooks/<name>.test.ts`                |
| Data/content validation | `src/data/<name>.test.ts`                 |
| Component smoke tests   | `src/components/game/components.test.tsx` |
| Test setup              | `src/test/setup.ts`                       |

All test files are co-located near the code they test. The setup file is referenced by `vite.config.ts` via `setupFiles`.

## Running Tests

```bash
npm test              # run once
npm run test:watch    # watch mode
npm run test:coverage # coverage report
```

## Hook Testing — `renderHook` + `act`

Test hook actions directly via `renderHook`. All state mutations must be wrapped in `act`.

```typescript
import { act, renderHook } from "@testing-library/react";
import { useGameState } from "@/hooks/useGameState";

const { result } = renderHook(() => useGameState());

// Call an action
act(() => result.current.setupPlayers(["Alice", "Bob"], "noir"));

// Assert on resulting state
expect(result.current.gameState.phase).toBe("draft");
```

### Helper pattern

Extract reusable setup into small helper functions at the top of the describe block:

```typescript
function startPlay(playerNames = ["Alice", "Bob"]) {
  const { result } = renderHook(() => useGameState());
  act(() => result.current.setupPlayers(playerNames, "noir"));
  act(() => result.current.startGame());
  return result;
}
```

This avoids repeated boilerplate and makes each `it` block easy to read.

### State assertions

Assert on `result.current.gameState` values — not on internal implementation details.

```typescript
// Good — assert on observable state
expect(result.current.gameState.tension).toBe(7);

// Bad — assert on internal call counts unrelated to game rules
expect(someInternalFn).toHaveBeenCalledTimes(2);
```

## Component Testing — Smoke Tests

Component tests in `components.test.tsx` verify that components render without crashing for their key prop combinations. Do not rely on component tests for game rule validation (that belongs in hook tests).

```typescript
import { render, screen } from '@testing-library/react';

it('renders card name', () => {
  render(<GameCard card={moveCard} />);
  expect(screen.getByText('Resolve')).toBeInTheDocument();
});
```

### Wrapping components that need context

`Tooltip`, `TooltipContent`, and other Radix components require a `TooltipProvider` ancestor. Define a `withTooltip` helper in the test file:

```typescript
import { TooltipProvider } from '@/components/ui/tooltip';

function withTooltip(ui: React.ReactElement) {
  return render(<TooltipProvider>{ui}</TooltipProvider>);
}

// Usage
withTooltip(<Meter label="Tension" value={5} max={10} type="tension" onAdjust={vi.fn()} tooltipText="" />);
```

Apply the same pattern for any other context providers a component requires (e.g., wrap dialogs in a Dialog root if they need it).

## Query Patterns — Accessibility-First

### Prefer aria-label over text for icon buttons

Buttons that render SVG icons (e.g., Lucide) do not have visible text. They use `aria-label` attributes. Always query them via their label:

```typescript
// ✅ Correct — uses aria-label
const plusBtn = screen.getByRole("button", { name: /increase tension/i });
const minusBtn = screen.getByRole("button", { name: /decrease tension/i });

// ❌ Wrong — text content doesn't exist for icon-only buttons
const plusBtn = screen.getByRole("button", { name: /\+/ });
const minusBtn = screen.getByRole("button", { name: /−|-/ });
```

The label format for `Meter` buttons is `"Increase <Label>"` / `"Decrease <Label>"` — case-insensitive regex is safest.

### Prefer semantic queries over `getByTestId`

In order of preference:

1. `getByRole` with `name` — most accessible
2. `getByLabelText` — for form inputs
3. `getByText` — for visible text content
4. `getAllByRole` — when multiple elements share a role
5. `getByTestId` — last resort, only if no semantic alternative exists

### Interaction

Use `.click()` directly for simple interaction tests. Use `userEvent` (from `@testing-library/user-event`) for complex sequences (typing, multi-step interactions).

## localStorage Mocking

`src/test/setup.ts` installs a lightweight `localStorage` stub before each test. The game hook reads/writes `'noir-narrative-game'`. After `resetGame()` the key is removed.

When asserting on `localStorage`, check the key's absence (for reset) rather than exact serialisation:

```typescript
// ✅ Correct
expect(localStorage.getItem("noir-narrative-game")).toBeNull();

// ❌ Fragile — breaks if state shape changes
expect(localStorage.getItem("noir-narrative-game")).toBe(
  '{"phase":"setup",...}',
);
```

## Content Validation Tests — `gameContent.test.ts`

Validates structural contracts on every genre pack. Add to this file when adding a new genre pack or new field to `GenrePack`.

Critical assertions to keep:

- Every pack has a non-empty `characters`, `themeAgendas`, `gameCards`, `scenePrompts` array
- Card `id` values are unique within a pack
- Move cards only use the canonical names: `Introduce`, `Complicate`, `Reveal`, `Callback`, `Resolve`, `Confront`
- At least 3 scene prompts per act

## Test Isolation

- Tests must not depend on execution order
- Clear `localStorage` before each test (handled in `setup.ts`)
- `vi.fn()` is automatically reset between tests via `clearMocks: true` in `vite.config.ts`
- Never share mutable state between `it` blocks

## When to Add Tests

| Change type     | Required tests                                          |
| --------------- | ------------------------------------------------------- |
| New hook action | Unit test in `useGameState.test.ts`                     |
| New genre pack  | Content validation in `gameContent.test.ts`             |
| New game widget | Smoke test in `components.test.tsx`                     |
| Bug fix         | Regression test that fails before the fix, passes after |
| Refactor        | No new tests needed if existing tests still pass        |
