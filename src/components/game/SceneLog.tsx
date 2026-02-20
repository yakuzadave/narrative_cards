import {
  Link2,
  Scroll,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { LogEntry } from '@/types/gameTypes';

interface SceneLogProps {
  log: LogEntry[];
  currentScene: number;
}

export function SceneLog({ log, currentScene }: SceneLogProps) {
  const sceneGroups: { [key: number]: LogEntry[] } = {};
  
  log.forEach(entry => {
    if (!sceneGroups[entry.sceneNumber]) {
      sceneGroups[entry.sceneNumber] = [];
    }
    sceneGroups[entry.sceneNumber].push(entry);
  });

  if (log.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Scroll className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm italic">The story awaits...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-[400px] overflow-y-auto scroll-noir pr-1">
      {Object.entries(sceneGroups)
        .sort(([a], [b]) => Number(b) - Number(a))
        .map(([sceneNum, entries]) => (
          <div key={sceneNum} className="animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <span className={cn(
                'font-display text-xs uppercase tracking-wider',
                Number(sceneNum) === currentScene ? 'text-primary' : 'text-muted-foreground'
              )}>
                Scene {sceneNum}
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>
            
            <div className="space-y-2 pl-2">
              {entries.map(entry => (
                <div
                  key={entry.id}
                  className={cn(
                    'text-sm py-2 border-l-2 pl-3',
                    entry.isCallback ? 'border-l-coherence' : 'border-l-border'
                  )}
                >
                  <p className="text-foreground leading-relaxed">{entry.narration}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-muted-foreground">
                      {entry.playerName}
                    </span>
                    <span className={cn(
                      'text-[10px] px-1.5 py-0.5 rounded',
                      entry.cardPlayed.type === 'element' && 'bg-yellow-400/20 text-yellow-400',
                      entry.cardPlayed.type === 'event' && 'bg-red-400/20 text-red-400',
                      entry.cardPlayed.type === 'move' && 'bg-blue-400/20 text-blue-400'
                    )}>
                      {entry.cardPlayed.name}
                    </span>
                    {entry.isCallback && (
                      <Link2 className="w-3 h-3 text-coherence" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
    </div>
  );
}
