<template>
  <form class="page" @submit.prevent="start">
    <nav class="bar">
      <RouterLink :to="{ name: 'home' }" class="icon-key" aria-label="Back to decks">
        <ChevronLeft :size="32" :stroke-width="3" aria-hidden="true" />
      </RouterLink>
      <button
        type="button"
        class="icon-key"
        aria-label="Sound"
        :aria-pressed="settings.soundOn"
        @click="settings.soundOn = !settings.soundOn"
      >
        <Volume2 v-if="settings.soundOn" :size="28" aria-hidden="true" />
        <VolumeX v-else :size="28" aria-hidden="true" />
      </button>
    </nav>

    <h1 ref="heading" tabindex="-1">{{ deck.name }}</h1>
    <p class="intro">{{ deck.cards.length }} cards. New ones come up first.</p>

    <fieldset class="seconds">
      <legend>Seconds</legend>
      <div class="options">
        <label v-for="length in ROUND_LENGTHS" :key="length" class="option">
          <input
            v-model="settings.seconds"
            type="radio"
            name="seconds"
            :value="length"
            class="sr-only"
          />
          <span>{{ length }}</span>
        </label>
      </div>
    </fieldset>

    <fieldset class="hold">
      <legend>Hold the phone</legend>
      <div class="options">
        <label v-for="style in STYLES" :key="style.value" class="option">
          <input
            v-model="settings.playStyle"
            type="radio"
            name="hold"
            :value="style.value"
            class="sr-only"
          />
          <span>{{ style.label }}</span>
        </label>
      </div>
    </fieldset>
    <p class="hint">{{ STYLE_HINTS[settings.playStyle] }}</p>

    <button type="submit" class="key start" :disabled="isStarting">Start round</button>
  </form>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { ChevronLeft, Volume2, VolumeX } from '@lucide/vue';
  import { useScreenHeading } from '@/composables/useScreenHeading';
  import { useStartRound } from '@/composables/useStartRound';
  import { useDecksStore } from '@/stores/decks.store';
  import { ROUND_LENGTHS, useSettingsStore } from '@/stores/settings.store';
  import type { PlayStyle } from '@/types/game';

  const props = defineProps<{ id: string }>();

  const STYLES: { value: PlayStyle; label: string }[] = [
    { value: 'hand', label: 'In your hand' },
    { value: 'forehead', label: 'On your forehead' },
  ];
  const STYLE_HINTS: Record<PlayStyle, string> = {
    hand: 'You see the card and give the clues. Press Got it or Pass.',
    forehead: 'Your friends see the card and you guess. Tilt down if you got it, up to pass.',
  };

  const settings = useSettingsStore();
  const startRound = useStartRound();
  const { heading } = useScreenHeading();
  // The route guard only lets this screen open for a deck that exists.
  const deck = useDecksStore().findDeck(props.id)!;
  const isStarting = ref(false);

  async function start(): Promise<void> {
    isStarting.value = true;
    await startRound(deck.id);
    isStarting.value = false;
  }
</script>

<style scoped>
  .bar {
    display: flex;
    justify-content: space-between;
    margin-inline: -0.6rem;
  }

  h1 {
    margin-block-start: 0.75rem;
    font-size: clamp(2rem, 10.5vw, 3.25rem);
    font-weight: 900;
  }

  .intro {
    margin-block: 0.75rem 2rem;
  }

  legend {
    margin-block-end: 0.75rem;
    font-weight: 800;
  }

  .options {
    display: flex;
  }

  .option {
    display: grid;
    place-items: center;
    min-height: 4.75rem;
    background: var(--color-paper);
  }

  .seconds {
    margin-block-start: auto;

    & .options {
      justify-content: space-between;
    }

    & .option {
      width: 4.75rem;
      font-family: var(--font-display);
      font-weight: 700;
      border-radius: 50%;
    }
  }

  .hold {
    margin-block-start: 1.75rem;

    & .options {
      gap: 0.375rem;
    }

    & .option {
      flex: 1;
      padding-inline: 0.75rem;
      font-weight: 800;
      line-height: 1.15;
      text-align: center;
    }

    & .option:first-child {
      border-start-start-radius: 2.5rem;
      border-end-start-radius: 2.5rem;
    }

    & .option:last-child {
      border-start-end-radius: 2.5rem;
      border-end-end-radius: 2.5rem;
    }
  }

  .options .option:has(input:checked) {
    color: var(--color-paper);
    background: var(--color-blue);
  }

  .options .option:has(input:focus-visible) {
    outline: 3px solid var(--color-ink);
    outline-offset: 3px;
  }

  .hint {
    min-height: 3.2rem;
    margin-block: 0.875rem 1.5rem;
  }

  .start {
    min-height: 5.25rem;
    font-size: 1.5rem;
  }
</style>
