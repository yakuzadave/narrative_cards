import { useState } from 'react';

import {
  BookOpen,
  ChevronRight,
  Star,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { GameState } from '@/types/gameTypes';

interface ScoringScreenProps {
  gameState: GameState;
  onMarkTheme: (logEntryId: string, matched: boolean) => void;
  onFinishScoring: () => void;
}

export function ScoringScreen({ gameState, onMarkTheme, onFinishScoring }: ScoringScreenProps) {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const currentPlayer = gameState.players[currentPlayerIndex];

  const playerEntries = gameState.log.filter(e => e.playerId === currentPlayer.id);
  const markedCount = playerEntries.filter(e => e.themeMatched).length;

  const handleNext = () => {
    if (currentPlayerIndex < gameState.players.length - 1) {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
    } else {
      onFinishScoring();
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl gold-text mb-2">Theme Scoring</h1>
          <p className="text-muted-foreground">
            Each player marks up to 3 log entries that match their theme for bonus points.
          </p>
        </div>

        <div className="noir-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg">{currentPlayer.name}</span>
              <span className="text-sm text-muted-foreground">
                ({currentPlayerIndex + 1} of {gameState.players.length})
              </span>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <Star className="w-4 h-4" />
              <span className="font-display">{currentPlayer.points} pts</span>
            </div>
          </div>

          {currentPlayer.themeAgenda && (
            <div className="p-4 bg-secondary/50 rounded mb-4">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="font-display text-primary">{currentPlayer.themeAgenda.name}</span>
              </div>
              <p className="text-sm text-muted-foreground italic">
                {currentPlayer.themeAgenda.description}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Keywords: {currentPlayer.themeAgenda.keywords.join(', ')}
              </p>
            </div>
          )}

          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-2">
              Select entries that match your theme ({markedCount}/3 selected):
            </p>
            <ScrollArea className="h-[300px] pr-2">
              <div className="space-y-2">
                {playerEntries.map(entry => (
                  <label
                    key={entry.id}
                    className={cn(
                      'flex items-start gap-3 p-3 rounded cursor-pointer transition-colors',
                      'bg-card hover:bg-secondary',
                      entry.themeMatched && 'bg-primary/10 border border-primary/30'
                    )}
                  >
                    <Checkbox
                      checked={entry.themeMatched}
                      onCheckedChange={(checked) => {
                        if (checked && markedCount >= 3) return;
                        onMarkTheme(entry.id, !!checked);
                      }}
                      disabled={!entry.themeMatched && markedCount >= 3}
                      className="mt-0.5"
                    />
                    <div className="flex-1">
                      <p className="text-sm">{entry.narration}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Scene {entry.sceneNumber} • {entry.cardPlayed.name}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </ScrollArea>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              +{Math.min(3, markedCount)} theme bonus points
            </p>
            <Button onClick={handleNext} className="noir-button">
              {currentPlayerIndex < gameState.players.length - 1 ? 'Next Player' : 'See Results'}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
