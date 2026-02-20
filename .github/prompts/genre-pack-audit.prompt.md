---
description: "Audit genre pack content quality: prompts per act, move coverage, event effect token validity, and overall card balance."
name: "Genre Pack Audit"
argument-hint: "Optional: genre id (noir/scifi/gothic/western) or 'all'"
agent: "agent"
---

Audit genre packs in `src/data/gameContent.ts`.

### What to check
For each pack (or the requested one):
1) **Prompts**: at least 3 prompts per act (Acts 1–3)
2) **Move coverage**: pack includes at least one Move card with each canonical move name:
   - `Introduce`, `Complicate`, `Reveal`, `Callback`, `Resolve`, `Confront`
3) **Choose effects**: any `Choose:` event effects match the format and have parseable options
4) **Event token validity**: event `effect` strings use parseable tokens (e.g., `+1 Tension`, `-1 Coherence`)
5) **Balance quick check** (rough):
   - 6–10 moves
   - 4–8 elements (some secret)
   - 4–8 events

### Output
Return a report:
- Per pack: ✅/⚠️/❌ for each check
- Exact missing items (e.g., “Act 2 prompts: only 2”) and suggested fixes
- If anything is broken, propose a minimal patch plan (don’t implement unless asked)

### Optional verification
If you changed Choose effects, run:
- `node .github/skills/choice-effects/scripts/check-choose-effects.cjs`
