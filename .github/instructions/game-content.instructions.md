---
description: "Use when creating or editing game content: characters, theme agendas, card definitions, scene prompts, or genre packs. Covers the structure of src/data/gameContent.ts, which must be created before the app can run."
applyTo: "src/data/**"
---

# Game Content Guidelines

## Source of Truth
All genre content lives in `src/data/gameContent.ts`.

## Required Exports

```typescript
// Must export these from src/data/gameContent.ts
export interface GenrePack { ... }
export const GENRE_PACKS: GenrePack[]
export function getGenrePack(id: string): GenrePack | undefined
```

## GenrePack Structure

```typescript
interface GenrePack {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  characters: Character[];       // Recommended 6 for rerolls
  themeAgendas: ThemeAgenda[];   // Recommended 6 for rerolls
  gameCards: GameCard[];         // Deck is doubled on setup (instances must get unique ids)
  scenePrompts: ScenePrompt[];   // Provide >= 3 per act for variety
}
```

## Character Structure
Characters are drafted in the `draft` phase. They must include a narrative need/flaw and a few traits.

```typescript
const noirCharacters: Character[] = [
  {
    id: 'noir-char-1',
    name: 'Vincent Malone',
    need: 'To find redemption for a past mistake',
    flaw: 'Cannot let go of old grudges',
    traits: ['Former detective', 'Scarred hands', "Knows the city's secrets"],
  },
  // ...
];
```

## ThemeAgenda Structure
Agendas define what kinds of narrative moments earn the player bonus points. The UI displays keywords to help players judge matches.

```typescript
const noirThemeAgendas: ThemeAgenda[] = [
  {
    id: 'noir-theme-1',
    name: 'Shadows of the Past',
    description: 'Earn points when the story explores haunting memories or buried secrets.',
    keywords: ['past', 'memory', 'secret', 'buried'],
  },
  // ...
];
```
Up to **3 bonus points** per player awarded manually in the scoring phase.

## Card Definitions

### Move Cards
Move cards are dispatched by `card.name` in the engine. Use the canonical names:

`Introduce`, `Complicate`, `Reveal`, `Callback`, `Resolve`, `Confront`

Example:

```typescript
{
  id: 'noir-move-2',
  type: 'move',
  name: 'Complicate',
  description: 'Make things worse',
  effect: '+1 Tension. Add a complication to an existing Fact.',
  keywords: ['complicate', 'worse', 'twist'],
}
```

### Element Cards
Element cards introduce narrative facts. Secret elements use `subtype: "secret"`:

```typescript
{ id: "element-1", type: "element", subtype: "secret", name: "Hidden Ledger",
  description: "A secret fact — concealed until Revealed.", effect: "" }
```

### Event Cards
Event cards use the `effect` string to encode meter deltas. The parser uses substring checks, so include literal tokens like `+2 Tension` or `-1 Coherence`.

#### Choice effects (supported)
To create a player choice, encode the effect like:

`Choose: +1 Tension OR +1 Coherence. <optional flavor sentence>`

Rules:
- Use literal `Choose:` and uppercase ` OR ` between options.
- Each option should be a parseable meter token (e.g., `+1 Tension`, `+1 Coherence`, `-1 Coherence`).
- The UI prompts the player to select one option; the engine applies only the selected option.

```typescript
{ id: "event-1", type: "event", name: "Rain-Slicked Streets",
  description: "The city feels heavier tonight.",
  effect: "+1 Tension -1 Coherence" }
```

## Deck Construction
The deck is doubled on game setup. Design card counts for a **single copy** of the deck; the engine handles doubling.

**Hard rule:** when doubling, each *instance* must get a unique `id` (definition ids repeat).

Aim for roughly:
- 6–8 move cards (covering all 6 subtypes)
- 4–6 element cards (mix of open and secret)
- 4–6 event cards

## Scene Prompts
Prompts are stored as `ScenePrompt[]` with `act` and `mood`. Provide **at least 3 prompts per act** (9 total minimum) for variety.

## Genre Extensibility
`GENRE_PACKS` is an array; `getGenrePack(id)` returns the matching pack.

Always support the default `"noir"` pack. If the selected id is unknown, prefer falling back to `noir` rather than crashing.

```typescript
export const GENRE_PACKS: GenrePack[] = [
  noirPack,
  // westernPack, gothicPack, scifiPack...
];

export function getGenrePack(id: string): GenrePack | undefined {
  return GENRE_PACKS.find((p) => p.id === id);
}
```
