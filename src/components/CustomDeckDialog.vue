<template>
  <BaseDialog v-model="open" title="Your deck" tone="sun">
    <form @submit.prevent="save">
      <label :for="fieldId" class="field-label mt-4">One card per line</label>
      <textarea
        :id="fieldId"
        v-model="text"
        class="field"
        rows="9"
        :placeholder="PLACEHOLDER"
        :aria-describedby="hintId"
      ></textarea>
      <p :id="hintId" class="mt-2" role="status">{{ hint }}</p>
      <button type="submit" class="key mt-4 w-full" :disabled="missing > 0">Save deck</button>
    </form>
  </BaseDialog>
</template>

<script setup lang="ts">
  import { computed, ref, useId, watch } from 'vue';
  import BaseDialog from '@/components/base/BaseDialog.vue';
  import { MIN_CUSTOM_CARDS, parseCards, useDecksStore } from '@/stores/decks.store';

  const emit = defineEmits<{ saved: [] }>();
  const open = defineModel<boolean>({ required: true });
  const PLACEHOLDER = 'Uncle Dave\nThe office printer\nThat holiday in Tenby';

  const decks = useDecksStore();
  const fieldId = useId();
  const hintId = useId();
  const text = ref('');

  const cards = computed(() => parseCards(text.value));
  const missing = computed(() => Math.max(0, MIN_CUSTOM_CARDS - cards.value.length));
  const hint = computed(() =>
    missing.value > 0
      ? `Add ${missing.value} more to play. It stays on this phone.`
      : `${cards.value.length} cards. It stays on this phone.`,
  );

  watch(open, (isOpen) => {
    if (isOpen) text.value = decks.customDeck.cards.join('\n');
  });

  function save(): void {
    decks.saveCustomCards(cards.value);
    open.value = false;
    emit('saved');
  }
</script>
