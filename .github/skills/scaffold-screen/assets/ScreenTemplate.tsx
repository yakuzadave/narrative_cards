import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GameState } from "@/types/gameTypes";

// ─── Replace this interface with the correct props for your screen ───────────
interface ExampleScreenProps {
  gameState: GameState;
  onAction: () => void;
}

export function ExampleScreen({ gameState, onAction }: ExampleScreenProps) {
  return (
    <div className="min-h-screen bg-background p-6 flex flex-col items-center">
      {/* Page header */}
      <h1 className="font-cinzel text-4xl text-gold mb-8">Screen Title</h1>

      {/* Main noir panel */}
      <div className="noir-card w-full max-w-4xl p-6">
        <Card className="bg-transparent border-0">
          <CardHeader>
            <CardTitle className="font-cinzel text-cream text-xl">
              Section Heading
            </CardTitle>
          </CardHeader>
          <CardContent className="font-crimson text-cream">
            {/* Screen content goes here */}
            <p className="text-cream/70">Placeholder content</p>
          </CardContent>
        </Card>
      </div>

      {/* Action button */}
      <Button
        onClick={onAction}
        className="mt-6 bg-gold text-background font-cinzel"
      >
        Continue
      </Button>
    </div>
  );
}
