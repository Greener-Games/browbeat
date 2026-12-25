import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { DECKS } from '@/data/decks';
import { MAX_CARD_LENGTH, parseCards, useDecksStore } from '@/stores/decks.store';
import { useGameStore } from '@/stores/game.store';

describe.each(DECKS)('$name deck', ({ cards }) => {
  it('has enough cards, no repeats, and nothing too long to read', () => {
    expect(cards.length).toBeGreaterThanOrEqual(50);
    expect(new Set(cards).size).toBe(cards.length);
    expect(cards.filter((card) => card.length > MAX_CARD_LENGTH)).toEqual([]);
  });
});

it('gives every deck its own id', () => {
  expect(new Set(DECKS.map((deck) => deck.id)).size).toBe(DECKS.length);
});

it('tidies typed cards', () => {
  expect(parseCards(' Dave \n\nDave\nThe dog\n')).toEqual(['Dave', 'The dog']);
});

describe('between rounds', () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

  it('deals unseen cards first, then starts over once everything has come up', () => {
    const decks = useDecksStore();
    const game = useGameStore();
    decks.saveCustomCards(['a', 'b', 'c', 'd', 'e']);
    game.chooseDeck('custom');
    game.finish([
      { card: 'a', outcome: 'correct' },
      { card: 'b', outcome: 'pass' },
    ]);
    expect(game.deal().slice(0, 3).sort()).toEqual(['c', 'd', 'e']);
    game.finish(['c', 'd', 'e'].map((card) => ({ card, outcome: 'pass' as const })));
    expect(decks.seenCards.custom).toEqual(['c', 'd', 'e']);
  });

  it('lets a misread tilt be corrected', () => {
    const game = useGameStore();
    game.chooseDeck('animals');
    game.finish([{ card: 'Sloth', outcome: 'pass' }]);
    game.toggleResult(0);
    expect(game.score).toBe(1);
  });
});
