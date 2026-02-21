import { useState } from 'react';

import {
  Check,
  Minus,
  Plus,
  Users,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  GENRE_PACKS,
  GenrePack,
} from '@/data/gameContent';
import { cn } from '@/lib/utils';

interface SetupScreenProps {
  onStart: (playerNames: string[], genrePackId: string) => void;
}

export function SetupScreen({ onStart }: SetupScreenProps) {
  const [playerCount, setPlayerCount] = useState(3);
  const [playerNames, setPlayerNames] = useState<string[]>(['', '', '', '']);
  const [selectedGenre, setSelectedGenre] = useState<string>('noir');

  const handleStart = () => {
    const names = playerNames.slice(0, playerCount).map((name, i) => 
      name.trim() || `Player ${i + 1}`
    );
    onStart(names, selectedGenre);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl md:text-5xl gold-text gold-glow mb-2">
            Narrative Cards
          </h1>
          <p className="text-muted-foreground italic">
            A collaborative storytelling card game
          </p>
        </div>

        <div className="noir-card p-6 space-y-6">
          <div>
            <Label className="font-display text-sm uppercase tracking-wider text-muted-foreground mb-3 block">
              Genre Pack
            </Label>
            <div className="grid grid-cols-1 gap-2">
              {GENRE_PACKS.map((pack: GenrePack) => (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => setSelectedGenre(pack.id)}
                  className={cn(
                    'p-4 rounded border text-left transition-all',
                    selectedGenre === pack.id
                      ? 'bg-primary/10 border-primary'
                      : 'bg-secondary border-border hover:border-primary/50'
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{pack.icon}</span>
                      <div>
                        <p className="font-display text-foreground">{pack.name}</p>
                        <p className="text-xs text-muted-foreground">{pack.tagline}</p>
                      </div>
                    </div>
                    {selectedGenre === pack.id && (
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="font-display text-sm uppercase tracking-wider text-muted-foreground mb-3 block">
              Number of Players
            </Label>
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Decrease player count"
                title="Decrease player count"
                onClick={() => setPlayerCount(Math.max(2, playerCount - 1))}
                disabled={playerCount <= 2}
                className={cn(
                  'p-2 rounded-full bg-secondary transition-colors',
                  'hover:bg-secondary/80 disabled:opacity-30 disabled:cursor-not-allowed'
                )}
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-display text-2xl w-8 text-center">{playerCount}</span>
              </div>
              <button
                type="button"
                aria-label="Increase player count"
                title="Increase player count"
                onClick={() => setPlayerCount(Math.min(4, playerCount + 1))}
                disabled={playerCount >= 4}
                className={cn(
                  'p-2 rounded-full bg-secondary transition-colors',
                  'hover:bg-secondary/80 disabled:opacity-30 disabled:cursor-not-allowed'
                )}
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <Label className="font-display text-sm uppercase tracking-wider text-muted-foreground block">
              Player Names
            </Label>
            {Array.from({ length: playerCount }).map((_, i) => (
              <Input
                key={i}
                value={playerNames[i]}
                onChange={(e) => {
                  const newNames = [...playerNames];
                  newNames[i] = e.target.value;
                  setPlayerNames(newNames);
                }}
                placeholder={`Player ${i + 1}`}
                className="bg-input border-border"
              />
            ))}
          </div>

          <Button onClick={handleStart} className="w-full noir-button">
            Start Game
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Pass and play on one device. State saved automatically.
        </p>
      </div>
    </div>
  );
}
