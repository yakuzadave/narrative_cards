import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
  genreName?: string;
}

export function RulesModal({ open, onClose, genreName = 'Noir Narratives' }: RulesModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{genreName} — Quick Rules</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6 text-sm">
            <section>
              <h3 className="font-display text-primary mb-2">Goal</h3>
              <p className="text-muted-foreground">
                Collaboratively tell a story over 9 scenes. Score points by resolving plot threads 
                and matching your secret Theme Agenda.
              </p>
            </section>

            <Separator />

            <section>
              <h3 className="font-display text-primary mb-2">The Meters</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><span className="text-tension font-medium">Tension (0-10):</span> How intense things are. Needed to Resolve facts.</li>
                <li><span className="text-coherence font-medium">Coherence (0-10):</span> How well the story hangs together. Lost when you contradict facts.</li>
              </ul>
            </section>

            <Separator />

            <section>
              <h3 className="font-display text-primary mb-2">Turn Structure</h3>
              <p className="text-muted-foreground mb-2">
                Each scene has a prompt and a Spotlight player. In turn order, each player plays exactly one card 
                from their hand, then draws a new card.
              </p>
            </section>

            <Separator />

            <section>
              <h3 className="font-display text-primary mb-2">Card Types</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><span className="text-yellow-400 font-medium">Element:</span> Create a new Fact. Secrets stay hidden until revealed.</li>
                <li><span className="text-red-400 font-medium">Event:</span> Change the situation. Usually adjusts Tension/Coherence.</li>
                <li><span className="text-blue-400 font-medium">Move:</span> Narrative actions that shape the story structure.</li>
              </ul>
            </section>

            <Separator />

            <section>
              <h3 className="font-display text-primary mb-2">Key Moves</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>Introduce:</strong> Create a new Fact. +1 Coherence if you reference an existing one.</li>
                <li><strong>Complicate:</strong> +1 Tension. Add a complication to a Fact.</li>
                <li><strong>Reveal:</strong> Flip a Secret. +1 Coherence if linked to a Fact.</li>
                <li><strong>Callback:</strong> Reference an earlier Fact. +1 Coherence.</li>
                <li><strong>Resolve:</strong> Costs 2 Tension. Mark a Fact resolved. +2 points to you, +1 to the creator.</li>
              </ul>
            </section>

            <Separator />

            <section>
              <h3 className="font-display text-primary mb-2">Contradictions</h3>
              <p className="text-muted-foreground">
                If you contradict an established Fact, you can pay 1 Coherence to retcon, or cancel your action.
              </p>
            </section>

            <Separator />

            <section>
              <h3 className="font-display text-primary mb-2">Game End</h3>
              <p className="text-muted-foreground mb-2">
                After 9 scenes (3 per Act), the game ends. The final scene must include at least one Resolve.
              </p>
              <p className="text-muted-foreground">
                In scoring, each player can mark up to 3 log entries matching their Theme Agenda for +1 point each. 
                Highest score wins!
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
