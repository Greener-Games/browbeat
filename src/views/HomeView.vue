<template>
  <div class="page">
    <h1 ref="heading" tabindex="-1" class="logo">
      <span class="sr-only">So Close</span>
      <SausageDog :red="60" :blue="172" :view="[-208, 36, 566, 242]">
        <text class="so" x="-136" y="203">So</text>
        <text class="close" x="4" y="203">Close</text>
      </SausageDog>
    </h1>

    <div class="list">
      <SeriesFold
        v-for="series in SERIES"
        :key="series.id"
        :model-value="openId === series.id"
        :series="series"
        @update:model-value="openId = $event ? series.id : null"
      />
    </div>
    <div class="dock">
      <RouterLink :to="{ name: 'setup', params: { id: MIXED_DECK.id } }" class="key">
        Play a bit of everything
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import SausageDog from '@/components/dog/SausageDog.vue';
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
    & text {
      font-family: var(--font-display);
      font-size: 64px;
      font-weight: 900;
    }

    & .so {
      fill: var(--color-ink);
    }

    & .close {
      fill: var(--color-paper);
    }
  }

  .dock .key {
    width: 100%;
  }

  .list {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.5rem;
    margin-block-start: 1.125rem;
  }
</style>
