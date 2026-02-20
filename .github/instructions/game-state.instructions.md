---
description: "Use when adding game logic, new card effects, phase transitions, or modifying game state. Covers immutable state mutation patterns, the useGameState hook, meter capping, fact lifecycle, and scene progression rules."
applyTo: "src/hooks/**"
---

# Game State Guidelines

## Core Rule
All state mutations live in `src/hooks/useGameState.ts`. **Never** mutate state directly or create parallel state slices.

## Immutable Update Pattern
Always spread at every level being changed:

```typescript
// Correct
setGameState(prev => ({
  ...prev,
  tension: Math.min(10, Math.max(0, prev.tension + 2)),
}));

// Wrong — direct mutation
// eslint-disable-next-line @typescript-eslint/no-unused-expressions
gameState.tension += 2;
```

## Meters (Tension & Coherence)
Both meters are capped at 0–10. Always use `Math.min` / `Math.max`:

```typescript
tension: Math.min(10, Math.max(0, prev.meters.tension + delta))
```

Event cards parse delta values from their `effect` string via substring checks (e.g., `"+2 Tension"`, `"-1 Coherence"`).

**Choice effects:** Some event cards include text like `"Choose: +1 Tension OR +1 Coherence"`.

Implementation rule:
- The UI must prompt the player to select an option.
- The selected option is passed into `playCard(..., chosenEffect)`.
- The engine parses meter changes from `chosenEffect` (not the whole `effect` string).

## Facts Lifecycle
1. **Created** by `element` cards or `Introduce` move — `status: 'open'`
2. **Complicated** by `Complicate` move — string appended to `fact.complications[]`
3. **Referenced** by `Callback` move — `fact.callbacks` incremented
4. **Resolved** by spending 2 Tension — `status: 'resolved'`; resolver earns **2 pts**, creator earns **1 pt**
5. **Secret elements** — `isSecret: true`, `revealed: false` until a `Reveal` move is played

Never resolve a fact without checking the resolver can spend 2 Tension first.

## Card Rule Dispatch

### Card type
Rules are primarily dispatched by `card.type`:
- `element` → creates a new `Fact` (secret if `card.subtype === 'secret'`)
- `event` → meters (and sometimes facts) updated based on parsing `card.effect`
- `move` → rules dispatched by `card.name`

### Move names are semantic
`move` cards are dispatched by **exact** `card.name` values like `Introduce`, `Complicate`, `Reveal`, `Callback`, `Resolve`, `Confront`. If you add moves, update the move-dispatch logic.

## Scene Progression
- 9 scenes across 3 Acts: scenes 1–3 (Act 1), 4–6 (Act 2), 7–9 (Act 3)
- Spotlight player rotates each scene — advance the index, not a name
- A scene completes when **all** players have played a card
- Scene 9 requires a `Resolve` card; validate before allowing scene completion

## Phase Transitions
Valid transitions only:
```
setup → draft → play → scene-end → play (if scene < 9)
                                 → scoring (if scene === 9)
scoring → end
```
No backward phase transitions except `play ↔ scene-end` for review.

## Scoring
- Fact resolution points tracked per player in `player.points`
- Theme agenda bonus (up to 3 pts/player) awarded in the `scoring` phase — manual log selection
- Never auto-award theme agenda points; require explicit player confirmation

## Deck Exhaustion
When the draw deck runs out, shuffle the discard pile into a new draw deck rather than silently failing to draw:

```typescript
if (prev.drawDeck.length > 0) {
  updatedPlayer.hand.push(prev.drawDeck[0]);
  nextDeck = prev.drawDeck.slice(1);
  nextDiscard = [...prev.discardPile, card];
} else if (prev.discardPile.length > 0) {
  const reshuffled = shuffleArray([...prev.discardPile]);
  updatedPlayer.hand.push(reshuffled[0]);
  nextDeck = reshuffled.slice(1);
  nextDiscard = [card];  // played card starts the new discard
} else {
  nextDeck = [];  // deck truly empty — hand stays short
}
```

Never silently skip the draw (`if (drawDeck.length > 0) draw()` with no else). Players should always maintain a full hand when possible.

## Scene State Consistency
The `Scene` object has two responsibilities — display info (prompt, act, spotlight) **and** a record of what happened (`cardsPlayed`). Both must be kept in sync:

- Every `playCard` call must append `{ playerId, cardId }` to `currentScene.cardsPlayed`
- Use a nested spread to update the scene immutably:

```typescript
currentScene: prev.currentScene ? {
  ...prev.currentScene,
  cardsPlayed: [...prev.currentScene.cardsPlayed, { playerId, cardId }]
} : null,
```

## Derived State — Read from State, Not UI
If the hook computes and stores a derived boolean (e.g. `needsResolution`), **screens must read it from `gameState`** — never recompute the same derivation independently in a component.

❌ Anti-pattern:
```typescript
// In GameplayScreen — duplicates hook logic
const hasResolve = gameState.log
  .filter(l => l.sceneNumber === gameState.sceneCount)
  .some(l => l.cardPlayed.name === 'Resolve');
```

✅ Correct:
```typescript
// Read the field the hook already computed
const needsResolution = gameState.needsResolution;
```

If you need a new derived value in the UI, add it to `GameState` and compute it in the hook.

## State Persistence
- Key: `'noir-narrative-game'`
- Serialize full `GameState` after every meaningful update
- On mount, hydrate from `localStorage`; if parsing fails, start fresh (don't crash)
- Add a `resetGame()` action that clears `localStorage` and resets to initial `setup` phase

## Deck Construction (Hard Rule)

### Unique card instance IDs
The deck is doubled during setup. **Card definition IDs are reused**, so when constructing the doubled deck, each *instance* must get a unique `id`.

Why:
- Prevent React key collisions in UI lists (hands, draft preview)
- Ensure deterministic in-hand lookups / discards

Implementation pattern:
- Clone each `GameCard` and suffix the id (e.g. `${definitionId}::a::<random>`)
- Never reuse raw `pack.gameCards` IDs directly when doubling
