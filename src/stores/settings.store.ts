import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { isRecord, loadJson, saveJson } from '@/services/storage.service';
import type { PlayStyle } from '@/types/game';

export const ROUND_LENGTHS = [30, 60, 90, 120];
const DEFAULT_SECONDS = 60;

interface SavedSettings {
  seconds: number;
  playStyle: PlayStyle;
  soundOn: boolean;
}

function isSavedSettings(value: unknown): value is SavedSettings {
  return (
    isRecord(value) &&
    ROUND_LENGTHS.includes(value.seconds as number) &&
    (value.playStyle === 'hand' || value.playStyle === 'forehead') &&
    typeof value.soundOn === 'boolean'
  );
}

/** Choices that carry over from one round, and one visit, to the next. */
export const useSettingsStore = defineStore('settings', () => {
  const saved = loadJson('settings', isSavedSettings);
  const seconds = ref(saved?.seconds ?? DEFAULT_SECONDS);
  const playStyle = ref<PlayStyle>(saved?.playStyle ?? 'hand');
  const soundOn = ref(saved?.soundOn ?? true);

  watch([seconds, playStyle, soundOn], () =>
    saveJson('settings', {
      seconds: seconds.value,
      playStyle: playStyle.value,
      soundOn: soundOn.value,
    }),
  );

  return { seconds, playStyle, soundOn };
});
