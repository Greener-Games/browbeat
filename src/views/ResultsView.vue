<template>
  <div class="results">
    <header>
      <span class="score">
        <GapDisc class="score-disc" />
        <span class="score-number" aria-hidden="true">{{ score }}</span>
      </span>
      <h1 ref="heading" tabindex="-1">
        <span class="sr-only">{{ score }} </span>{{ title }}
      </h1>
    </header>

    <div class="sheet">
      <template v-if="results.length">
        <p>Wrong result? Tap a card to change it.</p>
        <ul role="list">
          <li v-for="(result, index) in results" :key="result.card">
            <button
              type="button"
              class="row"
              :class="{ 'is-correct': result.outcome === 'correct' }"
              @click="game.toggleResult(index)"
            >
              <GapDisc :split="result.outcome !== 'correct'" />
              <span class="row-card">{{ result.card }}</span>
              <span class="row-outcome">{{ OUTCOME_LABELS[result.outcome] }}</span>
            </button>
          </li>
        </ul>
      </template>

      <div class="actions">
        <button type="button" class="key" @click="playAgain">Next player</button>
        <RouterLink :to="{ name: 'home' }" class="quiet">Choose another deck</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import GapDisc from '@/components/GapDisc.vue';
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
  const title = computed(() => (score.value === 1 ? 'right answer' : 'right answers'));

  function playAgain(): void {
    if (game.deck) void startRound(game.deck.id);
  }
</script>

<style scoped>
  .results {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
    background: var(--color-blue);
  }

  header,
  .sheet > * {
    width: min(100%, 30rem);
    margin-inline: auto;
  }

  header {
    display: flex;
    gap: 1rem;
    align-items: center;
    padding: max(2rem, env(safe-area-inset-top)) 1.25rem 1.5rem;
  }

  .score {
    display: grid;
    flex: none;
    place-items: center;

    & > * {
      grid-area: 1 / 1;
    }
  }

  .score-disc {
    --size: 8.5rem;
    --gap: 0rem;
    --start: var(--color-red);
    --end: var(--color-pink);
  }

  .score-number {
    font-family: var(--font-display);
    font-size: 4rem;
    font-weight: 900;
    line-height: 1;
  }

  h1 {
    font-size: clamp(1.5rem, 8vw, 2.25rem);
    font-weight: 900;
    color: var(--color-paper);
  }

  .sheet {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 1.5rem max(1.5rem, env(safe-area-inset-left)) max(1.25rem, env(safe-area-inset-bottom));
    background: var(--color-paper);
    border-start-start-radius: 2rem;
    border-start-end-radius: 2rem;
  }

  ul {
    margin-block: 0.5rem 1.5rem;
  }

  li + li {
    border-block-start: 1px solid var(--color-line);
  }

  .row {
    display: flex;
    gap: 0.875rem;
    align-items: center;
    width: 100%;
    min-height: 3.25rem;
    padding-block: 0.4rem;
    color: var(--color-ink);
    text-align: start;

    & .disc {
      color: var(--color-red);
    }

    &.is-correct .disc {
      color: var(--color-blue);
    }
  }

  .row-card {
    flex: 1;
    font-weight: 700;
    line-height: 1.2;
  }

  .row-outcome {
    flex: none;
    font-size: 0.95rem;
    color: var(--color-ink-soft);
  }

  .actions {
    display: grid;
    gap: 0.5rem;
    margin-block-start: auto;
  }
</style>
