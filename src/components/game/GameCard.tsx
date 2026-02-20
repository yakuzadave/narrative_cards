import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { GameCard as GameCardType } from '@/data/gameContent';
import { cn } from '@/lib/utils';

interface GameCardProps {
  card: GameCardType;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
  compact?: boolean;
}

export function GameCard({ card, onClick, selected, disabled, compact }: GameCardProps) {
  const typeClass = card.subtype === 'secret' 
    ? 'game-card-secret' 
    : `game-card-${card.type}`;

  const typeLabel = card.subtype === 'secret' ? 'Secret' : card.type.charAt(0).toUpperCase() + card.type.slice(1);

  const typeColor = {
    element: 'text-yellow-400',
    event: 'text-red-400',
    move: 'text-blue-400',
    secret: 'text-purple-400'
  }[card.subtype || card.type];

  if (compact) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onClick}
            disabled={disabled}
            className={cn(
              'game-card p-2 min-w-[80px] text-left',
              typeClass,
              selected && 'ring-2 ring-primary scale-105',
              disabled && 'opacity-50 cursor-not-allowed',
              !disabled && 'hover:ring-1 hover:ring-primary/50'
            )}
          >
            <p className="text-xs font-display text-foreground truncate">{card.name}</p>
            <p className={cn('text-[10px] uppercase tracking-wide', typeColor)}>{typeLabel}</p>
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-[200px]">
          <p className="font-medium">{card.name}</p>
          <p className="text-xs text-muted-foreground">{card.description}</p>
          <p className="text-xs mt-1 text-primary">{card.effect}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'game-card p-4 w-full max-w-[200px] text-left animate-card-draw',
        typeClass,
        selected && 'ring-2 ring-primary scale-105 shadow-xl',
        disabled && 'opacity-50 cursor-not-allowed',
        !disabled && 'hover:ring-1 hover:ring-primary/50'
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-display text-sm text-foreground leading-tight">{card.name}</h4>
        <span className={cn('text-[10px] uppercase tracking-wider font-medium', typeColor)}>
          {typeLabel}
        </span>
      </div>
      <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{card.description}</p>
      <div className="border-t border-border pt-2">
        <p className="text-xs text-primary">{card.effect}</p>
      </div>
      {card.keywords.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {card.keywords.map(kw => (
            <span key={kw} className="text-[9px] px-1.5 py-0.5 bg-secondary rounded text-secondary-foreground">
              {kw}
            </span>
          ))}
        </div>
      )}
    </button>
  );
}
