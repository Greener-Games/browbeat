import type { CardResult, Outcome, Round, RoundInput } from '@/types/game';
import { shuffle } from '@/utils/shuffle';

/** Every rule of a round, as pure functions: `Round` in, `Round` out. */

export const STEADY_MS = 800;
export const COUNTDOWN_MS = 3000;
export const VERDICT_MS = 550;

/** Shuffles a deck with cards nobody has seen yet at the front. */
export function dealCards(
  cards: readonly string[],
  seen: readonly string[],
  random?: () => number,
): string[] {
  const seenCards = new Set(seen);
  const fresh = cards.filter((card) => !seenCards.has(card));
  const stale = cards.filter((card) => seenCards.has(card));
  return [...shuffle(fresh, random), ...shuffle(stale, random)];
}

/** Sets up a round that waits for the phone to be in place. */
export function createRound(cards: string[], seconds: number): Round {
  return {
    phase: 'ready',
    cards,
    index: 0,
    results: [],
    steadyMs: 0,
    countdownMs: COUNTDOWN_MS,
    remainingMs: seconds * 1000,
    verdictMs: 0,
  };
}

/** Begins the 3, 2, 1. Also used to carry on after a pause. */
export function startCountdown(round: Round): Round {
  if (round.phase !== 'ready') return round;
  return { ...round, phase: 'countdown', steadyMs: 0, countdownMs: COUNTDOWN_MS };
}

/** Records an answer. Ignored unless a card is showing, so stray input can't score. */
export function answer(round: Round, outcome: Exclude<Outcome, 'timeout'>): Round {
  if (round.phase !== 'playing') return round;
  return {
    ...round,
    phase: 'verdict',
    verdictMs: 0,
    results: [...round.results, { card: round.cards[round.index], outcome }],
  };
}

function nextCard(round: Round): Round {
  const index = round.index + 1;
  return { ...round, index, phase: index < round.cards.length ? 'playing' : 'over' };
}

/** Stops the clock and goes back to waiting, keeping the score and the time left. */
export function pauseRound(round: Round): Round {
  if (round.phase === 'over' || round.phase === 'ready') return round;
  const settled = round.phase === 'verdict' ? nextCard(round) : round;
  return settled.phase === 'over' ? settled : { ...settled, phase: 'ready', steadyMs: 0 };
}

function runOutOfTime(round: Round): Round {
  const isCardShowing = round.phase === 'playing';
  const results: CardResult[] = isCardShowing
    ? [...round.results, { card: round.cards[round.index], outcome: 'timeout' }]
    : round.results;
  return { ...round, phase: 'over', remainingMs: 0, results };
}

/** Moves the round forward by however much time has passed. */
export function stepRound(round: Round, elapsedMs: number, input: RoundInput): Round {
  switch (round.phase) {
    case 'ready': {
      const steadyMs = input.inPosition ? round.steadyMs + elapsedMs : 0;
      const next = { ...round, steadyMs };
      return steadyMs >= STEADY_MS ? startCountdown(next) : next;
    }
    case 'countdown': {
      const countdownMs = round.countdownMs - elapsedMs;
      return countdownMs > 0 ? { ...round, countdownMs } : { ...round, phase: 'playing' };
    }
    case 'playing': {
      const next = { ...round, remainingMs: round.remainingMs - elapsedMs };
      return next.remainingMs > 0 ? next : runOutOfTime(next);
    }
    case 'verdict': {
      const next = {
        ...round,
        remainingMs: round.remainingMs - elapsedMs,
        verdictMs: round.verdictMs + elapsedMs,
      };
      if (next.remainingMs <= 0) return runOutOfTime(next);
      return next.verdictMs >= VERDICT_MS && input.isLevel ? nextCard(next) : next;
    }
    default:
      return round;
  }
}

/** Counts correct answers. */
export function scoreOf(results: readonly CardResult[]): number {
  return results.filter((result) => result.outcome === 'correct').length;
}

const GREAT_SECONDS_PER_CARD = 10;

/** Whether a round deserves the crown: one right answer every ten seconds or better. */
export function isGreatScore(score: number, seconds: number): boolean {
  return score * GREAT_SECONDS_PER_CARD >= seconds;
}
