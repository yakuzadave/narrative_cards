import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Fact } from '@/types/gameTypes';

interface FactsListProps {
  facts: Fact[];
  onSelectFact?: (factId: string) => void;
  selectedFactId?: string;
  selectable?: boolean;
  filterResolved?: boolean;
}

export function FactsList({ facts, onSelectFact, selectedFactId, selectable, filterResolved }: FactsListProps) {
  const displayFacts = filterResolved ? facts.filter(f => f.status === 'open') : facts;
  
  if (displayFacts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-sm italic">No facts established yet...</p>
        <p className="text-xs mt-1">Play Element or Introduce cards to create facts</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 max-h-[300px] overflow-y-auto scroll-noir pr-1">
      {displayFacts.map(fact => (
        <button
          key={fact.id}
          onClick={() => selectable && onSelectFact?.(fact.id)}
          disabled={!selectable}
          className={cn(
            'w-full text-left p-3 rounded transition-all',
            fact.status === 'open' ? 'fact-open bg-card' : 'fact-resolved bg-card/50',
            selectable && 'hover:bg-secondary cursor-pointer',
            selectedFactId === fact.id && 'ring-2 ring-primary bg-secondary',
            !selectable && 'cursor-default'
          )}
        >
          <div className="flex items-start gap-2">
            <div className="mt-0.5">
              {fact.isSecret && !fact.revealed ? (
                <EyeOff className="w-4 h-4 text-purple-400" />
              ) : fact.status === 'resolved' ? (
                <CheckCircle2 className="w-4 h-4 text-coherence" />
              ) : fact.complications.length > 0 ? (
                <AlertCircle className="w-4 h-4 text-tension" />
              ) : (
                <Eye className="w-4 h-4 text-gold" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className={cn(
                'text-sm',
                fact.isSecret && !fact.revealed ? 'italic text-muted-foreground' : 'text-foreground'
              )}>
                {fact.isSecret && !fact.revealed ? '??? (Secret)' : fact.text}
              </p>
              
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-muted-foreground">
                  Scene {fact.sceneCreated} • {fact.creatorName}
                </span>
                {fact.callbacks > 0 && (
                  <span className="text-[10px] px-1.5 py-0.5 bg-coherence/20 text-coherence rounded">
                    {fact.callbacks} callback{fact.callbacks > 1 ? 's' : ''}
                  </span>
                )}
              </div>
              
              {fact.complications.length > 0 && (
                <div className="mt-2 pl-2 border-l-2 border-tension/30 space-y-1">
                  {fact.complications.map((comp, i) => (
                    <p key={i} className="text-xs text-tension/80 italic">{comp}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
