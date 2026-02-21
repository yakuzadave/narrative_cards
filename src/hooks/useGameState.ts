import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import { getGenrePack } from '@/data/gameContent';
import {
  Fact,
  GameState,
  INITIAL_GAME_STATE,
  LogEntry,
  Player,
  Scene,
} from '@/types/gameTypes';

const STORAGE_KEY = 'noir-narrative-game';

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_GAME_STATE;
      }
    }
    return INITIAL_GAME_STATE;
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const resetGame = useCallback(() => {
    setGameState(INITIAL_GAME_STATE);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const setupPlayers = useCallback((playerNames: string[], genrePackId: string = 'noir') => {
    const pack = getGenrePack(genrePackId);
    if (!pack) return;

    const shuffledCharacters = shuffleArray(pack.characters);
    const shuffledAgendas = shuffleArray(pack.themeAgendas);
    // Double the deck, but ensure each card instance has a unique id.
    // (Card definitions reuse ids; React keys and in-hand lookup require unique instance ids.)
    const deckInstances = [
      ...pack.gameCards.map((c) => ({ ...c, id: `${c.id}::a::${generateId()}` })),
      ...pack.gameCards.map((c) => ({ ...c, id: `${c.id}::b::${generateId()}` })),
    ];
    const shuffledDeck = shuffleArray(deckInstances);

    const players: Player[] = playerNames.map((name, index) => ({
      id: generateId(),
      name,
      character: shuffledCharacters[index],
      themeAgenda: shuffledAgendas[index],
      hand: [],
      points: 0,
      themeBonus: 0,
      hasRerolled: false
    }));

    // Deal 5 cards to each player
    let deckIndex = 0;
    players.forEach(player => {
      player.hand = shuffledDeck.slice(deckIndex, deckIndex + 5);
      deckIndex += 5;
    });

    const remainingDeck = shuffledDeck.slice(deckIndex);

    setGameState(prev => ({
      ...prev,
      phase: 'draft',
      players,
      drawDeck: remainingDeck,
      genrePackId
    }));
  }, []);

  const rerollCharacterOrAgenda = useCallback((playerId: string, type: 'character' | 'agenda') => {
    setGameState(prev => {
      const pack = getGenrePack(prev.genrePackId);
      if (!pack) return prev;

      const playerIndex = prev.players.findIndex(p => p.id === playerId);
      if (playerIndex === -1 || prev.players[playerIndex].hasRerolled) return prev;

      const usedCharacterIds = prev.players.map(p => p.character?.id).filter(Boolean);
      const usedAgendaIds = prev.players.map(p => p.themeAgenda?.id).filter(Boolean);

      const updatedPlayers = [...prev.players];
      const player = { ...updatedPlayers[playerIndex] };

      if (type === 'character') {
        const available = pack.characters.filter(c => !usedCharacterIds.includes(c.id) || c.id === player.character?.id);
        const others = available.filter(c => c.id !== player.character?.id);
        if (others.length > 0) {
          player.character = others[Math.floor(Math.random() * others.length)];
        }
      } else {
        const available = pack.themeAgendas.filter(a => !usedAgendaIds.includes(a.id) || a.id === player.themeAgenda?.id);
        const others = available.filter(a => a.id !== player.themeAgenda?.id);
        if (others.length > 0) {
          player.themeAgenda = others[Math.floor(Math.random() * others.length)];
        }
      }

      player.hasRerolled = true;
      updatedPlayers[playerIndex] = player;

      return { ...prev, players: updatedPlayers };
    });
  }, []);

  const startGame = useCallback(() => {
    setGameState(prev => {
      const pack = getGenrePack(prev.genrePackId);
      if (!pack) return prev;

      const act1Prompts = pack.scenePrompts.filter(p => p.act === 1);
      const selectedPrompt = shuffleArray(act1Prompts)[0];

      const scene: Scene = {
        number: 1,
        act: 1,
        promptId: selectedPrompt.id,
        promptText: selectedPrompt.text,
        spotlightPlayerId: prev.players[0].id,
        cardsPlayed: [],
        completed: false
      };

      return {
        ...prev,
        phase: 'play',
        currentScene: scene,
        sceneCount: 1,
        usedPrompts: [selectedPrompt.id],
        currentPlayerIndex: 0,
        playersPlayedThisScene: []
      };
    });
  }, []);

  const playCard = useCallback((
    playerId: string,
    cardId: string,
    targetFactId?: string,
    narrationText?: string,
    chosenEffect?: string,
  ) => {
    setGameState(prev => {
      const playerIndex = prev.players.findIndex(p => p.id === playerId);
      if (playerIndex === -1) return prev;

      const player = prev.players[playerIndex];
      const cardIndex = player.hand.findIndex(c => c.id === cardId);
      if (cardIndex === -1) return prev;

      const card = player.hand[cardIndex];
      const updatedPlayers = [...prev.players];
      const updatedPlayer = { ...player, hand: [...player.hand] };
      updatedPlayer.hand.splice(cardIndex, 1);

      // Apply card effects
      let newTension = prev.tension;
      let newCoherence = prev.coherence;
      const newFacts = [...prev.facts];
      let pointsToPlayer = 0;

      // Generate narration
      let narration = '';

      if (card.type === 'move') {
        switch (card.name) {
          case 'Complicate':
            newTension = Math.min(10, newTension + 1);
            if (targetFactId) {
              const factIndex = newFacts.findIndex(f => f.id === targetFactId);
              if (factIndex !== -1) {
                newFacts[factIndex] = {
                  ...newFacts[factIndex],
                  complications: [...newFacts[factIndex].complications, narrationText || 'Things got complicated.']
                };
                narration = `${player.name} complicates "${newFacts[factIndex].text}": ${narrationText || 'Things got worse.'}`;
              }
            }
            break;

          case 'Introduce':
            if (narrationText) {
              const referencesExisting = targetFactId ? true : false;
              if (referencesExisting) newCoherence = Math.min(10, newCoherence + 1);
              const newFact: Fact = {
                id: generateId(),
                text: narrationText,
                creatorId: playerId,
                creatorName: player.name,
                status: 'open',
                isSecret: false,
                revealed: true,
                complications: [],
                callbacks: 0,
                sceneCreated: prev.sceneCount
              };
              newFacts.push(newFact);
              narration = `${player.name} introduces: "${narrationText}"`;
            }
            break;

          case 'Reveal':
            if (targetFactId) {
              const factIndex = newFacts.findIndex(f => f.id === targetFactId);
              if (factIndex !== -1 && newFacts[factIndex].isSecret && !newFacts[factIndex].revealed) {
                newFacts[factIndex] = { ...newFacts[factIndex], revealed: true };
                newCoherence = Math.min(10, newCoherence + 1);
                pointsToPlayer = 1; // revealer earns +1 pt for surfacing a secret
                narration = `${player.name} reveals a hidden truth: "${newFacts[factIndex].text}"`;
              }
            }
            break;

          case 'Callback':
            if (targetFactId) {
              const factIndex = newFacts.findIndex(f => f.id === targetFactId);
              if (factIndex !== -1) {
                newCoherence = Math.min(10, newCoherence + 1);
                newFacts[factIndex] = {
                  ...newFacts[factIndex],
                  callbacks: newFacts[factIndex].callbacks + 1
                };
                narration = `${player.name} calls back to: "${newFacts[factIndex].text}"`;
              }
            }
            break;

          case 'Resolve':
            if (newTension >= 2 && targetFactId) {
              const factIndex = newFacts.findIndex(f => f.id === targetFactId);
              if (factIndex !== -1 && newFacts[factIndex].status === 'open') {
                newTension = newTension - 2;
                const resolvedFact = newFacts[factIndex];
                newFacts[factIndex] = { ...resolvedFact, status: 'resolved' };
                // +2 to resolver, +1 extra if the fact had complications (complication payoff)
                pointsToPlayer = 2 + (resolvedFact.complications.length > 0 ? 1 : 0);
                
                // Award 1 point to fact creator (if different from resolver)
                const creatorIndex = updatedPlayers.findIndex(p => p.id === resolvedFact.creatorId);
                if (creatorIndex !== -1 && creatorIndex !== playerIndex) {
                  updatedPlayers[creatorIndex] = {
                    ...updatedPlayers[creatorIndex],
                    points: updatedPlayers[creatorIndex].points + 1
                  };
                }
                
                narration = `${player.name} resolves: "${resolvedFact.text}"`;
              }
            }
            break;

          case 'Confront':
            newTension = Math.min(10, newTension + 1);
            if (targetFactId) {
              // Confrontation aimed at a specific fact — escalates it
              const factIndex = newFacts.findIndex(f => f.id === targetFactId);
              if (factIndex !== -1) {
                const accusation = narrationText || 'A direct accusation is made.';
                newFacts[factIndex] = {
                  ...newFacts[factIndex],
                  complications: [...newFacts[factIndex].complications, accusation]
                };
                narration = `${player.name} confronts "${newFacts[factIndex].text}": ${accusation}`;
              }
            } else {
              narration = `${player.name} forces a confrontation. ${narrationText || 'A tense standoff unfolds.'}`;
            }
            break;
        }
      } else if (card.type === 'element') {
        if (narrationText) {
          const newFact: Fact = {
            id: generateId(),
            text: narrationText,
            creatorId: playerId,
            creatorName: player.name,
            status: 'open',
            isSecret: card.subtype === 'secret',
            revealed: card.subtype !== 'secret',
            complications: [],
            callbacks: 0,
            sceneCreated: prev.sceneCount
          };
          newFacts.push(newFact);
          if (targetFactId) newCoherence = Math.min(10, newCoherence + 1);
          narration = card.subtype === 'secret' 
            ? `${player.name} plays ${card.name}. A secret is established...`
            : `${player.name} introduces ${card.name}: "${narrationText}"`;
        }
      } else if (card.type === 'event') {
        // Parse effect for tension/coherence changes.
        // If this is a "Choose:" effect, use the selected option (chosenEffect) rather than the whole string.
        const effectText = card.effect.includes('Choose:') && chosenEffect ? chosenEffect : card.effect;

        if (effectText.includes('+2 Tension')) newTension = Math.min(10, newTension + 2);
        else if (effectText.includes('+1 Tension')) newTension = Math.min(10, newTension + 1);
        if (effectText.includes('-1 Coherence')) newCoherence = Math.max(0, newCoherence - 1);
        else if (effectText.includes('+1 Coherence')) newCoherence = Math.min(10, newCoherence + 1);
        
        const effectSummary = chosenEffect ? `${chosenEffect}.` : card.effect;
        narration = `${player.name} plays ${card.name}. ${narrationText || effectSummary}`;
      }

      updatedPlayer.points += pointsToPlayer;
      updatedPlayers[playerIndex] = updatedPlayer;

      // Draw a new card; reshuffle the discard pile into the draw deck when it runs out
      let nextDeck = prev.drawDeck;
      let nextDiscard = [...prev.discardPile, card];
      if (prev.drawDeck.length > 0) {
        updatedPlayer.hand.push(prev.drawDeck[0]);
        nextDeck = prev.drawDeck.slice(1);
      } else if (prev.discardPile.length > 0) {
        const reshuffled = shuffleArray([...prev.discardPile]);
        updatedPlayer.hand.push(reshuffled[0]);
        nextDeck = reshuffled.slice(1);
        nextDiscard = [card];
      } else {
        nextDeck = [];
      }

      const newLog: LogEntry = {
        id: generateId(),
        sceneNumber: prev.sceneCount,
        playerId,
        playerName: player.name,
        cardPlayed: card,
        narration,
        isCallback: card.name === 'Callback',
        themeMatched: false
      };

      const newPlayersPlayedThisScene = [...prev.playersPlayedThisScene, playerId];
      const allPlayersPlayed = newPlayersPlayedThisScene.length >= prev.players.length;

      // Check if this was a resolve in the final scene
      const hasResolutionThisScene = card.name === 'Resolve' || 
        prev.log.filter(l => l.sceneNumber === prev.sceneCount).some(l => l.cardPlayed.name === 'Resolve');

      return {
        ...prev,
        players: updatedPlayers,
        tension: newTension,
        coherence: newCoherence,
        facts: newFacts,
        log: [...prev.log, newLog],
        drawDeck: nextDeck,
        discardPile: nextDiscard,
        currentScene: prev.currentScene ? {
          ...prev.currentScene,
          cardsPlayed: [...prev.currentScene.cardsPlayed, { playerId, cardId }]
        } : null,
        playersPlayedThisScene: newPlayersPlayedThisScene,
        phase: allPlayersPlayed ? 'scene-end' : 'play',
        currentPlayerIndex: allPlayersPlayed ? prev.currentPlayerIndex : (prev.currentPlayerIndex + 1) % prev.players.length,
        needsResolution: prev.sceneCount === 9 && !hasResolutionThisScene
      };
    });
  }, []);

  const nextScene = useCallback(() => {
    setGameState(prev => {
      const pack = getGenrePack(prev.genrePackId);
      if (!pack) return prev;

      const newSceneCount = prev.sceneCount + 1;

      if (newSceneCount > 9) {
        return { ...prev, phase: 'scoring' };
      }

      const newAct = newSceneCount <= 3 ? 1 : newSceneCount <= 6 ? 2 : 3;
      const availablePrompts = pack.scenePrompts.filter(
        p => p.act === newAct && !prev.usedPrompts.includes(p.id)
      );
      const selectedPrompt = shuffleArray(availablePrompts)[0] || pack.scenePrompts.find(p => p.act === newAct)!;

      const spotlightIndex = (prev.players.findIndex(p => p.id === prev.currentScene?.spotlightPlayerId) + 1) % prev.players.length;

      const scene: Scene = {
        number: newSceneCount,
        act: newAct as 1 | 2 | 3,
        promptId: selectedPrompt.id,
        promptText: selectedPrompt.text,
        spotlightPlayerId: prev.players[spotlightIndex].id,
        cardsPlayed: [],
        completed: false
      };

      // Spotlight bonus: award +1 pt to the player who had spotlight this scene
      const completedSpotlightId = prev.currentScene?.spotlightPlayerId;
      const playersWithSpotlightBonus = completedSpotlightId
        ? prev.players.map(p =>
            p.id === completedSpotlightId ? { ...p, points: p.points + 1 } : p
          )
        : prev.players;

      return {
        ...prev,
        phase: 'play',
        players: playersWithSpotlightBonus,
        currentScene: scene,
        sceneCount: newSceneCount,
        usedPrompts: [...prev.usedPrompts, selectedPrompt.id],
        currentPlayerIndex: spotlightIndex,
        playersPlayedThisScene: []
      };
    });
  }, []);

  const adjustMeter = useCallback((meter: 'tension' | 'coherence', delta: number) => {
    setGameState(prev => ({
      ...prev,
      [meter]: Math.max(0, Math.min(10, prev[meter] + delta))
    }));
  }, []);

  const addFact = useCallback((text: string, creatorId: string, isSecret: boolean = false) => {
    setGameState(prev => {
      const player = prev.players.find(p => p.id === creatorId);
      const newFact: Fact = {
        id: generateId(),
        text,
        creatorId,
        creatorName: player?.name || 'Unknown',
        status: 'open',
        isSecret,
        revealed: !isSecret,
        complications: [],
        callbacks: 0,
        sceneCreated: prev.sceneCount
      };
      return { ...prev, facts: [...prev.facts, newFact] };
    });
  }, []);

  const retconFact = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      coherence: Math.max(0, prev.coherence - 1)
    }));
  }, []);

  const markThemeMatch = useCallback((logEntryId: string, matched: boolean) => {
    setGameState(prev => ({
      ...prev,
      log: prev.log.map(entry =>
        entry.id === logEntryId ? { ...entry, themeMatched: matched } : entry
      )
    }));
  }, []);

  const finishScoring = useCallback(() => {
    setGameState(prev => {
      const updatedPlayers = prev.players.map(player => {
        // Theme bonus: capped at 3, kept separate from in-game points
        const matchedEntries = prev.log.filter(
          entry => entry.playerId === player.id && entry.themeMatched
        );
        const themeBonus = Math.min(3, matchedEntries.length);

        // Callback bonus: facts with ≥ 2 callbacks award the creator +1 pt
        const callbackBonus = prev.facts.filter(
          f => f.creatorId === player.id && f.callbacks >= 2
        ).length;

        return {
          ...player,
          themeBonus,
          points: player.points + themeBonus + callbackBonus
        };
      });

      return {
        ...prev,
        phase: 'end',
        players: updatedPlayers
      };
    });
  }, []);

  return {
    gameState,
    resetGame,
    setupPlayers,
    rerollCharacterOrAgenda,
    startGame,
    playCard,
    nextScene,
    adjustMeter,
    addFact,
    retconFact,
    markThemeMatch,
    finishScoring
  };
}
