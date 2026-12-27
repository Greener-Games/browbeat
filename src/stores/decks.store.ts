import { defineStore } from 'pinia';
import { ref } from 'vue';
import { ALL_DECKS } from '@/data/series';
import { isRecord, loadJson, saveJson } from '@/services/storage.service';
import type { CardResult, Deck } from '@/types/game';

type SeenCards = Record<string, string[]>;

function isStringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isSeenCards(value: unknown): value is SeenCards {
  return isRecord(value) && Object.values(value).every(isStringList);
}

/** Finds decks, and remembers which cards have already come up. */
export const useDecksStore = defineStore('decks', () => {
  const seenCards = ref<SeenCards>(loadJson('seen-cards', isSeenCards) ?? {});

  /** Finds a deck by id. */
  function findDeck(id: string): Deck | undefined {
    return ALL_DECKS.find((deck) => deck.id === id);
  }

  /** Remembers what came up, so the next round starts with fresh cards. */
  function markSeen(deck: Deck, results: CardResult[]): void {
    const played = results.map((result) => result.card);
    const seen = new Set([...(seenCards.value[deck.id] ?? []), ...played]);
    const isExhausted = deck.cards.every((card) => seen.has(card));
    seenCards.value = { ...seenCards.value, [deck.id]: isExhausted ? played : [...seen] };
    saveJson('seen-cards', seenCards.value);
  }

  return { seenCards, findDeck, markSeen };
});
