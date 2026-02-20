# Narrative Cards

A browser-based, **pass-and-play collaborative storytelling card game**. Players build a shared narrative across 9 scenes (3 Acts) using a hand of typed cards. Multiple genre packs are included — Noir Mystery, Sci-Fi Conspiracy, Gothic Horror, and Western Outlaw.

No server required. Everything runs in the browser; game state is persisted to `localStorage`.

---

## Quick start

Requires [Node.js 18+](https://nodejs.org/).

```sh
git clone https://github.com/yakuzadave/narrative_cards.git
cd narrative_cards
npm install
npm run dev        # http://localhost:8080
```

Other commands:

```sh
npm run build      # Production build → dist/
npm run lint       # ESLint
npx tsc -p tsconfig.app.json --noEmit   # Type-check only
```

---

## How to play

1. **Setup** — choose a genre pack and enter player names (2–4 players).
2. **Draft** — review your character, theme agenda, and starting hand. Each player gets one free re-roll.
3. **Play** — on your turn, play a card from your hand and narrate what happens. Cards create and manipulate *Facts* — the story's established truths. Two meters track the narrative:
   - **Tension** (0–10) — story intensity; spent to Resolve facts
   - **Coherence** (0–10) — story consistency; lost when you contradict facts
4. **Scene End** — once every player has played, the scene closes and a new prompt begins.
5. **Scoring** — after 9 scenes each player marks up to 3 log entries that match their secret Theme Agenda for bonus points.
6. **End** — leaderboard, full story replay, and facts summary.

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 18.3 + TypeScript 5.8 |
| Build | Vite 5 (`@vitejs/plugin-react-swc`) |
| Styling | Tailwind CSS 3.4 + CSS custom properties |
| Components | shadcn/ui (Radix UI primitives) |
| Routing | React Router DOM v6 |
| Icons | Lucide React |

---

## Project structure

```
src/
  data/gameContent.ts       # Genre packs — characters, cards, prompts (source of truth)
  hooks/useGameState.ts     # All game logic and state mutations (one central hook)
  types/gameTypes.ts        # All TypeScript types
  pages/Index.tsx           # Phase router (setup → draft → play → scoring → end)
  components/
    screens/                # One component per game phase
    game/                   # Game widgets: cards, meters, facts, log, modals
    ui/                     # shadcn/Radix UI primitives
  index.css                 # Design tokens and game-specific CSS classes
```

---

## Adding content

All game content lives in `src/data/gameContent.ts`. To add a new genre pack:

1. Define `characters`, `themeAgendas`, `gameCards`, and `scenePrompts` arrays.
2. Assemble them into a `GenrePack` object and append it to `GENRE_PACKS`.
3. `getGenrePack(id)` picks it up automatically — no other changes needed.

See [`docs/PROJECT_REFERENCE.md`](docs/PROJECT_REFERENCE.md) for the full data model, architecture diagrams, and extension points.

---

## Documentation

- [`docs/PROJECT_REFERENCE.md`](docs/PROJECT_REFERENCE.md) — architecture overview, state machine, domain model, file-by-file guide
- [`docs/diagrams/app-diagram.md`](docs/diagrams/app-diagram.md) — rendered Mermaid component and sequence diagrams
- [`.github/copilot-instructions.md`](.github/copilot-instructions.md) — project conventions for AI-assisted development

---

## Deployment

The app is a fully static SPA — build output is a plain `dist/` folder that can be served from any static host:

```sh
npm run build
# deploy dist/ to GitHub Pages, Netlify, Vercel, Cloudflare Pages, etc.
```

No environment variables or server-side configuration needed.
