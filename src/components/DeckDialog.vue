<template>
  <BaseDialog v-model="open" :title="deck?.name ?? ''" :tone="deck?.tone">
    <template v-if="deck">
      <p class="mt-1">{{ deck.cards.length }} cards. New ones come up first.</p>
      <div class="options">
        <ChoiceGroup v-model="settings.seconds" label="Round length" :options="LENGTHS" />
        <ChoiceGroup v-model="settings.playStyle" label="Hold the phone" :options="STYLES" />
      </div>
      <p class="hint">{{ STYLE_HINTS[settings.playStyle] }}</p>
      <button type="button" class="key" :disabled="isStarting" @click="start">
        <Play aria-hidden="true" />Start round
      </button>
    </template>
  </BaseDialog>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { Play } from '@lucide/vue';
  import BaseDialog from '@/components/base/BaseDialog.vue';
  import ChoiceGroup from '@/components/base/ChoiceGroup.vue';
  import { useStartRound } from '@/composables/useStartRound';
  import { ROUND_LENGTHS, useSettingsStore } from '@/stores/settings.store';
  import type { Deck, PlayStyle } from '@/types/game';

  const props = defineProps<{ deck: Deck | null }>();
  const open = defineModel<boolean>({ required: true });

  const LENGTHS = ROUND_LENGTHS.map((value) => ({ value, label: `${value}s` }));
  const STYLES: { value: PlayStyle; label: string }[] = [
    { value: 'hand', label: 'In your hand' },
    { value: 'forehead', label: 'On your forehead' },
  ];
  const STYLE_HINTS: Record<PlayStyle, string> = {
    hand: 'You see the card and give the clues. Press Got it when they guess right, or Pass to skip.',
    forehead:
      'Your friends see the card and you guess. Tilt the screen to the floor if you got it, or to the ceiling to pass.',
  };

  const settings = useSettingsStore();
  const startRound = useStartRound();
  const isStarting = ref(false);

  async function start(): Promise<void> {
    if (!props.deck) return;
    isStarting.value = true;
    await startRound(props.deck.id);
    isStarting.value = false;
  }
</script>

<style scoped>
  .options {
    display: grid;
    gap: 1.1rem;
    margin-block: 1.25rem 0.75rem;
  }

  .hint {
    min-height: 4.5rem;
    line-height: 1.35;
  }

  .key {
    width: 100%;
    margin-block-start: 1rem;
  }
</style>
