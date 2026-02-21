# Screen Props Reference

Use these exact prop signatures when scaffolding screens used by `src/pages/Index.tsx`.

## SetupScreen

```ts
interface SetupScreenProps {
  onStart: (playerNames: string[], genrePackId: string) => void;
}
```

## DraftScreen

```ts
import { Player } from '@/types/gameTypes';

interface DraftScreenProps {
  players: Player[];
  onReroll: (playerId: string, type: 'character' | 'agenda') => void;
  onStartGame: () => void;
}
```

## GameplayScreen

```ts
import { GameState } from '@/types/gameTypes';

interface GameplayScreenProps {
  gameState: GameState;
  onPlayCard: (
    playerId: string,
    cardId: string,
    targetFactId?: string,
    narrationText?: string,
    chosenEffect?: string,
  ) => void;
  onAdjustMeter: (meter: 'tension' | 'coherence', delta: number) => void;
  onNextScene: () => void;
  onReset: () => void;
  onRetcon: () => void;
}
```

## ScoringScreen

```ts
import { GameState } from '@/types/gameTypes';

interface ScoringScreenProps {
  gameState: GameState;
  onMarkTheme: (logEntryId: string, matched: boolean) => void;
  onFinishScoring: () => void;
}
```

## EndScreen

```ts
import { GameState } from '@/types/gameTypes';

interface EndScreenProps {
  gameState: GameState;
  onPlayAgain: () => void;
}
```
