/**
 * Component smoke tests
 *
 * These tests verify that components render without crashing for their key
 * prop combinations.  They are not exhaustive interaction tests — the
 * useGameState unit tests cover game logic in depth.
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { GameCard } from '@/components/game/GameCard';
import { ContradictionModal } from '@/components/game/ContradictionModal';
import { FactsList } from '@/components/game/FactsList';
import { Meter } from '@/components/game/Meter';
import { type GameCard as GameCardType } from '@/data/gameContent';
import type { Fact } from '@/types/gameTypes';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const moveCard: GameCardType = {
  id: 'test-move-1',
  type: 'move',
  name: 'Resolve',
  description: 'Bring closure to a thread',
  effect: 'Costs 2 Tension. Mark a Fact resolved.',
  keywords: ['resolve'],
};

const eventCard: GameCardType = {
  id: 'test-event-1',
  type: 'event',
  name: 'Gunshots in the Night',
  description: 'Violence erupts',
  effect: '+2 Tension. Someone is now in danger.',
  keywords: ['danger'],
};

const secretCard: GameCardType = {
  id: 'test-secret-1',
  type: 'element',
  subtype: 'secret',
  name: 'Hidden Agenda',
  description: 'Someone is not who they appear',
  effect: 'Create a secret Fact',
  keywords: ['secret'],
};

const openFact: Fact = {
  id: 'fact-1',
  text: 'The key is missing',
  creatorId: 'p1',
  creatorName: 'Alice',
  status: 'open',
  isSecret: false,
  revealed: true,
  complications: [],
  callbacks: 0,
  sceneCreated: 1,
};

const resolvedFact: Fact = {
  ...openFact,
  id: 'fact-2',
  text: 'The killer was found',
  status: 'resolved',
};

const secretFact: Fact = {
  ...openFact,
  id: 'fact-3',
  isSecret: true,
  revealed: false,
};

// ---------------------------------------------------------------------------
// GameCard
// ---------------------------------------------------------------------------

// Wrap in TooltipProvider since GameCard (compact mode) and Meter use Tooltip
import { TooltipProvider } from '@/components/ui/tooltip';
function withTooltip(ui: React.ReactElement) {
  return render(<TooltipProvider>{ui}</TooltipProvider>);
}

describe('GameCard', () => {
  it('renders card name in full mode', () => {
    render(<GameCard card={moveCard} />);
    expect(screen.getByText('Resolve')).toBeInTheDocument();
  });

  it('renders type label', () => {
    render(<GameCard card={moveCard} />);
    expect(screen.getByText('Move')).toBeInTheDocument();
  });

  it('renders "Secret" type label for secret element cards', () => {
    render(<GameCard card={secretCard} />);
    expect(screen.getByText('Secret')).toBeInTheDocument();
  });

  it('renders in compact mode without crashing', () => {
    withTooltip(<GameCard card={eventCard} compact />);
    expect(screen.getByText('Gunshots in the Night')).toBeInTheDocument();
  });

  it('calls onClick when clicked and not disabled', async () => {
    const onClick = vi.fn();
    render(<GameCard card={moveCard} onClick={onClick} />);
    screen.getByText('Resolve').closest('button')!.click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not call onClick when disabled', () => {
    const onClick = vi.fn();
    render(<GameCard card={moveCard} onClick={onClick} disabled />);
    screen.getByText('Resolve').closest('button')!.click();
    expect(onClick).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// FactsList
// ---------------------------------------------------------------------------

describe('FactsList', () => {
  it('shows empty state when no facts', () => {
    render(<FactsList facts={[]} />);
    expect(screen.getByText(/No facts established/)).toBeInTheDocument();
  });

  it('renders open fact text', () => {
    render(<FactsList facts={[openFact]} />);
    expect(screen.getByText('The key is missing')).toBeInTheDocument();
  });

  it('renders resolved fact', () => {
    render(<FactsList facts={[resolvedFact]} />);
    expect(screen.getByText('The killer was found')).toBeInTheDocument();
  });

  it('hides secret fact text when not revealed', () => {
    render(<FactsList facts={[secretFact]} />);
    expect(screen.getByText('??? (Secret)')).toBeInTheDocument();
  });

  it('filters resolved facts when filterResolved=true', () => {
    render(<FactsList facts={[openFact, resolvedFact]} filterResolved />);
    expect(screen.getByText('The key is missing')).toBeInTheDocument();
    expect(screen.queryByText('The killer was found')).not.toBeInTheDocument();
  });

  it('shows complication text', () => {
    const complicatedFact: Fact = {
      ...openFact,
      complications: ['And now it is broken too'],
    };
    render(<FactsList facts={[complicatedFact]} />);
    expect(screen.getByText('And now it is broken too')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Meter
// ---------------------------------------------------------------------------

describe('Meter', () => {
  it('renders label and value', () => {
    withTooltip(
      <Meter
        label="Tension"
        value={5}
        max={10}
        type="tension"
        onAdjust={vi.fn()}
        tooltipText="Tension meter"
      />,
    );
    expect(screen.getByText('Tension')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('calls onAdjust(+1) when + button clicked', () => {
    const onAdjust = vi.fn();
    withTooltip(
      <Meter
        label="Coherence"
        value={5}
        max={10}
        type="coherence"
        onAdjust={onAdjust}
        tooltipText="Coherence meter"
      />,
    );
    const plusBtn = screen.getByRole('button', { name: /increase coherence/i });
    plusBtn.click();
    expect(onAdjust).toHaveBeenCalledWith(1);
  });

  it('calls onAdjust(-1) when − button clicked', () => {
    const onAdjust = vi.fn();
    withTooltip(
      <Meter
        label="Tension"
        value={5}
        max={10}
        type="tension"
        onAdjust={onAdjust}
        tooltipText=""
      />,
    );
    const minusBtn = screen.getByRole('button', { name: /decrease tension/i });
    minusBtn.click();
    expect(onAdjust).toHaveBeenCalledWith(-1);
  });
});

// ---------------------------------------------------------------------------
// ContradictionModal
// ---------------------------------------------------------------------------

describe('ContradictionModal', () => {
  it('renders when open', () => {
    render(
      <ContradictionModal open coherence={5} onRetcon={vi.fn()} onCancel={vi.fn()} />,
    );
    expect(screen.getByText(/Contradiction Detected/)).toBeInTheDocument();
  });

  it('disables Retcon button when coherence is 0', () => {
    render(
      <ContradictionModal open coherence={0} onRetcon={vi.fn()} onCancel={vi.fn()} />,
    );
    const retconBtn = screen.getByRole('button', { name: /Retcon/ });
    expect(retconBtn).toBeDisabled();
  });

  it('shows coherence warning when coherence is 0', () => {
    render(
      <ContradictionModal open coherence={0} onRetcon={vi.fn()} onCancel={vi.fn()} />,
    );
    expect(screen.getByText(/Not enough Coherence/)).toBeInTheDocument();
  });

  it('calls onRetcon when Retcon button clicked', () => {
    const onRetcon = vi.fn();
    render(
      <ContradictionModal open coherence={3} onRetcon={onRetcon} onCancel={vi.fn()} />,
    );
    screen.getByRole('button', { name: /Retcon/ }).click();
    expect(onRetcon).toHaveBeenCalledOnce();
  });

  it('does not render when closed', () => {
    render(
      <ContradictionModal open={false} coherence={5} onRetcon={vi.fn()} onCancel={vi.fn()} />,
    );
    expect(screen.queryByText(/Contradiction Detected/)).not.toBeInTheDocument();
  });
});
