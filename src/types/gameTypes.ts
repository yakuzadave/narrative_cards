import {
  Character,
  GameCard,
  ThemeAgenda,
} from '@/data/gameContent';

export interface Player {
  id: string;
  name: string;
  character: Character | null;
  themeAgenda: ThemeAgenda | null;
  hand: GameCard[];
  points: number;
  themeBonus: number; // awarded during scoring phase (0–3)
  hasRerolled: boolean;
}

export interface Fact {
  id: string;
  text: string;
  creatorId: string;
  creatorName: string;
  status: 'open' | 'resolved';
  isSecret: boolean;
  revealed: boolean;
  complications: string[];
  callbacks: number;
  sceneCreated: number;
}

export interface LogEntry {
  id: string;
  sceneNumber: number;
  playerId: string;
  playerName: string;
  cardPlayed: GameCard;
  narration: string;
  isCallback: boolean;
  themeMatched: boolean; // For end-game scoring
}

export interface Scene {
  number: number;
  act: 1 | 2 | 3;
  promptId: string;
  promptText: string;
  spotlightPlayerId: string;
  cardsPlayed: { playerId: string; cardId: string }[];
  completed: boolean;
}

export type GamePhase = 'setup' | 'draft' | 'play' | 'scene-end' | 'scoring' | 'end';

export interface GameState {
  phase: GamePhase;
  players: Player[];
  currentScene: Scene | null;
  sceneCount: number;
  tension: number;
  coherence: number;
  facts: Fact[];
  log: LogEntry[];
  drawDeck: GameCard[];
  discardPile: GameCard[];
  usedPrompts: string[];
  currentPlayerIndex: number;
  playersPlayedThisScene: string[];
  needsResolution: boolean; // For Act 3 final scene check
  genrePackId: string; // Selected genre pack
}

export const INITIAL_GAME_STATE: GameState = {
  phase: 'setup',
  players: [],
  currentScene: null,
  sceneCount: 0,
  tension: 3,
  coherence: 5,
  facts: [],
  log: [],
  drawDeck: [],
  discardPile: [],
  usedPrompts: [],
  currentPlayerIndex: 0,
  playersPlayedThisScene: [],
  needsResolution: false,
  genrePackId: 'noir'
};
