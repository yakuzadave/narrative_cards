/**
 * Genre Pack Template
 * Copy this file's pattern into src/data/gameContent.ts.
 * Replace all "example-" prefixed IDs and placeholder text with real genre content.
 *
 * IMPORTANT: This file is a reference template only — do NOT import it into the app.
 * The imports below represent the types you must define in src/data/gameContent.ts.
 */

// Types to define in src/data/gameContent.ts:
// export interface Character     { id: string; name: string; description: string; }
// export interface ThemeAgenda   { id: string; title: string; description: string; }
// export interface GameCard      { id: string; type: 'move'|'element'|'event'; subtype?: string; name: string; description: string; effect: string; }
// export interface ScenePrompt   { id: string; text: string; act: 1|2|3; }
// export interface GenrePack     { name: string; characters: Character[]; themeAgendas: ThemeAgenda[]; gameCards: GameCard[]; scenePrompts: ScenePrompt[]; }

// ─── TYPE PLACEHOLDERS (replace with actual imports once gameContent.ts exists) ─
type Character   = { id: string; name: string; description: string };
type ThemeAgenda = { id: string; title: string; description: string };
type GameCard    = { id: string; type: 'move'|'element'|'event'; subtype?: string; name: string; description: string; effect: string };
type ScenePrompt = { id: string; text: string; act: 1|2|3 };
type GenrePack   = { name: string; characters: Character[]; themeAgendas: ThemeAgenda[]; gameCards: GameCard[]; scenePrompts: ScenePrompt[] };

// ─── CHARACTERS (min 4) ────────────────────────────────────────────────────────
const characters: Character[] = [
  {
    id: "example-protagonist",
    name: "The Protagonist",
    description: "A one-line flavor description. Seen by players during the draft."
  },
  {
    id: "example-antagonist",
    name: "The Antagonist",
    description: "Driven by a goal that runs counter to everyone else's."
  },
  {
    id: "example-witness",
    name: "The Witness",
    description: "Knows more than they let on. Survival depends on silence."
  },
  {
    id: "example-outsider",
    name: "The Outsider",
    description: "New to this world. Sees what others have stopped noticing."
  },
  // Add more for variety — 5–6 recommended so rerolls have options
];

// ─── THEME AGENDAS (min 4) ────────────────────────────────────────────────────
// Each agenda describes the *narrative patterns* a player scores for.
// Scoring is manual during the final scoring phase — keep descriptions player-readable.
const themeAgendas: ThemeAgenda[] = [
  {
    id: "example-betrayal",
    title: "Betrayal",
    description: "Score scenes where trust is broken, secrets are exposed, or a character acts against their allies."
  },
  {
    id: "example-isolation",
    title: "Isolation",
    description: "Score scenes where a character makes a choice alone, is abandoned, or is cut off from help."
  },
  {
    id: "example-obsession",
    title: "Obsession",
    description: "Score scenes where a character pursues something at personal cost, ignoring warnings."
  },
  {
    id: "example-redemption",
    title: "Redemption",
    description: "Score scenes where a past wrong is acknowledged, an apology is made, or a mistake is corrected."
  },
  // Add a 5th to give more reroll options
  {
    id: "example-power",
    title: "Power",
    description: "Score scenes where control shifts — someone gains leverage or loses it unexpectedly."
  },
];

