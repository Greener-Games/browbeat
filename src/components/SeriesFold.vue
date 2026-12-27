<template>
  <section class="series" :class="{ 'is-open': open }" :data-series="series.id">
    <h2>
      <button
        type="button"
        class="pill"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="open = !open"
      >
        <span class="name">{{ series.name }}</span>
        <span class="count">{{ series.decks.length }}<span class="sr-only"> decks</span></span>
      </button>
    </h2>
    <div :id="panelId" class="fold" :inert="!open">
      <ul role="list">
        <li v-for="deck in series.decks" :key="deck.id">
          <RouterLink :to="{ name: 'setup', params: { id: deck.id } }" class="deck">
            <span class="deck-name">{{ deck.name }}</span>
            <span class="deck-size">{{ deck.cards.length }} cards</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { useId } from 'vue';
  import type { Series } from '@/types/game';

  defineProps<{ series: Series }>();
  const open = defineModel<boolean>({ required: true });
  const panelId = useId();
</script>

<style scoped>
  .series {
    --start: var(--color-red);
    --on-start: var(--color-ink);
    --end: var(--color-blue);
    --on-end: var(--color-paper);
    --round: 1.875rem;

    &[data-series='screen'] {
      --start: var(--color-yellow);
      --end: var(--color-red);
      --on-end: var(--color-ink);
    }

    &[data-series='music'] {
      --start: var(--color-lilac);
      --end: var(--color-yellow);
      --on-end: var(--color-ink);
    }

    &[data-series='world'] {
      --start: var(--color-green);
      --end: var(--color-yellow);
      --on-end: var(--color-ink);
    }

    &[data-series='act'] {
      --start: var(--color-blue);
      --on-start: var(--color-paper);
      --end: var(--color-green);
      --on-end: var(--color-ink);
    }

    &[data-series='seasonal'] {
      --start: var(--color-paper);
      --end: var(--color-red);
      --on-end: var(--color-ink);
    }
  }

  .pill {
    display: flex;
    gap: 0.375rem;
    width: 100%;
    font-family: var(--font-display);
    font-weight: 700;
    text-align: start;
    border-radius: var(--round);
    transition: gap 0.18s ease-out;
  }

  .name,
  .count {
    display: flex;
    align-items: center;
    min-height: 3.75rem;
    transition: border-radius 0.18s ease-out;
  }

  .name {
    flex: 1;
    padding-inline: 1.625rem 0.5rem;
    font-size: 1.3rem;
    color: var(--on-start);
    background: var(--start);
    border-start-start-radius: var(--round);
    border-end-start-radius: var(--round);
  }

  .count {
    justify-content: center;
    width: 4.75rem;
    padding-inline-end: 0.5rem;
    font-size: 1.2rem;
    color: var(--on-end);
    background: var(--end);
    border-start-end-radius: var(--round);
    border-end-end-radius: var(--round);
  }

  /* The halves meet as the list drops out from under them. */
  .is-open {
    & .pill {
      gap: 0;
    }

    & .name {
      border-end-start-radius: 0;
    }

    & .count {
      border-end-end-radius: 0;
    }
  }

  .fold {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.18s ease-out;

    & ul {
      min-height: 0;
      padding-inline: 1.625rem;
      overflow: hidden;
      background: var(--color-paper);
      border-end-start-radius: var(--round);
      border-end-end-radius: var(--round);
    }

    & li + li {
      border-block-start: 1px solid var(--color-line);
    }

    & li:first-child {
      padding-block-start: 0.25rem;
    }

    & li:last-child {
      padding-block-end: 0.5rem;
    }
  }

  .is-open .fold {
    grid-template-rows: 1fr;
  }

  .deck {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    min-height: 3.25rem;

    &:focus-visible {
      outline-offset: -3px;
    }
  }

  .deck-name {
    font-weight: 700;
  }

  .deck-size {
    flex: none;
    font-size: 0.95rem;
    color: var(--color-ink-soft);
  }
</style>
