# Fact Lifecycle Reference

## States
```
open  →  resolved
  ↑
(complications added, callbacks incremented — state stays 'open')
```

## Creating a Fact
Triggered by:
- Playing an **element** card → `status: 'open'`, `isSecret: card.subtype === 'secret'`, `revealed: !isSecret`
- Playing an **Introduce** move card → `status: 'open'`, `isSecret: false`

Required fields on creation:
```typescript
{
  id: crypto.randomUUID(),
  text: string,           // player-authored narrative text
  creatorId: string,      // player.id who played the card
  creatorName: string,    // player.name (for display)
  status: 'open',
  isSecret: boolean,      // true only for element cards with subtype 'secret'
  revealed: boolean,      // !isSecret on creation; set true after Reveal move
  complications: [],      // string[] added by Complicate move
  callbacks: 0,           // incremented by Callback move
  sceneCreated: number,   // current sceneCount at time of creation
}
```

## Complicating a Fact (Complicate move)
```typescript
facts: prev.facts.map(f =>
  f.id === targetFactId
    ? { ...f, complications: [...f.complications, complicationText] }
    : f
)
```
- Tension +1 (from the card effect)
- `status` stays `'open'`

## Referencing a Fact (Callback move)
```typescript
facts: prev.facts.map(f =>
  f.id === targetFactId
    ? { ...f, callbacks: f.callbacks + 1 }
    : f
)
```
- No status change

## Revealing a Fact (Reveal move)
```typescript
facts: prev.facts.map(f =>
  f.id === targetFactId && f.isSecret
    ? { ...f, revealed: true }
    : f
)
```
- Only applies to `isSecret: true` facts
- Once `revealed: true`, the fact text becomes visible to all players

## Resolving a Fact (Resolve move)
Cost: **2 Tension** (the player must have ≥ 2 Tension)

```typescript
// Guard check
if (prev.tension < 2) return prev; // cannot resolve

// State update
facts: prev.facts.map(f =>
  f.id === targetFactId
    ? { ...f, status: 'resolved', resolverId: playerId }
    : f
),
tension: prev.tension - 2,
players: prev.players.map(p => {
  if (p.id === targetFact.creatorId)  return { ...p, points: p.points + 1 };  // creator bonus
  if (p.id === playerId)              return { ...p, points: p.points + 2 };  // resolver bonus
  return p;
}),
```

Points summary:
| Role                 | Points earned |
| -------------------- | ------------- |
| Resolver             | +2            |
| Creator (≠ resolver) | +1            |

## Scene 9 — Resolve Required
Before allowing `nextScene()` when `sceneCount === 9`:
- At least one `Resolve` move must have been played this scene (check `currentScene.cardsPlayed` or `log`)
- Store as `needsResolution: boolean` in `GameState` — screen reads it from state, doesn't recompute independently
