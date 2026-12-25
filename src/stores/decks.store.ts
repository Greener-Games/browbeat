import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { DECKS } from '@/data/decks';
import { isRecord, loadJson, saveJson } from '@/services/storage.service';
import type { CardResult, Deck } from '@/types/game';

export const CUSTOM_DECK_ID = 'custom';
export const MIN_CUSTOM_CARDS = 5;
export const MAX_CARD_LENGTH = 40;

type SeenCards = Record<string, string[]>;

function isStringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isSeenCards(value: unknown): value is SeenCards {
  return isRecord(value) && Object.values(value).every(isStringList);
}

/** Splits typed text into cards: one per line, tidied, with repeats dropped. */
export function parseCards(text: string): string[] {
  const lines = text.split('\n').map((line) => line.trim().slice(0, MAX_CARD_LENGTH));
  return [...new Set(lines.filter(Boolean))];
}

/** Built-in decks, the group's own deck, and which cards have already come up. */
export const useDecksStore = defineStore('decks', () => {
  const customCards = ref(loadJson('custom-cards', isStringList) ?? []);
  const seenCards = ref<SeenCards>(loadJson('seen-cards', isSeenCards) ?? {});

  const customDeck = computed<Deck>(() => ({
    id: CUSTOM_DECK_ID,
    name: 'Your deck',
    blurb: 'In-jokes, colleagues, the dog',
    tone: 'sun',
    mood: 'raised',
    cards: customCards.value,
  }));

  /** Finds a deck by id, including the custom one. */
  function findDeck(id: string): Deck | undefined {
    return id === CUSTOM_DECK_ID ? customDeck.value : DECKS.find((deck) => deck.id === id);
  }

  /** Replaces the custom deck. */
  function saveCustomCards(cards: string[]): void {
    customCards.value = cards;
    saveJson('custom-cards', cards);
  }

  /** Remembers what came up, so the next round starts with fresh cards. */
  function markSeen(deck: Deck, results: CardResult[]): void {
    const played = results.map((result) => result.card);
    const seen = new Set([...(seenCards.value[deck.id] ?? []), ...played]);
    const isExhausted = deck.cards.every((card) => seen.has(card));
    seenCards.value = { ...seenCards.value, [deck.id]: isExhausted ? played : [...seen] };
    saveJson('seen-cards', seenCards.value);
  }

  return { decks: DECKS, customDeck, seenCards, findDeck, saveCustomCards, markSeen };
});
