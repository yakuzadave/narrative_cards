---
description: "Run a full Setup→Draft→Play→Scene End→Scoring→End smoke test and report issues with repro + fixes."
name: "Playtest Smoke Test"
argument-hint: "Optional: genre + player count (e.g., scifi, 3 players)"
agent: "Narrative Cards Playtest Fixer"
---

Run a **full playtest smoke test** of Narrative Cards.

### Inputs
- If the user provided a genre/player count, use it.
- Otherwise default to **Sci‑Fi Conspiracy** and **3 players**.

### Steps (do these in order)
1) Ensure dev server is running (localhost:8080). If not, start it.
2) Clear persisted state by removing localStorage key `noir-narrative-game`.
3) Setup
   - Choose genre
   - Enter 2–4 player names
   - Start Game
4) Draft
   - Verify character + theme agenda present
   - Use reroll once for one player
   - Start the story
5) Gameplay (scene 1)
   - Have each player play **one** card
   - Include at least one: Element, Event, Move (if possible)
   - If an Event has `Choose:` effect, confirm the modal requires a selection and applies the chosen meter delta
6) Scene end
   - Confirm the scene completes and `Next Scene` advances
7) Fast-forward to scene 9 (if feasible without heavy clicking)
   - Validate the “Resolve required” behavior
8) Scoring
   - Mark up to 3 theme matches for at least one player
   - Finish scoring
9) End
   - Verify scoreboard and story recap render
   - Use Play Again / Reset

### What to report
- A concise checklist of which steps passed/failed
- Any console **errors** (ignore known warnings unless they block gameplay)
- For each failure: repro steps + root cause + files changed + verification (`npm run lint`, `npm run build`)

### Constraints
- Keep fixes minimal and localized.
- Do not introduce new state managers.
- Preserve the hard rule: doubled decks must have **unique card instance IDs**.
