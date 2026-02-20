---
description: "Use when writing or updating docs/README documentation, especially when adding Mermaid diagrams. Covers doc structure, Mermaid validation, and keeping diagrams aligned with the actual code."
applyTo: "docs/**/*.md, README.md"
---

# Documentation & Diagrams Guidelines

## Purpose
Keep project docs *trustworthy* and easy to maintain. This repo uses Mermaid diagrams to explain architecture and the game state machine; diagrams must not drift from the code.

## Doc structure
When adding a new reference doc:
- Start with a short **Summary**
- Include a **Table of contents** (for longer docs)
- Prefer linking to canonical files rather than duplicating long text

## Mermaid diagrams (hard rules)
- **Validate Mermaid syntax** after any diagram changes.
- Diagrams must match the current code:
  - Phase router: `src/pages/Index.tsx`
  - State transitions and mutations: `src/hooks/useGameState.ts`
  - Domain types: `src/types/gameTypes.ts`
  - Content schema: `src/data/gameContent.ts`

## What diagrams we prefer
When documenting the system, prefer these (when applicable):
- Component diagram: how `main.tsx → App.tsx → Router → Index.tsx → screens → widgets` connects
- Sequence diagram: a representative flow (e.g., playing a card)
- Class/entity diagram: `GameState`, `Player`, `Fact`, `LogEntry`, `GameCard`, and `GenrePack`
- State diagram: `setup → draft → play ↔ scene-end → scoring → end`

## Keep wording consistent
Use the same names the UI uses:
- Phase names: `setup`, `draft`, `play`, `scene-end`, `scoring`, `end`
- Meter names: `tension`, `coherence`
- Storage key: `noir-narrative-game`

## Recommended reference
- `docs/PROJECT_REFERENCE.md` is the canonical architecture reference.
