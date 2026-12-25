import { describe, expect, it } from 'vitest';
import * as rules from '@/services/round.service';
import type { Round, RoundInput } from '@/types/game';

const HELD: RoundInput = { inPosition: true, isLevel: true };
const AWAY: RoundInput = { inPosition: false, isLevel: false };
const TILTED: RoundInput = { inPosition: false, isLevel: false };

function playing(cards = ['a', 'b', 'c'], seconds = 60): Round {
  const counting = rules.startCountdown(rules.createRound(cards, seconds));
  return rules.stepRound(counting, rules.COUNTDOWN_MS, HELD);
}

describe('starting', () => {
  it('needs the phone held still, not just waved past', () => {
    let round = rules.createRound(['a'], 60);
    round = rules.stepRound(round, 500, HELD);
    round = rules.stepRound(round, 50, AWAY);
    round = rules.stepRound(round, 500, HELD);
    expect(round.phase).toBe('ready');
    expect(rules.stepRound(round, 400, HELD).phase).toBe('countdown');
  });

  it('does not use up round time on the countdown', () => {
    expect(playing().phase).toBe('playing');
    expect(playing().remainingMs).toBe(60_000);
  });
});

describe('answering', () => {
  it('scores once and holds the next card back until the phone is level', () => {
    let round = rules.answer(playing(), 'correct');
    expect(rules.answer(round, 'correct')).toBe(round);
    round = rules.stepRound(round, 2000, TILTED);
    expect(round.phase).toBe('verdict');
    round = rules.stepRound(round, 50, HELD);
    expect(round.phase).toBe('playing');
    expect(round.cards[round.index]).toBe('b');
    expect(rules.scoreOf(round.results)).toBe(1);
  });

  it('ends early when the deck runs out', () => {
    const round = rules.stepRound(rules.answer(playing(['a']), 'pass'), rules.VERDICT_MS, HELD);
    expect(round.phase).toBe('over');
    expect(round.results).toHaveLength(1);
  });
});

describe('the clock', () => {
  it('records the card showing at zero as out of time', () => {
    const round = rules.stepRound(playing(), 60_000, HELD);
    expect(round.phase).toBe('over');
    expect(round.results).toEqual([{ card: 'a', outcome: 'timeout' }]);
  });

  it('keeps an answer given just before zero', () => {
    const answered = rules.answer(rules.stepRound(playing(), 59_900, HELD), 'correct');
    const round = rules.stepRound(answered, 200, HELD);
    expect(round.results).toEqual([{ card: 'a', outcome: 'correct' }]);
  });

  it('pauses without losing time, score or place', () => {
    const answered = rules.answer(rules.stepRound(playing(), 10_000, HELD), 'correct');
    const paused = rules.pauseRound(answered);
    expect(paused).toMatchObject({ phase: 'ready', remainingMs: 50_000, index: 1 });
    expect(rules.stepRound(paused, 5000, AWAY).remainingMs).toBe(50_000);
  });
});

describe('dealCards', () => {
  it('puts unseen cards first', () => {
    const dealt = rules.dealCards(['a', 'b', 'c', 'd'], ['a', 'c']);
    expect(dealt.slice(0, 2).sort()).toEqual(['b', 'd']);
    expect(dealt).toHaveLength(4);
  });
});
