<template>
  <g class="head">
    <template v-if="face.mouth === 'open'">
      <path class="ink" d="M268 122H338Q334 158 300 158Q272 156 268 122Z" />
      <path class="tongue" d="M288 146Q304 128 322 146Q306 160 288 146Z" />
    </template>
    <path
      v-if="face.mouth === 'pant'"
      class="tongue is-out"
      d="M288 124H318V150A15 15 0 0 1 288 150Z"
    />

    <ellipse class="fur" cx="258" cy="92" rx="50" ry="46" />
    <rect class="fur" x="250" y="88" width="98" height="42" rx="21" />
    <ellipse class="ink" cx="338" cy="96" rx="13" ry="11" />
    <path v-if="face.mouth !== 'open'" class="line" :d="MOUTHS[face.mouth]" />

    <g v-if="costume?.mask" v-html="costume.mask"></g>
    <g class="eyes" :class="{ 'can-blink': face.eyes === 'open' }">
      <g v-for="x in EYES" :key="x">
        <path v-if="face.eyes === 'happy'" class="lid" :d="`M${x - 12} 80Q${x} 60 ${x + 12} 80`" />
        <path
          v-else-if="face.eyes === 'shut'"
          class="lid"
          :d="`M${x - 11} 74Q${x} 86 ${x + 11} 74`"
        />
        <template v-else>
          <circle class="white" :cx="x" cy="76" :r="face.eyes === 'wide' ? 17 : 14" />
          <circle
            class="ink"
            :cx="x + face.look[0]"
            :cy="76 + face.look[1]"
            :r="face.eyes === 'wide' ? 4 : 6.5"
          />
        </template>
      </g>
    </g>
    <g v-if="costume?.glasses" v-html="costume.glasses"></g>

    <path
      class="ear"
      :style="{ transform: `rotate(${EARS[face.ears]}deg)` }"
      d="M226 58C246 62 246 100 238 128C232 146 206 146 202 126C196 98 206 58 226 58Z"
    />
  </g>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import type { Costume } from '@/data/costumes';
  import { DOG_FACES, type DogFace, type DogMood } from '@/data/dogMoods';

  const props = defineProps<{ mood: DogMood; costume?: Costume }>();

  const EYES = [262, 293];
  const EARS: Record<DogFace['ears'], number> = { down: 12, flying: 62, back: -8, up: 150 };
  const MOUTHS: Record<Exclude<DogFace['mouth'], 'open'>, string> = {
    smile: 'M284 116Q302 126 322 116',
    sad: 'M286 121Q302 109 320 119',
    flat: 'M286 117H320',
    pant: 'M284 118H322',
    zip: 'M280 117H324M286 111V123M297 111V123M308 111V123M319 111V123',
  };

  const face = computed(() => DOG_FACES[props.mood]);
</script>

<style scoped>
  .fur {
    fill: var(--color-blue);
  }

  .ink {
    fill: var(--color-ink);
  }

  .white {
    fill: var(--color-paper);
  }

  .tongue {
    fill: var(--color-pink);

    /* Hangs out over the page, which is pink. */
    &.is-out {
      fill: var(--color-red);
    }
  }

  .line,
  .lid {
    fill: none;
    stroke: var(--color-ink);
    stroke-width: 5;
    stroke-linecap: round;
  }

  .lid {
    stroke: var(--color-paper);
    stroke-width: 6;
  }

  .ear {
    fill: var(--color-red);
    transform-origin: 226px 70px;
    transition: transform 0.2s ease-out;
  }

  .eyes {
    transform-origin: 277px 76px;
  }

  @media (prefers-reduced-motion: no-preference) {
    .can-blink {
      animation: blink 4.5s infinite;
    }
  }

  @keyframes blink {
    0%,
    95%,
    100% {
      transform: scaleY(1);
    }

    97.5% {
      transform: scaleY(0.1);
    }
  }
</style>
