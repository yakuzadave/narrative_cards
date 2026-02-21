import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { GameCard as GameCardType } from '@/data/gameContent';
import { Fact } from '@/types/gameTypes';

import { FactsList } from './FactsList';
import { GameCard } from './GameCard';

interface PlayCardModalProps {
  open: boolean;
  onClose: () => void;
  card: GameCardType | null;
  facts: Fact[];
  tension: number;
  onConfirm: (targetFactId?: string, narrationText?: string, chosenEffect?: string) => void;
}

export function PlayCardModal({ open, onClose, card, facts, tension, onConfirm }: PlayCardModalProps) {
  const [selectedFactId, setSelectedFactId] = useState<string | undefined>();
  const [narrationText, setNarrationText] = useState('');
  const [chosenEffect, setChosenEffect] = useState<string | undefined>();

  if (!card) return null;

  const needsFactSelection = ['Complicate', 'Callback', 'Resolve', 'Reveal'].includes(card.name);
  const canTargetFact = needsFactSelection || card.name === 'Confront';
  const needsNarration = ['Introduce', 'Complicate', 'Confront'].includes(card.name) || 
                         card.type === 'element' || card.type === 'event';

  const choiceOptions = (() => {
    const effect = card.effect ?? '';
    const idx = effect.indexOf('Choose:');
    if (idx === -1) return [] as string[];
    const after = effect.slice(idx + 'Choose:'.length).trim();
    const untilPeriod = after.split('.').shift() ?? after;
    const options = untilPeriod
      .split(' OR ')
      .map((s) => s.trim())
      .filter(Boolean);
    return options;
  })();
  const needsChoice = choiceOptions.length >= 2;
  
  const canResolve = card.name !== 'Resolve' || tension >= 2;
  
  const openFacts = facts.filter(f => f.status === 'open' && f.revealed);
  const secretFacts = facts.filter(f => f.isSecret && !f.revealed);
  
  const availableFacts = card.name === 'Reveal' ? secretFacts : openFacts;

  const canConfirm = () => {
    if (!canResolve) return false;
    if (needsFactSelection && !selectedFactId && availableFacts.length > 0) return false;
    if (needsChoice && !chosenEffect) return false;
    // Confront and Callback don't require narration text
    if (needsNarration && !narrationText.trim() && card.name !== 'Callback' && card.name !== 'Confront') return false;
    return true;
  };

  const handleConfirm = () => {
    onConfirm(selectedFactId, narrationText, chosenEffect);
    setSelectedFactId(undefined);
    setNarrationText('');
    setChosenEffect(undefined);
  };

  const handleClose = () => {
    setSelectedFactId(undefined);
    setNarrationText('');
    setChosenEffect(undefined);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">Play Card</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex justify-center">
            <GameCard card={card} />
          </div>

          {!canResolve && (
            <div className="p-3 bg-destructive/20 border border-destructive/50 rounded text-sm text-destructive">
              Resolve requires 2 Tension (current: {tension})
            </div>
          )}

          {canTargetFact && availableFacts.length > 0 && (
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                {card.name === 'Reveal' ? 'Select a secret to reveal:'
                  : card.name === 'Confront' ? 'Optional: Aim accusation at a fact:'
                  : 'Select a fact to target:'}
              </p>
              <FactsList
                facts={availableFacts}
                selectable
                selectedFactId={selectedFactId}
                onSelectFact={setSelectedFactId}
              />
            </div>
          )}

          {canTargetFact && availableFacts.length === 0 && needsFactSelection && (
            <div className="p-3 bg-secondary rounded text-sm text-muted-foreground">
              {card.name === 'Reveal' 
                ? 'No secrets available to reveal.' 
                : 'No open facts available. This card will have reduced effect.'}
            </div>
          )}

          {needsNarration && (
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                {card.type === 'element' || card.name === 'Introduce'
                  ? 'Describe the new fact:'
                  : 'Describe what happens:'}
              </p>
              <Textarea
                value={narrationText}
                onChange={(e) => setNarrationText(e.target.value)}
                placeholder="Write your narration..."
                className="bg-input border-border min-h-[80px]"
              />
            </div>
          )}

          {needsChoice && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Choose an effect:</p>
              <RadioGroup
                value={chosenEffect}
                onValueChange={(v) => setChosenEffect(v)}
                className="space-y-2"
              >
                {choiceOptions.map((opt) => {
                  const id = `choice-${opt.replace(/\s+/g, '-').toLowerCase()}`;
                  return (
                    <div key={opt} className="flex items-center gap-3 rounded border border-border bg-secondary/40 px-3 py-2">
                      <RadioGroupItem value={opt} id={id} />
                      <Label htmlFor={id} className="cursor-pointer">
                        {opt}
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
            </div>
          )}

          {card.name === 'Introduce' && facts.length > 0 && (
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                Optional: Reference an existing fact for +1 Coherence
              </p>
              <FactsList
                facts={openFacts}
                selectable
                selectedFactId={selectedFactId}
                onSelectFact={setSelectedFactId}
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>Cancel</Button>
          <Button 
            onClick={handleConfirm} 
            disabled={!canConfirm()}
            className="noir-button"
          >
            Play Card
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
