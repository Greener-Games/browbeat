import type { Rule, RuleId } from '@/types/game';

/** The ways to give clues. Each deck lists the ones that suit it, with its default first. */
export const RULES: Record<RuleId, Rule> = {
  anything: {
    name: 'Anything goes',
    instruction: "Talk, act or make noises. Just don't say any word on the card.",
  },
  'one-word': {
    name: 'One word',
    instruction: 'Say one word for each card, then wait.',
  },
  'no-talking': {
    name: 'No talking',
    instruction: 'Actions only, in silence.',
  },
  noises: {
    name: 'Noises and actions',
    instruction: 'Do whatever you like, except say real words.',
  },
  'in-character': {
    name: 'In character',
    instruction: "Talk as if you're them, without saying who you are.",
  },
  hum: {
    name: 'Hum it',
    instruction: 'Hum the tune. No words and no actions.',
  },
};
