import { DraftScreen } from '@/components/screens/DraftScreen';
import { EndScreen } from '@/components/screens/EndScreen';
import { GameplayScreen } from '@/components/screens/GameplayScreen';
import { ScoringScreen } from '@/components/screens/ScoringScreen';
import { SetupScreen } from '@/components/screens/SetupScreen';
import { useGameState } from '@/hooks/useGameState';

const Index = () => {
  const {
    gameState,
    resetGame,
    setupPlayers,
    rerollCharacterOrAgenda,
    startGame,
    playCard,
    nextScene,
    adjustMeter,
    addFact,
    markThemeMatch,
    finishScoring,
    retconFact,
  } = useGameState();

  switch (gameState.phase) {
    case 'setup':
      return <SetupScreen onStart={(names, genre) => setupPlayers(names, genre)} />;
    
    case 'draft':
      return (
        <DraftScreen
          players={gameState.players}
          onReroll={rerollCharacterOrAgenda}
          onStartGame={startGame}
        />
      );
    
    case 'play':
    case 'scene-end':
      return (
        <GameplayScreen
          gameState={gameState}
          onPlayCard={playCard}
          onAdjustMeter={adjustMeter}
          onNextScene={nextScene}
          onReset={resetGame}
          onRetcon={retconFact}
          onAddFact={addFact}
        />
      );
    
    case 'scoring':
      return (
        <ScoringScreen
          gameState={gameState}
          onMarkTheme={markThemeMatch}
          onFinishScoring={finishScoring}
        />
      );
    
    case 'end':
      return (
        <EndScreen
          gameState={gameState}
          onPlayAgain={resetGame}
        />
      );
    
    default:
      return <SetupScreen onStart={(names, genre) => setupPlayers(names, genre)} />;
  }
};

export default Index;
