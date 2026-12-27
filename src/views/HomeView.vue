<template>
  <div class="page">
    <h1 ref="heading" tabindex="-1" class="logo">
      <span class="sr-only">So Close</span>
      <span aria-hidden="true">So</span><span aria-hidden="true">Close</span>
    </h1>

    <div class="list">
      <SeriesFold
        v-for="series in SERIES"
        :key="series.id"
        :model-value="openId === series.id"
        :series="series"
        @update:model-value="openId = $event ? series.id : null"
      />
      <RouterLink :to="{ name: 'setup', params: { id: MIXED_DECK.id } }" class="key">
        Play a bit of everything
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import SeriesFold from '@/components/SeriesFold.vue';
  import { useScreenHeading } from '@/composables/useScreenHeading';
  import { MIXED_DECK, SERIES } from '@/data/series';
  import { useGameStore } from '@/stores/game.store';

  const game = useGameStore();
  const { heading } = useScreenHeading();

  // Come back to the series they last played from.
  const lastSeries = SERIES.find((series) =>
    series.decks.some((deck) => deck.id === game.deck?.id),
  );
  const openId = ref<string | null>((lastSeries ?? SERIES[0]).id);
</script>

<style scoped>
  .logo {
    display: flex;
    gap: 0.45rem;
    font-size: clamp(2rem, 10.8vw, 3.25rem);
    font-weight: 900;
    line-height: 1;

    & > [aria-hidden] {
      display: flex;
      align-items: center;
      height: 2.2em;
      background: var(--color-red);
      border-start-start-radius: 1.1em;
      border-end-start-radius: 1.1em;
    }

    & > .sr-only + [aria-hidden] {
      justify-content: flex-end;
      width: 35%;
      padding-inline-end: 0.33em;
    }

    & > [aria-hidden] + [aria-hidden] {
      flex: 1;
      padding-inline-start: 0.33em;
      color: var(--color-paper);
      background: var(--color-blue);
      border-radius: 0;
      border-start-end-radius: 1.1em;
      border-end-end-radius: 1.1em;
    }
  }

  .list {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.5rem;
    margin-block-start: 1.125rem;

    & .key {
      margin-block-start: auto;
    }
  }
</style>
