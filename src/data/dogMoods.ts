/** His expressions. SausageDog.vue draws them. */
export interface DogFace {
  eyes: 'open' | 'wide' | 'happy';
  /** Which way his pupils point. */
  look: [x: number, y: number];
  mouth: 'smile' | 'open' | 'sad' | 'flat' | 'pant';
  ears: 'down' | 'flying' | 'back' | 'up';
}

export type DogMood = 'calm' | 'happy' | 'sad' | 'panic' | 'stunned';

export const DOG_FACES: Record<DogMood, DogFace> = {
  calm: { eyes: 'open', look: [4, 1], mouth: 'smile', ears: 'down' },
  happy: { eyes: 'happy', look: [0, 0], mouth: 'open', ears: 'flying' },
  sad: { eyes: 'open', look: [-2, 5], mouth: 'sad', ears: 'down' },
  panic: { eyes: 'wide', look: [0, 0], mouth: 'pant', ears: 'back' },
  stunned: { eyes: 'wide', look: [-8, 7], mouth: 'flat', ears: 'up' },
};
