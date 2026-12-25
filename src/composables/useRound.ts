import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useTilt } from '@/composables/useTilt';
import * as audio from '@/services/audio.service';
import { buzz } from '@/services/motion.service';
import * as rules from '@/services/round.service';
import { useSettingsStore } from '@/stores/settings.store';
import type { CardResult, Mood, Outcome, Round } from '@/types/game';

const TICK_MS = 50;
const SENSOR_WAIT_MS = 1500;
const LAST_SECONDS = 5;
const WORRIED_SECONDS = 10;
const TIME_UP_PAUSE_MS = 1600;

/** Runs a live round: the clock, tilts, taps, sound and buzzes. */
export function useRound(cards: string[], onFinish: (results: CardResult[]) => void) {
  const settings = useSettingsStore();
  const round = ref<Round>(rules.createRound(cards, settings.seconds));
  const sensorMissing = ref(false);

  const tilt = useTilt((direction) => {
    if (settings.playStyle === 'forehead') submit(direction === 'down' ? 'correct' : 'pass');
  });

  const usesTilt = computed(() => settings.playStyle === 'forehead' && !sensorMissing.value);
  const card = computed(() => round.value.cards[round.value.index] ?? '');
  const secondsLeft = computed(() => Math.ceil(round.value.remainingMs / 1000));
  const countdown = computed(() => Math.ceil(round.value.countdownMs / 1000));
  const verdict = computed<Outcome | null>(() =>
    round.value.phase === 'verdict' ? (round.value.results.at(-1)?.outcome ?? null) : null,
  );
  const mood = computed<Mood>(() => {
    if (verdict.value) return verdict.value === 'correct' ? 'raised' : 'furrowed';
    if (round.value.phase === 'over') return 'raised';
    const isClose = round.value.phase === 'playing' && secondsLeft.value <= WORRIED_SECONDS;
    return isClose ? 'worried' : 'calm';
  });

  function ifSoundOn(play: () => void): void {
    if (settings.soundOn) play();
  }

  function submit(outcome: Exclude<Outcome, 'timeout'>): void {
    const next = rules.answer(round.value, outcome);
    if (next === round.value) return;
    round.value = next;
    const isCorrect = outcome === 'correct';
    ifSoundOn(isCorrect ? audio.playCorrect : audio.playPass);
    buzz(isCorrect ? 90 : [35, 50, 35]);
  }

  function start(): void {
    round.value = rules.startCountdown(round.value);
  }

  function pause(): void {
    round.value = rules.pauseRound(round.value);
  }

  watch([() => round.value.phase, countdown], ([phase, count], [oldPhase]) => {
    if (phase === 'countdown' && count > 0) ifSoundOn(audio.playBeep);
    if (phase === 'playing' && oldPhase === 'countdown') ifSoundOn(() => audio.playBeep(true));
  });

  watch(secondsLeft, (seconds) => {
    if (seconds > 0 && seconds <= LAST_SECONDS) ifSoundOn(audio.playBeep);
  });

  let finishTimer: number | undefined;
  watch(
    () => round.value.phase,
    (phase) => {
      if (phase !== 'over') return;
      ifSoundOn(audio.playTimeUp);
      buzz(500);
      finishTimer = window.setTimeout(() => onFinish(round.value.results), TIME_UP_PAUSE_MS);
    },
  );

  let clock: number | undefined;
  let sensorTimer: number | undefined;
  let lastTick = 0;

  function onTick(): void {
    const now = performance.now();
    const elapsed = now - lastTick;
    lastTick = now;
    round.value = rules.stepRound(round.value, elapsed, {
      inPosition: usesTilt.value && tilt.inPosition.value,
      isLevel: !usesTilt.value || tilt.isLevel.value,
    });
  }

  // A phone call or a locked screen shouldn't eat the clock.
  function onVisibilityChange(): void {
    if (document.visibilityState === 'hidden') pause();
    else lastTick = performance.now();
  }

  function onKeydown(event: KeyboardEvent): void {
    if (event.repeat) return;
    if (event.key === 'ArrowDown') submit('correct');
    else if (event.key === 'ArrowUp') submit('pass');
    else if (event.key === 'Escape') pause();
    else return;
    event.preventDefault();
  }

  onMounted(() => {
    lastTick = performance.now();
    // Whoever pressed Start is already holding the phone, so there's nothing to wait for.
    if (!usesTilt.value) start();
    clock = window.setInterval(onTick, TICK_MS);
    sensorTimer = window.setTimeout(() => {
      sensorMissing.value = !tilt.hasSensor.value;
    }, SENSOR_WAIT_MS);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('keydown', onKeydown);
  });

  onBeforeUnmount(() => {
    window.clearInterval(clock);
    window.clearTimeout(sensorTimer);
    window.clearTimeout(finishTimer);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('keydown', onKeydown);
  });

  return {
    round,
    card,
    secondsLeft,
    countdown,
    verdict,
    mood,
    usesTilt,
    sensorMissing,
    stageTurn: tilt.stageTurn,
    submit,
    start,
    pause,
  };
}
