import type { Deck, Series } from '@/types/game';
import { actionsDeck } from './decks/actions.deck';
import { animalsDeck } from './decks/animals.deck';
import { britishDeck } from './decks/british.deck';
import { charactersDeck } from './decks/characters.deck';
import { choresDeck } from './decks/chores.deck';
import { christmasDeck } from './decks/christmas.deck';
import { foodDeck } from './decks/food.deck';
import { halloweenDeck } from './decks/halloween.deck';
import { historyDeck } from './decks/history.deck';
import { musicalsDeck } from './decks/musicals.deck';
import { ninetiesDeck } from './decks/nineties.deck';
import { screenDeck } from './decks/screen.deck';
import { songsDeck } from './decks/songs.deck';
import { sportDeck } from './decks/sport.deck';
import { villainsDeck } from './decks/villains.deck';

const MUSIC_ID = 'music';
const SEASONAL_ID = 'seasonal';

/** Left out of the mix: seasonal cards are out of season, and most songs only work hummed. */
const UNMIXED_IDS = [MUSIC_ID, SEASONAL_ID];

/** Shown on the home screen in this order. Colours for each id live in SeriesFold.vue. */
export const SERIES: Series[] = [
  { id: 'people', name: 'People', decks: [charactersDeck, historyDeck, villainsDeck, sportDeck] },
  { id: 'screen', name: 'Screen', decks: [screenDeck, ninetiesDeck] },
  { id: MUSIC_ID, name: 'Music', decks: [songsDeck, musicalsDeck] },
  { id: 'world', name: 'World', decks: [britishDeck, animalsDeck, foodDeck] },
  { id: 'act', name: 'Act it out', decks: [actionsDeck, choresDeck] },
  { id: SEASONAL_ID, name: 'Seasonal', decks: [christmasDeck, halloweenDeck] },
];

/** The general decks shuffled together, for groups who can't agree. */
export const MIXED_DECK: Deck = {
  id: 'mixed',
  name: 'A bit of everything',
  rules: ['anything'],
  cards: [
    ...new Set(
      SERIES.filter((series) => !UNMIXED_IDS.includes(series.id))
        .flatMap((series) => series.decks)
        .flatMap((deck) => deck.cards),
    ),
  ],
};

export const ALL_DECKS: Deck[] = [...SERIES.flatMap((series) => series.decks), MIXED_DECK];
