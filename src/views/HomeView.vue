<template>
  <div class="home">
    <header class="intro">
      <BrowPair mood="raised" class="intro-brows" />
      <h1 ref="heading" tabindex="-1">Browbeat</h1>
      <p>
        Describe it, act it out or do the voice. Get them to guess as many as you can before time's
        up.
      </p>
      <button
        type="button"
        class="sound"
        aria-label="Sound"
        :aria-pressed="settings.soundOn"
        @click="settings.soundOn = !settings.soundOn"
      >
        <Volume2 v-if="settings.soundOn" aria-hidden="true" />
        <VolumeX v-else aria-hidden="true" />
      </button>
    </header>

    <section aria-label="Decks" class="decks">
      <DeckTile v-for="deck in decks.decks" :key="deck.id" :deck="deck" @click="pick(deck)" />
      <div class="custom" data-tone="sun">
        <DeckTile :deck="decks.customDeck" @click="pickCustom" />
        <button v-if="hasCustomDeck" type="button" class="quiet edit" @click="isEditing = true">
          <Pencil :size="18" aria-hidden="true" />Edit cards
        </button>
      </div>
    </section>

    <DeckDialog v-model="isPicking" :deck="picked" />
    <CustomDeckDialog v-model="isEditing" @saved="pick(decks.customDeck)" />
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { Pencil, Volume2, VolumeX } from '@lucide/vue';
  import BrowPair from '@/components/BrowPair.vue';
  import CustomDeckDialog from '@/components/CustomDeckDialog.vue';
  import DeckDialog from '@/components/DeckDialog.vue';
  import DeckTile from '@/components/DeckTile.vue';
  import { useScreenHeading } from '@/composables/useScreenHeading';
  import { MIN_CUSTOM_CARDS, useDecksStore } from '@/stores/decks.store';
  import { useSettingsStore } from '@/stores/settings.store';
  import type { Deck } from '@/types/game';

  const decks = useDecksStore();
  const settings = useSettingsStore();
  const { heading } = useScreenHeading();

  const picked = ref<Deck | null>(null);
  const isPicking = ref(false);
  const isEditing = ref(false);
  const hasCustomDeck = computed(() => decks.customDeck.cards.length >= MIN_CUSTOM_CARDS);

  function pick(deck: Deck): void {
    picked.value = deck;
    isPicking.value = true;
  }

  function pickCustom(): void {
    if (hasCustomDeck.value) pick(decks.customDeck);
    else isEditing.value = true;
  }
</script>

<style scoped>
  .home {
    min-height: 100dvh;
  }

  .intro {
    position: relative;
    max-width: 72rem;
    padding-block: max(2.5rem, env(safe-area-inset-top)) 2rem;
    padding-inline: max(1.25rem, env(safe-area-inset-left), env(safe-area-inset-right));
    margin-inline: auto;

    & h1 {
      margin-block-start: 0.75rem;
      font-size: clamp(4.5rem, 24vw, 9rem);
      line-height: 0.8;
    }

    & p {
      max-width: 34ch;
      padding-inline-end: 2.5rem;
      margin-block-start: 1.25rem;
      font-size: 1.15rem;
      line-height: 1.35;
    }
  }

  .intro-brows {
    --brow-width: clamp(6.5rem, 34vw, 12rem);

    gap: clamp(1rem, 6vw, 2.5rem);
  }

  .sound {
    position: absolute;
    inset-block-end: 1.75rem;
    inset-inline-end: 1rem;
    display: grid;
    place-items: center;
    width: 3rem;
    height: 3rem;
  }

  .decks {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(10rem, 50%), 1fr));
    padding-block-end: env(safe-area-inset-bottom);
  }

  .custom {
    display: flex;
    flex-direction: column;
    background: #fff;

    & .tile {
      flex: 1;
      background: #fff;
    }
  }

  .edit {
    justify-content: flex-start;
    padding-inline: 1rem;
    margin-block-end: 0.5rem;
  }
</style>
