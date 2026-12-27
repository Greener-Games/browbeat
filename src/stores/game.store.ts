import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { dealCards, scoreOf } from '@/services/round.service';
import { useDecksStore } from '@/stores/decks.store';
import type { CardResult, Deck, RuleId } from '@/types/game';

/** The deck in play and how the last round went. */
export const useGameStore = defineStore('game', () => {
  const decks = useDecksStore();
  const deck = ref<Deck | null>(null);
  const results = ref<CardResult[] | null>(null);
  const score = computed(() => scoreOf(results.value ?? []));

  const chosenRules = ref<Record<string, RuleId>>({});

  /** The rule last picked for a deck, or the deck's own default. */
  function ruleFor(forDeck: Deck): RuleId {
    return chosenRules.value[forDeck.id] ?? forDeck.rules[0];
  }

  /** Remembers a rule for a deck, so the next player gets the same one. */
  function chooseRule(forDeck: Deck, rule: RuleId): void {
    if (forDeck.rules.includes(rule)) chosenRules.value[forDeck.id] = rule;
  }

  /** Picks the deck for the next round and clears the last result. */
  function chooseDeck(id: string): void {
    deck.value = decks.findDeck(id) ?? null;
    results.value = null;
  }

  /** Deals the chosen deck, unseen cards first. */
  function deal(): string[] {
    if (!deck.value) return [];
    return dealCards(deck.value.cards, decks.seenCards[deck.value.id] ?? []);
  }

  /** Stores a finished round. */
  function finish(roundResults: CardResult[]): void {
    results.value = roundResults;
    if (deck.value) decks.markSeen(deck.value, roundResults);
  }

  /** Flips one card between correct and passed, for when a tilt was misread. */
  function toggleResult(index: number): void {
    results.value =
      results.value?.map((result, i) => {
        if (i !== index) return result;
        return { ...result, outcome: result.outcome === 'correct' ? 'pass' : 'correct' };
      }) ?? null;
  }

  return { deck, results, score, ruleFor, chooseRule, chooseDeck, deal, finish, toggleResult };
});
