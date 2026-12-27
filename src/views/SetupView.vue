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

    <SausageDog class="mascot" :costume="COSTUMES[deck.id]" :acting="rule" />

    <h1 ref="heading" tabindex="-1">{{ deck.name }}</h1>
    <p class="intro">{{ deck.cards.length }} cards. New ones come up first.</p>

    <fieldset v-if="deck.rules.length > 1" class="rules">
      <legend>Giving clues</legend>
      <div class="options">
        <label v-for="option in deck.rules" :key="option" class="option">
          <input v-model="rule" type="radio" name="rule" :value="option" class="sr-only" />
          <span>{{ RULES[option].name }}</span>
        </label>
      </div>
    </fieldset>
    <h2 v-else class="only-rule">{{ RULES[rule].name }}</h2>
    <p class="instruction">{{ RULES[rule].instruction }}</p>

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

    <div class="dock">
      <button type="submit" class="key start" :disabled="isStarting">Start round</button>
    </div>
  </form>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { ChevronLeft, Volume2, VolumeX } from '@lucide/vue';
  import SausageDog from '@/components/dog/SausageDog.vue';
  import { useScreenHeading } from '@/composables/useScreenHeading';
  import { useStartRound } from '@/composables/useStartRound';
  import { COSTUMES } from '@/data/costumes';
  import { RULES } from '@/data/rules';
  import { useDecksStore } from '@/stores/decks.store';
  import { useGameStore } from '@/stores/game.store';
  import { ROUND_LENGTHS, useSettingsStore } from '@/stores/settings.store';
  import type { PlayStyle, RuleId } from '@/types/game';

  const props = defineProps<{ id: string }>();

  const STYLES: { value: PlayStyle; label: string }[] = [
    { value: 'hand', label: 'In your hand' },
    { value: 'forehead', label: 'On your forehead' },
  ];
  const STYLE_HINTS: Record<PlayStyle, string> = {
    hand: 'You see the card and give the clues.',
    forehead: 'You guess. Tilt down if you got it, up to pass.',
  };

  const settings = useSettingsStore();
  const startRound = useStartRound();
  const { heading } = useScreenHeading();
  // The route guard only lets this screen open for a deck that exists.
  const deck = useDecksStore().findDeck(props.id)!;
  const game = useGameStore();
  const rule = computed<RuleId>({
    get: () => game.ruleFor(deck),
    set: (id) => game.chooseRule(deck, id),
  });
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

  /* Tucked up between the two buttons, and smaller on short phones so Start stays in view. */
  .mascot {
    flex: none;
    width: calc(100% - 5rem);
    height: clamp(5.5rem, 17dvh, 11rem);
    margin: -2.25rem auto 0;
    pointer-events: none;
  }

  h1 {
    margin-block-start: 0.5rem;
    font-size: clamp(1.6rem, 8vw, 3rem);
    font-weight: 900;
  }

  .intro {
    margin-block: 0.35rem 1.1rem;
  }

  legend {
    margin-block-end: 0.5rem;
    font-weight: 800;
  }

  .options {
    display: flex;
  }

  .option {
    display: grid;
    place-items: center;
    min-height: 3.6rem;
    background: var(--color-paper);
  }

  .rules {
    & .options {
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    & .option {
      flex: 1 1 40%;
      min-height: 3rem;
      padding-inline: 0.75rem;
      font-weight: 800;
      line-height: 1.15;
      text-align: center;
      border-radius: 2rem;
    }
  }

  .only-rule {
    font-size: 1.3rem;
    font-weight: 700;
  }

  .instruction {
    min-height: 3.2rem;
    margin-block: 0.5rem 0.9rem;
  }

  .seconds {
    margin-block-start: auto;

    & .options {
      justify-content: space-between;
    }

    & .option {
      width: 3.6rem;
      font-family: var(--font-display);
      font-weight: 700;
      border-radius: 50%;
    }
  }

  .hold {
    margin-block-start: 1rem;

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
    margin-block: 0.5rem 0;
  }

  .start {
    width: 100%;
    min-height: 4.25rem;
    font-size: 1.5rem;
  }
</style>
