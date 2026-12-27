import type { RuleId } from '@/types/game';

/** His expressions. SausageDog.vue draws them. */
export interface DogFace {
  eyes: 'open' | 'wide' | 'happy' | 'shut';
  /** Which way his pupils point. */
  look: [x: number, y: number];
  mouth: 'smile' | 'open' | 'sad' | 'flat' | 'zip' | 'pant';
  ears: 'down' | 'flying' | 'back' | 'up';
}

export type DogMood =
  | 'calm'
  | 'chatty'
  | 'zipped'
  | 'humming'
  | 'happy'
  | 'sad'
  | 'panic'
  | 'stunned';

export const DOG_FACES: Record<DogMood, DogFace> = {
  calm: { eyes: 'open', look: [4, 1], mouth: 'smile', ears: 'down' },
  chatty: { eyes: 'open', look: [4, -2], mouth: 'open', ears: 'down' },
  zipped: { eyes: 'open', look: [5, -5], mouth: 'zip', ears: 'down' },
  humming: { eyes: 'shut', look: [0, 0], mouth: 'smile', ears: 'down' },
  happy: { eyes: 'happy', look: [0, 0], mouth: 'open', ears: 'flying' },
  sad: { eyes: 'open', look: [-2, 5], mouth: 'sad', ears: 'down' },
  panic: { eyes: 'wide', look: [0, 0], mouth: 'pant', ears: 'back' },
  stunned: { eyes: 'wide', look: [-8, 7], mouth: 'flat', ears: 'up' },
};

/** How he shows each clue rule on the setup screen, on top of his costume. */
export const RULE_ACTS: Record<RuleId, { mood: DogMood; prop?: string; disguise?: string }> = {
  anything: { mood: 'calm' },
  'one-word': {
    mood: 'chatty',
    prop: `
      <g transform="translate(372 14)">
        <path d="M-40 -34H40A14 14 0 0 1 54 -20V10A14 14 0 0 1 40 24H-14L-34 42L-32 24H-40A14 14 0 0 1 -54 10V-20A14 14 0 0 1 -40 -34Z" fill="var(--color-paper)"/>
        <path d="M0 -20V-2" stroke="var(--color-red)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="0" cy="13" r="5.5" fill="var(--color-red)"/>
      </g>
    `,
  },
  'no-talking': { mood: 'zipped' },
  noises: {
    mood: 'chatty',
    prop: `
      <path d="M358 116L384 104M362 136H390M356 156L380 170" stroke="var(--color-ink)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    `,
  },
  'in-character': {
    mood: 'calm',
    disguise: `
      <path d="M276 74H280M247 72L226 66" stroke="var(--color-ink)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="262" cy="76" r="17" fill="none" stroke="var(--color-ink)" stroke-width="5"/>
      <circle cx="294" cy="76" r="17" fill="none" stroke="var(--color-ink)" stroke-width="5"/>
      <path d="M318 118Q300 104 286 116Q276 126 262 116Q270 138 292 130Q306 126 318 118Z" fill="var(--color-ink)"/>
    `,
  },
  hum: {
    mood: 'humming',
    prop: `
      <g transform="translate(362 70)">
        <path d="M0 0V-34L20 -39V-7" stroke="var(--color-ink)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="-6" cy="1" r="7" fill="var(--color-ink)"/>
        <circle cx="14" cy="-6" r="7" fill="var(--color-ink)"/>
      </g>
      <g transform="translate(390 30) scale(0.8)">
        <path d="M0 0V-34L20 -39V-7" stroke="var(--color-ink)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="-6" cy="1" r="7" fill="var(--color-ink)"/>
        <circle cx="14" cy="-6" r="7" fill="var(--color-ink)"/>
      </g>
    `,
  },
};
