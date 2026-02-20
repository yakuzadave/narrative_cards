---
description: "Turn a bug report into a verified fix (repro → root cause → patch → lint/build → smoke)."
name: "Bug Report → Fix"
argument-hint: "Paste repro steps + expected vs actual + screenshots/logs"
agent: "Narrative Cards Playtest Fixer"
---

You are fixing a **specific bug** in Narrative Cards.

### Input you should extract
- Phase/screen (setup, draft, play, scene-end, scoring, end)
- Genre + player count
- Exact steps to reproduce
- Expected vs actual behavior
- Any console errors

### Process
1) Reproduce the bug.
2) Identify the owner:
   - Phase wiring: `src/pages/Index.tsx`
   - Rules/state: `src/hooks/useGameState.ts`
   - UI: `src/components/screens/*`, `src/components/game/*`
   - UI primitives: `src/components/ui/*`
3) Implement the smallest fix that addresses the root cause.
4) Verify:
   - `npm run lint` (no errors)
   - `npm run build`
   - Re-run the exact repro steps

### Output
Return:
- Repro steps
- Root cause (file + symbol)
- Fix (files changed)
- Verification results
- Any follow-up improvements (optional)
