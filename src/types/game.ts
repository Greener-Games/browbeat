/** What the eyebrows are doing. They're the game's only character, so they carry its reactions. */
export type Mood = 'calm' | 'raised' | 'furrowed' | 'worried';

/** Tile and card colours. Each maps to a `--color-tone-*` token in main.css. */
export type Tone = 'sun' | 'pink' | 'mint' | 'tangerine' | 'lime' | 'sky' | 'lilac';

export interface Deck {
  id: string;
  name: string;
  blurb: string;
  tone: Tone;
  mood: Mood;
  cards: string[];
}

/** `timeout` is the card still showing when the clock hit zero. */
export type Outcome = 'correct' | 'pass' | 'timeout';

export interface CardResult {
  card: string;
  outcome: Outcome;
}

/** `hand`: the clue-giver holds the phone and presses buttons. `forehead`: the guesser tilts it. */
export type PlayStyle = 'hand' | 'forehead';

export type RoundPhase = 'ready' | 'countdown' | 'playing' | 'verdict' | 'over';

export interface Round {
  phase: RoundPhase;
  cards: string[];
  index: number;
  results: CardResult[];
  /** How long the phone has been held still and upright, waiting to start. */
  steadyMs: number;
  countdownMs: number;
  remainingMs: number;
  verdictMs: number;
}

/** What the sensors say at the moment the clock ticks. */
export interface RoundInput {
  /** Phone is upright, sideways and facing the room, so the countdown can begin. */
  inPosition: boolean;
  /** Phone has come back up after a tilt, so the next card is safe to show. */
  isLevel: boolean;
}
