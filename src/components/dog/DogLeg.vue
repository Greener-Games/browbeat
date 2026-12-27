<template>
  <g :transform="`rotate(${angle} ${x + 12} 210)`">
    <g class="leg" :style="{ transformOrigin: `${x + 12}px 210px` }">
      <rect :x y="200" width="24" height="70" rx="12" fill="currentColor" />
      <path v-if="boots" class="boot" :d="bootShape" />
    </g>
  </g>
</template>

<script setup lang="ts">
  import { computed } from 'vue';

  const props = defineProps<{ x: number; angle: number; boots?: boolean }>();

  const bootShape = computed(
    () => `M${props.x - 2} 232h28v28a12 12 0 0 1 -12 12h-4a12 12 0 0 1 -12 -12Z`,
  );
</script>

<style scoped>
  .boot {
    fill: var(--color-yellow);
  }
</style>
