import {
  Minus,
  Plus,
} from 'lucide-react';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface MeterProps {
  label: string;
  value: number;
  max: number;
  type: 'tension' | 'coherence';
  onAdjust: (delta: number) => void;
  tooltipText: string;
}

export function Meter({ label, value, max, type, onAdjust, tooltipText }: MeterProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="noir-card p-3 flex-1 min-w-[140px]">
          <div className="flex justify-between items-center mb-2">
            <span className="font-display text-xs uppercase tracking-wider text-muted-foreground">
              {label}
            </span>
            <span className={cn(
              'font-display text-lg font-bold',
              type === 'tension' ? 'text-tension' : 'text-coherence'
            )}>
              {value}
            </span>
          </div>
          
          <div className={cn('flex gap-0.5 mb-2', value >= 8 && 'animate-meter-pulse')}>
            {Array.from({ length: max }).map((_, i) => {
              const filled = i < value;
              return (
                <div
                  key={i}
                  className={cn(
                    'h-2 flex-1 rounded-full transition-colors',
                    filled
                      ? type === 'tension'
                        ? 'meter-tension'
                        : 'meter-coherence'
                      : 'bg-secondary/70',
                  )}
                />
              );
            })}
          </div>
          
          <div className="flex justify-center gap-2">
            <button
              onClick={() => onAdjust(-1)}
              disabled={value <= 0}
              aria-label={`Decrease ${label}`}
              title={`Decrease ${label}`}
              className={cn(
                'p-1 rounded transition-colors',
                'bg-secondary hover:bg-secondary/80 disabled:opacity-30 disabled:cursor-not-allowed'
              )}
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              onClick={() => onAdjust(1)}
              disabled={value >= max}
              aria-label={`Increase ${label}`}
              title={`Increase ${label}`}
              className={cn(
                'p-1 rounded transition-colors',
                'bg-secondary hover:bg-secondary/80 disabled:opacity-30 disabled:cursor-not-allowed'
              )}
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p className="max-w-[200px] text-sm">{tooltipText}</p>
      </TooltipContent>
    </Tooltip>
  );
}
