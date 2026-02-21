/**
 * gameContent — validation tests
 *
 * These tests act as a contract for the content data.  They ensure that every
 * genre pack is structurally complete and that the card definitions follow the
 * rules that the game engine depends on (canonical move names, parseable event
 * effects, minimum prompt counts, etc.).
 */
import { describe, expect, it } from 'vitest';

import { GENRE_PACKS, getGenrePack } from '@/data/gameContent';

const CANONICAL_MOVE_NAMES = ['Introduce', 'Complicate', 'Reveal', 'Callback', 'Resolve', 'Confront'];
const MIN_PROMPTS_PER_ACT = 3;

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------

describe('GENRE_PACKS registry', () => {
  it('contains at least one pack', () => {
    expect(GENRE_PACKS.length).toBeGreaterThanOrEqual(1);
  });

  it('getGenrePack returns the correct pack by id', () => {
    GENRE_PACKS.forEach(pack => {
      expect(getGenrePack(pack.id)).toBe(pack);
    });
  });

  it('returns undefined for unknown ids', () => {
    expect(getGenrePack('nonexistent-pack-xyz')).toBeUndefined();
  });

  it('all pack ids are unique', () => {
    const ids = GENRE_PACKS.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('noir pack exists', () => {
    expect(getGenrePack('noir')).toBeDefined();
  });
});

// ---------------------------------------------------------------------------
// Per-pack structural tests
// ---------------------------------------------------------------------------

describe.each(GENRE_PACKS)('$name ($id) pack structure', (pack) => {
  it('has required metadata fields', () => {
    expect(pack.name).toBeTruthy();
    expect(pack.tagline).toBeTruthy();
    expect(pack.icon).toBeTruthy();
  });

  it('has at least 6 characters', () => {
    expect(pack.characters.length).toBeGreaterThanOrEqual(6);
  });

  it('has at least 6 theme agendas', () => {
    expect(pack.themeAgendas.length).toBeGreaterThanOrEqual(6);
  });

  it('all character ids are unique within the pack', () => {
    const ids = pack.characters.map(c => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all theme agenda ids are unique within the pack', () => {
    const ids = pack.themeAgendas.map(a => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('each character has name, need, flaw, and traits', () => {
    pack.characters.forEach(c => {
      expect(c.name).toBeTruthy();
      expect(c.need).toBeTruthy();
      expect(c.flaw).toBeTruthy();
      expect(Array.isArray(c.traits)).toBe(true);
      expect(c.traits.length).toBeGreaterThan(0);
    });
  });

  it('each theme agenda has name, description, and keywords', () => {
    pack.themeAgendas.forEach(a => {
      expect(a.name).toBeTruthy();
      expect(a.description).toBeTruthy();
      expect(Array.isArray(a.keywords)).toBe(true);
      expect(a.keywords.length).toBeGreaterThan(0);
    });
  });

  // Card definitions
  it('has at least 6 move cards', () => {
    const moves = pack.gameCards.filter(c => c.type === 'move');
    expect(moves.length).toBeGreaterThanOrEqual(6);
  });

  it('has at least 4 element cards', () => {
    expect(pack.gameCards.filter(c => c.type === 'element').length).toBeGreaterThanOrEqual(4);
  });

  it('has at least 4 event cards', () => {
    expect(pack.gameCards.filter(c => c.type === 'event').length).toBeGreaterThanOrEqual(4);
  });

  it('all card definition ids are unique within the pack', () => {
    const ids = pack.gameCards.map(c => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all canonical move names are present', () => {
    const moveNames = pack.gameCards.filter(c => c.type === 'move').map(c => c.name);
    CANONICAL_MOVE_NAMES.forEach(name => {
      expect(moveNames).toContain(name);
    });
  });

  it('event card effects are parseable (contain Tension or Coherence token)', () => {
    pack.gameCards
      .filter(c => c.type === 'event')
      .forEach(card => {
        const hasTension = card.effect.includes('Tension');
        const hasCoherence = card.effect.includes('Coherence');
        const isChoose = card.effect.startsWith('Choose:');
        expect(hasTension || hasCoherence || isChoose).toBe(true);
      });
  });

  it('Choose: event effects contain " OR " between options', () => {
    pack.gameCards
      .filter(c => c.type === 'event' && c.effect.startsWith('Choose:'))
      .forEach(card => {
        expect(card.effect).toMatch(/ OR /);
      });
  });

  it('secret element cards have subtype "secret"', () => {
    pack.gameCards
      .filter(c => c.type === 'element' && c.subtype === 'secret')
      .forEach(card => {
        expect(card.subtype).toBe('secret');
      });
  });

  // Prompts
  it(`has at least ${MIN_PROMPTS_PER_ACT} prompts per act`, () => {
    [1, 2, 3].forEach(act => {
      const count = pack.scenePrompts.filter(p => p.act === act).length;
      expect(count).toBeGreaterThanOrEqual(MIN_PROMPTS_PER_ACT);
    });
  });

  it('all prompt ids are unique within the pack', () => {
    const ids = pack.scenePrompts.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all prompts have non-empty text and mood', () => {
    pack.scenePrompts.forEach(p => {
      expect(p.text).toBeTruthy();
      expect(p.mood).toBeTruthy();
    });
  });
});
