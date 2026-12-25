<template>
  <dialog
    ref="dialog"
    closedby="any"
    :aria-labelledby="titleId"
    class="sheet"
    :data-tone="tone ?? 'sun'"
    @close="open = false"
  >
    <div class="sheet-body">
      <div class="flex items-start justify-between gap-4">
        <h2 :id="titleId">{{ title }}</h2>
        <button type="button" class="icon-key -me-2 -mt-2" aria-label="Close" @click="open = false">
          <X aria-hidden="true" />
        </button>
      </div>
      <slot />
    </div>
  </dialog>
</template>

<script setup lang="ts">
  import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';
  import { X } from '@lucide/vue';
  import type { Tone } from '@/types/game';

  defineProps<{ title: string; tone?: Tone }>();
  const open = defineModel<boolean>({ required: true });

  const dialog = ref<HTMLDialogElement | null>(null);
  const titleId = useId();

  watch(open, (isOpen) => {
    if (isOpen && !dialog.value?.open) dialog.value?.showModal();
    if (!isOpen && dialog.value?.open) dialog.value.close();
  });

  // Safari has no closedby support yet, so tapping the backdrop needs a hand there.
  function closeFromBackdrop(event: MouseEvent): void {
    if (!dialog.value || event.target !== dialog.value) return;
    const box = dialog.value.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (!inside) open.value = false;
  }

  onMounted(() => {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.value?.addEventListener('click', closeFromBackdrop);
    }
  });
  onBeforeUnmount(() => dialog.value?.removeEventListener('click', closeFromBackdrop));
</script>

<style scoped>
  /* A sheet that slides under the thumb on phones, and a centred panel on anything bigger. */
  .sheet {
    width: 100%;
    max-width: 30rem;
    max-height: calc(100dvh - 2rem);
    padding: 0;
    margin: auto auto 0;
    overflow: auto;
    overscroll-behavior: contain;
    color: var(--color-ink);
    background: var(--tone);
    border-radius: 1.5rem 1.5rem 0 0;

    &::backdrop {
      background: rgb(43 20 32 / 70%);
    }
  }

  .sheet-body {
    padding: 1.5rem 1.25rem max(1.5rem, env(safe-area-inset-bottom));
  }

  h2 {
    font-size: 2.5rem;
  }

  @media (width >= 40rem) {
    .sheet {
      margin: auto;
      border-radius: 1.5rem;
    }
  }
</style>
