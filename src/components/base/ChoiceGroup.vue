<template>
  <fieldset>
    <legend class="field-label">{{ label }}</legend>
    <div class="choices">
      <label v-for="option in options" :key="option.value" class="choice">
        <input v-model="model" type="radio" :name="name" :value="option.value" class="sr-only" />
        <span>{{ option.label }}</span>
      </label>
    </div>
  </fieldset>
</template>

<script setup lang="ts" generic="T extends string | number">
  import { useId } from 'vue';

  defineProps<{ label: string; options: { value: T; label: string }[] }>();
  const model = defineModel<T>({ required: true });
  const name = useId();
</script>

<style scoped>
  .choices {
    display: flex;
    overflow: hidden;
    border: 3px solid var(--color-ink);
    border-radius: 0.75rem;
  }

  .choice {
    display: grid;
    flex: 1;
    place-items: center;
    min-height: 3rem;
    padding-inline: 0.5rem;
    font-weight: 700;
    text-align: center;

    & + .choice {
      border-inline-start: 3px solid var(--color-ink);
    }

    &:has(input:checked) {
      color: var(--color-paper);
      background: var(--color-ink);
    }

    &:has(input:focus-visible) {
      outline: 3px solid var(--color-ink);
      outline-offset: -7px;
    }

    &:has(input:checked:focus-visible) {
      outline-color: var(--color-paper);
    }
  }
</style>
