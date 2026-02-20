import { AlertTriangle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ContradictionModalProps {
  open: boolean;
  onRetcon: () => void;
  onCancel: () => void;
  coherence: number;
}

export function ContradictionModal({ open, onRetcon, onCancel, coherence }: ContradictionModalProps) {
  return (
    <Dialog open={open} onOpenChange={onCancel}>
      <DialogContent className="max-w-sm bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-lg flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-tension" />
            Contradiction Detected!
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            This action conflicts with an established fact. What would you like to do?
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <Button
            onClick={onRetcon}
            disabled={coherence < 1}
            className="w-full justify-between"
            variant="outline"
          >
            <span>Retcon (rewrite history)</span>
            <span className="text-coherence">-1 Coherence</span>
          </Button>
          
          <Button
            onClick={onCancel}
            className="w-full"
            variant="secondary"
          >
            Cancel and choose different action
          </Button>
        </div>

        {coherence < 1 && (
          <p className="text-xs text-destructive text-center">
            Not enough Coherence to retcon!
          </p>
        )}

        <DialogFooter className="text-xs text-muted-foreground">
          Current Coherence: {coherence}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
