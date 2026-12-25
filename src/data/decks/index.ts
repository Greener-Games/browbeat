import type { Deck } from '@/types/game';
import { actionsDeck } from './actions.deck';
import { animalsDeck } from './animals.deck';
import { britishDeck } from './british.deck';
import { charactersDeck } from './characters.deck';
import { christmasDeck } from './christmas.deck';
import { foodDeck } from './food.deck';
import { historyDeck } from './history.deck';
import { screenDeck } from './screen.deck';

const YEAR_ROUND_DECKS: Deck[] = [
  charactersDeck,
  actionsDeck,
  animalsDeck,
  screenDeck,
  britishDeck,
  foodDeck,
  historyDeck,
];

/** Everything except the seasonal deck, for groups who can't agree. */
const mixedDeck: Deck = {
  id: 'mixed',
  name: 'Bit of everything',
  blurb: 'All the year-round decks, shuffled',
  tone: 'pink',
  mood: 'furrowed',
  cards: [...new Set(YEAR_ROUND_DECKS.flatMap((deck) => deck.cards))],
};

/** Shown on the home screen in this order. */
export const DECKS: Deck[] = [
  charactersDeck,
  christmasDeck,
  ...YEAR_ROUND_DECKS.slice(1),
  mixedDeck,
];
