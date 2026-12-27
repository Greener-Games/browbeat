import { describe, expect, it } from 'vitest';
import { COSTUMES } from '@/data/costumes';
import { RULE_ACTS } from '@/data/dogMoods';
import { RULES } from '@/data/rules';
import { ALL_DECKS } from '@/data/series';
import { isGreatScore } from '@/services/round.service';

describe('the mascot', () => {
  it('has a costume for every deck, and none left over', () => {
    expect(Object.keys(COSTUMES).sort()).toEqual(ALL_DECKS.map((deck) => deck.id).sort());
  });

  it('can act out every clue rule', () => {
    expect(Object.keys(RULE_ACTS).sort()).toEqual(Object.keys(RULES).sort());
  });

  it('wears a crown for one right answer every ten seconds', () => {
    expect(isGreatScore(6, 60)).toBe(true);
    expect(isGreatScore(5, 60)).toBe(false);
  });
});
