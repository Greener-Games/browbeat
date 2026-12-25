<template>
  <button type="button" class="tile" :data-tone="deck.tone">
    <BrowPair :mood="deck.mood" class="tile-brows" />
    <span class="tile-name">{{ deck.name }}</span>
    <span class="tile-blurb">{{ deck.blurb }}</span>
  </button>
</template>

<script setup lang="ts">
  import BrowPair from '@/components/BrowPair.vue';
  import type { Deck } from '@/types/game';

  defineProps<{ deck: Deck }>();
</script>

<style scoped>
  .tile {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    min-height: 11.5rem;
    padding: 1.25rem 1rem 1rem;
    text-align: start;
    background: var(--tone);

    &:active {
      background: color-mix(in oklab, var(--tone), white 35%);
    }

    &:focus-visible {
      z-index: 1;
      outline-offset: -6px;
    }
  }

  .tile-brows {
    --brow-width: 2.75rem;

    gap: 0.6rem;
    margin-block: 0.75rem auto;
  }

  .tile-name {
    margin-block-start: 1rem;
    font-family: var(--font-display);
    font-size: 1.75rem;
    line-height: 0.95;
  }

  .tile-blurb {
    margin-block-start: 0.35rem;
    font-size: 0.95rem;
    line-height: 1.25;
  }
</style>
