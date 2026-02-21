import { useRef, useState } from 'react';

import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  ChevronRight,
  Layers,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
} from 'lucide-react';

import { ContradictionModal } from '@/components/game/ContradictionModal';
import { FactsList } from '@/components/game/FactsList';
import { Meter } from '@/components/game/Meter';
import { PlayCardModal } from '@/components/game/PlayCardModal';
import { PlayerHand } from '@/components/game/PlayerHand';
import { RulesModal } from '@/components/game/RulesModal';
import { SceneLog } from '@/components/game/SceneLog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { getGenrePack } from '@/data/gameContent';
import { GameState } from '@/types/gameTypes';

interface GameplayScreenProps {
  gameState: GameState;
  onPlayCard: (
    playerId: string,
    cardId: string,
    targetFactId?: string,
    narrationText?: string,
    chosenEffect?: string,
  ) => void;
  onAdjustMeter: (meter: 'tension' | 'coherence', delta: number) => void;
  onNextScene: () => void;
  onReset: () => void;
  onRetcon: () => void;
  onAddFact: (text: string, creatorId: string, isSecret: boolean) => void;
}

export function GameplayScreen({
  gameState,
  onPlayCard,
  onAdjustMeter,
  onNextScene,
  onReset,
  onRetcon,
  onAddFact,
}: GameplayScreenProps) {
  const [selectedCardId, setSelectedCardId] = useState<string | undefined>();
  const [showPlayModal, setShowPlayModal] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showContradiction, setShowContradiction] = useState(false);
  const [factText, setFactText] = useState('');
  const [factIsSecret, setFactIsSecret] = useState(false);
  const [dismissedActBreak, setDismissedActBreak] = useState<number>(0);
  const factInputRef = useRef<HTMLInputElement>(null);

  const genrePack = getGenrePack(gameState.genrePackId);
  const genreName = genrePack?.name ?? 'Narrative Game';

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const selectedCard = currentPlayer?.hand.find(c => c.id === selectedCardId);

  const handleSelectCard = (cardId: string) => {
    setSelectedCardId(cardId);
    setShowPlayModal(true);
  };

  const handleConfirmPlay = (targetFactId?: string, narrationText?: string, chosenEffect?: string) => {
    if (selectedCardId && currentPlayer) {
      onPlayCard(currentPlayer.id, selectedCardId, targetFactId, narrationText, chosenEffect);
    }
    setSelectedCardId(undefined);
    setShowPlayModal(false);
  };

  const spotlightPlayer = gameState.players.find(p => p.id === gameState.currentScene?.spotlightPlayerId);

  // Show act-break banner when entering scene 4 (Act 2) or scene 7 (Act 3)
  const currentAct = gameState.currentScene?.act ?? 1;
  const isActOpeningScene = (gameState.sceneCount === 4 || gameState.sceneCount === 7) &&
    gameState.playersPlayedThisScene.length === 0;
  const showActBreak = isActOpeningScene && dismissedActBreak !== gameState.sceneCount;

  const handleSubmitFact = () => {
    const text = factText.trim();
    if (!text || !currentPlayer) return;
    onAddFact(text, currentPlayer.id, factIsSecret);
    setFactText('');
    setFactIsSecret(false);
    factInputRef.current?.focus();
  };

  return (
    <div className="min-h-screen p-2 md:p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-xl md:text-2xl gold-text">{genreName}</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowContradiction(true)}
              className="text-xs text-tension border-tension/30 hover:bg-tension/10"
            >
              <AlertTriangle className="w-4 h-4 mr-1" />
              Contradiction
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowRules(true)}
              className="text-xs"
            >
              <BookOpen className="w-4 h-4 mr-1" />
              Rules
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onReset}
              className="text-xs text-destructive hover:text-destructive"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>
        </div>

        {/* Act Break Banner */}
        {showActBreak && (
          <div className="noir-card p-4 border-gold/50 bg-gold/5 text-center">
            <p className="font-display text-2xl gold-text mb-1">Act {currentAct} Begins</p>
            <p className="text-sm text-muted-foreground italic mb-3">
              {currentAct === 2
                ? 'The story deepens. Complications mount and alliances shift.'
                : 'The final act. Time to face what you have built — and bring it home.'}
            </p>
            <button
              type="button"
              onClick={() => setDismissedActBreak(gameState.sceneCount)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
            >
              Continue to Scene {gameState.sceneCount}
            </button>
          </div>
        )}

        {/* Scene Info */}
        {gameState.currentScene && (
          <div className="noir-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-display text-sm text-muted-foreground uppercase tracking-wider">
                    Act {gameState.currentScene.act}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="font-display text-sm text-primary">
                    Scene {gameState.sceneCount} of 9
                  </span>
                  {spotlightPlayer && (
                    <>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-sm">
                        Spotlight: <span className="text-primary">{spotlightPlayer.name}</span>
                      </span>
                    </>
                  )}
                </div>
                <p className="text-lg italic text-foreground">
                  "{gameState.currentScene.promptText}"
                </p>
              </div>

              <div className="flex gap-2">
                <Meter
                  label="Tension"
                  value={gameState.tension}
                  max={10}
                  type="tension"
                  onAdjust={(delta) => onAdjustMeter('tension', delta)}
                  tooltipText="Measures story intensity. Required to Resolve facts."
                />
                <Meter
                  label="Coherence"
                  value={gameState.coherence}
                  max={10}
                  type="coherence"
                  onAdjust={(delta) => onAdjustMeter('coherence', delta)}
                  tooltipText="Measures story consistency. Lost when contradicting facts."
                />
              </div>
            </div>

            {/* Deck / discard count */}
            <div className="flex items-center gap-1.5 mt-3 text-xs text-muted-foreground">
              <Layers className="w-3.5 h-3.5" />
              <span>{gameState.drawDeck.length} in deck</span>
              <span className="text-border">·</span>
              <span>{gameState.discardPile.length} discarded</span>
            </div>
          </div>
        )}

        {/* Scene End State */}
        {gameState.phase === 'scene-end' && (
          <div className="noir-card p-4 border-primary/50">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-display text-lg">Scene Complete!</p>
                <p className="text-sm text-muted-foreground">
                  All players have contributed. Ready to move on?
                </p>
              </div>
              
              {gameState.needsResolution ? (
                <div className="flex items-center gap-2 text-destructive">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm">Final scene needs at least one Resolve!</span>
                </div>
              ) : (
                <Button onClick={onNextScene} className="noir-button">
                  {gameState.sceneCount >= 9 ? 'End Game' : 'Next Scene'}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Players Column */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm uppercase tracking-wider text-muted-foreground">
              Players
              {gameState.phase === 'play' && currentPlayer && (
                <span className="ml-2 text-primary">— {currentPlayer.name}'s turn</span>
              )}
            </h2>
            {gameState.players.map((player, index) => (
              <PlayerHand
                key={player.id}
                player={player}
                isCurrentPlayer={index === gameState.currentPlayerIndex && gameState.phase === 'play'}
                isSpotlight={player.id === gameState.currentScene?.spotlightPlayerId}
                onPlayCard={handleSelectCard}
                selectedCardId={selectedCardId}
                hasPlayedThisScene={gameState.playersPlayedThisScene.includes(player.id)}
              />
            ))}
          </div>

          {/* Side Panel */}
          <div className="space-y-4">
            <Tabs defaultValue="facts" className="noir-card">
              <TabsList className="w-full bg-secondary">
                <TabsTrigger value="facts" className="flex-1 text-xs">Story Facts</TabsTrigger>
                <TabsTrigger value="log" className="flex-1 text-xs">Scene Log</TabsTrigger>
              </TabsList>
              <div className="p-4">
                <TabsContent value="facts" className="mt-0">
                  <FactsList facts={gameState.facts} />
                  {gameState.phase === 'play' && currentPlayer && (
                    <div className="mt-3 pt-3 border-t border-border space-y-2">
                      <Label className="text-xs text-muted-foreground">Add story fact</Label>
                      <div className="flex gap-1.5">
                        <Input
                          ref={factInputRef}
                          value={factText}
                          onChange={e => setFactText(e.target.value)}
                          onKeyDown={e => { if (e.key === 'Enter') handleSubmitFact(); }}
                          placeholder="Enter a story fact…"
                          className="h-8 text-xs"
                          aria-label="New fact text"
                        />
                        <button
                          type="button"
                          onClick={() => setFactIsSecret(s => !s)}
                          className="shrink-0 p-1.5 rounded border border-border hover:bg-secondary transition-colors"
                          title={factIsSecret ? 'Mark as public' : 'Mark as secret'}
                          aria-label={factIsSecret ? 'Mark as public' : 'Mark as secret'}
                        >
                          {factIsSecret
                            ? <EyeOff className="w-4 h-4 text-purple-400" />
                            : <Eye className="w-4 h-4 text-muted-foreground" />}
                        </button>
                        <button
                          type="button"
                          onClick={handleSubmitFact}
                          disabled={!factText.trim()}
                          className="shrink-0 p-1.5 rounded bg-primary/20 hover:bg-primary/30 disabled:opacity-40 transition-colors"
                          aria-label="Add fact"
                        >
                          <Plus className="w-4 h-4 text-primary" />
                        </button>
                      </div>
                    </div>
                  )}
                </TabsContent>
                <TabsContent value="log" className="mt-0">
                  <SceneLog log={gameState.log} currentScene={gameState.sceneCount} />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>

      <PlayCardModal
        open={showPlayModal}
        onClose={() => {
          setShowPlayModal(false);
          setSelectedCardId(undefined);
        }}
        card={selectedCard || null}
        facts={gameState.facts}
        tension={gameState.tension}
        onConfirm={handleConfirmPlay}
      />

      <RulesModal open={showRules} onClose={() => setShowRules(false)} genreName={genreName} />
      <ContradictionModal
        open={showContradiction}
        coherence={gameState.coherence}
        onRetcon={() => {
          onRetcon();
          setShowContradiction(false);
        }}
        onCancel={() => setShowContradiction(false)}
      />
    </div>
  );
}
