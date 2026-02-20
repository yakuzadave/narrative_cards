# Screen Props Reference

Exact prop signatures as used in `src/pages/Index.tsx`. Do not modify these — they are already wired to `useGameState` actions.

## SetupScreen
```typescript
interface SetupScreenProps {
  onStart: (names: string[], genre: string) => void;
}
```
**Purpose**: Collect player names (2–4), select genre, then call `onStart`.
**Transition**: `setup` → `draft`

---

## DraftScreen
```typescript
interface DraftScreenProps {
  players: Player[];
  onReroll: (playerId: string, type: 'character' | 'agenda') => void;
  onStartGame: () => void;
}
```
**Purpose**: Show each player their assigned `Character` and `ThemeAgenda`. Allow one free reroll per player (`player.hasRerolled` tracks this). Confirm to start.
**Transition**: `draft` → `play`

---

## GameplayScreen
```typescript
interface GameplayScreenProps {
  gameState: GameState;
  onPlayCard: (
    playerId: string,
    cardId: string,
    targetFactId?: string,
    narrationText?: string
  ) => void;
  onAdjustMeter: (meter: 'tension' | 'coherence', delta: number) => void;
  onNextScene: () => void;
  onReset: () => void;
}
```
**Purpose**: Main gameplay UI. Shows current scene, player hands, facts board, meters. Active during `play` and `scene-end` phases.
- In `play` phase: show active player's hand, allow card play
- In `scene-end` phase: show summary, allow proceeding to next scene or scoring
**Transition**: `play` → `scene-end` (auto, after all players played) → `play` (next scene) or `scoring` (after scene 9)

---

## ScoringScreen
```typescript
interface ScoringScreenProps {
  gameState: GameState;
  onMarkTheme: (logEntryId: string, matched: boolean) => void;
  onFinishScoring: () => void;
}
```
**Purpose**: Each player reviews their `log` entries and marks which match their `ThemeAgenda` (up to 3 bonus points). Call `onFinishScoring` when done.
**Transition**: `scoring` → `end`

---

## EndScreen
```typescript
interface EndScreenProps {
  gameState: GameState;
  onPlayAgain: () => void;
}
```
**Purpose**: Show final scores sorted by `player.points`, celebrate winner, allow restarting.
**Transition**: `end` → `setup` (via `onPlayAgain`)
