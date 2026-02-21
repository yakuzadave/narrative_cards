---
description: "Scaffold a complete new genre pack with characters, theme agendas, card definitions, and scene prompts. Validates balance, effect tokens, and registers the pack in GENRE_PACKS."
name: "Add Genre Pack"
argument-hint: "Genre name + theme (e.g., 'Gothic Horror', 'Space Western')"
agent: "agent"
---

Add a new genre pack to `src/data/gameContent.ts`. Follow the [add-genre-pack skill](../../.github/skills/add-genre-pack/SKILL.md) and [game-content.instructions.md](../../.github/instructions/game-content.instructions.md).

## Input

Identify or ask:

- **Genre name** — e.g. `Gothic Horror`
- **Pack id** — kebab-case, e.g. `gothic`
- **Theme/tone** — a short description of the narrative feel and key motifs

## Scaffold Checklist

### Characters (6 minimum)

Each character needs: `id`, `name`, `need` (narrative goal), `flaw`, `traits[]` (3–4 short trait strings).

Traits should be evocative, not mechanical (e.g., `"Knows where the bodies are buried"`, not `"Strength +2"`).

### Theme Agendas (6 minimum)

Each agenda: `id`, `name`, `description` (what kind of scenes score), `keywords[]`.
Awards up to **3 bonus pts** per player in scoring — keep criteria narrative, not mechanical.

### Cards

Target counts for **one copy** of the deck (engine doubles it):

- **6–8 move cards** — must cover all 6 canonical names: `Introduce`, `Complicate`, `Reveal`, `Callback`, `Resolve`, `Confront`
- **4–6 element cards** — at least 2 open, at least 1 `subtype: "secret"`
- **4–6 event cards** — use parseable effect tokens

**Effect token rules:**

- Tension changes: `+N Tension` or `-N Tension`
- Coherence changes: `+N Coherence` or `-N Coherence`
- Multiple in one effect: `+1 Tension -1 Coherence`
- Choice: `Choose: <option> OR <option>.` where each option is a parseable token

**Card IDs**: unique within the pack definitions (e.g., `gothic-move-1`, `gothic-event-3`). The engine adds instance suffixes when doubling.

### Scene Prompts (9 minimum — 3 per act)

Each prompt: `id`, `act` (1, 2, or 3), `mood` (single adjective/phrase), `text` (evocative 1–2 sentence prompt).

Act 1 → inciting, atmospheric; Act 2 → complications, raising stakes; Act 3 → confrontation, resolution.

## Register the Pack

Add the new pack constant and append to `GENRE_PACKS`:

```typescript
export const GENRE_PACKS: GenrePack[] = [
  noirPack,
  newPack, // ← add here
];
```

## Validate

Run:

```bash
npm test -- --reporter=verbose
npm run build
```

Content tests in `src/data/gameContent.test.ts` must pass for the new pack.
If they don't, add pack-specific assertions that cover the failed checks.

## Output

Report:

- Pack id and name
- Counts: characters, agendas, cards (moves / elements / events), prompts per act
- Any balance warnings or effect tokens that needed adjustment
- Test and build results
