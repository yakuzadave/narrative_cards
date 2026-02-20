import { useEffect, useState } from 'react';

import {
  Eye,
  EyeOff,
  Star,
  Target,
  User,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Player } from '@/types/gameTypes';

import { GameCard } from './GameCard';

interface PlayerHandProps {
  player: Player;
  isCurrentPlayer: boolean;
  isSpotlight: boolean;
  onPlayCard?: (cardId: string) => void;
  selectedCardId?: string;
  hasPlayedThisScene: boolean;
}

export function PlayerHand({
  player,
  isCurrentPlayer,
  isSpotlight,
  onPlayCard,
  selectedCardId,
  hasPlayedThisScene
}: PlayerHandProps) {
  const [showHand, setShowHand] = useState(isCurrentPlayer);

  useEffect(() => {
    if (isCurrentPlayer) setShowHand(true);
  }, [isCurrentPlayer]);

  return (
    <div className={cn(
      'noir-card p-4 transition-all',
      isCurrentPlayer && 'ring-2 ring-primary',
      isSpotlight && 'scene-spotlight'
    )}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-primary" />
          <span className="font-display text-sm">{player.name}</span>
          {isSpotlight && (
            <Badge variant="outline" className="text-[10px] border-primary text-primary">
              <Target className="w-3 h-3 mr-1" />
              Spotlight
            </Badge>
          )}
          {hasPlayedThisScene && (
            <Badge variant="secondary" className="text-[10px]">
              Played
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Star className="w-3 h-3 text-gold" />
            {player.points} pts
          </span>
        </div>
      </div>

      {player.character && (
        <div className="mb-3 p-2 bg-secondary/50 rounded text-xs">
          <p className="font-medium text-foreground">{player.character.name}</p>
          <p className="text-muted-foreground mt-1 italic">"{player.character.flaw}"</p>
        </div>
      )}

      <button
        onClick={() => setShowHand(!showHand)}
        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mb-3"
      >
        {showHand ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        {showHand ? 'Hide hand' : 'Show hand'} ({player.hand.length} cards)
      </button>

      {showHand && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {player.hand.map(card => (
            <GameCard
              key={card.id}
              card={card}
              compact
              selected={selectedCardId === card.id}
              disabled={hasPlayedThisScene || !isCurrentPlayer}
              onClick={() => isCurrentPlayer && !hasPlayedThisScene && onPlayCard?.(card.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
