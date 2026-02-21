# Scoring Reference

## Points Sources

| Source                 | Who earns            | Amount        | Phase                |
| ---------------------- | -------------------- | ------------- | -------------------- |
| Resolve a Fact         | Resolver             | +2 pts        | `play` / `scene-end` |
| Create a resolved Fact | Creator (≠ resolver) | +1 pt         | `play` / `scene-end` |
| Theme agenda match     | Any player           | +1–3 pts each | `scoring`            |

## Scoring Phase Flow

1. `finishScoring()` transitions: `play` → `scoring`
2. The `ScoringScreen` displays the theme agenda for each player
3. Each player manually marks how many of their narrative moments matched their agenda (0–3)
4. `markThemeMatch(playerId, count)` stores the bonus in `player.themeBonus`
5. `finishScoring()` transitions: `scoring` → `end`

**Hard rule:** theme bonuses are **never auto-awarded** — always require explicit player confirmation.

## Theme Bonus Cap
Maximum **3 bonus points** per player from theme agendas, regardless of how many scenes matched.

```typescript
themeBonus: Math.min(3, Math.max(0, bonusCount))
```

## Final Score Calculation
```typescript
player.totalScore = player.points + player.themeBonus
```

Compute this in the `end` phase display — `points` tracks in-game Fact resolution bonuses, `themeBonus` is added in scoring.

## Tiebreaker
No tiebreaker rule is mandated — the game is cooperative/collaborative. Present joint winners if scores are equal.

## `EndScreen` Data
The `EndScreen` receives:
- `players[]` with `points`, `themeBonus`, computed `totalScore`
- `facts[]` for the full story recap (filter to `status: 'resolved'` for highlights)
- `log[]` for the full narrative log (chronological)
- Genre pack name (derive from `gameState.genrePackId` via `getGenrePack`)
