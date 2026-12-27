<template>
  <div
    class="stage"
    :data-style="usesTilt ? 'forehead' : 'hand'"
    :data-turn="stageTurn"
    :data-state="stageState"
  >
    <h1 class="sr-only">{{ deck.name }} round</h1>

    <div class="top">
      <span>{{ scoreOf(round.results) }} right</span>
      <button
        v-if="round.phase === 'playing'"
        type="button"
        class="icon-key"
        aria-label="Pause"
        @click="pause"
      >
        <Pause aria-hidden="true" fill="currentColor" />
      </button>
    </div>

    <div class="timer">
      <span class="bar" aria-hidden="true"><span :style="{ width: barWidth }"></span></span>
      <span class="clock">{{ secondsLeft }}</span>
      <span class="bar" aria-hidden="true"><span :style="{ width: barWidth }"></span></span>
    </div>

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

    <div v-if="!usesTilt && round.phase !== 'ready'" class="answers">
      <button type="button" class="answer answer-pass" @click="submit('pass')">
        <X :size="32" :stroke-width="3.5" aria-hidden="true" />Pass
      </button>
      <button type="button" class="answer answer-correct" @click="submit('correct')">
        <Check :size="32" :stroke-width="3.5" aria-hidden="true" />Got it
      </button>
    </div>

    <div v-if="verdict" class="verdict">
      <GapDisc class="verdict-disc" :split="verdict === 'pass'" />
      <span class="verdict-text">{{ verdict === 'correct' ? 'Got it!' : 'Pass' }}</span>
    </div>
    <div v-if="round.phase === 'over'" class="verdict">
      <span class="verdict-text">{{ round.remainingMs > 0 ? 'Deck done!' : 'Time!' }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useRouter } from 'vue-router';
  import { Check, Pause, X } from '@lucide/vue';
  import GapDisc from '@/components/GapDisc.vue';
  import CardText from '@/components/play/CardText.vue';
  import { useRound } from '@/composables/useRound';
  import { useWakeLock } from '@/composables/useWakeLock';
  import { leaveStage } from '@/services/motion.service';
  import { scoreOf } from '@/services/round.service';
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
    timeGone,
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
  const barWidth = computed(() => `${Math.min(1, timeGone.value) * 100}%`);

  const stageState = computed(() => verdict.value ?? round.value.phase);

  const stageText = computed(() => {
    if (round.value.phase === 'countdown') return String(countdown.value);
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
    padding-block: max(0.75rem, env(safe-area-inset-top)) max(1.25rem, env(safe-area-inset-bottom));
    overflow: hidden;
    touch-action: manipulation;
    user-select: none;
    background: var(--color-pink);
    transform: translate(-50%, -50%);
  }

  /* Rotation lock is on, or not possible: draw the landscape picture sideways ourselves. */
  @media (orientation: portrait) {
    .stage[data-style='forehead'] {
      width: 100dvh;
      height: 100dvw;
      padding-block: 0.75rem;
      transform: translate(-50%, -50%) rotate(90deg);

      &[data-turn='anticlockwise'] {
        transform: translate(-50%, -50%) rotate(-90deg);
      }
    }
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 2.75rem;
    padding-inline: calc(var(--pad) + 0.25rem) var(--pad);
    font-weight: 700;
  }

  /* Two bars close in on the number, and meet it when time is up. */
  .timer {
    display: flex;
    gap: 1rem;
    align-items: center;
    height: clamp(3rem, 15vmin, 4rem);
  }

  .bar {
    display: flex;
    flex: 1;
    height: 100%;

    & > span {
      background: var(--color-ink);
    }

    &:last-child {
      justify-content: flex-end;
    }
  }

  .clock {
    min-width: 2.2ch;
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 13.5vmin, 3.5rem);
    font-weight: 900;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    text-align: center;
  }

  /* The score is for whoever gives the clues; on a forehead the card needs the room. */
  .stage[data-style='forehead'] .top {
    position: absolute;
    inset-block-start: 0.75rem;
    inset-inline: 0;
    justify-content: flex-end;
    min-height: clamp(3rem, 15vmin, 4rem);
    color: var(--color-paper);
    mix-blend-mode: difference;

    & > span {
      display: none;
    }
  }

  .card-text {
    margin-inline: var(--pad);
  }

  .ready {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.75rem;
    align-items: center;
    justify-content: center;
    min-height: 0;
    padding-inline: var(--pad);
    text-align: center;
  }

  .big {
    font-family: var(--font-display);
    font-size: clamp(2rem, 9vmin, 3.5rem);
    font-weight: 900;
    line-height: 1.05;
  }

  .help {
    max-width: 40ch;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    align-items: center;
    justify-content: center;
    margin-block-start: 0.5rem;
  }

  /* The logo, as the two answers. */
  .answers {
    display: flex;
    flex: none;
    gap: 0.5rem;
    width: min(100%, 34rem);
    padding-inline: var(--pad);
    margin-inline: auto;
  }

  .answer {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.6rem;
    align-items: center;
    justify-content: center;
    height: clamp(4.5rem, 23dvh, 12rem);
    font-family: var(--font-display);
    font-size: 1.4rem;
    font-weight: 700;
  }

  .answer-pass {
    background: var(--color-red);
    border-start-start-radius: 6rem;
    border-end-start-radius: 6rem;
  }

  .answer-correct {
    color: var(--color-paper);
    background: var(--color-blue);
    border-start-end-radius: 6rem;
    border-end-end-radius: 6rem;
  }

  @media (height <= 30rem) {
    .answer {
      flex-direction: row;
    }
  }

  .verdict {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: var(--color-blue);

    & > * {
      grid-area: 1 / 1;
    }

    [data-state='pass'] & {
      background: var(--color-red);
    }

    [data-state='over'] & {
      color: var(--color-paper);
      background: var(--color-ink);
    }
  }

  .verdict-disc {
    --size: 80vmin;
    --gap: 16vmin;
    --start: var(--color-red);
    --end: var(--color-pink);

    animation: snap 0.2s cubic-bezier(0.3, 1.6, 0.6, 1);

    [data-state='pass'] & {
      --start: var(--color-pink);

      animation-name: spring;
    }
  }

  @keyframes snap {
    from {
      gap: 16vmin;
    }
  }

  @keyframes spring {
    from {
      gap: 0;
    }
  }

  .verdict-text {
    font-family: var(--font-display);
    font-size: clamp(3rem, 16vmin, 6rem);
    font-weight: 900;
    line-height: 1;
    text-align: center;
  }
</style>
