import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { ALL_DECKS, MIXED_DECK, SERIES } from '@/data/series';
import { useDecksStore } from '@/stores/decks.store';
import { useGameStore } from '@/stores/game.store';

const MAX_CARD_LENGTH = 32;

describe.each(ALL_DECKS)('$name deck', ({ cards }) => {
  it('has enough cards, no repeats, and nothing too long to read', () => {
    expect(cards.length).toBeGreaterThanOrEqual(50);
    expect(new Set(cards).size).toBe(cards.length);
    expect(cards.filter((card) => card.length > MAX_CARD_LENGTH)).toEqual([]);
  });
});

it('gives every deck its own id', () => {
  expect(new Set(ALL_DECKS.map((deck) => deck.id)).size).toBe(ALL_DECKS.length);
});

it('leaves seasonal cards out of the mix', () => {
  const seasonal = SERIES.find((series) => series.id === 'seasonal')!;
  expect(seasonal.decks[0].cards).toContain('Mince pie');
  expect(MIXED_DECK.cards).not.toContain('Mince pie');
});

describe('between rounds', () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

  it('deals unseen cards first, then starts over once everything has come up', () => {
    const decks = useDecksStore();
    const game = useGameStore();
    game.chooseDeck('animals');
    const deck = game.deck!;
    const [first, second, ...rest] = deck.cards;
    game.finish([
      { card: first, outcome: 'correct' },
      { card: second, outcome: 'pass' },
    ]);
    expect(game.deal().slice(-2).sort()).toEqual([first, second].sort());
    game.finish(rest.map((card) => ({ card, outcome: 'pass' as const })));
    expect(decks.seenCards.animals).toEqual(rest);
  });

  it('lets a misread tilt be corrected', () => {
    const game = useGameStore();
    game.chooseDeck('animals');
    game.finish([{ card: 'Sloth', outcome: 'pass' }]);
    game.toggleResult(0);
    expect(game.score).toBe(1);
  });
});
