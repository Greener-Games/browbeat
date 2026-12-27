<template>
  <p ref="box" class="card-text">
    <!-- Each word holds together, so "flat-pack" never splits at its hyphen. -->
    <span
      ><template v-for="(word, index) in words" :key="index"
        ><span class="word">{{ word }}</span
        >{{ ' ' }}</template
      ></span
    >
  </p>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { useFitText } from '@/composables/useFitText';

  const props = defineProps<{ text: string }>();
  const words = computed(() => props.text.split(' '));
  const box = ref<HTMLElement | null>(null);
  useFitText(box, () => props.text);
</script>

<style scoped>
  .card-text {
    display: grid;
    flex: 1;
    place-content: center;
    min-height: 0;
    overflow: hidden;
    font-family: var(--font-display);
    font-weight: 900;
    line-height: 1.08;
    text-align: center;
    text-wrap: balance;
  }

  .word {
    white-space: nowrap;
  }
</style>
