import {
  BookOpen,
  CheckCircle,
  RefreshCw,
  User,
} from 'lucide-react';

import { GameCard } from '@/components/game/GameCard';
import { Button } from '@/components/ui/button';
import { Player } from '@/types/gameTypes';

interface DraftScreenProps {
  players: Player[];
  onReroll: (playerId: string, type: 'character' | 'agenda') => void;
  onStartGame: () => void;
}

export function DraftScreen({ players, onReroll, onStartGame }: DraftScreenProps) {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl gold-text mb-2">Character & Agenda Draft</h1>
          <p className="text-muted-foreground">
            Review your character and secret theme. You may re-roll one of them once.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {players.map(player => (
            <div key={player.id} className="noir-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  <h2 className="font-display text-lg">{player.name}</h2>
                </div>
                {player.hasRerolled && (
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Re-roll used
                  </span>
                )}
              </div>

              {player.character && (
                <div className="p-4 bg-secondary/50 rounded space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Character</p>
                      <p className="font-display text-foreground">{player.character.name}</p>
                    </div>
                    {!player.hasRerolled && (
                      <button
                        onClick={() => onReroll(player.id, 'character')}
                        className="p-1.5 rounded bg-secondary hover:bg-secondary/80 transition-colors"
                        title="Re-roll character"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-foreground">Need:</span> {player.character.need}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-tension">Flaw:</span> {player.character.flaw}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {player.character.traits.map(trait => (
                      <span key={trait} className="text-xs px-2 py-0.5 bg-card rounded">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {player.themeAgenda && (
                <div className="p-4 bg-secondary/50 rounded space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                        <BookOpen className="w-3 h-3" /> Secret Theme
                      </p>
                      <p className="font-display text-primary">{player.themeAgenda.name}</p>
                    </div>
                    {!player.hasRerolled && (
                      <button
                        onClick={() => onReroll(player.id, 'agenda')}
                        className="p-1.5 rounded bg-secondary hover:bg-secondary/80 transition-colors"
                        title="Re-roll theme"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    {player.themeAgenda.description}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                  Starting Hand ({player.hand.length} cards)
                </p>
                <div className="flex flex-wrap gap-2">
                  {player.hand.map(card => (
                    <GameCard key={card.id} card={card} compact />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button onClick={onStartGame} className="noir-button text-lg px-8">
            Begin the Story
          </Button>
        </div>
      </div>
    </div>
  );
}
