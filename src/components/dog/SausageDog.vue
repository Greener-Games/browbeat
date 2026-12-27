<!-- The mascot. Read docs/MASCOT.md before changing how he looks or behaves. -->
<template>
  <svg
    class="dog"
    :class="{ 'is-trotting': trotting, 'is-panicking': mood === 'panic' }"
    :data-pose="pose"
    :viewBox="box"
    preserveAspectRatio="xMidYMax"
    aria-hidden="true"
  >
    <g :transform="pose === 'flop' ? 'translate(0 38)' : undefined">
      <g v-if="costume?.back" v-html="costume.back"></g>

      <g class="red" :transform="`translate(${backX - 105} 0)`">
        <path class="tail" :d="tailShape" />
        <DogLeg :x="74" :angle="legs[0]" :boots="costume?.boots" class="step" />
        <DogLeg :x="108" :angle="legs[1]" :boots="costume?.boots" />
        <path fill="currentColor" d="M107 130H105A50 50 0 0 0 105 230H107Z" />
      </g>
      <rect class="red" fill="currentColor" :x="backX" y="130" :width="52 + red" height="100" />

      <g class="blue">
        <DogLeg :x="200" :angle="legs[2]" :boots="costume?.boots" />
        <DogLeg :x="238" :angle="legs[3]" :boots="costume?.boots" class="step" />
        <path
          fill="currentColor"
          :d="`M${163 - blue} 130H232A50 50 0 0 1 232 230H${163 - blue}Z`"
        />
      </g>
      <slot></slot>
      <g v-if="costume?.body" v-html="costume.body"></g>
      <g v-if="costume?.bodyWrap" v-html="costume.bodyWrap(backX)"></g>

      <template v-if="pose !== 'flop'">
        <path class="blue" fill="currentColor" d="M206 140L222 80H290L282 180Z" />
        <g v-if="costume?.neck" v-html="costume.neck"></g>
      </template>

      <g :transform="headPlace">
        <g v-if="costume?.behindHead" v-html="costume.behindHead"></g>
        <DogHead :mood :costume />
      </g>
      <g v-if="sheet" v-html="sheet"></g>
      <g v-if="costume?.hat" :transform="headPlace" v-html="costume.hat"></g>

      <template v-if="act">
        <g v-if="costume?.prop" v-html="costume.prop"></g>
        <g v-if="act.disguise" v-html="act.disguise"></g>
        <g v-if="act.prop" v-html="act.prop"></g>
      </template>
    </g>
  </svg>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import DogHead from '@/components/dog/DogHead.vue';
  import DogLeg from '@/components/dog/DogLeg.vue';
  import type { Costume } from '@/data/costumes';
  import { RULE_ACTS, type DogMood } from '@/data/dogMoods';
  import type { RuleId } from '@/types/game';

  type Pose = 'stand' | 'hop' | 'flop';

  const {
    pose = 'stand',
    mood: ownMood = 'calm',
    red = 50,
    blue = 0,
    view = [-60, -30, 480, 306],
    costume = undefined,
    acting = undefined,
    trotting,
  } = defineProps<{
    pose?: Pose;
    mood?: DogMood;
    costume?: Costume;
    /** Acts out this clue rule, props and all, instead of using `mood`. */
    acting?: RuleId;
    trotting?: boolean;
    /** Extra length for each half. 50 and 0 is his normal size, -28 and 0 is a stub. */
    red?: number;
    blue?: number;
    /** The part of the drawing to show, before any headroom: x, y, width, height. */
    view?: [x: number, y: number, width: number, height: number];
  }>();

  const LEGS: Record<Pose, [number, number, number, number]> = {
    stand: [0, 0, 0, 0],
    hop: [28, 14, -14, -28],
    flop: [78, 66, -66, -78],
  };
  const GAP = 6;

  const act = computed(() => (acting ? RULE_ACTS[acting] : undefined));
  const mood = computed(() => act.value?.mood ?? ownMood);
  const legs = computed(() => LEGS[pose]);

  /** His two halves only nearly touch, unless he's reacting or his costume covers the gap. */
  const isJoined = computed(() => pose !== 'stand' || costume?.joined);
  const backX = computed(() => 105 - red - blue + (isJoined.value ? GAP : 0));

  const tailShape = computed(() => {
    if (pose === 'flop') return 'M66 200C40 206 22 216 4 214';
    if (mood.value === 'stunned') return 'M66 185C40 190 32 215 36 240';
    return 'M70 165C40 160 30 135 34 108';
  });
  const headPlace = computed(() => (pose === 'flop' ? 'translate(34 98) rotate(6)' : undefined));
  const sheet = computed(() =>
    pose === 'flop' ? costume?.flatSheet : costume?.sheet?.(backX.value),
  );
  const box = computed(() => {
    const [x, y, width, height] = view;
    const headroom = pose === 'flop' ? 0 : (costume?.headroom ?? 0);
    return `${x} ${y - headroom} ${width} ${height + headroom}`;
  });
</script>

<style scoped>
  .dog {
    display: block;
    overflow: visible;
  }

  .red {
    color: var(--color-red);
  }

  .blue {
    color: var(--color-blue);
  }

  .tail {
    fill: none;
    stroke: currentcolor;
    stroke-width: 16;
    stroke-linecap: round;
    transform-origin: 68px 168px;
  }

  @media (prefers-reduced-motion: no-preference) {
    .tail {
      animation: wag 0.9s ease-in-out infinite alternate;
    }

    [data-pose='flop'] .tail {
      animation: none;
    }

    [data-pose='hop'] {
      animation: hop 0.32s cubic-bezier(0.3, 0, 0.5, 1) infinite alternate;

      & .tail {
        animation-duration: 0.12s;
      }
    }

    [data-pose='flop'] {
      animation: flop 0.22s ease-in;
    }

    .is-trotting :deep(.leg) {
      animation: trot 0.24s ease-in-out infinite alternate;
    }

    .is-trotting .step :deep(.leg) {
      animation-direction: alternate-reverse;
    }

    .is-panicking {
      & .tail,
      &.is-trotting :deep(.leg) {
        animation-duration: 0.1s;
      }
    }
  }

  @keyframes wag {
    from {
      transform: rotate(-9deg);
    }

    to {
      transform: rotate(9deg);
    }
  }

  @keyframes hop {
    to {
      transform: translateY(-9%);
    }
  }

  @keyframes flop {
    from {
      transform: translateY(-35%);
    }
  }

  @keyframes trot {
    from {
      transform: rotate(-13deg);
    }

    to {
      transform: rotate(13deg);
    }
  }
</style>
