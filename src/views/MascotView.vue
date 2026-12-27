<template>
  <div class="sheet">
    <h1>Mascot</h1>
    <section v-for="[id, costume] in Object.entries(COSTUMES)" :key="id">
      <h2>{{ id }}</h2>
      <div class="row">
        <SausageDog :costume acting="anything" />
        <SausageDog :costume pose="hop" mood="happy" />
        <SausageDog :costume pose="flop" mood="sad" />
        <SausageDog :costume mood="panic" :red="90" :blue="40" :view="[-150, -30, 570, 306]" />
        <SausageDog :costume mood="stunned" :red="-28" />
        <SausageDog :costume="{ ...costume, ...WINNER_COSTUME }" mood="happy" />
      </div>
    </section>
    <h2>Clue rules</h2>
    <div class="row">
      <SausageDog v-for="id in RULE_IDS" :key="id" :acting="id" />
    </div>
  </div>
</template>

<script setup lang="ts">
  import SausageDog from '@/components/dog/SausageDog.vue';
  import { COSTUMES, WINNER_COSTUME } from '@/data/costumes';
  import { RULE_ACTS } from '@/data/dogMoods';
  import type { RuleId } from '@/types/game';

  const RULE_IDS = Object.keys(RULE_ACTS) as RuleId[];
</script>

<style scoped>
  .sheet {
    padding: 1.5rem;
  }

  .row {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
    gap: 1rem;
    align-items: end;
    margin-block: 1rem 2rem;
  }
</style>
