---
description: "Add or edit a GameCard in a genre pack (move/element/event), keeping effect parsing and keywords consistent."
name: "Add/Edit Card"
argument-hint: "Genre id + card type + what it should do (e.g., noir event that +1 tension -1 coherence)"
agent: "agent"
---

Add or edit a **single card** in `src/data/gameContent.ts`.

### Inputs
Ask for (or infer from user input):
- genre pack id (`noir`, `scifi`, `gothic`, `western`)
- card type: `move` | `element` | `event`
- intended narrative + mechanical impact

### Rules to follow
- **Move cards**: mechanics are dispatched by `card.name` (canonical names: `Introduce`, `Complicate`, `Reveal`, `Callback`, `Resolve`, `Confront`).
- **Event cards**: meter deltas are parsed via substring checks; include literal tokens like `+2 Tension`, `+1 Coherence`, `-1 Coherence`.
- **Choice events**: use `Choose: <opt> OR <opt>. <flavor>` where each option is parseable (e.g., `+1 Tension`).
- Include `keywords: string[]` to help players.

### Deliverable
- Patch `src/data/gameContent.ts` with the new/updated card.
- Ensure the card id is unique **within the pack’s definitions** (the engine will create unique instance ids when dealing/doubling).
- Run:
  - `node .github/skills/choice-effects/scripts/check-choose-effects.cjs` (only if you modified/added Choose effects)
  - `npm run build`

### Output
Summarize:
- What you added/changed
- Where the card appears in the pack
- Any gameplay implications (meters/facts/scoring)
