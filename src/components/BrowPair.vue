<template>
  <div class="brows" :data-mood="mood" aria-hidden="true">
    <svg class="brow brow-left" viewBox="0 0 200 72"><path :d="BROW" /></svg>
    <div class="between"><slot /></div>
    <svg class="brow brow-right" viewBox="0 0 200 72">
      <path :d="BROW" transform="translate(200) scale(-1 1)" />
    </svg>
  </div>
</template>

<script setup lang="ts">
  import type { Mood } from '@/types/game';

  defineProps<{ mood: Mood }>();

  /** The left brow: thin at the temple, thick at the nose. The right one is mirrored. */
  const BROW = 'M5 58C32 12 112-4 186 17c15 4 15 34-2 36-58-10-112-6-160 15C10 74-2 70 5 58Z';
</script>

<style scoped>
  .brows {
    --brow-width: 5rem;
    --turn: 0deg;
    --lift: 0%;

    display: inline-flex;
    gap: 0.75rem;
    align-items: center;
    justify-content: center;

    &[data-mood='raised'] {
      --turn: -7deg;
      --lift: -26%;
    }

    &[data-mood='furrowed'] {
      --turn: 17deg;
      --lift: 4%;
    }

    &[data-mood='worried'] {
      --turn: -17deg;
      --lift: -24%;
    }
  }

  .brow {
    flex: none;
    width: var(--brow-width);
    fill: currentcolor;
    overflow: visible;
    transition: transform 0.28s cubic-bezier(0.3, 1.7, 0.5, 1);
  }

  .brow-left {
    transform: translateY(var(--lift)) rotate(var(--turn));
  }

  .brow-right {
    transform: translateY(var(--lift)) rotate(calc(var(--turn) * -1));
  }
</style>