// ─── GAME CARDS (6–8 moves, 4–6 elements, 4–6 events) ────────────────────────
// The engine DOUBLES this deck on setup. Design for one copy.
// Move cards: must cover all 6 subtypes — Complicate, Introduce, Reveal, Callback, Resolve, Confront
const gameCards: GameCard[] = [

  // ── MOVE CARDS ──────────────────────────────────────────────────────────────
  {
    id: "example-complicate-1",
    type: "move",
    subtype: "Complicate",
    name: "Twist the Knife",
    description: "Add a complication to an open Fact. Tension rises.",
    effect: ""
  },
  {
    id: "example-complicate-2",
    type: "move",
    subtype: "Complicate",
    name: "Unexpected Witness",
    description: "Someone saw something they shouldn't have.",
    effect: ""
  },
  {
    id: "example-introduce-1",
    type: "move",
    subtype: "Introduce",
    name: "A New Lead",
    description: "Introduce a new fact to the story.",
    effect: ""
  },
  {
    id: "example-reveal-1",
    type: "move",
    subtype: "Reveal",
    name: "The Truth Surfaces",
    description: "Reveal a hidden secret fact. Coherence improves.",
    effect: ""
  },
  {
    id: "example-callback-1",
    type: "move",
    subtype: "Callback",
    name: "I Remember Now",
    description: "Reference an earlier fact to deepen the narrative.",
    effect: ""
  },
  {
    id: "example-resolve-1",
    type: "move",
    subtype: "Resolve",
    name: "Close the Case",
    description: "Spend 2 Tension to resolve an open Fact. Earn 2 points.",
    effect: ""
  },
  {
    id: "example-confront-1",
    type: "move",
    subtype: "Confront",
    name: "Face to Face",
    description: "A direct confrontation. Tension climbs.",
    effect: ""
  },

  // ── ELEMENT CARDS ────────────────────────────────────────────────────────────
  {
    id: "example-element-1",
    type: "element",
    subtype: undefined,  // open element — immediately visible
    name: "The Location",
    description: "Establish an important place in the story.",
    effect: ""
  },
  {
    id: "example-element-2",
    type: "element",
    subtype: undefined,
    name: "The Object",
    description: "Introduce a physical item that will matter later.",
    effect: ""
  },
  {
    id: "example-element-secret-1",
    type: "element",
    subtype: "secret",   // hidden until a Reveal card is played
    name: "The Hidden Motive",
    description: "A concealed truth about someone or something.",
    effect: ""
  },
  {
    id: "example-element-secret-2",
    type: "element",
    subtype: "secret",
    name: "The Real Identity",
    description: "Someone is not who they appear to be.",
    effect: ""
  },

  // ── EVENT CARDS ──────────────────────────────────────────────────────────────
  // effect string is parsed by the engine — use exact substrings:
  // "+2 Tension", "+1 Tension", "-1 Tension", "+1 Coherence", "-1 Coherence"
  {
    id: "example-event-1",
    type: "event",
    name: "Things Escalate",
    description: "The situation gets worse before it gets better.",
    effect: "+2 Tension"
  },
  {
    id: "example-event-2",
    type: "event",
    name: "A Moment of Clarity",
    description: "Someone finally understands what's really happening.",
    effect: "+1 Coherence"
  },
  {
    id: "example-event-3",
    type: "event",
    name: "Crossed Wires",
    description: "A miscommunication deepens the chaos.",
    effect: "+1 Tension -1 Coherence"
  },
  {
    id: "example-event-4",
    type: "event",
    name: "Old Wounds",
    description: "The past intrudes on the present.",
    effect: "+1 Tension"
  },
];

// ─── SCENE PROMPTS (min 3 per act = 9 total) ──────────────────────────────────
// Act 1: Establish. Act 2: Escalate. Act 3: Resolve.
// Provide extra prompts per act for variety across playthroughs.
const scenePrompts: ScenePrompt[] = [

  // Act 1 — Establishing
  { id: "example-a1-1", act: 1, text: "Two characters meet for the first time and neither is what they seem." },
  { id: "example-a1-2", act: 1, text: "A place is visited that holds an important secret." },
  { id: "example-a1-3", act: 1, text: "Someone makes a promise they may not be able to keep." },
  { id: "example-a1-4", act: 1, text: "The scope of the problem becomes clear for the first time." },

  // Act 2 — Escalation
  { id: "example-a2-1", act: 2, text: "An alliance is made that will complicate everything later." },
  { id: "example-a2-2", act: 2, text: "A revelation changes how a past event is understood." },
  { id: "example-a2-3", act: 2, text: "Someone has to choose between two people they trust." },
  { id: "example-a2-4", act: 2, text: "A plan is set in motion, but not everything goes right." },

  // Act 3 — Resolution
  { id: "example-a3-1", act: 3, text: "The truth of the matter is finally spoken aloud." },
  { id: "example-a3-2", act: 3, text: "A character must face the consequence of their choices." },
  { id: "example-a3-3", act: 3, text: "An ending is reached — though not the one anyone expected." },
  { id: "example-a3-4", act: 3, text: "Someone who was lost returns, changed." },
];

// ─── PACK EXPORT ──────────────────────────────────────────────────────────────
export const examplePack: GenrePack = {
  name: "Example Genre",
  characters,
  themeAgendas,
  gameCards,
  scenePrompts,
};
