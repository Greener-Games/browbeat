import { describe, expect, it } from 'vitest';
import { COSTUMES } from '@/data/costumes';
import { ALL_DECKS } from '@/data/series';
import { isGreatScore } from '@/services/round.service';

describe('the mascot', () => {
  it('has a costume for every deck, and none left over', () => {
    expect(Object.keys(COSTUMES).sort()).toEqual(ALL_DECKS.map((deck) => deck.id).sort());
  });

  it('wears a crown for one right answer every ten seconds', () => {
    expect(isGreatScore(6, 60)).toBe(true);
    expect(isGreatScore(5, 60)).toBe(false);
  });
});
