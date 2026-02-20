import {
  RotateCcw,
  Scroll,
  Star,
  Trophy,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { GameState } from '@/types/gameTypes';

interface EndScreenProps {
  gameState: GameState;
  onPlayAgain: () => void;
}

export function EndScreen({ gameState, onPlayAgain }: EndScreenProps) {
  const sortedPlayers = [...gameState.players].sort((a, b) => b.points - a.points);
  const winner = sortedPlayers[0];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl gold-text gold-glow mb-2">The End</h1>
          <p className="text-muted-foreground italic">
            The story has been told. The shadows have lifted... for now.
          </p>
        </div>

        {/* Scoreboard */}
        <div className="noir-card p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-gold" />
            <h2 className="font-display text-xl">Final Scores</h2>
          </div>

          <div className="space-y-3">
            {sortedPlayers.map((player, index) => (
              <div
                key={player.id}
                className={cn(
                  'flex items-center justify-between p-4 rounded',
                  index === 0 ? 'bg-primary/20 border border-primary/30' : 'bg-secondary'
                )}
              >
                <div className="flex items-center gap-3">
                  <span className={cn(
                    'font-display text-2xl w-8',
                    index === 0 ? 'text-gold' : 'text-muted-foreground'
                  )}>
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-display">{player.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {player.character?.name} • {player.themeAgenda?.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Star className={cn('w-5 h-5', index === 0 ? 'text-gold' : 'text-muted-foreground')} />
                  <span className="font-display text-xl">{player.points}</span>
                </div>
              </div>
            ))}
          </div>

          {winner && (
            <div className="text-center mt-6 p-4 bg-gold/10 rounded border border-gold/30">
              <p className="font-display text-lg text-gold">
                🎭 {winner.name} wins with {winner.points} points! 🎭
              </p>
            </div>
          )}
        </div>

        {/* Story Summary */}
        <div className="noir-card p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Scroll className="w-5 h-5 text-primary" />
            <h2 className="font-display text-xl">The Complete Story</h2>
          </div>

          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-6">
              {[1, 2, 3].map(act => (
                <div key={act}>
                  <h3 className="font-display text-lg text-primary mb-3">Act {act}</h3>
                  
                  {[1, 2, 3].map(sceneInAct => {
                    const sceneNum = (act - 1) * 3 + sceneInAct;
                    const sceneEntries = gameState.log.filter(e => e.sceneNumber === sceneNum);
                    
                    if (sceneEntries.length === 0) return null;
                    
                    return (
                      <div key={sceneNum} className="mb-4 pl-4 border-l-2 border-border">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                          Scene {sceneNum}
                        </p>
                        <div className="space-y-2">
                          {sceneEntries.map(entry => (
                            <p key={entry.id} className="text-sm leading-relaxed">
                              {entry.narration}
                            </p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                  
                  {act < 3 && <Separator className="my-4" />}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Facts Summary */}
        <div className="noir-card p-6 mb-6">
          <h2 className="font-display text-lg mb-4">Story Facts</h2>
          <div className="grid gap-2 md:grid-cols-2">
            {gameState.facts.map(fact => (
              <div
                key={fact.id}
                className={cn(
                  'p-3 rounded text-sm',
                  fact.status === 'resolved' ? 'bg-coherence/10 border border-coherence/20' : 'bg-secondary'
                )}
              >
                <p className={cn(fact.status === 'resolved' && 'line-through opacity-70')}>
                  {fact.text}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {fact.creatorName} • {fact.status === 'resolved' ? 'Resolved' : 'Open'}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button onClick={onPlayAgain} className="noir-button text-lg px-8">
            <RotateCcw className="w-5 h-5 mr-2" />
            Play Again
          </Button>
        </div>
      </div>
    </div>
  );
}
