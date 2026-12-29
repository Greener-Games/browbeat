<template>
  <div class="sheet">
    <h1>Mascot</h1>
    <section v-for="[id, costume] in Object.entries(COSTUMES)" :key="id">
      <h2>{{ id }}</h2>
      <div class="row">
        <SausageDog :costume with-prop />
        <SausageDog :costume pose="hop" mood="happy" />
        <SausageDog :costume pose="flop" mood="sad" />
        <SausageDog :costume mood="panic" :red="90" :blue="40" :view="[-150, -30, 570, 306]" />
        <SausageDog :costume mood="stunned" :red="-28" />
        <SausageDog :costume="{ ...costume, ...WINNER_COSTUME }" mood="happy" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
  import SausageDog from '@/components/dog/SausageDog.vue';
  import { COSTUMES, WINNER_COSTUME } from '@/data/costumes';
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
