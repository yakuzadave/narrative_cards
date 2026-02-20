# Narrative Cards — Code Reference

## Summary
Narrative Cards is a **pass-and-play collaborative storytelling card game** built with **React + TypeScript + Vite**. The runtime is entirely client-side; all game rules and state transitions live in a single hook (`useGameState`) and are persisted to `localStorage` under the key `noir-narrative-game`.

The UI is phase-based: the app renders one screen per `gameState.phase` (`setup → draft → play/scene-end → scoring → end`). Game content (genre packs, cards, prompts) lives in `src/data/gameContent.ts`.

## Table of contents
- [Architecture overview](#architecture-overview)
- [App diagram](#app-diagram)
- [Key domain model](#key-domain-model)
- [UI flow (phases)](#ui-flow-phases)
- [Core game processes](#core-game-processes)
- [File-by-file guide](#file-by-file-guide)
- [Project integration & configuration](#project-integration--configuration)
- [Extension points & gotchas](#extension-points--gotchas)

---

## Architecture overview

### Component diagram
```mermaid
graph TD
  subgraph Browser["Browser (React)"]
    Main["src/main.tsx"]
    App["src/App.tsx"]
    Router["react-router-dom Routes"]
    Index["src/pages/Index.tsx (phase router)"]
    Hook["src/hooks/useGameState.ts"]
    Types["src/types/gameTypes.ts"]
    Content["src/data/gameContent.ts"]
    Screens["src/components/screens/*"]
    GameUI["src/components/game/*"]
    UI["src/components/ui/* (shadcn/Radix)"]
  end

  Main --> App --> Router --> Index
  Index --> Hook
  Hook --> Types
  Hook --> Content
  Index --> Screens
  Screens --> GameUI
  Screens --> UI
  GameUI --> UI
```

## App diagram

- See `docs/diagrams/app-diagram.md` for the expanded app diagram including providers, routing, explicit phase state machine, and a play-card transaction zoom-in.

### What runs where
- **Rules / state machine**: `src/hooks/useGameState.ts`
- **Domain types**: `src/types/gameTypes.ts`
- **Content catalog**: `src/data/gameContent.ts` (genre packs)
- **Phase screens**: `src/components/screens/*`
- **Reusable game widgets** (hand, facts, meters, modals): `src/components/game/*`

---

## Key domain model

### Core entities
- **GameState** (single source of truth)
- **Player** (character, theme agenda, hand, points)
- **Fact** (open/resolved, secret/revealed, complications/callbacks)
- **LogEntry** (scene narration + scoring checkbox)
- **Scene** (act + prompt + spotlight + completion)

### Entity diagram
```mermaid
classDiagram
  class GameState {
    phase: GamePhase
    sceneCount: number
    tension: number
    coherence: number
    needsResolution: boolean
    genrePackId: string
  }
  class Player {
    id: string
    name: string
    points: number
    hasRerolled: boolean
  }
  class Fact {
    id: string
    text: string
    status: open|resolved
    isSecret: boolean
    revealed: boolean
    callbacks: number
    sceneCreated: number
  }
  class LogEntry {
    id: string
    sceneNumber: number
    narration: string
    isCallback: boolean
    themeMatched: boolean
  }
  class Scene {
    number: number
    act: 1|2|3
    promptId: string
    spotlightPlayerId: string
    completed: boolean
  }
  class GameCard {
    id: string
    type: element|event|move
    subtype: secret?
    name: string
    effect: string
  }
  class Character
  class ThemeAgenda
  class GenrePack {
    id: string
    name: string
  }

  GameState "1" o-- "*" Player : players
  GameState "1" o-- "*" Fact : facts
  GameState "1" o-- "*" LogEntry : log
  GameState "1" o-- "0..1" Scene : currentScene
  Player "1" o-- "*" GameCard : hand
  Player "0..1" --> "1" Character : character
  Player "0..1" --> "1" ThemeAgenda : themeAgenda
  LogEntry "*" --> "1" GameCard : cardPlayed
  GenrePack "1" o-- "*" Character
  GenrePack "1" o-- "*" ThemeAgenda
  GenrePack "1" o-- "*" GameCard
```

---

## UI flow (phases)

### Phase router
`src/pages/Index.tsx` is the phase router:
- `setup` → `SetupScreen` (choose genre + players)
- `draft` → `DraftScreen` (character/theme reveal + optional reroll)
- `play` / `scene-end` → `GameplayScreen` (main game loop)
- `scoring` → `ScoringScreen` (theme match selection)
- `end` → `EndScreen` (scoreboard + story recap)

### Phase state machine
```mermaid
stateDiagram-v2
  [*] --> setup
  setup --> draft: setupPlayers(names, genre)
  draft --> play: startGame()

  state "scene-end" as scene_end

  play --> scene_end: all players played
  scene_end --> play: nextScene() [sceneCount < 9]
  scene_end --> scoring: nextScene() [sceneCount >= 9]
  scoring --> end: finishScoring()
  end --> setup: resetGame()
```

**Important nuance:** the code tracks a `needsResolution` boolean and the UI warns if scene 9 has no `Resolve` play; the current enforcement is UI-side (button is disabled in `GameplayScreen` when unresolved).

---

## Core game processes

### Start game (setup → draft)
**Entry point:** `SetupScreen` calls `onStart(names, selectedGenre)` → `setupPlayers(names, genrePackId)`.

What `setupPlayers` does:
- Loads the selected pack via `getGenrePack(genrePackId)`.
- Shuffles characters, agendas, and deck.
- Doubles the deck (`[...pack.gameCards, ...pack.gameCards]`), then shuffles.
- Deals **5 cards** to each player.
- Sets `phase: 'draft'` and persists.

### Draft reroll rules
`rerollCharacterOrAgenda(playerId, type)`:
- Allows each player to reroll **once total** (`hasRerolled`).
- Rerolls either **character** or **agenda**, avoiding duplicates if possible.

### Start scene 1 (draft → play)
`startGame()`:
- Picks a random **Act 1** prompt.
- Creates `currentScene` with:
  - `act`, `promptId`, `promptText`
  - `spotlightPlayerId` = first player
- Initializes `playersPlayedThisScene` and `usedPrompts`.

### Playing a card (the main loop)

#### Sequence diagram
```mermaid
sequenceDiagram
  participant U as User
  participant GS as GameplayScreen
  participant H as useGameState
  participant LS as localStorage

  U->>GS: Click card + choose target/narration
  GS->>H: onPlayCard(playerId, cardId, targetFactId?, narrationText?)
  H->>H: validate player + card in hand
  H->>H: apply card rules (facts/meters/points/log)
  H->>H: draw replacement card (if drawDeck not empty)
  H->>H: compute phase ('play' or 'scene-end')
  H-->>GS: setGameState(updated)
  H->>LS: persist JSON(STORAGE_KEY) via useEffect
  GS-->>U: UI re-renders (hand/facts/log/meters)
```

#### Rules implemented in `playCard`
Card types are read from `GameCard.type`:
- `move`
  - Interpreted by `card.name` (e.g., `Introduce`, `Complicate`, `Resolve`)
  - Updates tension/coherence, facts, points, and/or secrecy
- `element`
  - Creates a new `Fact` (secret if `subtype === 'secret'`)
- `event`
  - Parses `card.effect` by string matching (`+2 Tension`, `+1 Coherence`, `-1 Coherence`, …)

**Meters:** `tension` and `coherence` are stored directly on `GameState` and are capped 0–10.

**End of scene:** when `playersPlayedThisScene.length >= players.length`, phase switches to `scene-end`.

### Next scene
`nextScene()`:
- Increments `sceneCount` and selects a prompt for the next act, avoiding repeats where possible.
- Rotates `spotlightPlayerId`.
- Resets `playersPlayedThisScene`.
- If scene count exceeds 9, moves to `scoring`.

### Scoring
`ScoringScreen` lets each player:
- review their own `LogEntry[]`
- mark up to **3** entries as matching their `ThemeAgenda`

`finishScoring()` awards each player `min(3, matches)` bonus points and sets `phase: 'end'`.

---

## File-by-file guide

### Entry points
- `src/main.tsx` — React root; imports `src/index.css`
- `src/App.tsx` — app providers:
  - React Query (`QueryClientProvider`)
  - Tooltip provider
  - Toast systems (`toaster` + `sonner`)
  - React Router routes (`/` + catch-all)

### Game state
- `src/hooks/useGameState.ts`
  - Contains all mutation actions returned to the UI
  - Persists on every change via `useEffect`
  - Storage key: `noir-narrative-game`

### Domain types
- `src/types/gameTypes.ts`
  - `GameState`, `Player`, `Fact`, `Scene`, `LogEntry`
  - `INITIAL_GAME_STATE`

### Content system
- `src/data/gameContent.ts`
  - `GENRE_PACKS`: array of genre packs currently including `noir`, `scifi`, `gothic`, `western`
  - `getGenrePack(id)` returns the pack
  - Defines `GameCard`, `Character`, `ThemeAgenda`, `ScenePrompt`

### Screens
- `src/components/screens/SetupScreen.tsx`
  - Select genre from `GENRE_PACKS`
  - Choose 2–4 players and names
- `src/components/screens/DraftScreen.tsx`
  - Reveal character + theme agenda
  - Allow one reroll
  - Preview starting hand
- `src/components/screens/GameplayScreen.tsx`
  - Main loop: player hands + facts + log
  - Controls: rules modal, reset
  - Scene-end panel + final-scene resolution warning
- `src/components/screens/ScoringScreen.tsx`
  - Player-by-player theme matching UI (up to 3)
- `src/components/screens/EndScreen.tsx`
  - Scoreboard
  - Full story playback by act/scene
  - Facts summary

### Game widgets
Located in `src/components/game/*`:
- `PlayerHand` — shows a player’s cards and status (spotlight/current/played)
- `GameCard` — card rendering (compact/full)
- `PlayCardModal` — captures target fact + narration text
- `FactsList` — open/resolved facts list
- `SceneLog` — per-scene narration list
- `Meter` — tension/coherence with adjust buttons
- `RulesModal`, `ContradictionModal` — helper modals for gameplay clarity

---

## Project integration & configuration

### Build & dev commands
- `npm run dev` — starts Vite on **http://localhost:8080/**
- `npm run build` — production build
- `npm run lint` — ESLint

### Vite config highlights
- Port: `8080`
- Alias: `@` → `src/`

### shadcn/ui configuration
`components.json` points shadcn to:
- Tailwind config: `tailwind.config.ts`
- Tailwind CSS entry: `src/index.css`
- Aliases: `@/components`, `@/components/ui`, `@/lib/utils`, …

---

## Extension points & gotchas

### 1) Move/event rule parsing
- Moves are keyed off `card.name` values like `Introduce`, `Resolve`, etc.
- Event meter changes are parsed by `string.includes(...)` checks.

If you add new cards, ensure their `name`/`effect` strings are compatible with these rules (or update the parser to be data-driven).

### 2) “Choose” effects
Several cards have text like `Choose: +1 Tension OR +1 Coherence`.

Current code **does** implement a choice prompt in `PlayCardModal` and passes the selected option into `playCard(..., chosenEffect)`. The event parser applies meter changes based on the chosen option.

### 3) Resolution requirement (scene 9)
The hook tracks `needsResolution`, and the UI blocks scene-end progression if the final scene has no `Resolve`. If you want hard enforcement, also prevent `nextScene()` from advancing when `needsResolution` is true.

### 4) Persistence & migrations
State is stored as raw JSON in localStorage. If you evolve `GameState` shape, consider adding a migration layer when hydrating saved state.

### 5) ID generation
IDs use `Math.random()`; collisions are unlikely but possible. If you need stronger guarantees, swap to `crypto.randomUUID()` (where supported) or a small UUID library.
