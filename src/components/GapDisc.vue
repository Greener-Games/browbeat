<template>
  <span class="disc" :class="{ 'is-split': split }" aria-hidden="true"
    ><span></span><span></span
  ></span>
</template>

<script setup lang="ts">
  /** The logo's two halves: whole for a right answer, split for a pass. */
  defineProps<{ split?: boolean }>();
</script>

<style scoped>
  .disc {
    --size: 1.5rem;
    --gap: 0.3rem;
    --start: currentcolor;
    --end: currentcolor;

    display: inline-flex;
    flex: none;
    justify-content: center;
    width: calc(var(--size) + var(--gap));

    &.is-split {
      gap: var(--gap);
    }

    & > span {
      flex: none;
      width: calc(var(--size) / 2);
      height: var(--size);
      background: var(--start);
      border-start-start-radius: var(--size);
      border-end-start-radius: var(--size);
    }

    & > span + span {
      background: var(--end);
      border-radius: 0;
      border-start-end-radius: var(--size);
      border-end-end-radius: var(--size);
    }
  }
</style>
