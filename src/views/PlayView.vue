<template>
  <div
    class="stage"
    :data-style="usesTilt ? 'forehead' : 'hand'"
    :data-turn="stageTurn"
    :data-tone="deck.tone"
    :data-state="stageState"
  >
    <h1 class="sr-only">{{ deck.name }} round</h1>

    <div v-if="round.phase === 'ready'" class="ready">
      <p class="big">{{ readyTitle }}</p>
      <p class="help">{{ readyHelp }}</p>
      <div class="actions">
        <button v-if="!usesTilt" type="button" class="key" @click="start">Start the clock</button>
        <button v-else type="button" class="quiet" @click="settings.playStyle = 'hand'">
          Hold it instead
        </button>
        <button type="button" class="quiet" @click="quit">Quit round</button>
      </div>
    </div>

    <CardText v-else :text="stageText" />

    <div class="foot">
      <BrowPair :mood="mood" class="stage-brows">
        <span class="clock" :class="{ 'is-idle': !isClockVisible }">{{ secondsLeft }}</span>
      </BrowPair>
    </div>

    <div v-if="!usesTilt && round.phase !== 'ready'" class="answers">
      <button type="button" class="answer answer-pass" @click="submit('pass')">
        <X :size="30" aria-hidden="true" />Pass
      </button>
      <button type="button" class="answer answer-correct" @click="submit('correct')">
        <Check :size="30" aria-hidden="true" />Got it
      </button>
    </div>

    <button
      v-if="round.phase === 'playing' || round.phase === 'verdict'"
      type="button"
      class="pause"
      aria-label="Pause"
      @click="pause"
    >
      <Pause aria-hidden="true" />
    </button>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useRouter } from 'vue-router';
  import { Check, Pause, X } from '@lucide/vue';
  import BrowPair from '@/components/BrowPair.vue';
  import CardText from '@/components/play/CardText.vue';
  import { useRound } from '@/composables/useRound';
  import { useWakeLock } from '@/composables/useWakeLock';
  import { leaveStage } from '@/services/motion.service';
  import { useGameStore } from '@/stores/game.store';
  import { useSettingsStore } from '@/stores/settings.store';

  const router = useRouter();
  const game = useGameStore();
  const settings = useSettingsStore();
  // The route guard only lets this screen open once a deck is chosen.
  const deck = game.deck!;

  useWakeLock();

  const {
    round,
    card,
    secondsLeft,
    countdown,
    verdict,
    mood,
    usesTilt,
    sensorMissing,
    stageTurn,
    submit,
    start,
    pause,
  } = useRound(game.deal(), (results) => {
    game.finish(results);
    void leaveStage();
    void router.replace({ name: 'results' });
  });

  const isResuming = computed(() => round.value.results.length > 0);
  const isClockVisible = computed(() => round.value.phase !== 'over');

  const stageState = computed(() => verdict.value ?? round.value.phase);

  const stageText = computed(() => {
    if (round.value.phase === 'countdown') return String(countdown.value);
    if (round.value.phase === 'over') return round.value.remainingMs > 0 ? 'Deck done!' : 'Time!';
    if (verdict.value) return verdict.value === 'correct' ? 'Got it!' : 'Pass';
    return card.value;
  });

  const readyTitle = computed(() => {
    if (usesTilt.value) return isResuming.value ? 'Back on your forehead' : 'On your forehead';
    return isResuming.value ? 'Paused' : 'Ready?';
  });

  const readyHelp = computed(() => {
    if (usesTilt.value) {
      return 'Phone sideways, screen facing your friends. The clock starts when you hold it still.';
    }
    const howTo = 'Give the clues, then press Got it or Pass.';
    const hasFallenBack = sensorMissing.value && settings.playStyle === 'forehead';
    return hasFallenBack ? `No motion sensor found, so hold the phone instead. ${howTo}` : howTo;
  });

  function quit(): void {
    void leaveStage();
    void router.replace({ name: 'home' });
  }
</script>

<style scoped>
  .stage {
    --pad: max(
      1rem,
      env(safe-area-inset-top),
      env(safe-area-inset-right),
      env(safe-area-inset-bottom),
      env(safe-area-inset-left)
    );

    position: fixed;
    inset-block-start: 50%;
    inset-inline-start: 50%;
    display: flex;
    flex-direction: column;
    width: 100dvw;
    height: 100dvh;
    padding: 0.75rem var(--pad);
    overflow: hidden;
    touch-action: manipulation;
    user-select: none;
    background: var(--tone);
    transform: translate(-50%, -50%);

    &[data-state='correct'] {
      background: var(--color-correct);
    }

    &[data-state='pass'] {
      background: var(--color-pass);
    }

    &[data-state='over'] {
      background: var(--color-paper);
    }
  }

  /* Rotation lock is on, or not possible: draw the landscape picture sideways ourselves. */
  @media (orientation: portrait) {
    .stage[data-style='forehead'] {
      width: 100dvh;
      height: 100dvw;
      transform: translate(-50%, -50%) rotate(90deg);

      &[data-turn='anticlockwise'] {
        transform: translate(-50%, -50%) rotate(-90deg);
      }
    }
  }

  @media (orientation: portrait) {
    [data-style='hand'] .stage-brows {
      --brow-width: 27vw;
    }
  }

  .ready {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.75rem;
    align-items: center;
    justify-content: center;
    min-height: 0;
    text-align: center;
  }

  .big {
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 9vmax, 6rem);
    line-height: 0.9;
  }

  .help {
    max-width: 44ch;
    font-size: 1.15rem;
    line-height: 1.3;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    align-items: center;
    justify-content: center;
  }

  /* In forehead rounds this sits just above the guesser's real eyebrows. */
  .foot {
    display: flex;
    flex: none;
    justify-content: center;
    padding-block: 0.5rem 0.25rem;
  }

  .stage-brows {
    --brow-width: clamp(6.5rem, 21vmax, 15rem);

    gap: clamp(0.75rem, 3vmax, 2rem);
  }

  .clock {
    display: block;
    min-width: 2ch;
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 7vmax, 5rem);
    font-variant-numeric: tabular-nums;
    line-height: 1;
    text-align: center;

    &.is-idle {
      visibility: hidden;
    }
  }

  .answers {
    display: grid;
    flex: none;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
    padding-block: 0.5rem max(0.25rem, env(safe-area-inset-bottom));
  }

  .answer {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    justify-content: center;
    min-height: clamp(3.5rem, 17dvh, 8.5rem);
    font-size: 1.6rem;
    font-weight: 800;
    border: 3px solid var(--color-ink);
    border-radius: 1rem;

    &:active {
      color: var(--color-paper);
      background: var(--color-ink);
    }
  }

  .answer-pass {
    background: var(--color-pass);
  }

  .answer-correct {
    background: var(--color-correct);
  }

  .pause {
    position: absolute;
    inset-block-start: 0.5rem;
    inset-inline-end: calc(var(--pad) - 0.5rem);
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
  }
</style>
