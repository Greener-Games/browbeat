<template>
  <div class="results" :data-tone="game.deck?.tone">
    <header>
      <BrowPair :mood="score > 0 ? 'raised' : 'worried'" class="score-brows">
        <span class="score">{{ score }}</span>
      </BrowPair>
      <h1 ref="heading" tabindex="-1">{{ title }}</h1>
    </header>

    <div class="actions">
      <button type="button" class="key" @click="playAgain">
        <RotateCcw aria-hidden="true" />Next player, same deck
      </button>
      <RouterLink :to="{ name: 'home' }" class="quiet">Choose another deck</RouterLink>
    </div>

    <section v-if="results.length" aria-labelledby="cards-title">
      <h2 id="cards-title">What came up</h2>
      <p>Tilt misread? Tap a card to change it.</p>
      <ul role="list">
        <li v-for="(result, index) in results" :key="result.card">
          <button
            type="button"
            class="row"
            :class="{ 'is-correct': result.outcome === 'correct' }"
            @click="game.toggleResult(index)"
          >
            <Check v-if="result.outcome === 'correct'" aria-hidden="true" />
            <Timer v-else-if="result.outcome === 'timeout'" aria-hidden="true" />
            <X v-else aria-hidden="true" />
            <span class="row-card">{{ result.card }}</span>
            <span>{{ OUTCOME_LABELS[result.outcome] }}</span>
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { Check, RotateCcw, Timer, X } from '@lucide/vue';
  import BrowPair from '@/components/BrowPair.vue';
  import { useScreenHeading } from '@/composables/useScreenHeading';
  import { useStartRound } from '@/composables/useStartRound';
  import { useGameStore } from '@/stores/game.store';
  import type { Outcome } from '@/types/game';

  const OUTCOME_LABELS: Record<Outcome, string> = {
    correct: 'Got it',
    pass: 'Passed',
    timeout: 'Out of time',
  };

  const game = useGameStore();
  const startRound = useStartRound();
  const { heading } = useScreenHeading();

  const results = computed(() => game.results ?? []);
  const score = computed(() => game.score);
  const title = computed(() => {
    if (score.value === 0) return 'None this time';
    return score.value === 1 ? '1 right answer' : `${score.value} right answers`;
  });

  function playAgain(): void {
    if (game.deck) void startRound(game.deck.id);
  }
</script>

<style scoped>
  .results {
    min-height: 100dvh;
    padding-block: max(3rem, env(safe-area-inset-top)) max(2rem, env(safe-area-inset-bottom));
    padding-inline: max(1.25rem, env(safe-area-inset-left), env(safe-area-inset-right));
    background: var(--tone);

    & > * {
      max-width: 34rem;
      margin-inline: auto;
    }
  }

  header {
    text-align: center;

    & h1 {
      margin-block-start: 0.5rem;
      font-size: 2.25rem;
    }
  }

  .score-brows {
    --brow-width: clamp(5.5rem, 27vw, 9rem);
  }

  .score {
    display: block;
    min-width: 1.2ch;
    font-family: var(--font-display);
    font-size: 7rem;
    line-height: 0.8;
    text-align: center;
  }

  .actions {
    display: grid;
    gap: 0.5rem;
    margin-block: 1.75rem 2.25rem;
  }

  ul {
    margin-block-start: 0.75rem;
    border-block-start: 3px solid var(--color-ink);
  }

  .row {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    width: 100%;
    min-height: 3.25rem;
    padding: 0.5rem 0.25rem;
    text-align: start;
    border-block-end: 1px solid color-mix(in srgb, var(--color-ink), transparent 60%);

    & svg {
      flex: none;
    }
  }

  .row-card {
    flex: 1;
    font-size: 1.15rem;
  }

  .is-correct .row-card {
    font-weight: 800;
  }
</style>
